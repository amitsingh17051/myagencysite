"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Globe,
  Camera,
  BriefcaseBusiness,
  Mail,
  Menu,
  Phone,
  ShoppingBag,
  MessageCircle,
  X,
} from "lucide-react";
import { EduQuestLogo } from "./EduQuestLogo";
import { useEdu } from "./EduProvider";

const NAV_LINKS = [
  { label: "Home", href: "/templates/eduquest" },
  { label: "About Us", href: "/templates/eduquest/about" },
  { label: "Courses", href: "/templates/eduquest/courses" },
  { label: "Events", href: "/templates/eduquest/events" },
  { label: "Instructors", href: "/templates/eduquest/instructors" },
  { label: "Blog", href: "/templates/eduquest/blog" },
  { label: "Contact", href: "/templates/eduquest/contact" },
];

export function EduHeader() {
  const pathname = usePathname();
  const { enrolledIds, openBag, showToast } = useEdu();
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Top Navy Utility Bar */}
      <div className="hidden w-full bg-[color:var(--edu-navy)] text-[11.5px] text-slate-200 sm:block">
        <div className="edu-shell flex h-10 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="font-medium text-white">Welcome to EduQuest</span>
            <a
              href="tel:+18004567890"
              className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-[color:var(--edu-accent)]"
            >
              <Phone className="h-3 w-3 text-[color:var(--edu-accent)]" />
              +1 (800) 456-7890
            </a>
            <a
              href="mailto:hello@eduquest.edu"
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-[color:var(--edu-accent)] md:inline-flex"
            >
              <Mail className="h-3 w-3 text-[color:var(--edu-accent)]" />
              hello@eduquest.edu
            </a>
          </div>
          <div className="flex items-center gap-2">
            {[Globe, MessageCircle, Camera, BriefcaseBusiness].map((Icon, i) => (
              <button
                key={i}
                type="button"
                onClick={() => showToast("Social preview link.")}
                aria-label="Social icon"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[color:var(--edu-accent)]"
              >
                <Icon className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Full-Width Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-[#ECEEF6] bg-white/95 backdrop-blur-md">
        <div className="edu-shell flex h-[74px] items-center justify-between gap-4">
          <Link href="/templates/eduquest" className="shrink-0">
            <EduQuestLogo />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/templates/eduquest"
                  ? pathname === "/templates/eduquest"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13.5px] font-semibold transition ${
                    active
                      ? "text-[color:var(--edu-accent)]"
                      : "text-[color:var(--edu-navy)] hover:text-[color:var(--edu-accent)]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="edu-nav-indicator"
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[color:var(--edu-accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openBag}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F6FC] text-[color:var(--edu-navy)] transition hover:bg-[#ECEEFE]"
              aria-label="Open enrolled courses"
            >
              <ShoppingBag className="h-4 w-4" />
              {enrolledIds.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[color:var(--edu-accent)] px-1 text-[10px] font-bold text-white">
                  {enrolledIds.length}
                </span>
              )}
            </button>
            <Link
              href="/templates/eduquest/contact"
              className="hidden rounded-full bg-[color:var(--edu-accent)] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm shadow-orange-500/25 transition hover:bg-[color:var(--edu-hover)] sm:inline-flex"
            >
              Apply Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F6FC] text-[color:var(--edu-navy)] lg:hidden"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border-t border-[#ECEEF6] bg-white px-5 py-4 lg:hidden"
            >
              <nav className="flex flex-col gap-1.5" aria-label="Mobile">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/templates/eduquest"
                      ? pathname === "/templates/eduquest"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenu(false)}
                      className={`rounded-xl px-3 py-2 text-sm font-semibold ${
                        active
                          ? "bg-[color:var(--edu-tint)] text-[color:var(--edu-accent)]"
                          : "text-[color:var(--edu-navy)] hover:bg-[color:var(--edu-soft)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
