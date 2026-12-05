import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-2.5 px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-brand-500 text-[15px] font-bold text-white shadow-card">
            記
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-semibold tracking-tight text-slate-900">
              Ledger 記帳
            </div>
            <div className="text-[11px] text-slate-400">記下每一筆,看清每一分</div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 pb-32 pt-4">{children}</main>
      <BottomNav />
    </div>
  );
}
