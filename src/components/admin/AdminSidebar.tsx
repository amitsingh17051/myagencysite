"use client";

import { can, home, type Role } from "@/lib/permissions";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Coffee,
  Wrench,
  HelpCircle,
  MessageSquareQuote,
  Inbox,
  Shield,
  Settings,
  LogOut,
  ExternalLink,
} from "lucide-react";

const navItems = [
  { href: "/admin/team", label: "Team access", icon: Shield },
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/menu", label: "Cafe Menu & Rates", icon: Coffee },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/inquiries", label: "Inquiries Inbox", icon: Inbox },
  { href: "/admin/settings", label: "Settings & Contact", icon: Settings },
];

export function AdminSidebar({
  role,
  userEmail,
  userName,
}: {
  role: Role;
  userEmail: string;
  userName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/[0.08] bg-[#0a0b0e] lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-5 py-5 lg:block">
        <div>
          <Link href={home(role)} className="flex items-center gap-2.5 text-[#f4f4f5]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d4b886]" />
            <span className="font-semibold tracking-tight">Admin Console</span>
          </Link>
          <p className="mt-1 hidden text-xs text-zinc-500 lg:block">
            {userName} · {userEmail} · {role}
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-300 hover:border-[#d4b886]/40 lg:mt-3"
        >
          View Site <ExternalLink className="h-3 w-3" />
        </Link>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-6">
        {navItems.filter(item => can(role, item.href.split("/")[2] || "dashboard")).map((item) => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition ${
                active
                  ? "bg-[#d4b886]/15 font-medium text-[#e6d2ad]"
                  : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="hidden border-t border-white/[0.08] p-3 lg:block">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
