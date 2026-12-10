import Link from "next/link";
import Image from "next/image";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import Icon from "@/components/ui/Icon";
import { site, services } from "@/lib/site";

const company = [
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

async function getFooterUniversities(): Promise<{ href: string; label: string }[]> {
  try {
    await connectDB();
    const unis = await University.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name slug")
      .lean<{ name: string; slug: string }[]>();
    return unis.map((u) => ({ href: `/universities/${u.slug}`, label: u.name }));
  } catch {
    return [];
  }
}

export default async function Footer() {
  const universities = await getFooterUniversities();

  return (
    <footer className="bg-brand-950 text-white">
      <div className="h-1 bg-sun" />
      <div className="container-site pb-10 pt-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#fff] p-1.5">
                <Image src="/logo.png" alt="" width={40} height={40} className="h-full w-auto object-contain" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-[18px] font-bold">Horizon Group</span>
                <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.16em] text-white/50">{site.tagline}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[320px] text-[14px] leading-relaxed text-white/60">
              Your trusted partner for certified translation, university admissions, and document legalization in Ankara, Turkey.
            </p>

            <ul className="mt-6 flex flex-col gap-3 text-[14px] text-white/75">
              <li className="flex items-start gap-3">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{site.address}</a>
              </li>
              {site.phones.map((p) => (
                <li key={p.tel} className="flex items-center gap-3">
                  <Icon name="phone" className="h-4 w-4 shrink-0 text-sun" />
                  <a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-sun" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
            </ul>
          </div>

          <FooterCol title="Services" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))} />
          {universities.length > 0 ? (
            <FooterCol title="Universities" links={universities} />
          ) : (
            <FooterCol title="Universities" links={[{ href: "/universities", label: "All partner universities" }]} />
          )}
          <FooterCol title="Company" links={company} />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-[13px] text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} Horizon Group Study Services. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <Icon name="shield" className="h-4 w-4" />
            Personal data processed in line with KVKK (Law No. 6698)
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/45">{title}</h4>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[14px] text-white/75 transition-colors hover:text-sun">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
