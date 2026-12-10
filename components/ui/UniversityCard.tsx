import Link from "next/link";
import Icon from "./Icon";

export default function UniversityCard({ uni, turkey = "Turkey", sep = ", ", typeLabel, note }: { uni: any; turkey?: string; sep?: string; typeLabel?: string; note?: string }) {
  const location = uni.city ? (<><bdi>{uni.city}</bdi>{sep}{turkey}</>) : null;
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
          <h3 dir="auto" className="text-start text-[16px] font-semibold leading-snug text-ink group-hover:text-accent">{uni.name}</h3>
          {location && (
            <div className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
              <Icon name="pin" className="h-3.5 w-3.5" /> {location}
            </div>
          )}
        </div>
      </div>

      {note && (
        <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-sun-soft px-2 py-1 text-[12px] font-semibold text-brand-900 dark:bg-sun/15 dark:text-sun">
          <Icon name="checkCircle" className="h-3.5 w-3.5" /> {note}
        </div>
      )}
      {uni.about && <p dir="auto" className="text-start mb-5 line-clamp-2 text-[14px] leading-relaxed text-muted">{uni.about}</p>}

      <div className="mt-auto flex items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {typeLabel && <span className="chip bg-sun-soft text-brand-900 dark:bg-sun/15 dark:text-sun">{typeLabel}</span>}
          {(uni.tags ?? []).filter((tag: string) => !["public", "private"].includes(tag.toLowerCase())).slice(0, typeLabel ? 2 : 3).map((tag: string) => (
            <span key={tag} dir="auto" className="chip">{tag}</span>
          ))}
        </div>
        <Icon name="arrowRight" className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
      </div>
    </Link>
  );
}
