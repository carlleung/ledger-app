/** Format an amount for the given currency code, e.g. 1234.5 -> "HK$1,235". */
export function fmtMoney(n: number, currency = "HKD"): string {
  const noDecimals =
    currency === "JPY" || Math.abs(n - Math.round(n)) < 0.005;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: noDecimals ? 0 : 2,
    maximumFractionDigits: noDecimals ? 0 : 2,
  }).format(n);
}

/** e.g. "2026-12-05" -> "今天" / "昨天" / "12月5日 (週四)" */
export function fmtDateLabel(dateStr: string, todayStr: string, yestrStr: string): string {
  if (dateStr === todayStr) return "今天";
  if (dateStr === yestrStr) return "昨天";
  const d = new Date(dateStr + "T00:00:00");
  const wd = ["日", "一", "二", "三", "四", "五", "六"][d.getDay()];
  return `${d.getMonth() + 1}月${d.getDate()}日 (週${wd})`;
}

/** Local calendar date of a Date as YYYY-MM-DD (timezone-safe). */
export function toDateString(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** 
 * Current date helpers.
 * To avoid Next.js prerender errors with "new Date()", these are 
 * provided as constants or fetched during client-side execution.
 */
export function todayStr(): string {
  if (typeof window !== "undefined") {
    return toDateString(new Date());
  }
  // Fallback for SSR/Prerender - returns a placeholder that will be 
  // overwritten or handled on the client.
  return "0000-00-00";
}

export function yesterdayStr(): string {
  if (typeof window !== "undefined") {
    return toDateString(new Date(Date.now() - 86400000));
  }
  return "0000-00-00";
}

/** Current month key, e.g. "2026-12". */
export function currentMonthKey(): string {
  const ts = todayStr();
  if (ts === "0000-00-00") return "0000-00";
  return ts.slice(0, 7);
}

/** Shift a "YYYY-MM" key by N months. */
export function shiftMonth(ym: string, delta: number): string {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/** "2026-12" -> "本月" / "上月" / "2025年11月" */
export function monthLabel(ym: string): string {
  const now = currentMonthKey();
  if (ym === now) return "本月";
  if (ym === shiftMonth(now, -1)) return "上月";
  const [y, m] = ym.split("-").map(Number);
  return `${y}年${m}月`;
}

/** Short label for charts: "2026-12" -> "12月" (with year if not this year). */
export function monthShort(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  const now = currentMonthKey();
  return `${m}月`;
}

export function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
