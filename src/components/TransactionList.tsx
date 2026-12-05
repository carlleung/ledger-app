"use client";

import { categoryOf } from "@/lib/categories";
import { fmtDateLabel, fmtMoney, todayStr, yesterdayStr } from "@/lib/format";
import type { Tx } from "@/lib/types";

function Row({
  tx,
  currency,
  onEdit,
  onDelete,
}: {
  tx: Tx;
  currency: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}) {
  const cat = categoryOf(tx.type, tx.categoryId);
  const expense = tx.type === "expense";
  return (
    <div className="flex items-center gap-3 py-2.5">
      <button
        type="button"
        onClick={() => onEdit?.(tx.id)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
          style={{ backgroundColor: `${cat.color}1a` }}
        >
          {cat.icon}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-slate-800">
            {tx.note || cat.label}
          </span>
          <span className="block text-xs text-slate-400">{cat.label}</span>
        </span>
      </button>
      <span
        className={`shrink-0 text-sm font-semibold tabular-nums ${
          expense ? "text-slate-800" : "text-brand-600"
        }`}
      >
        {expense ? "−" : "+"}
        {fmtMoney(tx.amount, currency)}
      </span>
      {onDelete ? (
        <button
          type="button"
          aria-label="刪除"
          onClick={() => onDelete(tx.id)}
          className="shrink-0 rounded-lg p-1.5 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13a1 1 0 0 0 1 .9h7a1 1 0 0 0 1-.9l1-13M10 11v6M14 11v6" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}

export function TransactionList({
  txs,
  currency,
  onEdit,
  onDelete,
  dense = false,
}: {
  txs: Tx[];
  currency: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  dense?: boolean;
}) {
  const today = todayStr();
  const yester = yesterdayStr();

  // Group by date, newest first.
  const groups = new Map<string, Tx[]>();
  for (const tx of txs) {
    const list = groups.get(tx.date) ?? [];
    list.push(tx);
    groups.set(tx.date, list);
  }
  const dates = [...groups.keys()].sort((a, b) => (a < b ? 1 : -1));

  return (
    <div>
      {dates.map((date) => {
        const items = groups.get(date)!;
        const net = items.reduce(
          (s, t) => s + (t.type === "income" ? t.amount : -t.amount),
          0
        );
        return (
          <div key={date} className={dense ? "" : "mb-1"}>
            <div className="flex items-center justify-between px-1 py-1.5">
              <span className="text-xs font-semibold text-slate-500">
                {fmtDateLabel(date, today, yester)}
              </span>
              <span
                className={`text-xs tabular-nums ${
                  net >= 0 ? "text-slate-400" : "text-slate-400"
                }`}
              >
                {net >= 0 ? "" : "−"}
                {fmtMoney(Math.abs(net), currency)}
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {items.map((tx) => (
                <Row
                  key={tx.id}
                  tx={tx}
                  currency={currency}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
            {date !== dates[dates.length - 1] && (
              <div className="h-3" aria-hidden />
            )}
          </div>
        );
      })}
    </div>
  );
}
