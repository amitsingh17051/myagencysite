import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageBanner({
  title,
  accent,
  subtitle,
  crumb,
}: {
  title: string;
  accent: string;
  subtitle: string;
  crumb: string;
}) {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#E7E9F4] bg-[color:var(--edu-soft)] py-14 text-center sm:py-20">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute left-8 top-8 hidden h-20 w-20 opacity-45 md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-[#E2E5FA]" />
      <div className="edu-shell relative">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#666C84] shadow-sm">
          <Link href="/templates/eduquest" className="transition hover:text-[color:var(--edu-accent)]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
          <span className="text-[color:var(--edu-navy)]">{crumb}</span>
        </div>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-5xl">
          {title} <span className="text-[color:var(--edu-accent)]">{accent}</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#666C84] sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
