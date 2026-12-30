"use client";

import React from "react";
import {
  Ambulance,
  ArrowUpRight,
  Clock,
  PhoneCall,
  Sparkles,
  Video,
} from "lucide-react";
import { HOSPITAL_INFO, PATIENT_SOLUTIONS, TONE_STYLES } from "@/app/templates/clearmed/data/hospital";
import { HospitalIcon } from "@/app/templates/clearmed/components/IconRenderer";
import { useBooking } from "@/app/templates/clearmed/components/BookingProvider";

export default function ServicesPage() {
  const { openBooking } = useBooking();

  return (
    <div className="w-full">
      <section className="w-full border-b border-[#E4ECF8] bg-[#F4F8FE] py-14 text-center sm:py-20">
        <div className="page-container">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FE] px-3.5 py-1.5 text-xs font-semibold text-[color:var(--cm-brand)] ring-1 ring-[#E2ECFA]">
          <Sparkles className="h-3.5 w-3.5" />
          Digital Care &amp; Patient Experience
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Explore <span className="gradient-heading">additional solutions</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5A6679] sm:text-base">
          From automated appointment reminders and smart call routing to paperless
          intake and 18+ language interpreters, every visit stays stress-free.
        </p>
        </div>
      </section>

      {/* 3x2 Solution Grid mirroring screenshot directly */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="page-container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PATIENT_SOLUTIONS.map((sol) => {
            const tone = TONE_STYLES[sol.tone];
            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => openBooking({ departmentId: sol.deptId })}
                className="subtle-card group flex flex-col justify-between p-6 text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone.iconBg} ${tone.text}`}
                    >
                      <HospitalIcon name={sol.icon} className="h-6 w-6" />
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FD] text-[#64748B] transition group-hover:bg-[color:var(--cm-tint)] group-hover:text-[color:var(--cm-brand)]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <h2 className="mt-5 text-lg font-bold text-[#0F172A]">
                    {sol.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6679]">
                    {sol.desc}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#F0F4FA] pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#334155]">
                    Best for
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {sol.bestFor.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tone.pillBg} ${tone.pillText}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        </div>
      </section>

      {/* Emergency & Telehealth Split */}
      <section id="emergency" className="w-full border-t border-[#E4ECF8] bg-[#F4F8FE] py-12 sm:py-16">
        <div className="page-container grid gap-7 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#E3ECF8] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDE2E9] text-[#E14A72]">
            <Ambulance className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
            24/7 Emergency &amp; Trauma Care
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5A6679]">
            Immediate emergency physicians, rapid cardiac response, and on-site
            imaging open every day of the year at Entrance B.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#334155]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F4] px-3 py-1.5 text-[#C82D57]">
              <PhoneCall className="h-3.5 w-3.5" />
              {HOSPITAL_INFO.emergencyPhone}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FE] px-3 py-1.5 text-[color:var(--cm-dark)]">
              <Clock className="h-3.5 w-3.5" />
              Open 24 Hours
            </span>
          </div>
        </div>

        <div className="rounded-[24px] border border-[#E3ECF8] bg-white p-7 shadow-sm sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCEAFE] text-[color:var(--cm-brand)]">
            <Video className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-[#0F172A]">
            On-Demand Video Consultations
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5A6679]">
            Meet a licensed clinician in minutes from any phone or laptop for
            prescriptions, fever checks, lab reviews, and specialist referrals.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => openBooking({ visitType: "Video Visit" })}
              className="rounded-full bg-[color:var(--cm-brand)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
            >
              Start a Video Visit
            </button>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
}
