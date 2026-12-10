import Link from "next/link";
import Icon from "./Icon";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  center?: boolean;
}) {
  return (
    <div className={`mb-12 flex flex-wrap items-end justify-between gap-6 ${center ? "flex-col items-center text-center" : ""}`}>
      <div className={center ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        <div className="eyebrow mb-4">{eyebrow}</div>
        <h2 className="h-section text-balance">{title}</h2>
        {description && <p className="lead mt-4">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="btn-outline whitespace-nowrap">
          {action.label}
          <Icon name="arrowRight" className="h-4 w-4 rtl:-scale-x-100" />
        </Link>
      )}
    </div>
  );
}
