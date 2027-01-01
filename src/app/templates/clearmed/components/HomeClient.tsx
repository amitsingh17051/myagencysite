"use client";

import photo4 from "@/app/templates/clearmed/images/hero-telehealth.webp";
import photo5 from "@/app/templates/clearmed/images/hospital-care.webp";
import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  DEPARTMENTS,
  DOCTORS,
  FAQS,
  HOSPITAL_INFO,
  HOSPITAL_STATS,
  PATIENT_SOLUTIONS,
  TESTIMONIALS,
  TONE_STYLES,
  type Department,
  type Doctor,
} from "@/app/templates/clearmed/data/hospital";
import { useBooking } from "./BookingProvider";
import { CareFinder } from "./CareFinder";
import { HospitalIcon } from "./IconRenderer";
import { DepartmentDetailModal } from "./DepartmentDetailModal";
import { DoctorCard } from "./DoctorCard";
import { DoctorProfileModal } from "./DoctorProfileModal";

export function HomeClient() {
  const { openBooking } = useBooking();
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [gridTab, setGridTab] = useState<"departments" | "solutions">("departments");
  const [openFaq, setOpenFaq] = useState<string>(FAQS[0].id);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION — Full-bleed crisp white canvas with subtle sky aura */}
      <section className="relative w-full overflow-hidden bg-white py-10 sm:py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full bg-[#E6F0FE]/70 blur-3xl"
        />
        <div className="page-container relative">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* 5-Star Rating Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F1F6FE] px-3.5 py-1.5 text-xs font-semibold text-[#334155] ring-1 ring-[#E2ECFA]">
              <span className="flex items-center gap-0.5 text-[color:var(--cm-brand)]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <span>{HOSPITAL_INFO.patientsServed}</span>
            </div>

            <h1 className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
              Compassionate Care,{" "}
              <span className="gradient-heading">Connected</span> Around You
            </h1>

            <p className="mt-4 max-w-[460px] text-[15.5px] leading-relaxed text-[#5A6679] sm:text-[16.5px]">
              Book same-day clinic appointments, connect with doctors over HD
              video, or take our 30-second care finder to reach the right
              specialist immediately.
            </p>

            {/* Primary & Phone Pill Buttons + Subtle Handwritten Arrow Note */}
            <div className="relative mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openBooking({ visitType: "Video Visit" })}
                className="rounded-full bg-[color:var(--cm-brand)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(47,90,246,0.55)] transition hover:-translate-y-0.5 hover:bg-[color:var(--cm-dark)]"
              >
                Book Appointment
              </button>
              <a
                href={`tel:${HOSPITAL_INFO.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#E8F1FE] px-5 py-3.5 text-sm font-semibold text-[#1E3B8A] transition hover:bg-[#DCE9FE]"
              >
                <Phone className="h-4 w-4 text-[color:var(--cm-brand)]" />
                {HOSPITAL_INFO.phone}
              </a>

              {/* Handwritten annotation inspired by the screenshot */}
              <a
                href="#care-finder"
                className="mt-2 hidden items-center gap-1.5 text-[#334155] transition hover:text-[color:var(--cm-brand)] sm:inline-flex lg:ml-1"
              >
                <svg
                  width="30"
                  height="20"
                  viewBox="0 0 36 22"
                  fill="none"
                  className="-translate-y-1 text-[#475569]"
                  aria-hidden="true"
                >
                  <path
                    d="M3 3C7 14 19 18 32 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27 10L33 14L28 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hand-note text-[20px] font-semibold leading-none">
                  Try Care Quiz
                </span>
              </a>
            </div>

            {/* Subtle Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#EDF2FA] pt-5 text-xs font-medium text-[#5A6679]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#149A64]" />
                ER Open 24/7
              </span>
              <span>120+ Board-Certified Doctors</span>
              <span>18+ Languages Supported</span>
            </div>
          </motion.div>

          {/* Right Telehealth Visual Card with Frosted Chat Bubbles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[26px] bg-[#E8F1FE] shadow-[0_18px_40px_-20px_rgba(15,23,42,0.22)]">
              <img
                src={photo4.src}
                alt="Patient speaking with a ClearMed doctor over a video consultation"
                className="h-full w-full object-cover"
              />
              {/* Soft readability gradient at bottom */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-900/55 via-slate-900/18 to-transparent" />

              {/* Top-left subtle live badge */}
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/88 px-3 py-1.5 text-[11.5px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#149A64] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#149A64]" />
                </span>
                Doctors online now · ~4 min wait
              </div>

              {/* Frosted Glass Chat Preview Bubbles */}
              <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2.5 sm:inset-x-5 sm:bottom-5">
                <div className="flex max-w-[82%] items-center gap-2.5 self-start rounded-2xl border border-white/40 bg-white/25 px-3.5 py-2.5 text-white shadow-lg backdrop-blur-md">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/90 text-[11px] font-bold text-[#1E3B8A]">
                    AK
                  </span>
                  <p className="text-[12px] font-medium leading-snug sm:text-[13px]">
                    Hi, I&apos;m looking to book my first heart checkup today.
                  </p>
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div className="ml-auto max-w-[78%] rounded-2xl border border-white/40 bg-white/28 px-3.5 py-2.5 text-white shadow-lg backdrop-blur-md">
                    <p className="text-[12px] font-medium leading-snug sm:text-[13px]">
                      Of course! Dr. Miller has a 2:30 PM opening.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking({ visitType: "Video Visit" })}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[color:var(--cm-brand)] shadow-lg transition hover:scale-105 hover:bg-[color:var(--cm-tint)]"
                    aria-label="Start quick appointment request"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CARE FINDER — Directly echoes the 3x2 selectable card quiz */}
      <CareFinder />

      {/* 3. EXPLORE SPECIALIZED CARE & ADDITIONAL SOLUTIONS */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="page-container">
          <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F6FE] px-3.5 py-1.5 text-xs font-semibold text-[#3B5998] ring-1 ring-[#E2ECFA]">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--cm-brand)]" />
            {gridTab === "departments" ? "Medical Specialties" : "Additional Solutions"}
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-[38px]">
            Explore{" "}
            <span className="gradient-heading">
              {gridTab === "departments"
                ? "specialized care"
                : "additional solutions"}
            </span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#5A6679] sm:text-[15px]">
            Every clinic wing, diagnostic lab, and virtual service works on one
            shared schedule for calm, coordinated patient care.
          </p>

          {/* Clean segmented switcher */}
          <div className="mt-6 inline-flex rounded-full bg-[#F1F6FE] p-1 ring-1 ring-[#E2ECFA]">
            <button
              type="button"
              onClick={() => setGridTab("departments")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                gridTab === "departments"
                  ? "bg-white text-[#1E3B8A] shadow-sm"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              Clinical Departments
            </button>
            <button
              type="button"
              onClick={() => setGridTab("solutions")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                gridTab === "solutions"
                  ? "bg-white text-[#1E3B8A] shadow-sm"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              Patient Experience
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {gridTab === "departments" ? (
            <motion.div
              key="departments-grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {DEPARTMENTS.map((dept) => {
                const tone = TONE_STYLES[dept.tone];
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className="subtle-card group flex h-full flex-col justify-between p-5 text-left sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone.iconBg} ${tone.text}`}
                        >
                          <HospitalIcon name={dept.icon} className="h-6 w-6" />
                        </div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FD] text-[#64748B] transition group-hover:bg-[color:var(--cm-tint)] group-hover:text-[color:var(--cm-brand)]">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                      <h3 className="mt-5 text-[17px] font-bold tracking-tight text-[#0F172A]">
                        {dept.name}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6679]">
                        {dept.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#F0F4FA] pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#334155]">
                        Best for
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {dept.bestFor.map((tag) => (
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
            </motion.div>
          ) : (
            <motion.div
              key="solutions-grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {PATIENT_SOLUTIONS.map((sol) => {
                const tone = TONE_STYLES[sol.tone];
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => openBooking({ departmentId: sol.deptId })}
                    className="subtle-card group flex h-full flex-col justify-between p-5 text-left sm:p-6"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone.iconBg} ${tone.text}`}
                        >
                          <HospitalIcon name={sol.icon} className="h-6 w-6" />
                        </div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FD] text-[#64748B] transition group-hover:bg-[color:var(--cm-tint)] group-hover:text-[color:var(--cm-brand)]">
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                      <h3 className="mt-5 text-[17px] font-bold tracking-tight text-[#0F172A]">
                        {sol.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6679]">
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
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 text-center">
          <Link
            href={gridTab === "departments" ? "/templates/clearmed/departments" : "/templates/clearmed/services"}
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--cm-tint)] px-6 py-2.5 text-sm font-semibold text-[#1E3B8A] transition hover:bg-[#DCE9FE]"
          >
            View all {gridTab === "departments" ? "departments" : "patient services"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        </div>
      </section>

      {/* 4. HOSPITAL ATMOSPHERE & STATS SPLIT */}
      <section className="w-full border-y border-[#E4ECF8] bg-[#F4F8FE] py-16 sm:py-24">
        <div className="page-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-[22px] bg-[#EBF3FE] lg:col-span-7">
            <img
              src={photo5.src}
              alt="Modern bright ClearMed hospital atrium with doctor and patient"
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFBF4] px-3 py-1 text-xs font-semibold text-[#148A5A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Accredited Regional Medical Center
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Calm spaces built around faster answers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6679]">
              Whether you step into our sunlit Boston campus or check in from
              your sofa, your scans, nurse messages, and specialist appointments
              stay effortlessly synchronized.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3.5">
              {HOSPITAL_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E2ECF8] bg-white p-4 shadow-sm shadow-blue-950/[0.03]"
                >
                  <p className="text-2xl font-bold tracking-tight text-[color:var(--cm-brand)]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5A6679]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openBooking({ visitType: "In-Person" })}
                className="rounded-full bg-[color:var(--cm-brand)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
              >
                Schedule a Campus Visit
              </button>
              <Link
                href="/templates/clearmed/portal"
                className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--cm-tint)] px-5 py-2.5 text-sm font-semibold text-[#1E3B8A] transition hover:bg-[#DCE9FE]"
              >
                Try Patient Portal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 5. MEET OUR SPECIALISTS */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="page-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--cm-brand)]">
              Dedicated Physicians
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[34px]">
              Meet our lead specialists
            </h2>
          </div>
          <Link
            href="/templates/clearmed/doctors"
            className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--cm-tint)] px-5 py-2 text-sm font-semibold text-[#1E3B8A] transition hover:bg-[#DCE9FE]"
          >
            Browse all doctors
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              onSelect={(d) => setSelectedDoctor(d)}
            />
          ))}
        </div>
        </div>
      </section>

      {/* 6. PATIENT STORIES & FAQ */}
      <section className="w-full border-t border-[#E4ECF8] bg-[#F4F8FE] py-16 sm:py-24">
        <div className="page-container grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Testimonials */}
          <div className="rounded-[24px] border border-[#E3ECF8] bg-white p-6 shadow-sm shadow-blue-950/[0.03] sm:p-9 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--cm-brand)]">
            Patient Stories
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Trusted by families every day
          </h2>
          <div className="mt-6 space-y-4">
            {TESTIMONIALS.map((t) => {
              const tone = TONE_STYLES[t.tone];
              return (
                <div
                  key={t.id}
                  className="rounded-2xl border border-[#E5EEFA] bg-[#F8FBFF] p-5"
                >
                  <div className="flex items-center gap-0.5 text-[color:var(--cm-brand)]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${tone.iconBg} ${tone.text}`}
                      >
                        {t.initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">
                          {t.patientName}
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {t.visitType}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-[#94A3B8]">{t.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="rounded-[24px] border border-[#E3ECF8] bg-white p-6 shadow-sm shadow-blue-950/[0.03] sm:p-9 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--cm-brand)]">
            Helpful Answers
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? "border-[#BFD6FB] bg-[#F5F9FF]"
                      : "border-[#E6EEF9] bg-white hover:border-[#CFE0FA]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0F172A]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[color:var(--cm-brand)] transition-transform duration-200 ${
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
                        className="overflow-hidden"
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
          <div className="mt-6 rounded-2xl bg-[color:var(--cm-brand)] p-5 text-white">
            <p className="text-sm font-bold">Still have a question?</p>
            <p className="mt-1 text-xs text-blue-100">
              Our care coordinators are ready 24/7 by phone or instant callback.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => openBooking()}
                className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1E3B8A] transition hover:bg-blue-50"
              >
                Request Callback
              </button>
              <a
                href={`tel:${HOSPITAL_INFO.phone.replace(/[^+\d]/g, "")}`}
                className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
              >
                {HOSPITAL_INFO.phone}
              </a>
            </div>
          </div>
        </div>
        </div>
      </section>

      <DepartmentDetailModal
        department={selectedDept}
        onClose={() => setSelectedDept(null)}
      />
      <DoctorProfileModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
      />
    </div>
  );
}
