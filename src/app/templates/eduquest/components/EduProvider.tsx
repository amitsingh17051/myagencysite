"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import {
  COURSES,
  type Course,
  type NewsArticle,
} from "@/app/templates/eduquest/data/education";
import { ArticleModal, CourseDetailModal, VideoModal } from "./EduModals";

interface EduContextValue {
  enrolledIds: string[];
  bookedEventIds: string[];
  enrollCourse: (course: Course) => void;
  bookEvent: (eventId: string, title: string) => void;
  openCourse: (course: Course) => void;
  openArticle: (article: NewsArticle) => void;
  openVideo: () => void;
  openBag: () => void;
  showToast: (msg: string) => void;
}

const STORAGE_ENROLLED = "eduquest_enrolled_v1";
const STORAGE_EVENTS = "eduquest_events_v1";

const EduContext = createContext<EduContextValue | null>(null);

export function EduProvider({ children }: { children: React.ReactNode }) {
  const [enrolledIds, setEnrolledIds] = useState<string[]>(["course-4"]);
  const [bookedEventIds, setBookedEventIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const e = window.localStorage.getItem(STORAGE_ENROLLED);
      const ev = window.localStorage.getItem(STORAGE_EVENTS);
      if (e) setEnrolledIds(JSON.parse(e));
      if (ev) setBookedEventIds(JSON.parse(ev));
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_ENROLLED, JSON.stringify(enrolledIds));
      window.localStorage.setItem(STORAGE_EVENTS, JSON.stringify(bookedEventIds));
    } catch {
      // ignore quota errors
    }
  }, [enrolledIds, bookedEventIds, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const enrollCourse = (course: Course) => {
    setEnrolledIds((prev) => {
      if (prev.includes(course.id)) return prev;
      showToast(`Enrolled in "${course.title}"!`);
      return [...prev, course.id];
    });
  };

  const bookEvent = (eventId: string, title: string) => {
    setBookedEventIds((prev) => {
      if (prev.includes(eventId)) return prev;
      showToast(`Seat reserved for "${title}".`);
      return [...prev, eventId];
    });
  };

  const removeEnrolled = (id: string) => {
    setEnrolledIds((prev) => prev.filter((item) => item !== id));
    showToast("Removed from My Learning.");
  };

  const enrolledCourses = COURSES.filter((c) => enrolledIds.includes(c.id));

  return (
    <EduContext.Provider
      value={{
        enrolledIds,
        bookedEventIds,
        enrollCourse,
        bookEvent,
        openCourse: (c) => setSelectedCourse(c),
        openArticle: (a) => setSelectedArticle(a),
        openVideo: () => setVideoOpen(true),
        openBag: () => setBagOpen(true),
        showToast,
      }}
    >
      {children}

      <CourseDetailModal
        course={selectedCourse}
        isEnrolled={selectedCourse ? enrolledIds.includes(selectedCourse.id) : false}
        onEnroll={enrollCourse}
        onClose={() => setSelectedCourse(null)}
      />
      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* Enrolled Courses Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBagOpen(false)}
              className="fixed inset-0 bg-[color:var(--edu-deep)]/45 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#ECEEF6] px-6 py-5">
                <div>
                  <h2 className="text-lg font-bold text-[color:var(--edu-navy)]">
                    My Learning ({enrolledCourses.length})
                  </h2>
                  <p className="text-xs text-[#666C84]">
                    Saved locally in your browser (demo)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F6FC] text-[color:var(--edu-navy)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-6">
                {enrolledCourses.length === 0 ? (
                  <p className="py-8 text-center text-sm text-[#666C84]">
                    You haven&apos;t enrolled in any courses yet.
                  </p>
                ) : (
                  enrolledCourses.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-3 rounded-2xl border border-[#ECEEF6] p-3"
                    >
                      <img
                        src={c.image}
                        alt={c.title}
                        className="h-16 w-20 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[color:var(--edu-navy)]">
                          {c.title}
                        </p>
                        <p className="text-xs text-[#666C84]">
                          {c.lessons} lessons · ${c.price}
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-[#E9F8EF] px-2 py-0.5 text-[10px] font-bold text-[#15803D]">
                          Enrolled
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEnrolled(c.id)}
                        aria-label="Remove course"
                        className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[color:var(--edu-navy)] px-5 py-2.5 text-xs font-semibold text-white shadow-xl"
            role="status"
          >
            <CheckCircle2 className="h-4 w-4 text-[color:var(--edu-accent)]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </EduContext.Provider>
  );
}

export function useEdu() {
  const ctx = useContext(EduContext);
  if (!ctx) throw new Error("useEdu must be used inside EduProvider");
  return ctx;
}
