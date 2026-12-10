import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import BlogPost from "@/models/BlogPost";

async function getStats() {
  try {
    await connectDB();
    const [uniCount, postCount, publishedCount] = await Promise.all([
      University.countDocuments(),
      BlogPost.countDocuments(),
      BlogPost.countDocuments({ published: true }),
    ]);
    return { uniCount, postCount, publishedCount };
  } catch {
    return { uniCount: 0, postCount: 0, publishedCount: 0 };
  }
}

export default async function AdminDashboard() {
  const { uniCount, postCount, publishedCount } = await getStats();

  const stats = [
    { label: "Universities", value: uniCount, icon: "graduation" },
    { label: "Blog posts", value: postCount, icon: "book" },
    { label: "Published posts", value: publishedCount, icon: "checkCircle" },
  ];

  return (
    <div className="mx-auto max-w-6xl p-6 md:p-10">
      <AdminPageHeader title="Dashboard" description="Welcome back, Admin." />

      <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[13px] font-medium text-muted">{s.label}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-accent dark:bg-brand-900/50">
                <Icon name={s.icon} className="h-[18px] w-[18px]" />
              </span>
            </div>
            <div className="font-display text-[34px] font-bold leading-none tracking-[-0.02em] text-ink">{s.value}</div>
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Quick actions</h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <QuickAction href="/admin/universities" title="Manage universities" desc="Add, edit, or remove partner universities. Import via Excel." icon="graduation" />
        <QuickAction href="/admin/blog" title="Manage blog posts" desc="Create and publish articles about study life in Turkey." icon="book" />
      </div>
    </div>
  );
}

function QuickAction({ href, title, desc, icon }: { href: string; title: string; desc: string; icon: string }) {
  return (
    <Link href={href} className="card card-hover group flex items-start gap-4 p-6">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sun-soft text-brand-900 dark:bg-sun/15 dark:text-sun">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span className="flex-1">
        <span className="block text-[16px] font-semibold text-ink group-hover:text-accent">{title}</span>
        <span className="mt-1 block text-[14px] text-muted">{desc}</span>
      </span>
      <Icon name="arrowRight" className="mt-1 h-4 w-4 text-muted group-hover:text-accent" />
    </Link>
  );
}
