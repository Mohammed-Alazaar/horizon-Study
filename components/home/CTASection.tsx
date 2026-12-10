import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { getDict } from "@/lib/i18n/server";

export default function CTASection() {
  const t = getDict();
  return (
    <section className="bg-sun">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center md:py-16">
        <div className="max-w-xl">
          <h2 className="font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight tracking-[-0.02em] text-brand-950">
            {t.cta.title}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-brand-950/75">
            {t.cta.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-dark px-6 py-3.5">
            {t.common.bookFreeConsultation}
            <Icon name="arrowRight" className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="btn border border-brand-950/20 bg-white/40 px-6 py-3.5 text-brand-950 hover:bg-white/70"
          >
            <Icon name="phone" className="h-4 w-4" />
            <span dir="ltr">{site.phones[0].display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
