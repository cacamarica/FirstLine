import Anthropic from "@anthropic-ai/sdk";
import type { PersonalizeResult } from "./types";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function generateFirstLine(params: {
  first_name: string;
  last_name: string;
  title: string;
  company: string;
  linkedin_summary: string;
  company_summary: string;
}): Promise<PersonalizeResult> {
  const { first_name, last_name, title, company, linkedin_summary, company_summary } = params;

  const prompt = `You are an expert cold outreach copywriter. Your job is to write a hyper-personalized opening line for a cold email.

Rules:
- The first line must reference something SPECIFIC about the prospect or their company (not generic flattery)
- Max 1-2 sentences, conversational, never salesy
- Do NOT mention you researched them — just lead with the insight
- The email angle is 1 sentence explaining the hook/reason to reach out

Prospect info:
Name: ${first_name} ${last_name}
Title: ${title} at ${company}
LinkedIn context: ${linkedin_summary || "not available"}
Company context: ${company_summary || "not available"}

Respond in this exact JSON format (no markdown):
{
  "first_line": "...",
  "email_angle": "..."
}`;

  const msg = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 256,
    messages: [{ role: "user", content: prompt }],
  });

  const text = msg.content[0].type === "text" ? msg.content[0].text : "";

  try {
    const parsed = JSON.parse(text.trim());
    return {
      first_line: parsed.first_line ?? "",
      email_angle: parsed.email_angle ?? "",
    };
  } catch {
    // Fallback if JSON parse fails
    return {
      first_line: text.trim().slice(0, 200),
      email_angle: "",
    };
  }
}
