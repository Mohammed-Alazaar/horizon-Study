"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "@/lib/i18n/client";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useI18n();
  const navLinks = [
    { href: "/services", label: t.nav.services },
    { href: "/universities", label: t.nav.universities },
    { href: "/blog", label: t.nav.blog },
    { href: "/about", label: t.nav.about },
  ];

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar: verifiable contact details build trust at first glance */}
      <div className="hidden bg-brand-950 text-[13px] text-white/75 md:block">
        <div className="container-site flex h-9 items-center justify-between">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <Icon name="pin" className="h-3.5 w-3.5 text-sun" />
            {t.common.address_full}
          </a>
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="phone" className="h-3.5 w-3.5 text-sun" />
              <span dir="ltr">{site.phones[0].display}</span>
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5 text-sun" />
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <nav className="border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
        <div className="container-site flex h-[72px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label={`Horizon Group – ${t.common.home}`}>
            <Image src="/logo.png" alt="" width={44} height={44} className="h-11 w-auto object-contain" priority />
            <div className="leading-none">
              <div className="font-display text-[18px] font-bold tracking-[-0.01em] text-ink">Horizon Group</div>
              <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{t.common.tagline}</div>
            </div>
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-1 md:flex">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors ${
                      isActive(link.href) ? "text-accent" : "text-muted hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="absolute inset-x-3.5 -bottom-[17px] h-[3px] rounded-t bg-sun" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="mx-2 h-6 w-px bg-line" />
            <LanguageSwitcher />
            <ThemeToggle />
            <Link href="/contact" className="btn-primary ms-2 px-4 py-2.5 text-[14px]">
              {t.common.freeConsultation}
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-1 md:hidden">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              className="rounded-md p-2 text-ink"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={t.common.toggleMenu}
              aria-expanded={mobileOpen}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-line bg-surface md:hidden">
            <div className="container-site flex flex-col py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b border-line py-3.5 text-[16px] font-medium last:border-0 ${
                    isActive(link.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/contact" className="btn-primary mt-3">
                {t.common.freeConsultation}
              </Link>
              <a href={`tel:${site.phones[0].tel}`} className="mt-4 flex items-center gap-2 text-[14px] text-muted">
                <Icon name="phone" className="h-4 w-4 text-accent" /> <span dir="ltr">{site.phones[0].display}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
