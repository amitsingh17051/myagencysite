"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { HOSPITAL_INFO } from "@/app/templates/clearmed/data/hospital";
import { useBooking } from "./BookingProvider";

const NAV_LINKS = [
  { href: "/templates/clearmed", label: "Home" },
  { href: "/templates/clearmed/departments", label: "Departments" },
  { href: "/templates/clearmed/doctors", label: "Doctors" },
  { href: "/templates/clearmed/services", label: "Services" },
  { href: "/templates/clearmed/resources", label: "Helpful Resources" },
];

export function ClearMedLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[color:var(--cm-tint)] text-[color:var(--cm-brand)] ring-1 ring-[#DCE9FE]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 3C7.03 3 3 6.72 3 11.3c0 2.08.84 3.98 2.22 5.44L4.2 21l4.46-1.45c1.05.33 2.18.51 3.34.51 4.97 0 9-3.72 9-8.3S16.97 3 12 3Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M12 8.2v6.6M8.7 11.5h6.6"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-bold tracking-tight text-[#1E3B8A] ${
          compact ? "text-base" : "text-[18px]"
        }`}
      >
        {HOSPITAL_INFO.name}
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { openBooking, appointments } = useBooking();
  const [mobileOpen, setMobileOpen] = useState(false);

  const upcomingCount = appointments.filter((a) => a.status === "Confirmed").length;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6EEF9] bg-white/95 backdrop-blur-md">
      <div className="page-container flex h-[74px] items-center justify-between gap-4">
        <Link href="/templates/clearmed" className="shrink-0 focus:outline-none">
          <ClearMedLogo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/templates/clearmed"
                ? pathname === "/templates/clearmed"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap py-1 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "text-[#0F172A]"
                    : "text-[#64748B] hover:text-[#1E3B8A]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[color:var(--cm-brand)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/templates/clearmed/portal"
            className={`relative whitespace-nowrap px-2 py-1.5 text-[13.5px] font-medium transition ${
              pathname === "/templates/clearmed/portal"
                ? "text-[color:var(--cm-brand)]"
                : "text-[#475569] hover:text-[#0F172A]"
            }`}
          >
            Patient Portal
            {upcomingCount > 0 && (
              <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#DCE9FE] px-1.5 text-[11px] font-bold text-[color:var(--cm-brand)]">
                {upcomingCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => openBooking()}
            className="whitespace-nowrap rounded-full bg-[color:var(--cm-tint)] px-5 py-2.5 text-[13.5px] font-semibold text-[#1E3B8A] ring-1 ring-[#DCE9FE] transition hover:bg-[color:var(--cm-brand)] hover:text-white hover:ring-[color:var(--cm-brand)]"
          >
            Book Appointment
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F6FC] text-[#1E293B] transition hover:bg-[#E1ECFD] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="w-full border-b border-[#E4ECF8] bg-white px-5 pb-5 pt-3 shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/templates/clearmed"
                    ? pathname === "/templates/clearmed"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-[color:var(--cm-tint)] font-semibold text-[color:var(--cm-brand)]"
                        : "text-[#334155] hover:bg-[#F5F8FD]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/templates/clearmed/portal"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F5F8FD]"
              >
                <span>Patient Portal</span>
                {upcomingCount > 0 && (
                  <span className="rounded-full bg-[#DCE9FE] px-2 py-0.5 text-xs font-bold text-[color:var(--cm-brand)]">
                    {upcomingCount}
                  </span>
                )}
              </Link>
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#ECF2FA] pt-4 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
                className="flex-1 rounded-full bg-[color:var(--cm-brand)] px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
              >
                Book Appointment
              </button>
              <a
                href={`tel:${HOSPITAL_INFO.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[color:var(--cm-tint)] px-5 py-2.5 text-sm font-semibold text-[#1E3B8A]"
              >
                <Phone className="h-4 w-4 text-[color:var(--cm-brand)]" />
                {HOSPITAL_INFO.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
