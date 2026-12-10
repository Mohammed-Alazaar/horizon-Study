import UniversitiesManager from "@/components/admin/UniversitiesManager";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function AdminUniversitiesPage() {
  return (
    <div className="mx-auto max-w-6xl p-6 md:p-10">
      <AdminPageHeader title="Universities" description="Manage partner universities. Use Excel import for bulk upload." />
      <UniversitiesManager />
    </div>
  );
}
