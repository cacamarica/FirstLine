import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/components/AppShell";

export default async function AppPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("credits, plan")
    .eq("id", user.id)
    .single();

  return (
    <AppShell
      user={{ email: user.email ?? "", id: user.id }}
      credits={profile?.credits ?? 0}
      plan={profile?.plan ?? "free"}
    />
  );
}
