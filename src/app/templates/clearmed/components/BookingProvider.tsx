"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BookingModal } from "./BookingModal";

export interface Appointment {
  id: string;
  confirmationCode: string;
  patientName: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName: string;
  doctorId?: string;
  doctorName?: string;
  visitType: "In-Person" | "Video Visit";
  date: string;
  timeSlot: string;
  reason: string;
  status: "Confirmed" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface BookingPrefill {
  departmentId?: string;
  doctorId?: string;
  visitType?: "In-Person" | "Video Visit";
  reason?: string;
}

interface BookingContextValue {
  appointments: Appointment[];
  openBooking: (prefill?: BookingPrefill) => void;
  closeBooking: () => void;
  addAppointment: (appt: Omit<Appointment, "id" | "confirmationCode" | "status" | "createdAt">) => Appointment;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, date: string, timeSlot: string) => void;
  showToast: (message: string) => void;
}

const STORAGE_KEY = "clearmed_demo_v1";

const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: "seed-1",
    confirmationCode: "CM-4821",
    patientName: "Alex Rivera",
    email: "alex.rivera@example.com",
    phone: "(617) 555-0194",
    departmentId: "cardiology",
    departmentName: "Cardiology & Heart Care",
    doctorId: "dr-hannah-chen",
    doctorName: "Dr. Hannah Miller",
    visitType: "Video Visit",
    date: "2027-01-06",
    timeSlot: "2:30 PM",
    reason: "Annual preventive heart screening follow-up",
    status: "Confirmed",
    createdAt: "2026-12-28T10:30:00Z",
  },
];

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(SEED_APPOINTMENTS);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setAppointments(parsed);
        }
      }
    } catch {
      // Fallback to seeded demo appointment if storage is unavailable
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments, hydrated]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3400);
  };

  const openBooking = (nextPrefill?: BookingPrefill) => {
    setPrefill(nextPrefill);
    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
  };

  const addAppointment: BookingContextValue["addAppointment"] = (input) => {
    const code = `CM-${Math.floor(1000 + Math.random() * 9000)}`;
    const next: Appointment = {
      ...input,
      id: `appt-${Date.now()}`,
      confirmationCode: code,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [next, ...prev]);
    return next;
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Cancelled" } : a))
    );
    showToast("Appointment cancelled. You can rebook anytime.");
  };

  const rescheduleAppointment = (id: string, date: string, timeSlot: string) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, date, timeSlot, status: "Confirmed" } : a
      )
    );
    showToast(`Rescheduled to ${date} at ${timeSlot}.`);
  };

  return (
    <BookingContext.Provider
      value={{
        appointments,
        openBooking,
        closeBooking,
        addAppointment,
        cancelAppointment,
        rescheduleAppointment,
        showToast,
      }}
    >
      {children}
      <BookingModal isOpen={isOpen} onClose={closeBooking} prefill={prefill} />
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#DCE9FE] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] shadow-xl shadow-blue-950/10"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[color:var(--cm-brand)]" />
            <span className="leading-snug">{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-1 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return ctx;
}
