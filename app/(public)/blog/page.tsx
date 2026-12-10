import type { Metadata } from "next";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import PageHeader from "@/components/ui/PageHeader";
import BlogCard from "@/components/ui/BlogCard";
import Icon from "@/components/ui/Icon";
import { getDict } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const t = getDict().blog;
  return { title: t.metaTitle, description: t.metaDesc };
}

async function getPosts() {
  try {
    await connectDB();
    return await BlogPost.find({ published: true }).sort({ createdAt: -1 }).lean();
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();
  const t = getDict();

  return (
    <>
      <PageHeader eyebrow={t.blog.eyebrow} title={t.blog.title} description={t.blog.description} />

      <section className="section">
        <div className="container-site">
          {posts.length === 0 ? (
            <div className="card mx-auto max-w-md px-8 py-16 text-center">
              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-accent dark:bg-brand-900/50">
                <Icon name="book" className="h-6 w-6" />
              </span>
              <p className="text-[17px] font-semibold text-ink">{t.blog.emptyTitle}</p>
              <p className="mt-1 text-[15px] text-muted">{t.blog.emptyDesc}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post: any) => (
                <BlogCard key={post.slug} post={post} minRead={t.common.minRead} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
