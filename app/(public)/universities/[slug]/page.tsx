import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import type { IDepartment } from "@/models/University";
import CTASection from "@/components/home/CTASection";
import Icon from "@/components/ui/Icon";
import { getDict } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { uniType } from "@/lib/universityFilters";

async function getUniversity(slug: string) {
  try {
    await connectDB();
    return await University.findOne({ slug }).lean();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const uni: any = await getUniversity(slug);
  if (!uni) return {};
  return {
    title: uni.name,
    description: uni.about || fmt(getDict().universitiesPage.studyAt, { name: uni.name, city: uni.city }),
  };
}

export default async function UniversityDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const uni: any = await getUniversity(slug);
  if (!uni) notFound();

  const hasBachelor = uni.bachelorDepartments?.length > 0;
  const hasMaster   = uni.masterDepartments?.length > 0;
  const hasPhd      = uni.phdDepartments?.length > 0;
  const hasAnyTable = hasBachelor || hasMaster || hasPhd;

  const t = getDict();
  const u = t.universitiesPage;
  const type = uniType(uni);
  const facts: { label: string; value: string; href?: string }[] = [
    uni.city && { label: u.city, value: uni.city },
    type && { label: u.type, value: type === "public" ? u.public : u.private },
    uni.establishedYear && { label: u.established, value: String(uni.establishedYear) },
    uni.localRank && { label: u.rank, value: String(uni.localRank) },
    uni.teachingLanguages?.length > 0 && { label: u.languages, value: uni.teachingLanguages.join(" · ") },
    uni.website && {
      label: t.common.website,
      value: uni.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
      href: uni.website.startsWith("http") ? uni.website : `https://${uni.website}`,
    },
    uni.tags?.filter((x: string) => !["public", "private"].includes(x.toLowerCase())).length > 0 && {
      label: u.fields,
      value: uni.tags.filter((x: string) => !["public", "private"].includes(x.toLowerCase())).join(", "),
    },
  ].filter(Boolean);

  const initials = (uni.shortName || uni.name || "").split(/\s+/).slice(0, 2).map((w: string) => w[0]).join("");

  return (
    <>
      {/* Header */}
      <section className="border-b border-line bg-subtle">
        <div className="container-site py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <Link href="/" className="hover:text-accent">{t.common.home}</Link>
            <span className="text-line">/</span>
            <Link href="/universities" className="hover:text-accent">{t.nav.universities}</Link>
            <span className="text-line">/</span>
            <bdi className="text-ink">{uni.name}</bdi>
          </nav>
          <div className="flex flex-col gap-7 md:flex-row md:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-[#fff] shadow-card">
              {uni.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={uni.logoUrl} alt={uni.name} className="h-full w-full object-contain p-2" />
              ) : (
                <span className="font-display text-2xl font-bold text-brand-600">{initials}</span>
              )}
            </div>
            <div className="flex-1">
              <h1 dir="auto" className="text-start font-display text-[clamp(28px,4vw,44px)] font-bold leading-tight tracking-[-0.025em] text-ink">{uni.name}</h1>
              {uni.shortName && uni.shortName !== uni.name && <p className="mt-1 text-[16px] text-muted">{uni.shortName}</p>}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">{u.apply}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      {facts.length > 0 && (
        <section className="border-b border-line bg-surface">
          <div className="container-site">
            <dl className="grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:rtl:divide-x-reverse">
              {facts.map((f) => (
                <div key={f.label} className="py-6 lg:px-5 lg:first:ps-0">
                  <dt className="mb-1 text-[12px] font-medium uppercase tracking-[0.1em] text-muted">{f.label}</dt>
                  <dd className="text-[15px] font-semibold text-ink">
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noopener noreferrer" className="break-all text-accent hover:underline" dir="ltr">{f.value}</a>
                    ) : f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* About */}
      {uni.about && (
        <section className="py-14">
          <div className="container-site max-w-4xl">
            <h2 className="mb-4 font-display text-2xl font-bold tracking-[-0.01em] text-ink">{u.about}</h2>
            <p dir="auto" className="text-start text-[17px] leading-[1.8] text-muted">{uni.about}</p>
          </div>
        </section>
      )}

      {/* Department tables */}
      {hasAnyTable && (
        <section className="border-t border-line bg-subtle py-14">
          <div className="container-site flex max-w-5xl flex-col gap-12">
            {hasBachelor && <DeptTable title={u.bachelor} icon="graduation" rows={uni.bachelorDepartments} headers={[u.department, u.language, u.tuition, u.descriptionCol]} />}
            {hasMaster && <DeptTable title={u.master} icon="book" rows={uni.masterDepartments} headers={[u.department, u.language, u.tuition, u.descriptionCol]} />}
            {hasPhd && <DeptTable title={u.phd} icon="file" rows={uni.phdDepartments} headers={[u.department, u.language, u.tuition, u.descriptionCol]} />}
          </div>
        </section>
      )}

      <section className="border-t border-line py-10">
        <div className="container-site flex max-w-5xl flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">{u.applyNow}</Link>
          <Link href="/universities" className="btn-outline"><Icon name="arrowLeft" className="h-4 w-4 rtl:-scale-x-100" /> {u.all}</Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function DeptTable({ title, icon, rows, headers }: { title: string; icon: string; rows: IDepartment[]; headers: string[] }) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-3 font-display text-xl font-bold text-ink">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {title}
        <span className="text-[14px] font-medium text-muted">({rows.length})</span>
      </h3>
      <div className="card overflow-x-auto">
        <table className="w-full text-[14px]">
          <thead className="border-b border-line bg-subtle">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-5 py-3.5 text-start text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row, i) => (
              <tr key={i} className="hover:bg-subtle/60">
                <td className="px-5 py-3.5 font-medium text-ink">{row.department}</td>
                <td className="px-5 py-3.5 text-muted">{row.language}</td>
                <td className="whitespace-nowrap px-5 py-3.5 font-medium text-ink">{row.tuitionFee}</td>
                <td className="px-5 py-3.5 text-[13px] leading-relaxed text-muted">{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
