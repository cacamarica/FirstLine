"use client";

import { useRef } from "react";

interface Props {
  onFile: (file: File) => void;
  onManual: () => void;
}

export function UploadZone({ onFile, onManual }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.name.endsWith(".csv")) onFile(file);
  }

  return (
    <div className="space-y-6">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 rounded-xl p-16 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-colors"
      >
        <div className="text-4xl mb-3">📂</div>
        <p className="font-medium text-gray-700 mb-1">Drop your CSV here or click to upload</p>
        <p className="text-sm text-gray-400">Columns: first_name, last_name, company, title, linkedin_url, company_url</p>
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); }}
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-sm text-gray-400">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <div className="text-center">
        <button
          onClick={onManual}
          className="px-6 py-2.5 bg-white border border-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          Add leads manually
        </button>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <p className="text-xs font-medium text-gray-500 mb-2">Expected CSV columns (flexible naming):</p>
        <div className="font-mono text-xs text-gray-600 bg-white border border-gray-200 rounded p-2">
          first_name, last_name, company, title, linkedin_url, company_url
        </div>
        <p className="text-xs text-gray-400 mt-2">linkedin_url and company_url are optional but improve personalization quality.</p>
      </div>
    </div>
  );
}
