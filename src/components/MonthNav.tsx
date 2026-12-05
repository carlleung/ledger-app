"use client";

import { currentMonthKey, monthLabel, shiftMonth } from "@/lib/format";

export function MonthNav({
  month,
  onChange,
}: {
  month: string;
  onChange: (m: string) => void;
}) {
  const now = currentMonthKey();
  const atNow = month >= now;
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-white p-1 shadow-card">
      <button
        type="button"
        aria-label="上一個月"
        disabled={atNow}
        onClick={() => onChange(shiftMonth(month, -1))}
        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>
      <span className="min-w-[5.5rem] text-center text-sm font-semibold text-slate-800">
        {monthLabel(month)}
      </span>
      <button
        type="button"
        aria-label="下一個月"
        disabled={atNow}
        onClick={() => onChange(shiftMonth(month, 1))}
        className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
