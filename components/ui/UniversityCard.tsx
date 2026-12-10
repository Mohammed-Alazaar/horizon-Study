import Link from "next/link";
import Icon from "./Icon";

export default function UniversityCard({ uni }: { uni: any }) {
  const location = uni.location ?? (uni.city ? `${uni.city}, Turkey` : null);
  const initials = (uni.shortName || uni.name || "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w: string) => w[0])
    .join("");

  return (
    <Link href={`/universities/${uni.slug}`} className="card card-hover group flex h-full flex-col p-6">
      <div className="mb-5 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-[#fff]">
          {uni.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={uni.logoUrl} alt="" className="h-full w-full object-contain p-1.5" />
          ) : (
            <span className="font-display text-[17px] font-bold text-brand-600">{initials}</span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold leading-snug text-ink group-hover:text-accent">{uni.name}</h3>
          {location && (
            <div className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
              <Icon name="pin" className="h-3.5 w-3.5" /> {location}
            </div>
          )}
        </div>
      </div>

      {uni.about && <p className="mb-5 line-clamp-2 text-[14px] leading-relaxed text-muted">{uni.about}</p>}

      <div className="mt-auto flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(uni.tags ?? []).slice(0, 3).map((tag: string) => (
            <span key={tag} className="chip">{tag}</span>
          ))}
        </div>
        <Icon name="arrowRight" className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
    </Link>
  );
}
