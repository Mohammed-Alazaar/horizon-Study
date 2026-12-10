import type { Metadata } from "next";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Horizon Group — Ankara's trusted partner for study services and document legalization.",
};

const stats = [
  { num: "500+", label: "Students enrolled" },
  { num: "10+", label: "Years of experience" },
  { num: "5", label: "Partner universities" },
  { num: "All", label: "Languages" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Who we are"
        description="Horizon Group is Ankara's leading provider of certified translation, university admissions guidance, and document legalization services."
      />

      <section className="section">
        <div className="container-site grid grid-cols-1 items-start gap-14 md:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <div className="eyebrow mb-4">Our story</div>
            <h2 className="h-section mb-6">Bridging international students and Turkish higher education</h2>
            <div className="flex flex-col gap-5 text-[17px] leading-[1.8] text-muted">
              <p>
                Founded in Ankara with a mission to bridge the gap between international students and Turkish higher education, Horizon Group has grown into a trusted name for students from across the Arab world and beyond.
              </p>
              <p>
                We understand the challenges of studying abroad — the paperwork, the language barriers, the unfamiliar systems. Our team of certified translators, admissions specialists, and document experts handles all of it, so you can focus on your studies.
              </p>
              <p>
                With over 10 years of experience and 500+ students successfully enrolled, we&apos;ve built direct partnerships with 5 of Ankara&apos;s leading private universities.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {stats.map((s) => (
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
            <div className="eyebrow mb-4">Our location</div>
            <h2 className="h-section mb-4">Visit us in central Ankara</h2>
            <p className="lead">Book a free consultation in person at our office or by phone — no commitment required.</p>
          </div>
          <div className="card divide-y divide-line">
            <ContactRow icon="pin" label="Address" value={site.address} href={site.mapsUrl} external />
            {site.phones.map((p, i) => (
              <ContactRow key={p.tel} icon="phone" label={`Phone ${i + 1}`} value={p.display} href={`tel:${p.tel}`} />
            ))}
            <ContactRow icon="globe" label="Website" value={site.website.display} href={site.website.href} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function ContactRow({ icon, label, value, href, external }: { icon: string; label: string; value: string; href: string; external?: boolean }) {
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
        <span className="block text-[15px] font-medium text-ink">{value}</span>
      </span>
    </a>
  );
}
