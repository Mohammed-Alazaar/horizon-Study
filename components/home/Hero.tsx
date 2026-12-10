import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { HorizonArc } from "@/components/ui/PageHeader";
import { site, services } from "@/lib/site";

const stats = [
  { num: "500+", label: "Students helped" },
  { num: "10+", label: "Years of experience" },
  { num: "All", label: "Languages translated" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      {/* subtle background: soft blue wash + logo-inspired arcs */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--subtle))_0%,rgb(var(--surface))_70%)]" />
      <HorizonArc className="pointer-events-none absolute -right-56 -top-56 h-[760px] w-[760px] text-brand-100 dark:text-brand-900/60" />

      <div className="container-site relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
        {/* Left */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-muted shadow-card">
            <span className="h-2 w-2 rounded-full bg-sun" />
            Office in {site.addressShort}, Turkey
          </div>

          <h1 className="font-display text-[clamp(38px,5vw,62px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink text-balance">
            Your gateway to{" "}
            <span className="relative whitespace-nowrap text-accent">
              <span className="relative z-10">study &amp; documents</span>
              <span className="absolute inset-x-0 bottom-[0.06em] -z-0 h-[0.28em] rounded-sm bg-sun/70" aria-hidden="true" />
            </span>{" "}
            in Turkey
          </h1>

          <p className="lead mt-6 max-w-[520px] text-[18px]">
            Certified translation, university admissions, and document legalization — all handled by experts in Ankara.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary px-6 py-3.5">
              Get Free Consultation
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <Link href="/services" className="btn-outline px-6 py-3.5">
              Our Services
            </Link>
          </div>

          <dl className="mt-12 grid max-w-[520px] grid-cols-3 divide-x divide-line border-t border-line pt-8">
            {stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? "pr-4" : "px-4"}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[30px] font-bold leading-none tracking-[-0.02em] text-ink">{s.num}</dd>
                <dd className="mt-2 text-[13px] text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: "official office card" */}
        <div className="relative">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">What we handle</span>
              <span className="hidden items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[12px] sm:inline-flex font-medium text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
                <Icon name="shield" className="h-3.5 w-3.5" /> Official & certified
              </span>
            </div>
            <ul className="divide-y divide-line">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-subtle">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-semibold text-ink">{s.title}</span>
                      <span className="block text-[13px] text-muted">{s.short}</span>
                    </span>
                    <Icon name="arrowRight" className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-4 bg-subtle px-6 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sun text-brand-950">
                <Icon name="building" className="h-5 w-5" />
              </span>
              <div className="text-[14px]">
                <div className="font-semibold text-ink">Visit our office</div>
                <div className="text-muted">Meşrutiyet Cad. 10/59, Çankaya – Ankara</div>
                <a href={`tel:${site.phones[0].tel}`} className="mt-1 inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                  <Icon name="phone" className="h-3.5 w-3.5" /> {site.phones[0].display}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
