"use client";

import photo14 from "@/app/templates/eduquest/images/video-banner.webp";
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Play,
  Star,
  Users,
  X,
} from "lucide-react";
import { type Course, type NewsArticle } from "@/app/templates/eduquest/data/education";

export function CourseDetailModal({
  course,
  isEnrolled,
  onEnroll,
  onClose,
}: {
  course: Course | null;
  isEnrolled: boolean;
  onEnroll: (course: Course) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[color:var(--edu-deep)]/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close course modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[color:var(--edu-navy)] shadow-md hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-56 w-full sm:h-64">
              <img
                src={course.image}
                alt={course.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-[color:var(--edu-accent)] px-3.5 py-1 text-xs font-bold text-white shadow">
                ${course.price.toFixed(2)}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#666C84]">
                <span className="rounded-full bg-[color:var(--edu-soft)] px-3 py-1 text-[color:var(--edu-navy)]">
                  {course.category}
                </span>
                <span className="rounded-full bg-[color:var(--edu-tint)] px-3 py-1 text-[#D9690E]">
                  {course.level}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-[color:var(--edu-accent)] text-[color:var(--edu-accent)]" />
                  {course.rating} ({course.reviews} reviews)
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-bold leading-snug text-[color:var(--edu-navy)]">
                {course.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#666C84]">
                {course.description}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-[#F6F7FD] p-4 text-xs font-semibold text-[color:var(--edu-navy)]">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[color:var(--edu-accent)]" />
                  {course.lessons} Lessons
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[color:var(--edu-accent)]" />
                  {course.students} Students
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[color:var(--edu-accent)]" />
                  {course.duration}
                </div>
              </div>

              <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-[color:var(--edu-navy)]">
                What you&apos;ll learn
              </h3>
              <ul className="mt-3 space-y-2">
                {course.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#4A5068]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--edu-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#ECEEF6] pt-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    className="h-10 w-10 rounded-full object-cover object-top"
                  />
                  <div>
                    <p className="text-sm font-bold text-[color:var(--edu-navy)]">
                      {course.instructor.name}
                    </p>
                    <p className="text-xs text-[#666C84]">
                      {course.instructor.role}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onEnroll(course)}
                  disabled={isEnrolled}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition sm:w-auto ${
                    isEnrolled
                      ? "bg-[#E9F8EF] text-[#15803D]"
                      : "bg-[color:var(--edu-accent)] text-white shadow-md shadow-orange-500/25 hover:bg-[color:var(--edu-hover)]"
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                  {isEnrolled ? "Enrolled in My Learning" : `Enroll Now · $${course.price}`}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function VideoModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[color:var(--edu-deep)]/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[24px] bg-[color:var(--edu-deep)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={photo14.src}
                alt="EduQuest academy tour preview"
                className="h-full w-full object-cover opacity-65"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[color:var(--edu-deep)]/40 p-6 text-center text-white">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--edu-accent)] shadow-xl">
                  <Play className="ml-1 h-7 w-7 fill-white text-white" />
                </div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  Inside EduQuest Online Academy
                </h3>
                <p className="mt-2 max-w-md text-xs text-slate-200 sm:text-sm">
                  Demo preview placeholder — embed your YouTube, Vimeo, or MP4
                  academy overview here in production.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ArticleModal({
  article,
  onClose,
}: {
  article: NewsArticle | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[color:var(--edu-deep)]/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            className="relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[color:var(--edu-navy)] shadow"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={article.image}
              alt={article.title}
              className="h-56 w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <span className="rounded-full bg-[color:var(--edu-tint)] px-3 py-1 text-xs font-bold text-[color:var(--edu-accent)]">
                {article.category}
              </span>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-[color:var(--edu-navy)]">
                {article.title}
              </h2>
              <p className="mt-1 text-xs text-[#666C84]">
                {article.date} · {article.readTime}
              </p>
              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#4A5068]">
                {article.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[color:var(--edu-navy)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[color:var(--edu-accent)]"
              >
                Close Article
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
