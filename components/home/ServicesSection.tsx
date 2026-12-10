import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { getDict } from "@/lib/i18n/server";

export default function ServicesSection() {
  const t = getDict();
  return (
    <section className="section bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.servicesSection.eyebrow}
          title={t.servicesSection.title}
          description={t.servicesSection.description}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card card-hover group flex flex-col p-8">
              <div className="mb-8 flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-[14px] font-semibold text-muted/60">0{i + 1}</span>
              </div>
              <h3 className="mb-3 font-display text-[21px] font-bold tracking-[-0.01em] text-ink">{s.title}</h3>
              <p className="mb-8 text-[15px] leading-[1.7] text-muted">{s.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent">
                {t.common.learnMore}
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
