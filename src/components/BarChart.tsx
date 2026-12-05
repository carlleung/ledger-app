import { fmtMoney, monthShort } from "@/lib/format";

export interface MonthPoint {
  ym: string;
  income: number;
  expense: number;
}

/**
 * Grouped bar chart (income vs expense) for the last N months, pure SVG.
 */
export function BarChart({
  points,
  currency,
}: {
  points: MonthPoint[];
  currency: string;
}) {
  const W = 340;
  const H = 190;
  const padL = 8;
  const padR = 8;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const max = Math.max(1, ...points.flatMap((p) => [p.income, p.expense]));

  const groupW = plotW / Math.max(points.length, 1);
  const barW = Math.min(20, groupW * 0.3);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {/* baseline */}
        <line
          x1={0}
          x2={W}
          y1={H - padB}
          y2={H - padB}
          stroke="#e2e8f0"
          strokeWidth={1}
        />
        {points.map((p, i) => {
          const cx = padL + i * groupW + groupW / 2;
          const hInc = (p.income / max) * plotH;
          const hExp = (p.expense / max) * plotH;
          const isNow = i === points.length - 1;
          return (
            <g key={p.ym}>
              <rect
                x={cx - barW - 2}
                y={H - padB - Math.max(hInc, 2)}
                width={barW}
                height={Math.max(hInc, 2)}
                rx={3}
                fill={isNow ? "#10b981" : "#a7f3d0"}
              />
              <rect
                x={cx + 2}
                y={H - padB - Math.max(hExp, 2)}
                width={barW}
                height={Math.max(hExp, 2)}
                rx={3}
                fill={isNow ? "#f43f5e" : "#fecdd3"}
              />
              <text
                x={cx}
                y={H - padB + 16}
                textAnchor="middle"
                className="fill-slate-400"
                fontSize={10}
              >
                {monthShort(p.ym)}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex items-center justify-center gap-4 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-brand-500" /> 收入
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" /> 支出
        </span>
        <span className="text-slate-300">最高 {fmtMoney(max, currency)}</span>
      </div>
    </div>
  );
}
