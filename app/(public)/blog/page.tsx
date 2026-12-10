import type { Metadata } from "next";
import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import PageHeader from "@/components/ui/PageHeader";
import BlogCard from "@/components/ui/BlogCard";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tips, guides, and news about studying and living in Turkey from Horizon Group.",
};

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

  return (
    <>
      <PageHeader eyebrow="Our blog" title="Latest articles" description="Tips, guides, and news about studying and living in Turkey." />

      <section className="section">
        <div className="container-site">
          {posts.length === 0 ? (
            <div className="card mx-auto max-w-md px-8 py-16 text-center">
              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-accent dark:bg-brand-900/50">
                <Icon name="book" className="h-6 w-6" />
              </span>
              <p className="text-[17px] font-semibold text-ink">No articles yet</p>
              <p className="mt-1 text-[15px] text-muted">Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post: any) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
