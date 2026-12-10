import Link from "next/link";
import Icon from "./Icon";

export default function BlogCard({ post, minRead = "min read" }: { post: any; minRead?: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-subtle">
        {post.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.coverUrl} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-brand-50 dark:bg-brand-900/40">
            <Icon name="book" className="h-10 w-10 text-brand-300 dark:text-brand-700" strokeWidth={1.25} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.category && (
          <span className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">{post.category}</span>
        )}
        <h3 className="mb-2.5 text-[17px] font-semibold leading-snug text-ink group-hover:text-accent">{post.title}</h3>
        <p className="mb-5 line-clamp-3 text-[14px] leading-relaxed text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-2 text-[13px] text-muted">
          <span>{post.author ?? "Horizon Group"}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1"><Icon name="clock" className="h-3.5 w-3.5" /> {post.readTime} {minRead}</span>
        </div>
      </div>
    </Link>
  );
}
