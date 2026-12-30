"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Hospital,
  User,
  Video,
  X,
} from "lucide-react";
import { DEPARTMENTS, DOCTORS } from "@/app/templates/clearmed/data/hospital";
import { type Appointment, type BookingPrefill, useBooking } from "./BookingProvider";

const TIME_SLOTS = [
  "9:00 AM",
  "10:30 AM",
  "11:45 AM",
  "2:30 PM",
  "3:45 PM",
  "5:15 PM",
];

function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export function BookingModal({
  isOpen,
  onClose,
  prefill,
}: {
  isOpen: boolean;
  onClose: () => void;
  prefill?: BookingPrefill;
}) {
  const { addAppointment, showToast } = useBooking();
  const [departmentId, setDepartmentId] = useState(DEPARTMENTS[0].id);
  const [doctorId, setDoctorId] = useState("");
  const [visitType, setVisitType] = useState<"In-Person" | "Video Visit">("Video Visit");
  const [date, setDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState("2:30 PM");
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<Appointment | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDepartmentId(prefill?.departmentId || DEPARTMENTS[0].id);
      setDoctorId(prefill?.doctorId || "");
      setVisitType(prefill?.visitType || "Video Visit");
      setReason(prefill?.reason || "");
      setError("");
      setConfirmed(null);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const matchingDoctors = DOCTORS.filter((d) => d.departmentId === departmentId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim() || !email.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }
    const dept = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0];
    const doc = DOCTORS.find((d) => d.id === doctorId);
    const created = addAppointment({
      patientName: patientName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      departmentId: dept.id,
      departmentName: dept.name,
      doctorId: doc?.id,
      doctorName: doc?.name ?? "First Available Specialist",
      visitType,
      date,
      timeSlot,
      reason: reason.trim() || "General consultation",
    });
    setConfirmed(created);
    showToast(`Appointment ${created.confirmationCode} confirmed.`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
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
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#E2EBF8] bg-white shadow-2xl shadow-blue-950/20"
          >
            <div className="flex items-center justify-between border-b border-[#ECF2FA] px-6 py-4 sm:px-7">
              <div>
                <h2
                  id="booking-modal-title"
                  className="text-lg font-bold tracking-tight text-[#0F172A]"
                >
                  {confirmed ? "Appointment Confirmed" : "Book an Appointment"}
                </h2>
                <p className="text-xs text-[#5A6679]">
                  {confirmed
                    ? "Saved locally to your demo Patient Portal (no database)."
                    : "Choose a department, visit type, and preferred time slot."}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F7FD] text-slate-500 transition hover:bg-[#E4EEFC] hover:text-slate-800"
                aria-label="Close booking dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="px-6 py-8 text-center sm:px-8">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6EEFE] text-[color:var(--cm-brand)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[color:var(--cm-tint)] px-3.5 py-1 text-xs font-semibold text-[color:var(--cm-brand)]">
                  Confirmation #{confirmed.confirmationCode}
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A]">
                  You&apos;re all set, {confirmed.patientName.split(" ")[0]}!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#5A6679]">
                  Your {confirmed.visitType.toLowerCase()} for{" "}
                  <span className="font-semibold text-[#0F172A]">
                    {confirmed.departmentName}
                  </span>{" "}
                  is scheduled with{" "}
                  <span className="font-semibold text-[#0F172A]">
                    {confirmed.doctorName}
                  </span>
                  .
                </p>
                <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3 rounded-2xl border border-[#E3ECF8] bg-[#F7FAFF] p-4 text-left text-sm">
                  <div>
                    <p className="text-xs text-[#64748B]">Date</p>
                    <p className="font-semibold text-[#0F172A]">{confirmed.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Time</p>
                    <p className="font-semibold text-[#0F172A]">{confirmed.timeSlot}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Visit Type</p>
                    <p className="font-semibold text-[#0F172A]">{confirmed.visitType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Status</p>
                    <p className="font-semibold text-[#149A64]">{confirmed.status}</p>
                  </div>
                </div>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/templates/clearmed/portal"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full bg-[color:var(--cm-brand)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
                  >
                    View in Patient Portal
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full bg-[color:var(--cm-tint)] px-6 py-2.5 text-sm font-semibold text-[color:var(--cm-brand)] transition hover:bg-[#DCE9FE]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="max-h-[78vh] space-y-5 overflow-y-auto px-6 py-5 sm:px-7"
              >
                {/* Visit type switch */}
                <div className="grid grid-cols-2 gap-3">
                  {(["Video Visit", "In-Person"] as const).map((type) => {
                    const active = visitType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVisitType(type)}
                        className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                          active
                            ? "border-[color:var(--cm-brand)] bg-[#DCE9FE]/70 text-[color:var(--cm-dark)]"
                            : "border-[#E3ECF8] bg-[#F5F8FD] text-[#5A6679] hover:border-[#BFD4F8]"
                        }`}
                      >
                        {type === "Video Visit" ? (
                          <Video className="h-4 w-4" />
                        ) : (
                          <Hospital className="h-4 w-4" />
                        )}
                        {type}
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bk-dept"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Department
                    </label>
                    <select
                      id="bk-dept"
                      value={departmentId}
                      onChange={(e) => {
                        setDepartmentId(e.target.value);
                        setDoctorId("");
                      }}
                      className="w-full rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="bk-doc"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Preferred Doctor
                    </label>
                    <select
                      id="bk-doc"
                      value={doctorId}
                      onChange={(e) => setDoctorId(e.target.value)}
                      className="w-full rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                    >
                      <option value="">First Available Specialist</option>
                      {(matchingDoctors.length > 0 ? matchingDoctors : DOCTORS).map(
                        (doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} ({doc.nextSlot})
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bk-date"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#334155]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                      Preferred Date
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                    />
                  </div>
                  <div>
                    <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
                      <Clock className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                      Time Slot
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`rounded-xl px-2 py-2 text-xs font-semibold transition ${
                            timeSlot === slot
                              ? "bg-[color:var(--cm-brand)] text-white shadow-sm"
                              : "bg-[#F3F7FD] text-[#475569] hover:bg-[#E1ECFD]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="bk-name"
                      className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#334155]"
                    >
                      <User className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                      Full Name *
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      placeholder="Jordan Taylor"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-email"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Email *
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Phone *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      placeholder="(617) 555-0148"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bk-reason"
                    className="mb-1.5 block text-xs font-semibold text-[#334155]"
                  >
                    Reason for visit (optional)
                  </label>
                  <textarea
                    id="bk-reason"
                    rows={2}
                    placeholder="Briefly share symptoms, follow-up questions, or notes..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full resize-none rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-[#FFF1F4] px-3.5 py-2 text-xs font-semibold text-[#C82D57]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col-reverse items-center justify-between gap-3 pt-1 sm:flex-row">
                  <p className="text-xs text-[#64748B]">
                    Demo mode: bookings are stored only in your browser.
                  </p>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[color:var(--cm-brand)] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-[color:var(--cm-dark)] sm:w-auto"
                  >
                    Confirm Appointment
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
