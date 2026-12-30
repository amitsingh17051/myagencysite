"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, Clock, X } from "lucide-react";
import { FAQS, RESOURCES, type ResourceArticle } from "@/app/templates/clearmed/data/hospital";

export default function ResourcesPage() {
  const [selectedArticle, setSelectedArticle] = useState<ResourceArticle | null>(null);
  const [category, setCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);

  const categories = ["All", "Patient Guide", "Wellness", "Insurance", "Digital Care"];
  const visibleArticles =
    category === "All"
      ? RESOURCES
      : RESOURCES.filter((r) => r.category === category);

  return (
    <div className="w-full">
      <section className="w-full border-b border-[#E4ECF8] bg-[#F4F8FE] py-14 text-center sm:py-20">
        <div className="page-container">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FE] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--cm-brand)] ring-1 ring-[#E2ECFA]">
          <BookOpen className="h-3.5 w-3.5" />
          Patient Guides &amp; Wellness
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Helpful <span className="gradient-heading">Resources</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#5A6679] sm:text-base">
          Clear checklists, insurance guides, and preventive wellness insights
          written by ClearMed physicians.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                category === cat
                  ? "bg-[color:var(--cm-brand)] text-white"
                  : "bg-[#F1F6FE] text-[#475569] hover:bg-[#DCE9FE]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        </div>
      </section>

      <section className="w-full bg-white py-12 sm:py-16">
        <div className="page-container">
          <div className="grid gap-5 md:grid-cols-2">
          {visibleArticles.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="subtle-card flex flex-col justify-between p-6 text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-[color:var(--cm-tint)] px-3 py-1 font-semibold text-[color:var(--cm-brand)]">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold text-[#0F172A]">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6679]">
                  {article.summary}
                </p>
              </div>
              <p className="mt-5 text-xs font-semibold text-[color:var(--cm-brand)]">
                Read guide · {article.date}
              </p>
            </button>
          ))}
        </div>
        </div>
      </section>

      <section id="faq" className="w-full border-t border-[#E4ECF8] bg-[#F4F8FE] py-12 sm:py-16">
        <div className="page-container">
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#E6EEF9] bg-[#F9FBFF]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? "" : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[color:var(--cm-brand)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-[#5A6679]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-[#E2EBF8] bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F7FD] text-slate-500 hover:bg-[#E1ECFD]"
                aria-label="Close article"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="rounded-full bg-[color:var(--cm-tint)] px-3 py-1 text-xs font-semibold text-[color:var(--cm-brand)]">
                {selectedArticle.category}
              </span>
              <h2 className="mt-3 pr-8 text-2xl font-bold text-[#0F172A]">
                {selectedArticle.title}
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                {selectedArticle.date} · {selectedArticle.readTime}
              </p>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#334155]">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="mt-7 rounded-full bg-[color:var(--cm-brand)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
              >
                Done Reading
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
