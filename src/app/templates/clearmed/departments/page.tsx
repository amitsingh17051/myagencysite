"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { DEPARTMENTS, TONE_STYLES, type Department } from "@/app/templates/clearmed/data/hospital";
import { HospitalIcon } from "@/app/templates/clearmed/components/IconRenderer";
import { DepartmentDetailModal } from "@/app/templates/clearmed/components/DepartmentDetailModal";
import { useBooking } from "@/app/templates/clearmed/components/BookingProvider";

export default function DepartmentsPage() {
  const { openBooking } = useBooking();
  const [query, setQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEPARTMENTS;
    return DEPARTMENTS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.shortDesc.toLowerCase().includes(q) ||
        d.bestFor.some((t) => t.toLowerCase().includes(q)) ||
        d.services.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="w-full">
      <section className="w-full border-b border-[#E4ECF8] bg-[#F4F8FE] py-14 text-center sm:py-20">
        <div className="page-container">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FE] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--cm-brand)] ring-1 ring-[#E2ECFA]">
          <Sparkles className="h-3.5 w-3.5" />
          All Clinical Specialties
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Hospital <span className="gradient-heading">Departments</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#5A6679] sm:text-base">
          Explore our specialized wings, diagnostic labs, and virtual care units.
          Click any department to view treatments, floor location, and lead physicians.
        </p>

        <div className="mx-auto mt-7 max-w-md">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search heart, MRI, pediatrics, rehab..."
              aria-label="Search departments"
              className="w-full rounded-full border border-[#DCE6F5] bg-[#F7FAFE] py-3 pl-11 pr-4 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
            />
          </div>
        </div>
        </div>
      </section>

      <section className="w-full bg-white py-12 sm:py-16">
        <div className="page-container">
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-base font-semibold text-[#0F172A]">
              No departments matched &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-full bg-[color:var(--cm-tint)] px-5 py-2 text-xs font-semibold text-[color:var(--cm-brand)]"
            >
              Reset search
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dept) => {
              const tone = TONE_STYLES[dept.tone];
              return (
                <div
                  key={dept.id}
                  className="subtle-card flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone.iconBg} ${tone.text}`}
                      >
                        <HospitalIcon name={dept.icon} className="h-6 w-6" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedDept(dept)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FD] text-[#64748B] transition hover:bg-[color:var(--cm-tint)] hover:text-[color:var(--cm-brand)]"
                        aria-label={`View details for ${dept.name}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                    <h2 className="mt-5 text-lg font-bold tracking-tight text-[#0F172A]">
                      {dept.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A6679]">
                      {dept.shortDesc}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-[color:var(--cm-brand)]">
                      {dept.floor} · {dept.waitTime}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#F0F4FA] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {dept.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tone.pillBg} ${tone.pillText}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            departmentId: dept.id,
                            visitType:
                              dept.id === "telehealth" ? "Video Visit" : "In-Person",
                          })
                        }
                        className="flex-1 rounded-full bg-[color:var(--cm-brand)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
                      >
                        Book Visit
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDept(dept)}
                        className="rounded-full bg-[color:var(--cm-tint)] px-4 py-2 text-xs font-semibold text-[#1E3B8A] transition hover:bg-[#DCE9FE]"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        </div>
      </section>

      <DepartmentDetailModal
        department={selectedDept}
        onClose={() => setSelectedDept(null)}
      />
    </div>
  );
}
