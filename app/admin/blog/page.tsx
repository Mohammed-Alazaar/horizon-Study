import BlogManager from "@/components/admin/BlogManager";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function AdminBlogPage() {
  return (
    <div className="mx-auto max-w-6xl p-6 md:p-10">
      <AdminPageHeader title="Blog Posts" description="Create and manage blog articles." />
      <BlogManager />
    </div>
  );
}
