"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, MapPin, Phone, Users, X } from "lucide-react";
import { type Department, DOCTORS, TONE_STYLES } from "@/app/templates/clearmed/data/hospital";
import { HospitalIcon } from "./IconRenderer";
import { useBooking } from "./BookingProvider";

export function DepartmentDetailModal({
  department,
  onClose,
}: {
  department: Department | null;
  onClose: () => void;
}) {
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!department) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [department, onClose]);

  const deptDoctors = department
    ? DOCTORS.filter((d) => d.departmentId === department.id)
    : [];

  return (
    <AnimatePresence>
      {department && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dept-modal-title"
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
            className="relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-[#E2EBF8] bg-white p-6 shadow-2xl shadow-blue-950/20 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${TONE_STYLES[department.tone].iconBg} ${TONE_STYLES[department.tone].text}`}
                >
                  <HospitalIcon name={department.icon} className="h-6 w-6" />
                </div>
                <div>
                  <h2
                    id="dept-modal-title"
                    className="text-xl font-bold tracking-tight text-[#0F172A]"
                  >
                    {department.name}
                  </h2>
                  <p className="text-xs font-medium text-[color:var(--cm-brand)]">
                    {department.waitTime} · {department.doctorsCount} specialists
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F7FD] text-slate-500 transition hover:bg-[#E1ECFD]"
                aria-label="Close department details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#5A6679]">
              {department.fullDesc}
            </p>

            <div className="mt-5 grid gap-2.5 rounded-2xl border border-[#E5EEFA] bg-[#F7FAFE] p-4 text-xs text-[#334155] sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[color:var(--cm-brand)]" />
                <span>{department.floor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[color:var(--cm-brand)]" />
                <span>{department.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[color:var(--cm-brand)]" />
                <span>Direct Line: {department.phoneExt}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[color:var(--cm-brand)]" />
                <span>{department.doctorsCount} Board-Certified Physicians</span>
              </div>
            </div>

            <h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Included Care &amp; Treatments
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {department.services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-2 rounded-xl bg-[#F5F9FF] px-3 py-2 text-xs font-medium text-[#1E293B]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--cm-brand)]" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            {deptDoctors.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Department Lead
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {deptDoctors.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between rounded-2xl border border-[#E6EEF9] p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="h-11 w-11 rounded-full object-cover object-top"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#0F172A]">
                            {doc.name}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {doc.role} · Next {doc.nextSlot}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          openBooking({
                            departmentId: department.id,
                            doctorId: doc.id,
                            visitType: doc.telehealth ? "Video Visit" : "In-Person",
                          });
                        }}
                        className="rounded-full bg-[color:var(--cm-tint)] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--cm-dark)] transition hover:bg-[color:var(--cm-brand)] hover:text-white"
                      >
                        Book
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openBooking({
                    departmentId: department.id,
                    visitType:
                      department.id === "telehealth" ? "Video Visit" : "In-Person",
                  });
                }}
                className="flex-1 rounded-full bg-[color:var(--cm-brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
              >
                Book in {department.name.split("&")[0].trim()}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#F1F5FC] px-6 py-3 text-sm font-semibold text-[#475569] transition hover:bg-[#E3ECFA]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
