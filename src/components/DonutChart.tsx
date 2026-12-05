import { fmtMoney } from "@/lib/format";

export interface DonutSegment {
  label: string;
  icon: string;
  value: number;
  color: string;
}

export function DonutChart({
  segments,
  total,
  currency,
  centerLabel,
}: {
  segments: DonutSegment[];
  total: number;
  currency: string;
  centerLabel: string;
}) {
  const size = 180;
  const stroke = 30;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const sum = segments.reduce((s, x) => s + x.value, 0) || 1;

  let offset = 0;
  const arcs = segments.map((seg) => {
    const frac = seg.value / sum;
    const el = (
      <circle
        key={seg.label}
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={seg.color}
        strokeWidth={stroke}
        strokeDasharray={`${Math.max(frac * c - 2, 0.01)} ${c}`}
        strokeDashoffset={-offset * c}
        strokeLinecap="butt"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    );
    offset += frac;
    return el;
  });

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={stroke}
        />
        {arcs}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[11px] text-slate-400">{centerLabel}</span>
        <span className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
          {fmtMoney(total, currency)}
        </span>
      </div>
    </div>
  );
}
