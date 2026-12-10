import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import SectionHeading from "@/components/ui/SectionHeading";
import UniversityCard from "@/components/ui/UniversityCard";

const fallbackUniversities = [
  { name: "OSTİM Technical University", shortName: "OSTİM Teknik", slug: "ostim-teknik", tags: ["Engineering", "Technology", "Bachelor's"], location: "Ankara, Turkey" },
  { name: "Lokman Hekim University", shortName: "Lokman Hekim", slug: "lokman-hekim", tags: ["Medicine", "Health Sciences", "Bachelor's"], location: "Ankara, Turkey" },
  { name: "Ankara Medipol University", shortName: "Ankara Medipol", slug: "ankara-medipol", tags: ["Medicine", "Dentistry", "Bachelor's"], location: "Ankara, Turkey" },
  { name: "TED University", shortName: "TED University", slug: "ted", tags: ["Business", "Architecture", "Law"], location: "Ankara, Turkey" },
  { name: "Atılım University", shortName: "Atılım University", slug: "atilim", tags: ["Engineering", "Business", "Bachelor's"], location: "Ankara, Turkey" },
];

async function getUniversities() {
  try {
    await connectDB();
    const unis = await University.find({ featured: true }).sort({ order: 1 }).limit(6).lean();
    return unis.length ? unis : fallbackUniversities;
  } catch {
    return fallbackUniversities;
  }
}

export default async function UniversitiesSection() {
  const universities = await getUniversities();

  return (
    <section className="section border-y border-line bg-subtle">
      <div className="container-site">
        <SectionHeading
          eyebrow="Partner universities"
          title="Universities across Turkey"
          description="We help you apply to leading private universities across Turkey with special offers and discounts."
          action={{ href: "/universities", label: "View all universities" }}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {universities.map((uni: any) => (
            <UniversityCard key={uni.slug} uni={uni} />
          ))}
        </div>
      </div>
    </section>
  );
}
