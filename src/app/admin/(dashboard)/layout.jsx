import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import { requireAdminPage } from "@/lib/auth/require-admin";

export default async function AdminLayout({ children }) {
  const session = await requireAdminPage();

  return (
    <div
      dir="rtl"
      lang="fa"
      className="min-h-screen bg-[#f5f4f1] font-vazir text-[#202124]"
    >
      <div className="flex min-h-screen">
        <AdminSidebar user={session.user} />

        <main className="min-w-0 flex-1">
          <AdminHeader user={session.user} />

          <div className="mx-auto w-full max-w-[1600px] p-5 sm:p-8 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
