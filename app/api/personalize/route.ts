import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { scrapeCompany, scrapeLinkedIn } from "@/lib/scraper";
import { generateFirstLine } from "@/lib/personalize";
import type { Lead } from "@/lib/types";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  // Auth check — skip if no service role key yet (dev mode)
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("credits")
      .eq("id", user.id)
      .single();

    if (!profile || profile.credits <= 0) {
      return new Response(JSON.stringify({ error: "No credits remaining" }), { status: 402 });
    }
  }

  const { leads }: { leads: Lead[] } = await req.json();

  if (!leads?.length) {
    return new Response(JSON.stringify({ error: "No leads provided" }), { status: 400 });
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for (const lead of leads) {
        try {
          const [linkedin_summary, company_summary] = await Promise.all([
            scrapeLinkedIn(lead.linkedin_url ?? ""),
            scrapeCompany(lead.company_url ?? ""),
          ]);

          const result = await generateFirstLine({
            first_name: lead.first_name,
            last_name: lead.last_name,
            title: lead.title,
            company: lead.company,
            linkedin_summary,
            company_summary,
          });

          // Deduct 1 credit per successful generation
          if (user && process.env.SUPABASE_SERVICE_ROLE_KEY) {
            await supabase.rpc("deduct_credit", { user_id: user.id });
          }

          const chunk = JSON.stringify({
            id: lead.id,
            status: "done",
            first_line: result.first_line,
            email_angle: result.email_angle,
          });
          controller.enqueue(encoder.encode(chunk + "\n"));
        } catch (err) {
          const chunk = JSON.stringify({
            id: lead.id,
            status: "error",
            error: err instanceof Error ? err.message : "Unknown error",
          });
          controller.enqueue(encoder.encode(chunk + "\n"));
        }
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson",
      "Cache-Control": "no-cache",
    },
  });
}
