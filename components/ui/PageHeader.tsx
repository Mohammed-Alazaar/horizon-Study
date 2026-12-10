import { getDict } from "@/lib/i18n/server";
import Link from "next/link";

export default function PageHeader({
  eyebrow,
  title,
  description,
  crumbs = [],
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  const t = getDict();
  return (
    <section className="relative overflow-hidden border-b border-line bg-subtle">
      <HorizonArc className="pointer-events-none absolute -end-40 -top-40 h-[520px] w-[520px] text-brand-200/60 dark:text-brand-800/40" />
      <div className="container-site relative py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-muted">
          <Link href="/" className="hover:text-accent">{t.common.home}</Link>
          {crumbs.map((c) => (
            <span key={c.href} className="flex items-center gap-2">
              <span className="text-line">/</span>
              <Link href={c.href} className="hover:text-accent">{c.label}</Link>
            </span>
          ))}
          <span className="text-line">/</span>
          <span className="text-ink">{title}</span>
        </nav>
        {eyebrow && <div className="eyebrow mb-4">{eyebrow}</div>}
        <h1 className="max-w-3xl font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.1] tracking-[-0.025em] text-ink text-balance">
          {title}
        </h1>
        {description && <p className="lead mt-5 max-w-2xl">{description}</p>}
        {children}
      </div>
    </section>
  );
}

/** Thin concentric arcs echoing the swirl in the Horizon logo. */
export function HorizonArc({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
      {[190, 160, 130, 100].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth={i === 0 ? 1.5 : 1} />
      ))}
    </svg>
  );
}
