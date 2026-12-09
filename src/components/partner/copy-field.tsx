"use client";

import { useState } from "react";

export function CopyField({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-[0.06em] text-brand-light">{label}</span>
      <div className="flex items-center gap-2 rounded-xl bg-white/10 p-1.5 pl-4">
        <code className="min-w-0 flex-1 truncate text-[16px] font-semibold">{value}</code>
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(value).then(() => { setDone(true); setTimeout(() => setDone(false), 1800); })}
          className="min-h-10 shrink-0 rounded-lg bg-white px-4 text-[14px] font-bold text-brand-dark hover:bg-mint"
        >
          {done ? "Kopiert" : "Kopieren"}
        </button>
      </div>
    </div>
  );
}
