import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import sanitizeHtml from "sanitize-html";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import Icon from "@/components/ui/Icon";
import { getDict, getLocale } from "@/lib/i18n/server";

async function getPost(slug: string) {
  try {
    await connectDB();
    return await BlogPost.findOne({ slug, published: true }).lean();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post: any = await getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post: any = await getPost(slug);
  if (!post) notFound();

  const locale = getLocale();
  const t = getDict(locale);
  const safeContent = sanitizeHtml(post.content ?? "", {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["h1", "h2", "h3", "img"]),
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, img: ["src", "alt", "class"] },
  });

  return (
    <>
      <section className="border-b border-line bg-subtle">
        <div className="container-site max-w-3xl py-14 md:py-20">
          <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-[14px] font-medium text-muted hover:text-accent">
            <Icon name="arrowLeft" className="h-4 w-4 rtl:-scale-x-100" /> {t.blog.back}
          </Link>
          {post.category && <div className="eyebrow mb-4 block">{post.category}</div>}
          <h1 className="font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.12] tracking-[-0.025em] text-ink text-balance">
            {post.title}
          </h1>
          {post.excerpt && <p className="lead mt-5">{post.excerpt}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-muted">
            <span className="font-medium text-ink">{post.author}</span>
            <span className="inline-flex items-center gap-1.5"><Icon name="calendar" className="h-4 w-4" />
              {new Date(post.createdAt).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="h-4 w-4" /> {post.readTime} {t.common.minRead}</span>
          </div>
        </div>
      </section>

      {post.coverUrl && (
        <div className="container-site max-w-4xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.coverUrl} alt={post.title} className="mt-10 aspect-[16/8] w-full rounded-xl border border-line object-cover" />
        </div>
      )}

      <section className="py-14 md:py-16">
        <div className="container-site max-w-3xl">
          <article className="rich" dangerouslySetInnerHTML={{ __html: safeContent }} />
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-xl border border-line bg-subtle p-7 sm:flex-row sm:items-center">
            <div>
              <div className="text-[17px] font-semibold text-ink">{t.blog.ctaTitle}</div>
              <div className="text-[15px] text-muted">{t.blog.ctaDesc}</div>
            </div>
            <Link href="/contact" className="btn-primary whitespace-nowrap">{t.common.freeConsultation}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
