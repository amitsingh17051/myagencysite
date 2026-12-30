import { requirePage } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { ArrowUpRight, FolderKanban, Coffee, Inbox, Wrench } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requirePage("dashboard");
  const [projectCount, publishedCount, menuItemCount, serviceCount, newInquiryCount, recentInquiries] =
    await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: "PUBLISHED" } }),
      prisma.menuItem.count(),
      prisma.service.count(),
      prisma.inquiry.count({ where: { status: "NEW" } }),
      prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    ]);

  const stats = [
    { label: "Projects", value: projectCount, hint: `${publishedCount} published`, href: "/admin/projects", icon: FolderKanban },
    { label: "Cafe Menu Items", value: menuItemCount, hint: "Rates & refreshments", href: "/admin/menu", icon: Coffee },
    { label: "Services", value: serviceCount, hint: "Agency & cafe cards", href: "/admin/services", icon: Wrench },
    { label: "New Inquiries", value: newInquiryCount, hint: "Unread leads", href: "/admin/inquiries", icon: Inbox },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl text-[#f4f4f5]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Every change saved here updates your live site immediately.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} href={s.href} className="card-surface group rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-[#d4b886]" />
                <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:text-[#d4b886]" />
              </div>
              <div className="mt-4 text-3xl font-semibold text-[#f4f4f5]">{s.value}</div>
              <div className="mt-1 text-sm font-medium text-zinc-200">{s.label}</div>
              <div className="text-xs text-zinc-500">{s.hint}</div>
            </Link>
          );
        })}
      </div>

      <div className="card-surface rounded-2xl p-6">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <h2 className="text-base font-semibold text-[#f4f4f5]">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-xs text-[#d4b886] hover:underline">
            View all →
          </Link>
        </div>
        {recentInquiries.length === 0 ? (
          <p className="py-8 text-center text-sm text-zinc-500">No inquiries yet.</p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {recentInquiries.map((inq) => (
              <li key={inq.id} className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm">
                <div>
                  <span className="font-medium text-[#f4f4f5]">{inq.name}</span>
                  <span className="ml-2 text-xs text-zinc-500">{inq.email}</span>
                  <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">{inq.message}</p>
                </div>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase text-zinc-300">
                  {inq.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
