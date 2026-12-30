"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Search, Star, Users } from "lucide-react";
import { COURSES } from "@/app/templates/eduquest/data/education";
import { PageBanner } from "@/app/templates/eduquest/components/PageBanner";
import { useEdu } from "@/app/templates/eduquest/components/EduProvider";

const CATEGORY_TABS = ["All", "Development", "Design", "Data & AI", "Marketing"];

function CoursesCatalogInner() {
  const params = useSearchParams();
  const { enrolledIds, openCourse } = useEdu();
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"featured" | "price-asc" | "rating">("featured");

  useEffect(() => {
    const initialCat = params.get("category");
    if (initialCat && CATEGORY_TABS.includes(initialCat)) {
      setCategory(initialCat);
    }
  }, [params]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COURSES.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (level !== "All" && c.level !== level) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.description.toLowerCase().includes(q) &&
        !c.instructor.name.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [category, level, query, sort]);

  return (
    <div className="w-full">
      <PageBanner
        title="Explore All"
        accent="Courses"
        subtitle="Filter by skill track, difficulty level, or keyword to find your next mentor-led cohort."
        crumb="Courses"
      />

      <section className="w-full bg-white py-10 sm:py-14">
        <div className="edu-shell">
          <div className="flex flex-col gap-4 rounded-[20px] border border-[#E7E9F4] bg-[#F7F8FD] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666C84]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses or instructors..."
                className="h-11 w-full rounded-full border border-[#E3E5F2] bg-white pl-11 pr-4 text-sm outline-none focus:border-[color:var(--edu-accent)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="h-10 rounded-full border border-[#E3E5F2] bg-white px-4 text-xs font-semibold text-[color:var(--edu-navy)] outline-none"
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="h-10 rounded-full border border-[#E3E5F2] bg-white px-4 text-xs font-semibold text-[color:var(--edu-navy)] outline-none"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                  category === tab
                    ? "bg-[color:var(--edu-navy)] text-white"
                    : "bg-[color:var(--edu-soft)] text-[#4A5068] hover:bg-[#E4E7FA]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="my-12 rounded-2xl border border-dashed border-[#D6D9EC] bg-[#F7F8FD] py-16 text-center">
              <p className="text-base font-bold text-[color:var(--edu-navy)]">No courses matched your filters</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setLevel("All");
                  setQuery("");
                }}
                className="mt-4 rounded-full bg-[color:var(--edu-accent)] px-5 py-2 text-xs font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {filtered.map((course) => {
                const enrolled = enrolledIds.includes(course.id);
                return (
                  <article
                    key={course.id}
                    className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E9EBF5] bg-white p-3.5 shadow-[0_8px_28px_-18px_rgba(26,33,81,0.16)] transition hover:border-[color:var(--edu-accent)]/40 sm:flex-row sm:items-center sm:gap-5"
                  >
                    <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-[14px] sm:h-44 sm:w-[215px]">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-[color:var(--edu-accent)] px-2.5 py-1 text-xs font-bold text-white shadow">
                        ${course.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-2 sm:p-1">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#666C84]">
                          <span className="rounded-full bg-[color:var(--edu-soft)] px-2.5 py-0.5 font-bold text-[color:var(--edu-navy)]">
                            {course.level}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                            {course.lessons} Lessons
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                            {course.students}
                          </span>
                        </div>
                        <h2 className="mt-2 text-[17px] font-bold leading-snug text-[color:var(--edu-navy)]">
                          {course.title}
                        </h2>
                        <div className="mt-2 flex items-center gap-1.5 text-[11.5px] font-semibold text-[#666C84]">
                          <span className="flex items-center text-[color:var(--edu-accent)]">
                            {[0, 1, 2, 3, 4].map((i) => (
                              <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                          </span>
                          <span>({course.rating})</span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#F0F1F8] pt-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={course.instructor.avatar}
                            alt={course.instructor.name}
                            className="h-7 w-7 rounded-full object-cover object-top"
                          />
                          <span className="text-xs font-semibold text-[color:var(--edu-navy)]">
                            {course.instructor.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openCourse(course)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                            enrolled
                              ? "border-[#15803D] bg-[#E9F8EF] text-[#15803D]"
                              : "border-[#E3E5F2] bg-white text-[color:var(--edu-navy)] hover:border-[color:var(--edu-accent)] hover:bg-[color:var(--edu-accent)] hover:text-white"
                          }`}
                        >
                          {enrolled ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Enrolled
                            </>
                          ) : (
                            <>
                              Details <ArrowRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-sm text-[#666C84]">Loading courses...</div>}>
      <CoursesCatalogInner />
    </Suspense>
  );
}
