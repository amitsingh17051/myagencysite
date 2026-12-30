"use client";

import React, { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { NEWS_ARTICLES } from "@/app/templates/eduquest/data/education";
import { PageBanner } from "@/app/templates/eduquest/components/PageBanner";
import { useEdu } from "@/app/templates/eduquest/components/EduProvider";

const BLOG_CATS = ["All", "Social Media", "Education", "Careers", "Design", "Academy"];

export default function BlogPage() {
  const { openArticle } = useEdu();
  const [cat, setCat] = useState("All");

  const articles =
    cat === "All"
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === cat);

  return (
    <div className="w-full">
      <PageBanner
        title="News &"
        accent="Blog Feed"
        subtitle="Learning strategies, cohort spotlights, and career stories from the EduQuest community."
        crumb="Blog"
      />

      <section className="w-full bg-white py-12 sm:py-16">
        <div className="edu-shell">
          <div className="flex flex-wrap justify-center gap-2">
            {BLOG_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  cat === c
                    ? "bg-[color:var(--edu-navy)] text-white"
                    : "bg-[color:var(--edu-soft)] text-[#4A5068] hover:bg-[#E2E5FA]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openArticle(item)}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#ECEEF6] bg-[#FAFAFD] p-3.5 text-left transition hover:border-[color:var(--edu-accent)]/40 hover:bg-white hover:shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-48 w-full rounded-[16px] object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-2 pt-4">
                  <span className="w-fit rounded-full bg-[color:var(--edu-tint)] px-3 py-0.5 text-[10.5px] font-bold text-[color:var(--edu-accent)]">
                    {item.category}
                  </span>
                  <h2 className="mt-3 text-lg font-bold leading-snug text-[color:var(--edu-navy)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#666C84]">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex items-center gap-4 border-t border-[#ECEEF6] pt-3 text-[11px] font-medium text-[#666C84]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                      {item.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                      {item.readTime}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
