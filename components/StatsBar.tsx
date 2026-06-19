"use client";

interface Props {
  total: number;
  done: number;
  running: boolean;
}

export function StatsBar({ total, done, running }: Props) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mb-4 p-4 bg-white border border-gray-200 rounded-xl flex items-center gap-6">
      <div className="flex-1">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{running ? "Generating…" : done === total && total > 0 ? "Complete" : "Ready"}</span>
          <span>{done}/{total}</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="text-right text-xs text-gray-400">
        {pct}% done
      </div>
    </div>
  );
}
