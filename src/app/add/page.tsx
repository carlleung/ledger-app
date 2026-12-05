"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { categoriesFor, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/categories";
import { todayStr } from "@/lib/format";
import { useStore } from "@/lib/store";
import { currencySymbol, type TxType } from "@/lib/types";

function AddForm() {
  const { ready, txs, settings, editingId, add, update, remove, startEdit } = useStore();
  const router = useRouter();

  const editing = useMemo(
    () => (editingId ? (txs.find((t) => t.id === editingId) ?? null) : null),
    [editingId, txs]
  );

  const [type, setType] = useState<TxType>("expense");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState(
    EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1].id
  );
  const [date, setDate] = useState(todayStr());
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editing) {
      setType(editing.type);
      setAmount(String(editing.amount));
      setCategoryId(editing.categoryId);
      setDate(editing.date);
      setNote(editing.note);
    } else {
      setType("expense");
      setAmount("");
      setCategoryId(EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1].id);
      setDate(todayStr());
      setNote("");
    }
    setError(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingId]);

  if (!ready) {
    return <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />;
  }

  const cats = categoriesFor(type);
  const defaultCatId =
    type === "expense"
      ? EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1].id
      : INCOME_CATEGORIES[INCOME_CATEGORIES.length - 1].id;

  function switchType(next: TxType) {
    setType(next);
    if (!categoriesFor(next).some((c) => c.id === categoryId)) {
      setCategoryId(
        next === "expense"
          ? EXPENSE_CATEGORIES[0].id
          : INCOME_CATEGORIES[0].id
      );
    }
  }

  function submit() {
    const value = parseFloat(amount.replace(/[^0-9.]/g, ""));
    if (!isFinite(value) || value <= 0) {
      setError("請輸入大於 0 的金額");
      return;
    }
    if (!date) {
      setError("請選擇日期");
      return;
    }
    const payload = {
      type,
      amount: Math.round(value * 100) / 100,
      categoryId,
      note: note.trim(),
      date,
    };
    if (editing) {
      update({ ...editing, ...payload });
      startEdit(null);
    } else {
      add(payload);
    }
    router.push("/");
  }

  function deleteEditing() {
    if (editing) {
      remove(editing.id);
      startEdit(null);
      router.push("/history");
    }
  }

  const symbol = currencySymbol(settings.currency);

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-slate-900">
        {editing ? "編輯紀錄" : "記一筆"}
      </h1>

      <div className="rounded-2xl bg-white p-4 shadow-card">
        {/* Type toggle */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => switchType("expense")}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              type === "expense"
                ? "bg-white text-rose-500 shadow-card"
                : "text-slate-400"
            }`}
          >
            支出
          </button>
          <button
            type="button"
            onClick={() => switchType("income")}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              type === "income" ? "bg-white text-brand-600 shadow-card" : "text-slate-400"
            }`}
          >
            收入
          </button>
        </div>

        {/* Amount */}
        <div className="mt-5 flex items-center justify-center gap-1">
          <span className="text-2xl font-semibold text-slate-400">{symbol}</span>
          <input
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (error) setError(null);
            }}
            inputMode="decimal"
            placeholder="0.00"
            className="w-44 border-0 bg-transparent text-center text-4xl font-bold tabular-nums text-slate-900 placeholder:text-slate-200 focus:outline-none"
            autoFocus={!editing}
          />
        </div>
        {error ? <p className="text-center text-xs font-medium text-rose-500">{error}</p> : null}

        {/* Categories */}
        <div className="mt-5">
          <div className="mb-2 text-xs font-medium text-slate-400">類別</div>
          <div className="grid grid-cols-4 gap-2">
            {cats.map((c) => {
              const active = c.id === categoryId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategoryId(c.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-2.5 text-xs font-medium transition ${
                    active
                      ? "text-slate-900"
                      : "border-slate-200 text-slate-500 hover:border-slate-300"
                  }`}
                  style={
                    active
                      ? { backgroundColor: `${c.color}1a`, borderColor: c.color }
                      : undefined
                  }
                >
                  <span className="text-xl">{c.icon}</span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date + note */}
        <div className="mt-5 grid gap-3">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-400">日期</span>
            <input
              type="date"
              value={date}
              max={todayStr()}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:border-brand-400 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-slate-400">筆記(選填)</span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={60}
              placeholder="例:午餐、巴士、電影…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-300 focus:border-brand-400 focus:outline-none"
            />
          </label>
        </div>

        {/* Actions */}
        <button
          type="button"
          onClick={submit}
          className="mt-6 w-full rounded-xl bg-brand-500 py-3.5 text-[15px] font-semibold text-white shadow-card transition hover:bg-brand-600 active:scale-[0.99]"
        >
          {editing ? "儲存變更" : "記下這筆"}
        </button>
        {editing ? (
          <button
            type="button"
            onClick={deleteEditing}
            className="mt-2 w-full rounded-xl border border-rose-200 py-3 text-sm font-semibold text-rose-500 transition hover:bg-rose-50"
          >
            刪除這筆
          </button>
        ) : null}
        <p className="mt-3 text-center text-[11px] text-slate-300">
          資料只儲存在你的瀏覽器 (localStorage)
        </p>
      </div>
    </div>
  );
}

export default function AddPage() {
  return (
    <Shell>
      <AddForm />
    </Shell>
  );
}
