import Link from "next/link";
import type { ReactNode } from "react";

export function EmptyState({
  icon,
  title,
  subtitle,
  actionLabel,
  actionHref,
}: {
  icon: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-10 text-center shadow-card">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-3xl">
        {icon}
      </div>
      <div className="mt-4 text-[15px] font-semibold text-slate-800">{title}</div>
      <p className="mt-1 max-w-[16rem] text-[13px] leading-relaxed text-slate-400">
        {subtitle}
      </p>
      <Link
        href={actionHref}
        className="mt-5 rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-600 active:scale-95"
      >
        {actionLabel}
      </Link>
    </div>
  );
}

export function Card({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-slate-800">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
