import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import Icon from "@/components/ui/Icon";
import { site, services } from "@/lib/site";

const serviceData: Record<string, { title: string; icon: string; desc: string; content: string }> = {
  "certified-translation": {
    title: "Certified Translation",
    icon: "translate",
    desc: "Sworn and certified translation services accepted by all official institutions in Turkey.",
    content: `<h2>What is a Certified Translation?</h2>
<p>A certified translation is a translation accompanied by a signed statement from the translator attesting to the accuracy and completeness of the translation. In Turkey, this is known as a <strong>sworn translation</strong> (yeminli tercüme).</p>
<h2>What Documents Can We Translate?</h2>
<ul>
<li>Academic diplomas, transcripts, and certificates</li>
<li>Birth, death, and marriage certificates</li>
<li>National identity documents and passports</li>
<li>Legal contracts and agreements</li>
<li>Court orders and legal judgments</li>
<li>Medical records and reports</li>
</ul>
<h2>Why Choose Horizon Group?</h2>
<p>Our translators are certified by Turkish notaries and officially registered as sworn translators. Every translation we deliver is accepted by universities, government offices, notaries, and courts across Turkey.</p>`,
  },
  "university-admissions": {
    title: "University Admissions",
    icon: "graduation",
    desc: "Full application support to Ankara's leading private universities.",
    content: `<h2>How We Help</h2>
<p>Navigating university admissions in Turkey as an international student can be complex. Our team handles the entire process — from choosing the right program to receiving your acceptance letter.</p>
<h2>Our Process</h2>
<ul>
<li><strong>Free Consultation:</strong> We assess your documents and recommend the best universities for your profile.</li>
<li><strong>Application Preparation:</strong> We complete and review your application forms.</li>
<li><strong>Document Submission:</strong> We submit certified copies of all required documents.</li>
<li><strong>Follow-Up:</strong> We liaise with university admissions offices on your behalf.</li>
<li><strong>Acceptance:</strong> We guide you through enrollment and registration.</li>
</ul>
<h2>Partner Universities</h2>
<p>We have official partnerships with OSTİM Technical University, Lokman Hekim University, Ankara Medipol University, TED University, and Atılım University.</p>`,
  },
  "document-legalization": {
    title: "Document Legalization",
    icon: "stamp",
    desc: "Ministry of Foreign Affairs and embassy legalization for all official documents.",
    content: `<h2>What is Document Legalization?</h2>
<p>Document legalization is the process of authenticating official documents so they are recognized as valid in Turkey or abroad. This includes apostille certification and embassy/consulate attestation.</p>
<h2>Services We Provide</h2>
<ul>
<li>Turkish Ministry of Foreign Affairs legalization</li>
<li>Embassy and consulate attestation for all countries</li>
<li>Apostille certification (Hague Convention)</li>
<li>Notarial authentication</li>
<li>End-to-end document tracking and delivery</li>
</ul>
<h2>Processing Time</h2>
<p>Standard processing takes 3–5 business days. Express service is available for urgent cases. Contact us for more details.</p>`,
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceData[slug];
  if (!service) return {};
  return { title: service.title, description: service.desc };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceData[slug];
  if (!service) notFound();

  return (
    <>
      <PageHeader eyebrow="Service" title={service.title} description={service.desc} crumbs={[{ href: "/services", label: "Services" }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Get Free Consultation <Icon name="arrowRight" className="h-4 w-4" /></Link>
          <a href={`tel:${site.phones[0].tel}`} className="btn-outline"><Icon name="phone" className="h-4 w-4" /> {site.phones[0].display}</a>
        </div>
      </PageHeader>

      <section className="section">
        <div className="container-site grid grid-cols-1 gap-14 lg:grid-cols-[1fr_320px]">
          <article className="rich max-w-3xl" dangerouslySetInnerHTML={{ __html: service.content }} />

          <aside className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <div className="card p-6">
              <div className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Other services</div>
              <ul className="flex flex-col gap-1">
                {services.filter((s) => s.slug !== slug).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink hover:bg-subtle hover:text-accent">
                      <Icon name={s.icon} className="h-5 w-5 text-accent" /> {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-brand-950 p-6 text-white">
              <div className="mb-1 text-[17px] font-semibold">Talk to an expert</div>
              <p className="mb-5 text-[14px] leading-relaxed text-white/65">Free consultation in person at our Çankaya office or by phone.</p>
              <ul className="mb-5 flex flex-col gap-2.5 text-[14px] text-white/80">
                {site.phones.map((p) => (
                  <li key={p.tel}><a href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-white"><Icon name="phone" className="h-4 w-4 text-sun" /> {p.display}</a></li>
                ))}
              </ul>
              <Link href="/contact" className="btn-sun w-full">Contact us</Link>
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  );
}

export function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}
