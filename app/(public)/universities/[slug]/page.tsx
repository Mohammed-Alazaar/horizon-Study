import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import type { IDepartment } from "@/models/University";
import CTASection from "@/components/home/CTASection";
import Icon from "@/components/ui/Icon";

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
    description: uni.about || `Study at ${uni.name} in ${uni.city}, Turkey.`,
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

  const facts: { label: string; value: string; href?: string }[] = [
    uni.city && { label: "City", value: uni.city },
    uni.establishedYear && { label: "Established", value: String(uni.establishedYear) },
    uni.localRank && { label: "Local rank", value: String(uni.localRank) },
    uni.teachingLanguages?.length > 0 && { label: "Teaching languages", value: uni.teachingLanguages.join(" · ") },
    uni.website && {
      label: "Website",
      value: uni.website.replace(/^https?:\/\//, "").replace(/\/$/, ""),
      href: uni.website.startsWith("http") ? uni.website : `https://${uni.website}`,
    },
    uni.tags?.length > 0 && { label: "Fields", value: uni.tags.join(", ") },
  ].filter(Boolean);

  const initials = (uni.shortName || uni.name || "").split(/\s+/).slice(0, 2).map((w: string) => w[0]).join("");

  return (
    <>
      {/* Header */}
      <section className="border-b border-line bg-subtle">
        <div className="container-site py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <Link href="/" className="hover:text-accent">Home</Link>
            <span className="text-line">/</span>
            <Link href="/universities" className="hover:text-accent">Universities</Link>
            <span className="text-line">/</span>
            <span className="text-ink">{uni.name}</span>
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
              <h1 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-tight tracking-[-0.025em] text-ink">{uni.name}</h1>
              {uni.shortName && uni.shortName !== uni.name && <p className="mt-1 text-[16px] text-muted">{uni.shortName}</p>}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Apply — Free Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      {facts.length > 0 && (
        <section className="border-b border-line bg-surface">
          <div className="container-site">
            <dl className="grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
              {facts.map((f) => (
                <div key={f.label} className="py-6 lg:px-5 lg:first:pl-0">
                  <dt className="mb-1 text-[12px] font-medium uppercase tracking-[0.1em] text-muted">{f.label}</dt>
                  <dd className="text-[15px] font-semibold text-ink">
                    {f.href ? (
                      <a href={f.href} target="_blank" rel="noopener noreferrer" className="break-all text-accent hover:underline">{f.value}</a>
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
            <h2 className="mb-4 font-display text-2xl font-bold tracking-[-0.01em] text-ink">About the university</h2>
            <p className="text-[17px] leading-[1.8] text-muted">{uni.about}</p>
          </div>
        </section>
      )}

      {/* Department tables */}
      {hasAnyTable && (
        <section className="border-t border-line bg-subtle py-14">
          <div className="container-site flex max-w-5xl flex-col gap-12">
            {hasBachelor && <DeptTable title="Bachelor's programs" icon="graduation" rows={uni.bachelorDepartments} />}
            {hasMaster && <DeptTable title="Master's programs" icon="book" rows={uni.masterDepartments} />}
            {hasPhd && <DeptTable title="PhD programs" icon="file" rows={uni.phdDepartments} />}
          </div>
        </section>
      )}

      <section className="border-t border-line py-10">
        <div className="container-site flex max-w-5xl flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Apply Now — Free Consultation</Link>
          <Link href="/universities" className="btn-outline"><Icon name="arrowLeft" className="h-4 w-4" /> All universities</Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function DeptTable({ title, icon, rows }: { title: string; icon: string; rows: IDepartment[] }) {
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
              {["Department", "Language", "Tuition fee", "Description"].map((h) => (
                <th key={h} className="px-5 py-3.5 text-left text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">{h}</th>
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
