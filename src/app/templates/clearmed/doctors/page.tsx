"use client";

import React, { useMemo, useState } from "react";
import { Stethoscope, Video } from "lucide-react";
import { DEPARTMENTS, DOCTORS, type Doctor } from "@/app/templates/clearmed/data/hospital";
import { DoctorCard } from "@/app/templates/clearmed/components/DoctorCard";
import { DoctorProfileModal } from "@/app/templates/clearmed/components/DoctorProfileModal";

export default function DoctorsPage() {
  const [selectedDept, setSelectedDept] = useState("all");
  const [videoOnly, setVideoOnly] = useState(false);
  const [activeDoctor, setActiveDoctor] = useState<Doctor | null>(null);

  const filtered = useMemo(() => {
    return DOCTORS.filter((doc) => {
      if (selectedDept !== "all" && doc.departmentId !== selectedDept) return false;
      if (videoOnly && !doc.telehealth) return false;
      return true;
    });
  }, [selectedDept, videoOnly]);

  const filterDepts = DEPARTMENTS.filter((d) =>
    DOCTORS.some((doc) => doc.departmentId === d.id)
  );

  return (
    <div className="w-full">
      <section className="w-full border-b border-[#E4ECF8] bg-[#F4F8FE] py-14 text-center sm:py-20">
        <div className="page-container">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FE] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--cm-brand)] ring-1 ring-[#E2ECFA]">
          <Stethoscope className="h-3.5 w-3.5" />
          Board-Certified Specialists
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Find your <span className="gradient-heading">ClearMed doctor</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#5A6679] sm:text-base">
          Filter by specialty or telehealth availability and reserve an opening
          directly with zero phone wait times.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedDept("all")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedDept === "all"
                ? "bg-[color:var(--cm-brand)] text-white"
                : "bg-[#F1F6FE] text-[#475569] hover:bg-[#DCE9FE]"
            }`}
          >
            All Specialties
          </button>
          {filterDepts.map((dept) => (
            <button
              key={dept.id}
              type="button"
              onClick={() => setSelectedDept(dept.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedDept === dept.id
                  ? "bg-[color:var(--cm-brand)] text-white"
                  : "bg-[#F1F6FE] text-[#475569] hover:bg-[#DCE9FE]"
              }`}
            >
              {dept.name.split("&")[0].trim()}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setVideoOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              videoOnly
                ? "border-[color:var(--cm-brand)] bg-[#DCE9FE] text-[#1E3B8A]"
                : "border-[#DCE6F5] bg-white text-[#475569] hover:bg-[#F5F8FD]"
            }`}
          >
            <Video className="h-3.5 w-3.5" />
            Video visits only
          </button>
        </div>
        </div>
      </section>

      <section className="w-full bg-white py-12 sm:py-16">
        <div className="page-container">
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-semibold text-[#0F172A]">
              No specialists match the active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDept("all");
                setVideoOnly(false);
              }}
              className="mt-4 rounded-full bg-[color:var(--cm-tint)] px-5 py-2 text-xs font-semibold text-[color:var(--cm-brand)]"
            >
              Show all doctors
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((doc) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onSelect={(d) => setActiveDoctor(d)}
              />
            ))}
          </div>
        )}
        </div>
      </section>

      <DoctorProfileModal
        doctor={activeDoctor}
        onClose={() => setActiveDoctor(null)}
      />
    </div>
  );
}
