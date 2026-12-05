"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { TransactionList } from "@/components/TransactionList";
import { useStore } from "@/lib/store";
import { fmtMoney } from "@/lib/format";
import { currencySymbol, type TxType } from "@/lib/types";

function HistoryPage() {
  const { ready, txs, settings } = useStore();
  const [search, setSearch] = useState("");
  const [filterMonth, setFilterMonth] = useState<string | null>(null);

  const filteredTxs = useMemo(() => {
    return txs.filter((tx) => {
      const matchesSearch = !search || 
        tx.note.toLowerCase().includes(search.toLowerCase()) ||
        tx.categoryId.toLowerCase().includes(search.toLowerCase());
      const matchesMonth = !filterMonth || tx.date.startsWith(filterMonth);
      return matchesSearch && matchesMonth;
    });
  }, [txs, search, filterMonth]);

  const months = useMemo(() => {
    return [...Array(12)].map((_, i) => {
      const m = String(i + 1).padStart(2, "0");
      return {
        label: `${new Date().getFullYear()}-${m}`,
        value: `${new Date().getFullYear()}-${m}`,
      };
    }).reverse();
  }, []);

  if (!ready) {
    return <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />;
  }

  const symbol = currencySymbol(settings.currency);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-lg font-bold text-slate-900">歷史紀錄</h1>
        <div className="flex flex-wrap gap-2 sm:gap-4">
          <input
            type="text"
            placeholder="搜尋筆記或類別..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
          />
          <select
            value={filterMonth || ""}
            onChange={(e) => setFilterMonth(e.target.value || null)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
          >
            <option value="">所有月份</option>
            {[...Array(12)].map((_, i) => {
              const m = String(i + 1).padStart(2, "0");
              return (
                <option key={m} value={`${new Date().getFullYear()}-${m}`}>
                  {new Date().getFullYear()}-{m}
                </option>
              );
            }).reverse()}
          </select>
        </div>
      </div>

      {filteredTxs.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          找不到符合條件的紀錄
        </div>
      ) : (
        <TransactionList 
          txs={filteredTxs} 
          currency={settings.currency} 
          dense 
        />
      )}
    </div>
  );
}

export default function HistoryPage() {
  return (
    <Shell>
      <HistoryPage />
    </Shell>
  );
}