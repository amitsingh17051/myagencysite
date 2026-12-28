"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

interface SiteHeaderProps {
  agencyName: string;
  cafeName: string;
}

const navItems = [
  { href: "/services", label: "Services & Work" },
  { href: "/cost-calculator", label: "Cost Calculator" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/cyber-cafe", label: "Cyber Cafe" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ agencyName, cafeName }: SiteHeaderProps) {
  const pathname = usePathname();
  const current = /^\/(industries|work)\//.test(pathname) ? "/services" : pathname;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0c0d10]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
        <Link
          href="/" onClick={() => setOpen(false)}
          className="group flex items-center gap-3 text-[#f4f4f5]"
          aria-label={`${agencyName} home`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#d4b886] shadow-[0_0_16px_rgba(212,184,134,0.65)] transition-transform group-hover:scale-110" />
          <span className="text-[15px] font-semibold tracking-tight">{agencyName}</span>
          <span className="hidden rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 xl:inline-flex">
            + {cafeName.split(" ")[0]} Cafe
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && current.startsWith(item.href));
            return (
              <Link
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                href={item.href}
                className={`rounded-full px-2 py-1.5 text-sm transition-colors ${
                  active
                    ? "bg-white/[0.08] text-[#f4f4f5]"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-[#f4f4f5]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact?type=AGENCY"
            className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-[#d4b886] px-4 py-2 text-sm font-medium text-[#14120e] transition hover:bg-[#e6d2ad]"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-zinc-200 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/[0.07] bg-[#0c0d10]/95 px-5 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm ${
                  current.startsWith(item.href)
                    ? "bg-white/[0.08] text-[#f4f4f5]"
                    : "text-zinc-300 hover:bg-white/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact?type=AGENCY"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#d4b886] px-4 py-2.5 text-sm font-medium text-[#14120e]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
