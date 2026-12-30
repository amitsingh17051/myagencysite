"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck2,
  Globe,
  GraduationCap,
  Star,
  Video,
  X,
} from "lucide-react";
import { type Doctor } from "@/app/templates/clearmed/data/hospital";
import { useBooking } from "./BookingProvider";

export function DoctorProfileModal({
  doctor,
  onClose,
}: {
  doctor: Doctor | null;
  onClose: () => void;
}) {
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!doctor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [doctor, onClose]);

  return (
    <AnimatePresence>
      {doctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#E2EBF8] bg-white shadow-2xl shadow-blue-950/20"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm backdrop-blur transition hover:bg-white"
              aria-label="Close doctor profile"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid sm:grid-cols-12">
              <div className="relative aspect-[4/3] sm:col-span-5 sm:aspect-auto">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col p-6 sm:col-span-7 sm:p-7">
                <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[color:var(--cm-tint)] px-3 py-1 text-xs font-semibold text-[color:var(--cm-dark)]">
                  <Star className="h-3.5 w-3.5 fill-[color:var(--cm-brand)] text-[color:var(--cm-brand)]" />
                  {doctor.rating.toFixed(1)} · {doctor.reviews} patient reviews
                </div>

                <h2
                  id="doc-modal-title"
                  className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A]"
                >
                  {doctor.name}
                </h2>
                <p className="text-sm font-medium text-[color:var(--cm-brand)]">
                  {doctor.role} · {doctor.departmentName}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5A6679]">
                  {doctor.bio}
                </p>

                <div className="mt-4 space-y-2 rounded-2xl border border-[#E6EEF9] bg-[#F7FAFE] p-3.5 text-xs text-[#334155]">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[color:var(--cm-brand)]" />
                    <span>{doctor.education}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-[color:var(--cm-brand)]" />
                    <span>Languages: {doctor.languages.join(", ")}</span>
                  </div>
                  {doctor.telehealth && (
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-[color:var(--cm-brand)]" />
                      <span>HD Telehealth video visits available</span>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openBooking({
                        departmentId: doctor.departmentId,
                        doctorId: doctor.id,
                        visitType: doctor.telehealth ? "Video Visit" : "In-Person",
                      });
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[color:var(--cm-brand)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
                  >
                    <CalendarCheck2 className="h-4 w-4" />
                    Book ({doctor.nextSlot})
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-[#F1F5FC] px-5 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-[#E2ECFC]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
