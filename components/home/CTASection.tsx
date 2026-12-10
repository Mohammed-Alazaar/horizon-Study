import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";

export default function CTASection() {
  return (
    <section className="bg-sun">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center md:py-16">
        <div className="max-w-xl">
          <h2 className="font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight tracking-[-0.02em] text-brand-950">
            Ready to start your journey?
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-brand-950/75">
            Visit our office in Çankaya, Ankara or reach us by phone — we&apos;re here to help.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-dark px-6 py-3.5">
            Book Free Consultation
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="btn border border-brand-950/20 bg-white/40 px-6 py-3.5 text-brand-950 hover:bg-white/70"
          >
            <Icon name="phone" className="h-4 w-4" />
            {site.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
