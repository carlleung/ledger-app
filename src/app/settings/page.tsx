"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { useStore } from "@/lib/store";
import { CURRENCIES, type Settings } from "@/lib/types";

function SettingsForm() {
  const { ready, settings, patchSettings } = useStore();
  const [currency, setCurrency] = useState(settings.currency);
  const [budget, setBudget] = useState(settings.budget ?? "");

  const handleSave = () => {
    patchSettings({
      currency,
      budget: budget === "" ? null : Number(budget),
    });
  };

  if (!ready) {
    return <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-lg font-bold text-slate-900">設定</h1>
        <p className="text-sm text-slate-500">管理你的預算與貨幣偏好</p>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">貨幣</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-brand-400 focus:outline-none"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label} ({c.symbol})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">月度預算</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="例如: 10000"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-brand-400 focus:outline-none"
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full rounded-xl bg-brand-500 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 active:scale-[0.99]"
        >
          儲存設定
        </button>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Shell>
      <SettingsForm />
    </Shell>
  );
}