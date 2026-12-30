import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const admin = await getSessionUser();
  if (!admin) redirect("/admin/login");

  return (
    <div className="flex min-h-screen flex-col bg-[#0c0d10] lg:flex-row">
      <AdminSidebar role={admin.role} userEmail={admin.email} userName={admin.name} />
      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
