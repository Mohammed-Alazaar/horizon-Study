import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import UniversityCard from "@/components/ui/UniversityCard";
import UniversityFilters from "@/components/universities/UniversityFilters";
import { getDict } from "@/lib/i18n/server";
import { fmt } from "@/lib/i18n/config";
import { applyFilters, buildOptions, hasActiveFilters, parseFilters, uniType } from "@/lib/universityFilters";

export function generateMetadata(): Metadata {
  const t = getDict().universitiesPage;
  return { title: t.metaTitle, description: t.metaDesc };
}

const PER_PAGE = 18;

async function getUniversities() {
  try {
    await connectDB();
    return JSON.parse(JSON.stringify(await University.find({}).sort({ order: 1 }).lean()));
  } catch {
    return [];
  }
}

type SP = Record<string, string | string[] | undefined>;

function hrefWith(sp: SP, changes: Record<string, string | null>) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (v === undefined) continue;
    (Array.isArray(v) ? v : [v]).forEach((x) => p.append(k, x));
  }
  for (const [k, v] of Object.entries(changes)) {
    p.delete(k);
    if (v !== null) p.set(k, v);
  }
  const qs = p.toString();
  return `/universities${qs ? `?${qs}` : ""}`;
}

export default async function UniversitiesPage({ searchParams }: { searchParams: SP }) {
  const t = getDict();
  const u = t.universitiesPage;
  const universities = await getUniversities();
  const filters = parseFilters(searchParams);
  const options = buildOptions(universities);
  const results = applyFilters(universities, filters);

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const page = Math.min(Math.max(1, parseInt(String(searchParams.page ?? "1"), 10) || 1), totalPages);
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Chips for the active filters, each one removable.
  const degreeLabel = { bachelor: u.bachelorShort, master: u.masterShort, phd: u.phdShort };
  const chips: { label: string; href: string }[] = [];
  const without = (key: string, value: string) => {
    const rest = (Array.isArray(searchParams[key]) ? (searchParams[key] as string[]) : searchParams[key] ? [searchParams[key] as string] : [])
      .flatMap((x) => x.split(","))
      .filter((x) => x !== value);
    const sp: SP = { ...searchParams, [key]: rest.length ? rest : undefined, page: undefined };
    return hrefWith(sp, {});
  };
  if (filters.q) chips.push({ label: `“${filters.q}”`, href: hrefWith({ ...searchParams, page: undefined }, { q: null }) });
  filters.city.forEach((v) => chips.push({ label: v, href: without("city", v) }));
  filters.type.forEach((v) => chips.push({ label: v === "public" ? u.public : u.private, href: without("type", v) }));
  filters.degree.forEach((v) => chips.push({ label: degreeLabel[v], href: without("degree", v) }));
  filters.major.forEach((v) => chips.push({ label: v, href: without("major", v) }));
  filters.lang.forEach((v) => chips.push({ label: v, href: without("lang", v) }));

  const pill = (active: boolean) =>
    `inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-[14px] font-medium transition-colors ${
      active ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-surface text-muted hover:border-brand-300 hover:text-ink"
    }`;

  return (
    <>
      <PageHeader eyebrow={u.eyebrow} title={u.title} description={u.description} />

      <section className="py-12 md:py-16">
        <div className="container-site grid grid-cols-1 items-start gap-8 lg:grid-cols-[290px_1fr]">
          <aside>
            <Suspense>
              <UniversityFilters options={options} />
            </Suspense>
          </aside>

          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[15px] text-muted">
                <span className="font-semibold text-ink">{fmt(u.results, { total: results.length })}</span>
              </p>
            </div>

            {chips.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {chips.map((c) => (
                  <Link key={c.label + c.href} href={c.href} scroll={false} className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 py-1 pe-2 ps-3 text-[13px] font-medium text-brand-700 hover:border-brand-400 dark:border-brand-800 dark:bg-brand-900/40 dark:text-brand-200">
                    {c.label}
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
                  </Link>
                ))}
                <Link href="/universities" scroll={false} className="text-[13px] font-medium text-muted hover:text-accent">{u.clearAll}</Link>
              </div>
            )}

            {shown.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map(({ uni, matching }) => {
                  const type = uniType(uni);
                  return (
                    <UniversityCard
                      key={uni.slug}
                      uni={uni}
                      turkey={t.common.turkey}
                      sep={t.common.listSep}
                      typeLabel={type === "public" ? u.public : type === "private" ? u.private : undefined}
                      note={matching !== null ? fmt(u.matchingPrograms, { n: matching }) : undefined}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="card px-8 py-16 text-center">
                <p className="text-[16px] font-medium text-ink">{u.noResults}</p>
                {hasActiveFilters(filters) && (
                  <Link href="/universities" className="btn-outline mt-5">{u.clearAll}</Link>
                )}
              </div>
            )}

            {totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-1.5">
                <Link href={hrefWith(searchParams, { page: String(page - 1) })} aria-disabled={page === 1} className={`${pill(false)} ${page === 1 ? "pointer-events-none opacity-40" : ""}`}>
                  {u.prev}
                </Link>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <Link key={n} href={hrefWith(searchParams, { page: n === 1 ? null : String(n) })} aria-current={n === page ? "page" : undefined} className={pill(n === page)}>
                    {n}
                  </Link>
                ))}
                <Link href={hrefWith(searchParams, { page: String(page + 1) })} aria-disabled={page === totalPages} className={`${pill(false)} ${page === totalPages ? "pointer-events-none opacity-40" : ""}`}>
                  {u.next}
                </Link>
              </nav>
            )}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
