import type { Metadata } from "next";
import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import CTASection from "@/components/home/CTASection";
import PageHeader from "@/components/ui/PageHeader";
import UniversityCard from "@/components/ui/UniversityCard";

export const metadata: Metadata = {
  title: "Partner Universities",
  description: "Apply to leading private universities across Turkey with Horizon Group's expert admission guidance.",
};

const PER_PAGE = 20;

const fallback = [
  { name: "OSTİM Technical University", shortName: "OSTİM Teknik", slug: "ostim-teknik", tags: ["Engineering", "Technology", "Bachelor's"], city: "Ankara", about: "A technology-focused university in the heart of Ankara's industrial district." },
  { name: "Lokman Hekim University", shortName: "Lokman Hekim", slug: "lokman-hekim", tags: ["Medicine", "Health Sciences", "Bachelor's"], city: "Ankara", about: "A leading health sciences university offering medical and pharmacy programs." },
  { name: "Ankara Medipol University", shortName: "Ankara Medipol", slug: "ankara-medipol", tags: ["Medicine", "Dentistry", "Bachelor's"], city: "Ankara", about: "Part of the prestigious Medipol Group offering medical and health programs." },
  { name: "TED University", shortName: "TED University", slug: "ted", tags: ["Business", "Architecture", "Law"], city: "Ankara", about: "A research university backed by the Turkish Education Association." },
  { name: "Atılım University", shortName: "Atılım University", slug: "atilim", tags: ["Engineering", "Business", "Bachelor's"], city: "Ankara", about: "A comprehensive private university with strong engineering and business faculties." },
];

async function getUniversities() {
  try {
    await connectDB();
    const unis = await University.find({}).sort({ order: 1 }).lean();
    return unis.length ? unis : fallback;
  } catch {
    return fallback;
  }
}

function buildHref(page: number, city: string) {
  const params = new URLSearchParams();
  if (city !== "All") params.set("city", city);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return `/universities${qs ? `?${qs}` : ""}`;
}

export default async function UniversitiesPage({
  searchParams,
}: {
  searchParams: { city?: string; page?: string };
}) {
  const universities = await getUniversities();

  const cities = Array.from(
    new Set(universities.map((u: any) => u.city).filter(Boolean))
  ).sort() as string[];

  const activeCity = searchParams.city ?? "All";
  const currentPage = Math.max(1, parseInt(searchParams.page ?? "1", 10));

  const filtered =
    activeCity === "All"
      ? universities
      : universities.filter((u: any) => u.city === activeCity);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));
  const paginated = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  // Build a compact page number list: always show first, last, current ±1, with ellipsis
  function pageNumbers(): (number | "…")[] {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const set = new Set([1, totalPages, safePage - 1, safePage, safePage + 1].filter((n) => n >= 1 && n <= totalPages));
    const sorted = Array.from(set).sort((a, b) => a - b);
    const result: (number | "…")[] = [];
    for (let i = 0; i < sorted.length; i++) {
      if (i > 0 && sorted[i] - sorted[i - 1] > 1) result.push("…");
      result.push(sorted[i]);
    }
    return result;
  }

  const pill = (active: boolean) =>
    `inline-flex items-center rounded-lg border px-4 py-2 text-[14px] font-medium transition-colors ${
      active
        ? "border-brand-600 bg-brand-600 text-white"
        : "border-line bg-surface text-muted hover:border-brand-300 hover:text-ink"
    }`;

  return (
    <>
      <PageHeader
        eyebrow="Partner universities"
        title="Universities across Turkey"
        description="We work directly with leading private universities across Turkey to help you secure admission with special offers."
      />

      <section className="section">
        <div className="container-site">
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-line pb-6 md:flex-row md:items-center">
            {cities.length > 1 ? (
              <div className="flex flex-wrap gap-2">
                {["All", ...cities].map((city) => (
                  <Link key={city} href={buildHref(1, city)} className={pill(activeCity === city)}>
                    {city === "All" ? "All cities" : city}
                  </Link>
                ))}
              </div>
            ) : <span />}
            {filtered.length > 0 && (
              <p className="text-[14px] text-muted">
                Showing <span className="font-semibold text-ink">{(safePage - 1) * PER_PAGE + 1}–{Math.min(safePage * PER_PAGE, filtered.length)}</span> of{" "}
                <span className="font-semibold text-ink">{filtered.length}</span> universities
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((uni: any) => (
              <UniversityCard key={uni.slug} uni={uni} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-muted">No universities found in {activeCity}.</div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex flex-wrap items-center justify-center gap-1.5">
              <Link
                href={buildHref(safePage - 1, activeCity)}
                aria-disabled={safePage === 1}
                className={`${pill(false)} ${safePage === 1 ? "pointer-events-none opacity-40" : ""}`}
              >
                ← Prev
              </Link>
              {pageNumbers().map((item, i) =>
                item === "…" ? (
                  <span key={`ellipsis-${i}`} className="select-none px-2 text-[14px] text-muted">…</span>
                ) : (
                  <Link
                    key={item}
                    href={buildHref(item, activeCity)}
                    aria-current={item === safePage ? "page" : undefined}
                    className={`${pill(item === safePage)} h-10 w-10 justify-center px-0`}
                  >
                    {item}
                  </Link>
                )
              )}
              <Link
                href={buildHref(safePage + 1, activeCity)}
                aria-disabled={safePage === totalPages}
                className={`${pill(false)} ${safePage === totalPages ? "pointer-events-none opacity-40" : ""}`}
              >
                Next →
              </Link>
            </nav>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
