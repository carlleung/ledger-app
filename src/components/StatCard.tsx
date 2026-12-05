import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  tone = "slate",
  hint,
}: {
  label: string;
  value: ReactNode;
  tone?: "slate" | "brand" | "rose";
  hint?: string;
}) {
  const tones = {
    slate: { card: "bg-white", value: "text-slate-900" },
    brand: { card: "bg-brand-50", value: "text-brand-700" },
    rose: { card: "bg-rose-50", value: "text-rose-600" },
  }[tone];
  return (
    <div className={`rounded-2xl p-3.5 ${tones.card} shadow-card`}>
      <div className="text-[11px] font-medium text-slate-500">{label}</div>
      <div className={`mt-1 truncate text-lg font-bold tabular-nums ${tones.value}`}>
        {value}
      </div>
      {hint ? <div className="mt-0.5 text-[11px] text-slate-400">{hint}</div> : null}
    </div>
  );
}
