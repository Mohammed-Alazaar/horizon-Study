import { connectDB } from "@/lib/mongodb";
import BlogPost from "@/models/BlogPost";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";

const fallbackPosts = [
  { title: "How to Legalize Your Documents Through the Turkish Ministry of Foreign Affairs", slug: "how-to-legalize-documents-turkey", excerpt: "A step-by-step guide to getting your certificates officially legalized in Ankara, including apostille certification.", category: "Document Legalization", readTime: 5 },
  { title: "Top Private Universities in Ankara for International Students in 2025", slug: "private-universities-ankara-guide", excerpt: "Compare programs, tuition fees, and language options at Ankara's leading private universities.", category: "University Admissions", readTime: 7 },
  { title: "What Is a Certified Translation and Why Do You Need One in Turkey?", slug: "certified-translation-turkey", excerpt: "Everything you need to know about sworn and certified translations accepted by Turkish authorities.", category: "Translation Tips", readTime: 4 },
];

async function getPosts() {
  try {
    await connectDB();
    const posts = await BlogPost.find({ published: true }).sort({ createdAt: -1 }).limit(3).lean();
    return posts.length ? posts : fallbackPosts;
  } catch {
    return fallbackPosts;
  }
}

export default async function BlogSection() {
  const posts = await getPosts();

  return (
    <section className="section border-t border-line bg-subtle">
      <div className="container-site">
        <SectionHeading
          eyebrow="Latest articles"
          title="From our blog"
          description="Tips, guides, and news about studying and living in Turkey."
          action={{ href: "/blog", label: "View all posts" }}
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post: any) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
