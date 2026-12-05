"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { Card, EmptyState } from "@/components/EmptyState";
import { MonthNav } from "@/components/MonthNav";
import { Shell } from "@/components/Shell";
import { StatCard } from "@/components/StatCard";
import { TransactionList } from "@/components/TransactionList";
import { DonutChart } from "@/components/DonutChart";
import { currentMonthKey, fmtMoney } from "@/lib/format";
import { useStore } from "@/lib/store";
import { categoryOf, EXPENSE_CATEGORIES } from "@/lib/categories";

function Dashboard() {
  const { ready, txs, settings } = useStore();
  const [month, setMonth] = useState<string | null>(null);

  // Set the month only on client mount to prevent hydration mismatch
  useEffect(() => {
    setMonth(currentMonthKey());
  }, []);

  const { income, expense, balance, monthTxs } = useMemo(() => {
    if (!month) return { income: 0, expense: 0, balance: 0, monthTxs: [] };
    
    const filtered = txs.filter((t) => t.date.startsWith(month));
    let inc = 0;
    let exp = 0;
    for (const t of filtered) {
      if (t.type === "income") inc += t.amount;
      else exp += t.amount;
    }
    return {
      income: inc,
      expense: exp,
      balance: inc - exp,
      monthTxs: [...filtered].sort((a, b) => b.createdAt - a.createdAt),
    };
  }, [txs, month]);

  if (!ready || !month) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-32 animate-pulse rounded-full bg-slate-200" />
        <div className="h-36 animate-pulse rounded-2xl bg-slate-200" />
        <div className="h-24 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    );
  }

  const budget = settings.budget;
  const budgetPct = budget && budget > 0 ? Math.min(100, (expense / budget) * 100) : 0;
  const overBudget = budget !== null && budget > 0 && expense > budget;
  const recent = monthTxs.slice(0, 5);

  // Prepare data for Donut Chart (Expenses by Category)
  const chartData = useMemo(() => {
    const counts: Record<string, number> = {};
    monthTxs.filter(t => t.type === 'expense').forEach(t => {
      counts[t.categoryId] = (counts[t.categoryId] || 0) + t.amount;
    });

    return Object.entries(counts).map(([id, amount]) => {
      const cat = categoryOf('expense', id);
      return {
        label: cat.label,
        icon: cat.icon,
        value: amount,
        color: cat.color
      };
    }).sort((a, b) => b.value - a.value);
  }, [monthTxs]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <MonthNav month={month || ""} onChange={setMonth} />
      </div>

      {/* Hero summary */}
      <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-float">
        <div className="text-xs font-medium text-slate-400">{month === currentMonthKey() ? "本月結餘" : "該月結餘"}</div>
        <div
          className={`mt-1 text-3xl font-bold tabular-nums ${
            balance < 0 ? "text-rose-400" : "text-white"
          }`}
        >
          {balance < 0 ? "−" : ""}
          {fmtMoney(Math.abs(balance), settings.currency)}
        </div>
        <div className="mt-4 flex gap-3">
          <div className="flex-1 rounded-xl bg-white/10 px-3 py-2.5">
            <div className="text-[11px] text-slate-400">收入</div>
            <div className="mt-0.5 text-sm font-semibold tabular-nums text-brand-300">
              +{fmtMoney(income, settings.currency)}
            </div>
          </div>
          <div className="flex-1 rounded-xl bg-white/10 px-3 py-2.5">
            <div className="text-[11px] text-slate-400">支出</div>
            <div className="mt-0.5 text-sm font-semibold tabular-nums text-rose-300">
              −{fmtMoney(expense, settings.currency)}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Chart & Budget */}
        <div className="lg:col-span-2 space-y-4">
          {budget !== null && budget > 0 ? (
            <div className="rounded-2xl bg-white p-4 shadow-card">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">月度預算</span>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    overBudget ? "text-rose-500" : "text-slate-500"
                  }`}
                >
                  {overBudget ? `已超支 ${fmtMoney(expense - budget, settings.currency)}` : `剩餘 ${fmtMoney(budget - expense, settings.currency)}`}
                </span>
              </div>
              <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all ${
                    overBudget ? "bg-rose-500" : budgetPct > 80 ? "bg-amber-400" : "bg-brand-500"
                  }`}
                  style={{ width: `${Math.min(budgetPct, 100)}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] text-slate-400 tabular-nums">
                {fmtMoney(expense, settings.currency)} / {fmtMoney(budget, settings.currency)}
              </div>
            </div>
          ) : null}

          {monthTxs.length === 0 ? (
            <EmptyState
              icon="🧾"
              title="這個月份還沒有紀錄"
              subtitle="記下第一筆收支, Ledger 就會幫你盤點每月花銷。"
              actionLabel="記第一筆"
              actionHref="/add"
            />
          ) : (
            <Card
              title="最近紀錄"
              action={
                <Link href="/history" className="text-xs font-medium text-brand-600">
                  查看全部 →
                </Link>
              }
            >
              <TransactionList txs={recent} currency={settings.currency} dense />
            </Card>
          )}
        </div>

        {/* Side Stats & Chart */}
        <div className="space-y-4">
          {monthTxs.length > 0 ? (
            <>
              <Card title="支出分布">
                <div className="flex justify-center py-4">
                  <DonutChart 
                    segments={chartData} 
                    total={expense} 
                    currency={settings.currency} 
                    centerLabel="支出" 
                  />
                </div>
              </Card>
              <div className="grid grid-cols-1 gap-3">
                <StatCard label="收入" value={fmtMoney(income, settings.currency)} tone="brand" />
                <StatCard label="支出" value={fmtMoney(expense, settings.currency)} tone="rose" />
                <StatCard
                  label="筆數"
                  value={String(monthTxs.length)}
                  hint={`${monthTxs.filter((t) => t.type === "expense").length} 筆支出`}
                />
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Shell>
      <Dashboard />
    </Shell>
  );
}
