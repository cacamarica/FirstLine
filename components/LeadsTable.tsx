"use client";

import type { Lead } from "@/lib/types";

interface Props {
  leads: Lead[];
  onLeadChange: (id: string, field: keyof Lead, value: string) => void;
  onRemove: (id: string) => void;
}

const statusColors: Record<Lead["status"], string> = {
  pending: "bg-gray-100 text-gray-500",
  processing: "bg-yellow-100 text-yellow-700",
  done: "bg-green-100 text-green-700",
  error: "bg-red-100 text-red-600",
};

const statusLabel: Record<Lead["status"], string> = {
  pending: "Pending",
  processing: "…",
  done: "Done",
  error: "Error",
};

export function LeadsTable({ leads, onLeadChange, onRemove }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 font-medium text-gray-500 text-xs w-8">#</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs">Name</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs">Title</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs">Company</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs">LinkedIn</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs">Website</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs w-24">Status</th>
              <th className="text-left px-3 py-3 font-medium text-gray-500 text-xs">First Line</th>
              <th className="px-3 py-3 w-8"></th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr key={lead.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                <td className="px-4 py-3 text-gray-400 text-xs">{i + 1}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-1">
                    <input
                      value={lead.first_name}
                      onChange={(e) => onLeadChange(lead.id, "first_name", e.target.value)}
                      placeholder="First"
                      disabled={lead.status === "processing"}
                      className="w-20 text-xs border border-transparent hover:border-gray-200 focus:border-indigo-300 focus:outline-none rounded px-1.5 py-1 bg-transparent"
                    />
                    <input
                      value={lead.last_name}
                      onChange={(e) => onLeadChange(lead.id, "last_name", e.target.value)}
                      placeholder="Last"
                      disabled={lead.status === "processing"}
                      className="w-20 text-xs border border-transparent hover:border-gray-200 focus:border-indigo-300 focus:outline-none rounded px-1.5 py-1 bg-transparent"
                    />
                  </div>
                </td>
                <td className="px-3 py-2">
                  <input
                    value={lead.title}
                    onChange={(e) => onLeadChange(lead.id, "title", e.target.value)}
                    placeholder="Title"
                    disabled={lead.status === "processing"}
                    className="w-32 text-xs border border-transparent hover:border-gray-200 focus:border-indigo-300 focus:outline-none rounded px-1.5 py-1 bg-transparent"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    value={lead.company}
                    onChange={(e) => onLeadChange(lead.id, "company", e.target.value)}
                    placeholder="Company"
                    disabled={lead.status === "processing"}
                    className="w-28 text-xs border border-transparent hover:border-gray-200 focus:border-indigo-300 focus:outline-none rounded px-1.5 py-1 bg-transparent"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    value={lead.linkedin_url ?? ""}
                    onChange={(e) => onLeadChange(lead.id, "linkedin_url", e.target.value)}
                    placeholder="linkedin.com/in/…"
                    disabled={lead.status === "processing"}
                    className="w-36 text-xs border border-transparent hover:border-gray-200 focus:border-indigo-300 focus:outline-none rounded px-1.5 py-1 bg-transparent text-blue-500"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    value={lead.company_url ?? ""}
                    onChange={(e) => onLeadChange(lead.id, "company_url", e.target.value)}
                    placeholder="company.com"
                    disabled={lead.status === "processing"}
                    className="w-28 text-xs border border-transparent hover:border-gray-200 focus:border-indigo-300 focus:outline-none rounded px-1.5 py-1 bg-transparent text-blue-500"
                  />
                </td>
                <td className="px-3 py-2">
                  <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[lead.status]}`}>
                    {statusLabel[lead.status]}
                  </span>
                </td>
                <td className="px-3 py-2 max-w-xs">
                  {lead.status === "done" && (
                    <div>
                      <p className="text-xs text-gray-800 leading-relaxed">{lead.first_line}</p>
                      {lead.email_angle && (
                        <p className="text-xs text-gray-400 mt-0.5 italic">{lead.email_angle}</p>
                      )}
                    </div>
                  )}
                  {lead.status === "error" && (
                    <p className="text-xs text-red-500">{lead.error}</p>
                  )}
                  {lead.status === "processing" && (
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  )}
                </td>
                <td className="px-3 py-2">
                  <button
                    onClick={() => onRemove(lead.id)}
                    disabled={lead.status === "processing"}
                    className="text-gray-300 hover:text-red-400 disabled:opacity-0 transition-colors text-xs"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
