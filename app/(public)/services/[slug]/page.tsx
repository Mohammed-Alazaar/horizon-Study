import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { getDict } from "@/lib/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getDict().services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.metaDesc };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getDict();
  const service = t.services.find((s) => s.slug === slug);
  if (!service) notFound();
  const p = t.servicesPage;

  return (
    <>
      <PageHeader eyebrow={p.detailEyebrow} title={service.title} description={service.metaDesc} crumbs={[{ href: "/services", label: t.nav.services }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">{t.common.getFreeConsultation} <Icon name="arrowRight" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          <a href={`tel:${site.phones[0].tel}`} className="btn-outline"><Icon name="phone" className="h-4 w-4" /> <span dir="ltr">{site.phones[0].display}</span></a>
        </div>
      </PageHeader>

      <section className="section">
        <div className="container-site grid grid-cols-1 gap-14 lg:grid-cols-[1fr_320px]">
          <article className="rich max-w-3xl" dangerouslySetInnerHTML={{ __html: service.content }} />

          <aside className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <div className="card p-6">
              <div className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{p.otherServices}</div>
              <ul className="flex flex-col gap-1">
                {t.services.filter((s) => s.slug !== slug).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink hover:bg-subtle hover:text-accent">
                      <Icon name={s.icon} className="h-5 w-5 text-accent" /> {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-brand-950 p-6 text-white">
              <div className="mb-1 text-[17px] font-semibold">{p.talkTitle}</div>
              <p className="mb-5 text-[14px] leading-relaxed text-white/65">{p.talkDesc}</p>
              <ul className="mb-5 flex flex-col gap-2.5 text-[14px] text-white/80">
                {site.phones.map((ph) => (
                  <li key={ph.tel}><a href={`tel:${ph.tel}`} className="flex items-center gap-2 hover:text-white"><Icon name="phone" className="h-4 w-4 text-sun" /> <span dir="ltr">{ph.display}</span></a></li>
                ))}
              </ul>
              <Link href="/contact" className="btn-sun w-full">{t.common.contactUs}</Link>
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  );
}
