import Link from "next/link";
import PageHeader from "./PageHeader";
import { getDict } from "@/lib/i18n/server";

export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const t = getDict();
  const doc = t.legal[kind];
  const other = kind === "privacy" ? { href: "/terms", label: t.footer.terms } : { href: "/privacy", label: t.footer.privacy };

  return (
    <>
      <PageHeader eyebrow={t.legal.eyebrow} title={doc.title} description={doc.subtitle}>
        <p className="mt-4 text-[13px] text-muted">{t.legal.effective}</p>
      </PageHeader>

      <section className="section">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr]">
          <nav aria-label={t.legal.onThisPage} className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
            <div className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{t.legal.onThisPage}</div>
            <ul className="flex flex-col gap-1 border-s border-line">
              {doc.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s${i + 1}`} className="-ms-px block border-s-2 border-transparent py-1.5 ps-4 text-[13px] text-muted hover:border-sun hover:text-ink">
                    {s.title.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-10 text-[17px] leading-[1.8] text-muted">{doc.intro}</p>
            <div className="flex flex-col divide-y divide-line">
              {doc.sections.map((s, i) => (
                <div key={s.title} id={`s${i + 1}`} className="scroll-mt-32 py-8 first:pt-0">
                  <h2 className="mb-3 font-display text-[20px] font-bold text-ink">{s.title}</h2>
                  <p className="whitespace-pre-line text-[15px] leading-[1.8] text-muted">{s.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row">
              <Link href="/contact" className="btn-primary">{t.common.contactUs}</Link>
              <Link href={other.href} className="btn-outline">{other.label}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
