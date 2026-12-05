import type { TxType } from "./types";

export interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export const EXPENSE_CATEGORIES: Category[] = [
  { id: "food", label: "飲食", icon: "🍜", color: "#f59e0b" },
  { id: "transport", label: "交通", icon: "🚌", color: "#3b82f6" },
  { id: "housing", label: "居住", icon: "🏠", color: "#8b5cf6" },
  { id: "shopping", label: "購物", icon: "🛍️", color: "#ec4899" },
  { id: "leisure", label: "娛樂", icon: "🎮", color: "#06b6d4" },
  { id: "health", label: "醫療", icon: "💊", color: "#10b981" },
  { id: "education", label: "教育", icon: "📚", color: "#f97316" },
  { id: "other-expense", label: "其他", icon: "📦", color: "#64748b" },
];

export const INCOME_CATEGORIES: Category[] = [
  { id: "salary", label: "工資", icon: "💼", color: "#10b981" },
  { id: "bonus", label: "花紅", icon: "🎁", color: "#34d399" },
  { id: "invest", label: "投資", icon: "📈", color: "#6ee7b9" },
  { id: "other-income", label: "其他", icon: "✨", color: "#94a3b8" },
];

const ALL = new Map(
  [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].map((c) => [c.id, c])
);

export function categoriesFor(type: TxType): Category[] {
  return type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
}

export function categoryOf(type: TxType, id: string): Category {
  return (
    ALL.get(id) ??
    (type === "expense"
      ? EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1]
      : INCOME_CATEGORIES[INCOME_CATEGORIES.length - 1])
  );
}
