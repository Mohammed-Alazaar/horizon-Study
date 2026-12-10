import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";
import { getDict } from "@/lib/i18n/server";


async function getPosts(fallbackPosts: unknown[]) {
  try {
    await connectDB();
    const posts = await BlogPost.find({ published: true }).sort({ createdAt: -1 }).limit(3).lean();
    return posts.length ? posts : fallbackPosts;
  } catch {
    return fallbackPosts;
  }
}

export default async function BlogSection() {
  const t = getDict();
  const posts = await getPosts(t.blogSection.fallback);

  return (
    <section className="section border-t border-line bg-subtle">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.blogSection.eyebrow}
          title={t.blogSection.title}
          description={t.blogSection.description}
          action={{ href: "/blog", label: t.blogSection.viewAll }}
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post: any) => (
            <BlogCard key={post.slug} post={post} minRead={t.common.minRead} />
          ))}
        </div>
      </div>
    </section>
  );
}
