"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

function Icon({ d, filled }: { d: string; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[22px] w-[22px]"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  home: "M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5",
  list: "M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01",
  chart: "M4 20V10M10 20V4M16 20v-8M21 20H3",
  gear: "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.03-1.6-1.9-.6a5.6 5.6 0 0 0-.7-1.7l.9-1.8-1.6-1.6-1.8.9a5.6 5.6 0 0 0-1.7-.7l-.6-1.9H12.4l-.6 1.9a5.6 5.6 0 0 0-1.7.7l-1.8-.9-1.6 1.6.9 1.8a5.6 5.6 0 0 0-.7 1.7l-1.9.6v1.1l1.9.6c.1.6.3 1.2.7 1.7l-.9 1.8 1.6 1.6 1.8-.9c.5.4 1.1.6 1.7.7l.6 1.9h1.1l.6-1.9c.6-.1 1.2-.3 1.7-.7l1.8.9 1.6-1.6-.9-1.8c.4-.5.6-1.1.7-1.7l1.9-.6Z",
};

interface Tab {
  href: string;
  label: string;
  icon: ReactNode;
}

const TABS_LEFT: Tab[] = [
  { href: "/", label: "首頁", icon: <Icon d={ICONS.home} /> },
  { href: "/history", label: "紀錄", icon: <Icon d={ICONS.list} /> },
];

const TABS_RIGHT: Tab[] = [
  { href: "/stats", label: "統計", icon: <Icon d={ICONS.chart} /> },
  { href: "/settings", label: "設定", icon: <Icon d={ICONS.gear} /> },
];

function TabLink({ tab, pathname }: { tab: Tab; pathname: string }) {
  const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
  return (
    <Link
      href={tab.href}
      className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors ${
        active ? "text-brand-600" : "text-slate-400"
      }`}
    >
      {tab.icon}
      {tab.label}
    </Link>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 pb-[max(env(safe-area-inset-bottom),0px)] backdrop-blur">
      <div className="mx-auto grid max-w-2xl grid-cols-5">
        {TABS_LEFT.map((t) => (
          <TabLink key={t.href} tab={t} pathname={pathname} />
        ))}
        <div className="flex justify-center">
          <Link
            href="/add"
            aria-label="記一筆"
            className="relative -top-6 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand-500 text-white shadow-float transition-transform active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </Link>
        </div>
        {TABS_RIGHT.map((t) => (
          <TabLink key={t.href} tab={t} pathname={pathname} />
        ))}
      </div>
    </nav>
  );
}
