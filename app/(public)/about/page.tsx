import type { Metadata } from "next";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { getDict } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const t = getDict().about;
  return { title: t.metaTitle, description: t.metaDesc };
}

export default function AboutPage() {
  const t = getDict();
  const a = t.about;
  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={a.title} description={a.description} />

      <section className="section">
        <div className="container-site grid grid-cols-1 items-start gap-14 md:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <div className="eyebrow mb-4">{a.storyEyebrow}</div>
            <h2 className="h-section mb-6">{a.storyTitle}</h2>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.8] text-muted">
              {a.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {a.stats.map((s) => (
              <div key={s.label} className="bg-surface p-7">
                <div className="font-display text-[40px] font-extrabold leading-none tracking-[-0.03em] text-accent">{s.num}</div>
                <div className="mt-3 text-[14px] text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-subtle">
        <div className="container-site grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          <div>
            <div className="eyebrow mb-4">{a.locationEyebrow}</div>
            <h2 className="h-section mb-4">{a.locationTitle}</h2>
            <p className="lead">{a.locationDesc}</p>
          </div>
          <div className="card divide-y divide-line">
            <ContactRow icon="pin" label={t.common.address} value={t.common.address_full} href={site.mapsUrl} external />
            {site.phones.map((p, i) => (
              <ContactRow key={p.tel} icon="phone" label={`${t.common.phone} ${i + 1}`} value={p.display} href={`tel:${p.tel}`} ltr />
            ))}
            <ContactRow icon="mail" label={t.common.email} value={site.email} href={`mailto:${site.email}`} ltr />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function ContactRow({ icon, label, value, href, external, ltr }: { icon: string; label: string; value: string; href: string; external?: boolean; ltr?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-subtle"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-muted">{label}</span>
        <span className="block text-[15px] font-medium text-ink" dir={ltr ? "ltr" : undefined}>{value}</span>
      </span>
    </a>
  );
}
