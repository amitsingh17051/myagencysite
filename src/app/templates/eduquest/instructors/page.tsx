"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Star, Users } from "lucide-react";
import { INSTRUCTORS } from "@/app/templates/eduquest/data/education";
import { PageBanner } from "@/app/templates/eduquest/components/PageBanner";

export default function InstructorsPage() {
  return (
    <div className="w-full">
      <PageBanner
        title="Expert"
        accent="Instructors"
        subtitle="Meet the engineers, designers, and strategists guiding learners inside EduQuest cohorts."
        crumb="Instructors"
      />

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="edu-shell">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {INSTRUCTORS.map((inst) => (
              <div
                key={inst.id}
                className="group rounded-[22px] border border-[#ECEEF6] bg-[#FAFAFD] p-4 text-center transition hover:border-[color:var(--edu-accent)]/40 hover:bg-white hover:shadow-xl hover:shadow-indigo-950/[0.06]"
              >
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-[16px] bg-[#ECEEFE]">
                  <img
                    src={inst.image}
                    alt={inst.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute bottom-3 left-1/2 flex h-7 -translate-x-1/2 items-center gap-1 rounded-full ${inst.badgeColor} px-3 text-[10.5px] font-bold text-white shadow`}
                  >
                    <Star className="h-3 w-3 fill-white" />
                    {inst.students} learners
                  </span>
                </div>
                <h2 className="mt-5 text-lg font-bold text-[color:var(--edu-navy)]">{inst.name}</h2>
                <p className="text-xs font-semibold text-[color:var(--edu-accent)]">{inst.role}</p>
                <div className="mt-4 flex items-center justify-center gap-4 border-t border-[#ECEEF6] pt-4 text-xs text-[#666C84]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-[color:var(--edu-navy)]" />
                    {inst.courses} courses
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[color:var(--edu-navy)]" />
                    {inst.students}
                  </span>
                </div>
                <Link
                  href="/templates/eduquest/courses"
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[color:var(--edu-soft)] py-2.5 text-xs font-bold text-[color:var(--edu-navy)] transition hover:bg-[color:var(--edu-navy)] hover:text-white"
                >
                  View Courses
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
