"use client";

import React, { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Hospital,
  Plus,
  ShieldCheck,
  Video,
  XCircle,
} from "lucide-react";
import { useBooking } from "@/app/templates/clearmed/components/BookingProvider";

const SAMPLE_LABS = [
  { name: "Comprehensive Lipid Panel", date: "Dec 14, 2026", status: "Normal" },
  { name: "Vitamin D (25-OH)", date: "Dec 14, 2026", status: "Optimal" },
  { name: "Baseline Resting ECG", date: "Nov 02, 2026", status: "Reviewed" },
];

export default function PortalPage() {
  const { appointments, openBooking, cancelAppointment, rescheduleAppointment } =
    useBooking();
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState("2027-01-10");
  const [newSlot, setNewSlot] = useState("10:30 AM");

  return (
    <div className="w-full">
      <section className="w-full border-b border-[#E4ECF8] bg-[#F4F8FE] py-10 sm:py-14">
        <div className="page-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--cm-tint)] px-3 py-1 text-xs font-semibold text-[color:var(--cm-brand)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Client-Side Demo · Stored in Browser
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Patient <span className="gradient-heading">Portal</span>
            </h1>
            <p className="mt-1.5 text-sm text-[#5A6679]">
              Manage your appointments, reschedule slots, and preview recent lab
              reports — no database or login required.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBooking()}
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--cm-brand)] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-[color:var(--cm-dark)]"
          >
            <Plus className="h-4 w-4" />
            New Appointment
          </button>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-14">
        <div className="page-container grid gap-7 lg:grid-cols-12">
          {/* Appointments List */}
          <div className="rounded-[24px] border border-[#E3ECF8] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
          <h2 className="text-xl font-bold text-[#0F172A]">Your Appointments</h2>
          <p className="mt-1 text-xs text-[#64748B]">
            {appointments.length} total visit{appointments.length === 1 ? "" : "s"} in this browser session
          </p>

          <div className="mt-5 space-y-4">
            {appointments.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD9F0] bg-[#F8FBFF] p-8 text-center">
                <p className="text-sm font-semibold text-[#0F172A]">
                  No appointments scheduled yet.
                </p>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="mt-4 rounded-full bg-[color:var(--cm-brand)] px-5 py-2 text-xs font-semibold text-white"
                >
                  Book Your First Visit
                </button>
              </div>
            ) : (
              appointments.map((appt) => {
                const isCancelled = appt.status === "Cancelled";
                const isEditing = rescheduleId === appt.id;
                return (
                  <div
                    key={appt.id}
                    className={`rounded-2xl border p-5 transition ${
                      isCancelled
                        ? "border-[#ECEFF4] bg-[#F8FAFC] opacity-75"
                        : "border-[#E3ECF8] bg-[#F9FBFF]"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[color:var(--cm-brand)] ring-1 ring-[#DCE9FE]">
                            #{appt.confirmationCode}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              isCancelled
                                ? "bg-[#FDE2E9] text-[#C82D57]"
                                : "bg-[#ECFBF4] text-[#148A5A]"
                            }`}
                          >
                            {isCancelled ? (
                              <XCircle className="h-3 w-3" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {appt.status}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-base font-bold text-[#0F172A]">
                          {appt.departmentName}
                        </h3>
                        <p className="text-xs font-medium text-[#5A6679]">
                          {appt.doctorName} · Patient: {appt.patientName}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#1E3B8A] ring-1 ring-[#E2ECFA]">
                        {appt.visitType === "Video Visit" ? (
                          <Video className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                        ) : (
                          <Hospital className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                        )}
                        {appt.visitType}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#334155]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Calendar className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                        {appt.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
                        {appt.timeSlot}
                      </span>
                    </div>

                    {appt.reason && (
                      <p className="mt-2.5 text-xs text-[#64748B]">
                        Note: {appt.reason}
                      </p>
                    )}

                    {!isCancelled && (
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E8F0FB] pt-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            setRescheduleId(isEditing ? null : appt.id);
                            setNewDate(appt.date);
                            setNewSlot(appt.timeSlot);
                          }}
                          className="rounded-full bg-[color:var(--cm-tint)] px-4 py-1.5 text-xs font-semibold text-[color:var(--cm-dark)] transition hover:bg-[#DCE9FE]"
                        >
                          {isEditing ? "Cancel Edit" : "Reschedule"}
                        </button>
                        <button
                          type="button"
                          onClick={() => cancelAppointment(appt.id)}
                          className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#C82D57] ring-1 ring-[#F9D2DC] transition hover:bg-[#FFF1F4]"
                        >
                          Cancel Visit
                        </button>
                      </div>
                    )}

                    {isEditing && (
                      <div className="mt-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-[#DCE9FE] bg-white p-3">
                        <input
                          type="date"
                          value={newDate}
                          onChange={(e) => setNewDate(e.target.value)}
                          className="rounded-lg border border-[#DCE6F5] px-2.5 py-1.5 text-xs"
                        />
                        <select
                          value={newSlot}
                          onChange={(e) => setNewSlot(e.target.value)}
                          className="rounded-lg border border-[#DCE6F5] px-2.5 py-1.5 text-xs"
                        >
                          {["9:00 AM", "10:30 AM", "11:45 AM", "2:30 PM", "3:45 PM", "5:15 PM"].map(
                            (slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            )
                          )}
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            rescheduleAppointment(appt.id, newDate, newSlot);
                            setRescheduleId(null);
                          }}
                          className="rounded-full bg-[color:var(--cm-brand)] px-4 py-1.5 text-xs font-semibold text-white"
                        >
                          Save Slot
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Demo Recent Lab Results */}
        <aside className="h-fit rounded-[24px] border border-[#E3ECF8] bg-[#F7FAFE] p-6 sm:p-7 lg:col-span-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[color:var(--cm-brand)]" />
            <h2 className="text-lg font-bold text-[#0F172A]">
              Sample Lab Summary
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#64748B]">
            Placeholder clinical results for template demonstration.
          </p>
          <div className="mt-4 space-y-3">
            {SAMPLE_LABS.map((lab) => (
              <div
                key={lab.name}
                className="rounded-2xl border border-[#E6EEF9] bg-[#F7FAFE] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#0F172A]">{lab.name}</p>
                  <span className="rounded-full bg-[#ECFBF4] px-2 py-0.5 text-[10px] font-bold text-[#148A5A]">
                    {lab.status}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#64748B]">
                  Published {lab.date}
                </p>
              </div>
            ))}
          </div>
        </aside>
        </div>
      </section>
    </div>
  );
}
