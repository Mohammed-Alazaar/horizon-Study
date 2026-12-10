import { getDict } from "@/lib/i18n/server";
import Icon from "@/components/ui/Icon";


export default function WhyUsSection() {
  const t = getDict().whyUs;
  return (
    <section className="section bg-surface">
      <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div>
          <div className="eyebrow mb-4">{t.eyebrow}</div>
          <h2 className="h-section text-balance">{t.title}</h2>
          <p className="lead mt-5">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {t.reasons.map((r) => (
            <div key={r.title} className="bg-surface p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display text-[40px] font-extrabold leading-none tracking-[-0.03em] text-accent">{r.num}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sun-soft text-brand-900 dark:bg-sun/15 dark:text-sun">
                  <Icon name={r.icon} className="h-5 w-5" />
                </span>
              </div>
              <div className="mb-1.5 text-[16px] font-semibold text-ink">{r.title}</div>
              <div className="text-[14px] leading-relaxed text-muted">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
