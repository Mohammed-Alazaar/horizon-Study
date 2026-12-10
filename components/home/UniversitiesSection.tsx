import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import SectionHeading from "@/components/ui/SectionHeading";
import UniversityCard from "@/components/ui/UniversityCard";
import { getDict } from "@/lib/i18n/server";


async function getUniversities() {
  try {
    await connectDB();
    const unis = await University.find({ featured: true }).sort({ order: 1 }).limit(6).lean();
    return unis;
  } catch {
    return [];
  }
}

export default async function UniversitiesSection() {
  const universities = await getUniversities();
  if (universities.length === 0) return null;
  const t = getDict().universitiesSection;

  return (
    <section className="section border-y border-line bg-subtle">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          action={{ href: "/universities", label: t.viewAll }}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {universities.map((uni: any) => (
            <UniversityCard key={uni.slug} uni={uni} turkey={getDict().common.turkey} sep={getDict().common.listSep} />
          ))}
        </div>
      </div>
    </section>
  );
}
