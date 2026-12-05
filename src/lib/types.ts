export type TxType = "income" | "expense";

export interface Tx {
  id: string;
  type: TxType;
  /** Amount in the user's base unit (e.g. 123.45 HKD). */
  amount: number;
  categoryId: string;
  note: string;
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  /** Epoch ms, used for stable newest-first ordering. */
  createdAt: number;
}

export interface Settings {
  currency: string;
  /** Monthly spending budget; null = no budget set. */
  budget: number | null;
}

export const DEFAULT_SETTINGS: Settings = {
  currency: "HKD",
  budget: null,
};

export const CURRENCIES: { code: string; label: string; symbol: string }[] = [
  { code: "HKD", label: "港幣 HKD", symbol: "$" },
  { code: "USD", label: "美元 USD", symbol: "$" },
  { code: "CNY", label: "人民幣 CNY", symbol: "¥" },
  { code: "JPY", label: "日圓 JPY", symbol: "¥" },
  { code: "TWD", label: "台幣 TWD", symbol: "NT$" },
];

export function currencySymbol(code: string): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? "$";
}
