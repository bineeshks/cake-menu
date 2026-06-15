import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminAuthWrapper } from "@/components/admin/AdminAuthWrapper";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthWrapper>
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </AdminAuthWrapper>
  );
}
