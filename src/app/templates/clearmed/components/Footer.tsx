"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { HOSPITAL_INFO } from "@/app/templates/clearmed/data/hospital";
import { ClearMedLogo } from "./Navbar";
import { useBooking } from "./BookingProvider";

export function Footer() {
  const { showToast, openBooking } = useBooking();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast("Please enter a valid email address.");
      return;
    }
    showToast("Subscribed! Monthly wellness tips will arrive in your inbox.");
    setEmail("");
  };

  return (
    <footer className="w-full border-t border-[#E4ECF8] bg-white">
      <div className="page-container py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/templates/clearmed">
              <ClearMedLogo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5A6679]">
              Modern, patient-first hospital care blending board-certified
              specialists with seamless telehealth, transparent scheduling, and
              calm clinical spaces.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[color:var(--cm-tint)] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--cm-dark)]">
              <ShieldCheck className="h-4 w-4" />
              HIPAA-Ready UI Template · Demo Only
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                Care &amp; Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                <li>
                  <Link href="/templates/clearmed/departments" className="transition hover:text-[color:var(--cm-brand)]">
                    Departments
                  </Link>
                </li>
                <li>
                  <Link href="/templates/clearmed/doctors" className="transition hover:text-[color:var(--cm-brand)]">
                    Find a Doctor
                  </Link>
                </li>
                <li>
                  <Link href="/templates/clearmed/services" className="transition hover:text-[color:var(--cm-brand)]">
                    Telehealth &amp; Tech
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openBooking({ visitType: "Video Visit" })}
                    className="transition hover:text-[color:var(--cm-brand)]"
                  >
                    Book Video Visit
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                Patients
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                <li>
                  <Link href="/templates/clearmed/portal" className="transition hover:text-[color:var(--cm-brand)]">
                    Patient Portal
                  </Link>
                </li>
                <li>
                  <Link href="/templates/clearmed/resources" className="transition hover:text-[color:var(--cm-brand)]">
                    Health Resources
                  </Link>
                </li>
                <li>
                  <Link href="/templates/clearmed/resources#faq" className="transition hover:text-[color:var(--cm-brand)]">
                    Insurance &amp; FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/templates/clearmed/services#emergency" className="transition hover:text-[color:var(--cm-brand)]">
                    Emergency Info
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#475569]">
                <li className="flex items-start gap-2">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--cm-brand)]" />
                  <span>{HOSPITAL_INFO.phone}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--cm-brand)]" />
                  <span className="break-all">{HOSPITAL_INFO.email}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--cm-brand)]" />
                  <span>ER Open 24/7</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
              Wellness Updates
            </h3>
            <p className="mt-3 text-sm text-[#5A6679]">
              Seasonal health checklists and clinic updates delivered monthly.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for wellness updates"
                className="w-full rounded-full border border-[#DCE6F5] bg-[#F7FAFE] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[color:var(--cm-brand)] focus:bg-white"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--cm-brand)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#ECF2FA] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
            <span>{HOSPITAL_INFO.address}</span>
          </div>
          <p>© {new Date().getFullYear()} ClearMed Medical Center. Responsive Next.js template.</p>
        </div>
      </div>
    </footer>
  );
}
