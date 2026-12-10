"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Icon from "@/components/ui/Icon";
import LogoutButton from "./LogoutButton";

const nav = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/universities", label: "Universities", icon: "graduation" },
  { href: "/admin/blog", label: "Blog Posts", icon: "book" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  // The login page renders on its own, without the sidebar.
  if (pathname === "/admin/login") return <div dir="ltr" lang="en" className="admin-ltr">{children}</div>;

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-[72px] items-center gap-3 border-b border-line px-5">
        <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-auto object-contain" />
        <div className="leading-none">
          <div className="font-display text-[16px] font-bold text-ink">Horizon Group</div>
          <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Admin</div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors ${
              isActive(item.href) ? "bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-200" : "text-muted hover:bg-subtle hover:text-ink"
            }`}
          >
            <Icon name={item.icon} className="h-[18px] w-[18px]" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-line p-3">
        <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium text-muted hover:bg-subtle hover:text-ink">
          <Icon name="external" className="h-[18px] w-[18px]" /> View site
        </Link>
        <LogoutButton />
      </div>
    </div>
  );

  return (
    <div dir="ltr" lang="en" className="admin-ltr flex min-h-screen bg-subtle">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-surface lg:block">{sidebar}</aside>

      {/* Mobile sidebar */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-brand-950/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-surface shadow-lift">{sidebar}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-line bg-surface px-4 lg:hidden">
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-md p-1.5 text-ink">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
          <span className="font-display text-[15px] font-bold text-ink">Horizon Admin</span>
        </div>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
