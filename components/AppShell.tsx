"use client";

import { useState, useRef } from "react";
import Papa from "papaparse";
import type { Lead } from "@/lib/types";
import { UploadZone } from "@/components/UploadZone";
import { LeadsTable } from "@/components/LeadsTable";
import { StatsBar } from "@/components/StatsBar";
import { createClient } from "@/lib/supabase/client";

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

function parseLeads(rows: Record<string, string>[]): Lead[] {
  return rows
    .filter((r) => r.first_name || r["First Name"] || r.name || r.Name)
    .map((r) => ({
      id: makeId(),
      first_name: r.first_name || r["First Name"] || r.name?.split(" ")[0] || r.Name?.split(" ")[0] || "",
      last_name: r.last_name || r["Last Name"] || r.name?.split(" ").slice(1).join(" ") || r.Name?.split(" ").slice(1).join(" ") || "",
      company: r.company || r.Company || r.company_name || r["Company Name"] || "",
      title: r.title || r.Title || r.job_title || r["Job Title"] || "",
      linkedin_url: r.linkedin_url || r["LinkedIn URL"] || r.linkedin || r.LinkedIn || "",
      company_url: r.company_url || r["Company URL"] || r.website || r.Website || "",
      status: "pending" as const,
    }));
}

interface Props {
  user: { email: string; id: string };
  credits: number;
  plan: string;
}

export function AppShell({ user, credits: initialCredits, plan }: Props) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [running, setRunning] = useState(false);
  const [credits, setCredits] = useState(initialCredits);
  const abortRef = useRef<AbortController | null>(null);
  const supabase = createClient();

  function handleFile(file: File) {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => setLeads(parseLeads(result.data as Record<string, string>[])),
    });
  }

  function handleManualAdd() {
    setLeads((prev) => [
      ...prev,
      { id: makeId(), first_name: "", last_name: "", company: "", title: "", linkedin_url: "", company_url: "", status: "pending" },
    ]);
  }

  function handleLeadChange(id: string, field: keyof Lead, value: string) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  }

  function handleRemoveLead(id: string) {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  async function handleRun() {
    const pending = leads.filter((l) => l.status === "pending" || l.status === "error");
    if (!pending.length) return;
    if (pending.length > credits) {
      alert(`You have ${credits} credits but need ${pending.length}. Please upgrade.`);
      return;
    }

    setRunning(true);
    setLeads((prev) =>
      prev.map((l) => (pending.find((p) => p.id === l.id) ? { ...l, status: "processing" } : l))
    );

    const abort = new AbortController();
    abortRef.current = abort;

    try {
      const res = await fetch("/api/personalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leads: pending }),
        signal: abort.signal,
      });

      if (!res.body) throw new Error("No stream");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let completed = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const update = JSON.parse(line);
            setLeads((prev) => prev.map((l) => (l.id === update.id ? { ...l, ...update } : l)));
            if (update.status === "done") {
              completed++;
              setCredits((c) => Math.max(0, c - 1));
            }
          } catch {}
        }
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") {
        setLeads((prev) =>
          prev.map((l) => (l.status === "processing" ? { ...l, status: "error", error: "Request failed" } : l))
        );
      }
    } finally {
      setRunning(false);
    }
  }

  function handleStop() {
    abortRef.current?.abort();
    setLeads((prev) => prev.map((l) => (l.status === "processing" ? { ...l, status: "pending" } : l)));
    setRunning(false);
  }

  function handleExport() {
    const csv = Papa.unparse(
      leads.map((l) => ({
        first_name: l.first_name, last_name: l.last_name, company: l.company,
        title: l.title, linkedin_url: l.linkedin_url ?? "", company_url: l.company_url ?? "",
        first_line: l.first_line ?? "", email_angle: l.email_angle ?? "",
      }))
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "firstline_results.csv";
    a.click();
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  const done = leads.filter((l) => l.status === "done").length;
  const total = leads.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold text-base tracking-tight">FirstLine</span>
          <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">Beta</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs text-gray-400">Credits</span>
            <span className={`ml-2 text-sm font-medium ${credits < 50 ? "text-red-500" : "text-gray-800"}`}>
              {credits.toLocaleString()}
            </span>
          </div>
          <div className="text-xs text-gray-400 hidden sm:block">{user.email}</div>
          <button
            onClick={handleSignOut}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Sign out
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {credits === 0 && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
            <p className="text-sm text-red-700">You&apos;re out of credits.</p>
            <a href="/pricing" className="text-sm font-medium text-red-700 underline">Upgrade →</a>
          </div>
        )}

        {leads.length === 0 ? (
          <UploadZone onFile={handleFile} onManual={handleManualAdd} />
        ) : (
          <>
            <StatsBar total={total} done={done} running={running} />
            <div className="flex gap-2 mb-4 flex-wrap">
              <button
                onClick={handleRun}
                disabled={running || credits === 0 || leads.every((l) => l.status === "done")}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {running ? "Generating…" : `Generate${done > 0 && done < total ? " remaining" : ""}`}
              </button>
              {running && (
                <button onClick={handleStop} className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Stop
                </button>
              )}
              {done > 0 && (
                <button onClick={handleExport} className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Export CSV
                </button>
              )}
              <button onClick={handleManualAdd} className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                + Add lead
              </button>
              <button onClick={() => setLeads([])} className="px-4 py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
                Clear all
              </button>
            </div>
            <LeadsTable leads={leads} onLeadChange={handleLeadChange} onRemove={handleRemoveLead} />
          </>
        )}
      </main>
    </div>
  );
}
