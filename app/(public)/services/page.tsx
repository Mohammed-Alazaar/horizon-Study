import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Certified translation, university admissions, and document legalization services in Ankara, Turkey.",
};

const services = [
  {
    icon: "translate",
    title: "Certified Translation",
    slug: "certified-translation",
    desc: "We provide sworn and certified translation services to and from all languages, accepted by official authorities and institutions across Turkey and abroad.",
    details: [
      "Certified (sworn) translations for all official languages",
      "Academic transcripts, diplomas, and certificates",
      "Birth, marriage, and civil status documents",
      "Legal contracts and court documents",
      "Fast turnaround — same-day service available",
    ],
  },
  {
    icon: "graduation",
    title: "University Admissions",
    slug: "university-admissions",
    desc: "We assist students in securing admissions to private universities, including application preparation, document submission, and follow-up until acceptance.",
    details: [
      "Full admission guidance for 5 partner universities",
      "Application form preparation and submission",
      "Document collection and certification",
      "Scholarship and discount negotiation",
      "Follow-up with university admissions offices",
    ],
  },
  {
    icon: "stamp",
    title: "Document Legalization",
    slug: "document-legalization",
    desc: "We manage the legalization of certificates and official documents through the Turkish Ministry of Foreign Affairs and relevant embassies.",
    details: [
      "Ministry of Foreign Affairs legalization",
      "Embassy and consulate attestation",
      "Apostille certification",
      "Notarial services",
      "End-to-end document handling",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Our services"
        description="Everything you need to study in Turkey or legalize your documents, handled by certified professionals in Ankara."
      />

      <section className="section">
        <div className="container-site flex flex-col gap-6">
          {services.map((s, i) => (
            <div key={s.slug} className="card grid grid-cols-1 overflow-hidden md:grid-cols-[1.1fr_1fr]">
              <div className="p-8 md:p-10">
                <div className="mb-7 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-display text-[14px] font-semibold text-muted/60">0{i + 1}</span>
                </div>
                <h2 className="mb-4 font-display text-[28px] font-bold tracking-[-0.02em] text-ink">{s.title}</h2>
                <p className="mb-8 text-[16px] leading-[1.75] text-muted">{s.desc}</p>
                <Link href={`/services/${s.slug}`} className="btn-primary">
                  Learn more <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
              <div className="border-t border-line bg-subtle p-8 md:border-l md:border-t-0 md:p-10">
                <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">What&apos;s included</div>
                <ul className="flex flex-col gap-4">
                  {s.details.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-[15px] text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun text-brand-950">
                        <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
