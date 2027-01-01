"use client";

import photo0 from "@/app/templates/eduquest/images/about-1.webp";
import photo1 from "@/app/templates/eduquest/images/about-2.webp";
import photo6 from "@/app/templates/eduquest/images/hero-students.webp";
import photo7 from "@/app/templates/eduquest/images/inst-1.webp";
import photo8 from "@/app/templates/eduquest/images/inst-2.webp";
import photo9 from "@/app/templates/eduquest/images/inst-3.webp";
import photo10 from "@/app/templates/eduquest/images/inst-4.webp";
import photo12 from "@/app/templates/eduquest/images/register-bg.webp";
import photo14 from "@/app/templates/eduquest/images/video-banner.webp";
import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Globe,
  MapPin,
  PenTool,
  Play,
  Quote,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import {
  CATEGORIES,
  COURSES,
  EVENTS,
  INSTRUCTORS,
  NEWS_ARTICLES,
  PARTNER_LOGOS,
  REGISTER_STATS,
  TESTIMONIALS,
} from "@/app/templates/eduquest/data/education";
import { useEdu } from "./EduProvider";

const CAT_ICONS = {
  Code2,
  PenTool,
  TrendingUp,
  BarChart3,
  Camera,
  ShieldCheck,
};

export function EduQuestApp() {
  const {
    enrolledIds,
    bookedEventIds,
    bookEvent,
    openCourse,
    openArticle,
    openVideo,
    showToast,
  } = useEdu();

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regSubject, setRegSubject] = useState("Web Development");
  const [regMessage, setRegMessage] = useState("");
  const [regDone, setRegDone] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) return;
    setRegDone(true);
    showToast("Application submitted! Our advisor will reach out soon.");
  };

  const popularCourses = COURSES.slice(0, 4);
  const currentTestimonial = TESTIMONIALS[testimonialIdx];
  const featuredNews = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];
  const smallNews = NEWS_ARTICLES.filter((a) => a.id !== featuredNews.id);

  return (
    <div className="w-full bg-white text-[#171B36]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-white pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute left-8 top-10 hidden h-20 w-20 opacity-50 lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#EEF0FE] blur-3xl" />

        <div className="edu-shell relative">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-3xl text-[38px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[color:var(--edu-navy)] sm:text-[52px] lg:text-[60px]"
            >
              Empower Your Learning Journey Courses –{" "}
              <span className="text-[color:var(--edu-accent)]">Online Academy</span> Today
            </motion.h1>

            <div className="hidden shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[color:var(--edu-accent)]/60 bg-[#FFF8F1] p-3 lg:flex">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[color:var(--edu-navy)]/15 bg-white text-center shadow-sm">
                <div className="spin-slow absolute inset-1 rounded-full border border-dashed border-[color:var(--edu-navy)]/30" />
                <div>
                  <BadgeCheck className="mx-auto h-6 w-6 text-[color:var(--edu-accent)]" />
                  <p className="mt-1 text-[9.5px] font-extrabold uppercase leading-tight tracking-wider text-[color:var(--edu-navy)]">
                    Best Online
                    <br />
                    Academy
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="relative lg:col-span-7">
              <div className="relative aspect-[16/9.5] overflow-hidden rounded-[22px] bg-[#ECEEFE] shadow-[0_24px_50px_-24px_rgba(26,33,81,0.28)]">
                <img
                  src={photo6.src}
                  alt="Happy university students collaborating on laptop"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={openVideo}
                  aria-label="Play academy intro video"
                  className="play-ring absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--edu-accent)] text-white shadow-xl transition hover:scale-105 hover:bg-[color:var(--edu-hover)] sm:bottom-6 sm:right-6"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-white" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[color:var(--edu-accent)]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--edu-accent)]">
                  EduQuest Platform
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-[#666C84]">
                Discover a pathway-driven education platform pairing live
                mentorship, interactive project labs, and flexible self-paced
                tracks tailored to your unique career goals.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/templates/eduquest/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-[color:var(--edu-accent)] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-[color:var(--edu-hover)]"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={openVideo}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDE0F2] bg-white px-5 py-3.5 text-sm font-semibold text-[color:var(--edu-navy)] transition hover:border-[color:var(--edu-accent)] hover:text-[color:var(--edu-accent)]"
                >
                  <Video className="h-4 w-4 text-[color:var(--edu-accent)]" />
                  Watch Demo
                </button>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#666C84]">
                  Prev
                </span>
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#E8EAF5]">
                  <div className="h-full w-2/5 rounded-full bg-[color:var(--edu-navy)]" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--edu-navy)]">
                  Next
                </span>
              </div>
            </div>
          </div>

          {/* Partner Trust Strip */}
          <div className="mt-14 border-t border-[#ECEEF6] pt-10 text-center">
            <p className="text-xs font-bold tracking-wide text-[color:var(--edu-navy)] sm:text-sm">
              Get Your Team Access to EduQuest Top{" "}
              <span className="text-[color:var(--edu-accent)]">22,000+ Courses</span>
            </p>
            <div className="mt-7 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {PARTNER_LOGOS.map((brand) => (
                <div
                  key={brand}
                  className="flex items-center justify-center gap-2 text-[15px] font-bold tracking-tight text-[#8A90A8] transition hover:text-[color:var(--edu-navy)]"
                >
                  <Globe className="h-4 w-4 opacity-70" />
                  <span>{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. MOST POPULAR CATEGORIES */}
      <section className="w-full bg-[color:var(--edu-soft)] py-16 sm:py-24">
        <div className="edu-shell">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[color:var(--edu-accent)]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--edu-accent)]">
                  Browse Tracks
                </span>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-[40px]">
                Most Popular <span className="text-[color:var(--edu-accent)]">Categories</span>
              </h2>
            </div>
            <div className="flex items-center gap-5">
              <p className="hidden max-w-sm text-xs leading-relaxed text-[#666C84] sm:block">
                Explore structured learning pathways created with practicing
                engineers, designers, and educators worldwide.
              </p>
              <Link
                href="/templates/eduquest/courses"
                aria-label="Browse all courses"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[color:var(--edu-accent)] text-white shadow-md shadow-orange-500/25 transition hover:bg-[color:var(--edu-hover)]"
              >
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const Icon = CAT_ICONS[cat.icon];
              return (
                <Link
                  key={cat.id}
                  href={`/templates/eduquest/courses?category=${encodeURIComponent(cat.filterKey)}`}
                  className="group rounded-[20px] border border-white bg-white p-7 text-left shadow-[0_12px_30px_-18px_rgba(26,33,81,0.16)] transition duration-200 hover:-translate-y-1 hover:border-[color:var(--edu-accent)]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4F5FD] text-[color:var(--edu-navy)] transition group-hover:bg-[color:var(--edu-accent)] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-[#F5F6FC] px-3 py-1 text-[11px] font-bold text-[#666C84]">
                      {cat.coursesCount} Courses
                    </span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-bold text-[color:var(--edu-navy)]">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#666C84]">
                    {cat.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--edu-navy)] transition group-hover:text-[color:var(--edu-accent)]">
                    Explore Track
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. START A BETTER LEARNING FUTURE */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="edu-shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[color:var(--edu-navy)] sm:text-[40px]">
              Start A Better Learning Future From Here
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#666C84]">
              Elevate your academic and career journey with EduQuest&apos;s
              guided workshops, real portfolio critiques, and flexible cohorts
              designed to fit your schedule.
            </p>
            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[color:var(--edu-tint)] text-[color:var(--edu-accent)]">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[color:var(--edu-navy)]">Competitive Rates</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#666C84]">
                    Accessible tuition and scholarship options with lifetime course material access.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FE] text-[color:var(--edu-navy)]">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[color:var(--edu-navy)]">Online Courses &amp; Live Mentors</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#666C84]">
                    Learn from any device with weekly live Q&amp;A sessions and downloadable project kits.
                  </p>
                </div>
              </div>
            </div>
            <Link
              href="/templates/eduquest/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[color:var(--edu-accent)] px-7 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-[color:var(--edu-hover)]"
            >
              About Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative grid grid-cols-12 items-center gap-4 lg:col-span-7">
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute -top-5 left-1/2 h-24 w-24 -translate-x-1/2 opacity-50" />
            <div className="col-span-6 space-y-4">
              <img
                src={photo0.src}
                alt="Students studying in bright modern library"
                className="aspect-[4/3.6] w-full rounded-[20px] object-cover shadow-lg"
              />
              <div className="ml-auto w-fit rounded-2xl border border-[#ECEEF6] bg-white px-5 py-3.5 shadow-xl shadow-indigo-950/10">
                <p className="text-[11px] font-bold text-[color:var(--edu-navy)]">Total Students</p>
                <div className="mt-2 flex items-center -space-x-2">
                  {[photo7.src, photo8.src, photo9.src, photo10.src].map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt="Student avatar"
                      className="h-8 w-8 rounded-full object-cover object-top ring-2 ring-white"
                    />
                  ))}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--edu-accent)] text-[10px] font-bold text-white ring-2 ring-white">
                    29K+
                  </span>
                </div>
              </div>
            </div>
            <div className="col-span-6 pt-8">
              <img
                src={photo1.src}
                alt="Collaborative learning session on laptop"
                className="aspect-[4/5] w-full rounded-[20px] object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPLORE POPULAR COURSES */}
      <section className="w-full bg-[#F7F8FD] py-16 sm:py-24">
        <div className="edu-shell">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-[40px]">
                Explore Popular <span className="text-[color:var(--edu-accent)]">Courses</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#666C84]">
                Hands-on programs updated every season so your skills match real teams.
              </p>
            </div>
            <Link
              href="/templates/eduquest/courses"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--edu-navy)] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[color:var(--edu-accent)]"
            >
              View All {COURSES.length} Courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {popularCourses.map((course) => {
              const enrolled = enrolledIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E9EBF5] bg-white p-3.5 shadow-[0_8px_28px_-18px_rgba(26,33,81,0.16)] transition hover:border-[color:var(--edu-accent)]/40 sm:flex-row sm:items-center sm:gap-5"
                >
                  <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-[14px] sm:h-44 sm:w-[215px]">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-[color:var(--edu-accent)] px-2.5 py-1 text-xs font-bold text-white shadow">
                      ${course.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-2 sm:p-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#666C84]">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                          {course.lessons} Lessons
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                          {course.students} Students
                        </span>
                      </div>
                      <h3 className="mt-2 text-[17px] font-bold leading-snug text-[color:var(--edu-navy)]">
                        {course.title}
                      </h3>
                      <div className="mt-2 flex items-center gap-1.5 text-[11.5px] font-semibold text-[#666C84]">
                        <span className="flex items-center text-[color:var(--edu-accent)]">
                          {[0, 1, 2, 3, 4].map((i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </span>
                        <span>({course.rating})</span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#F0F1F8] pt-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={course.instructor.avatar}
                          alt={course.instructor.name}
                          className="h-7 w-7 rounded-full object-cover object-top"
                        />
                        <span className="text-xs font-semibold text-[color:var(--edu-navy)]">
                          {course.instructor.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openCourse(course)}
                        aria-label={`View details for ${course.title}`}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                          enrolled
                            ? "border-[#15803D] bg-[#E9F8EF] text-[#15803D]"
                            : "border-[#E3E5F2] bg-white text-[color:var(--edu-navy)] hover:border-[color:var(--edu-accent)] hover:bg-[color:var(--edu-accent)] hover:text-white"
                        }`}
                      >
                        {enrolled ? <CheckCircle2 className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. VIDEO BANNER */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="edu-shell">
          <div className="relative aspect-[16/7.2] min-h-[260px] w-full overflow-hidden rounded-[24px] bg-[color:var(--edu-navy)] shadow-2xl shadow-indigo-950/15">
            <img
              src={photo14.src}
              alt="Students listening inside EduQuest seminar hall"
              className="h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-[color:var(--edu-navy)]/25" />
            <button
              type="button"
              onClick={openVideo}
              aria-label="Play campus seminar video"
              className="play-ring absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[color:var(--edu-accent)] text-white shadow-2xl transition hover:scale-110 sm:h-20 sm:w-20"
            >
              <Play className="ml-1 h-7 w-7 fill-white sm:h-8 sm:w-8" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. UPCOMING EDUCATIONAL EVENTS */}
      <section className="w-full bg-[color:var(--edu-soft)] py-16 sm:py-24">
        <div className="edu-shell">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-[40px]">
              Upcoming Educational <span className="text-[color:var(--edu-accent)]">Events</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#666C84]">
              Join live workshops, hiring fairs, and mentorship labs hosted globally.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-4xl space-y-4">
            {EVENTS.map((ev) => {
              const booked = bookedEventIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="flex flex-col items-start justify-between gap-5 rounded-[20px] border border-white bg-white p-5 shadow-[0_10px_28px_-18px_rgba(26,33,81,0.16)] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl">
                      <img src={ev.image} alt={ev.title} className="h-full w-full object-cover" />
                      <div className="absolute right-1.5 top-1.5 rounded-lg bg-[color:var(--edu-accent)] px-2 py-0.5 text-center leading-tight text-white shadow">
                        <span className="block text-xs font-extrabold">{ev.day}</span>
                        <span className="block text-[9px] font-semibold uppercase">{ev.month}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[color:var(--edu-navy)]">{ev.title}</h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#666C84]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                          {ev.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                          {ev.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => bookEvent(ev.id, ev.title)}
                    disabled={booked}
                    className={`w-full shrink-0 rounded-full px-6 py-2.5 text-xs font-bold transition sm:w-auto ${
                      booked ? "bg-[#E9F8EF] text-[#15803D]" : "bg-[color:var(--edu-navy)] text-white hover:bg-[color:var(--edu-accent)]"
                    }`}
                  >
                    {booked ? "Seat Reserved ✓" : "Book A Seat"}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-7 text-center">
            <Link href="/templates/eduquest/events" className="text-xs font-bold text-[color:var(--edu-navy)] underline decoration-[color:var(--edu-accent)] underline-offset-4 hover:text-[color:var(--edu-accent)]">
              View full event calendar →
            </Link>
          </div>
        </div>
      </section>

      {/* 7. EXPERT INSTRUCTORS */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="edu-shell">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-[40px]">
                Expert <span className="text-[color:var(--edu-accent)]">Instructors</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#666C84]">
                Learn directly from practitioners mentoring thousands of graduates worldwide.
              </p>
            </div>
            <Link
              href="/templates/eduquest/instructors"
              className="inline-flex items-center gap-2 rounded-full border border-[#DDE0F2] px-5 py-2.5 text-xs font-bold text-[color:var(--edu-navy)] transition hover:border-[color:var(--edu-accent)] hover:text-[color:var(--edu-accent)]"
            >
              Meet All Mentors
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INSTRUCTORS.map((inst) => (
              <div
                key={inst.id}
                className="group rounded-[20px] border border-[#ECEEF6] bg-[#FAFAFD] p-3 text-center transition hover:border-[color:var(--edu-accent)]/40 hover:bg-white hover:shadow-xl hover:shadow-indigo-950/[0.06]"
              >
                <div className="relative aspect-[4/4.3] overflow-hidden rounded-[16px] bg-[#ECEEFE]">
                  <img
                    src={inst.image}
                    alt={inst.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <span className={`absolute bottom-3 left-1/2 flex h-7 -translate-x-1/2 items-center gap-1 rounded-full ${inst.badgeColor} px-3 text-[10.5px] font-bold text-white shadow`}>
                    <Star className="h-3 w-3 fill-white" />
                    {inst.students} learners
                  </span>
                </div>
                <div className="py-4">
                  <h3 className="text-[16px] font-bold text-[color:var(--edu-navy)]">{inst.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[#666C84]">
                    {inst.role} · {inst.courses} courses
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="w-full bg-[#F7F8FD] py-16 sm:py-24">
        <div className="edu-shell">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[color:var(--edu-navy)] sm:text-[38px]">
                Our Happy Students <br />
                <span className="text-[color:var(--edu-accent)]">Say About Us</span>
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE0F2] bg-white text-[color:var(--edu-navy)] transition hover:border-[color:var(--edu-accent)] hover:bg-[color:var(--edu-accent)] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--edu-accent)] text-white shadow-sm transition hover:bg-[color:var(--edu-hover)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-8 grid items-center gap-8 rounded-[24px] border border-[#E7E9F4] bg-white p-6 shadow-sm sm:grid-cols-12 sm:p-8"
              >
                <div className="sm:col-span-5">
                  <img
                    src={currentTestimonial.image}
                    alt={currentTestimonial.name}
                    className="aspect-[4/3.6] w-full rounded-[18px] object-cover"
                  />
                </div>
                <div className="sm:col-span-7">
                  <Quote className="h-9 w-9 text-[color:var(--edu-accent)]/35" />
                  <p className="mt-3 text-[15px] leading-relaxed text-[#434962]">
                    &ldquo;{currentTestimonial.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--edu-tint)] text-xs font-extrabold text-[color:var(--edu-accent)]">
                      {currentTestimonial.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[color:var(--edu-navy)]">{currentTestimonial.name}</p>
                      <p className="text-xs text-[#666C84]">{currentTestimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 9. REGISTER NOW */}
      <section className="relative w-full overflow-hidden bg-[color:var(--edu-navy)] py-16 sm:py-24">
        <img
          src={photo12.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="edu-shell relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="text-white lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-[42px]">
              Register Now &amp; Get Free <span className="text-[color:var(--edu-accent)]">Online Academy</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300">
              Join 29,000+ ambitious learners getting live workshops, starter templates, and direct career mentorship inside EduQuest.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 rounded-[20px] bg-white p-5 text-center text-[color:var(--edu-navy)] shadow-xl sm:p-6">
              {REGISTER_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10.5px] font-semibold text-[#666C84] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-6 shadow-2xl sm:p-8 lg:col-span-6">
            {regDone ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--edu-tint)] text-[color:var(--edu-accent)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-[color:var(--edu-navy)]">Application Received!</h3>
                <p className="mt-2 text-sm text-[#666C84]">
                  Thanks, {regName}! We&apos;ll send your free invite to{" "}
                  <span className="font-semibold text-[color:var(--edu-navy)]">{regEmail}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRegDone(false);
                    setRegName("");
                    setRegEmail("");
                    setRegPhone("");
                    setRegMessage("");
                  }}
                  className="mt-6 rounded-full bg-[color:var(--edu-navy)] px-6 py-2.5 text-xs font-bold text-white"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <h3 className="text-xl font-bold text-[color:var(--edu-navy)]">Fill Your Registration</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Full Name *"
                    className="h-11 rounded-xl border border-[#E4E6F2] bg-[#F8F9FD] px-4 text-sm outline-none focus:border-[color:var(--edu-accent)] focus:bg-white"
                  />
                  <input
                    required
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="h-11 rounded-xl border border-[#E4E6F2] bg-[#F8F9FD] px-4 text-sm outline-none focus:border-[color:var(--edu-accent)] focus:bg-white"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="h-11 rounded-xl border border-[#E4E6F2] bg-[#F8F9FD] px-4 text-sm outline-none focus:border-[color:var(--edu-accent)] focus:bg-white"
                  />
                  <select
                    value={regSubject}
                    onChange={(e) => setRegSubject(e.target.value)}
                    className="h-11 rounded-xl border border-[#E4E6F2] bg-[#F8F9FD] px-4 text-sm text-[color:var(--edu-navy)] outline-none focus:border-[color:var(--edu-accent)]"
                  >
                    <option>Web Development</option>
                    <option>UI/UX Design</option>
                    <option>Data Science &amp; AI</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={regMessage}
                  onChange={(e) => setRegMessage(e.target.value)}
                  placeholder="Tell us about your learning goals..."
                  className="w-full resize-none rounded-xl border border-[#E4E6F2] bg-[#F8F9FD] p-4 text-sm outline-none focus:border-[color:var(--edu-accent)] focus:bg-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[color:var(--edu-accent)] px-7 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-[color:var(--edu-hover)]"
                >
                  Apply For It
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 10. LATEST NEWS FEED */}
      <section className="w-full bg-white py-16 sm:py-24">
        <div className="edu-shell">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[color:var(--edu-navy)] sm:text-[40px]">
                Our Latest <span className="text-[color:var(--edu-accent)]">News Feed</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#666C84]">
                Stories, study blueprints, and career insights straight from our mentors.
              </p>
            </div>
            <Link
              href="/templates/eduquest/blog"
              className="inline-flex items-center gap-2 rounded-full border border-[#DDE0F2] px-5 py-2.5 text-xs font-bold text-[color:var(--edu-navy)] transition hover:border-[color:var(--edu-accent)] hover:text-[color:var(--edu-accent)]"
            >
              Read All Articles
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => openArticle(featuredNews)}
              className="group relative min-h-[380px] overflow-hidden rounded-[22px] bg-[color:var(--edu-navy)] text-left lg:col-span-6"
            >
              <img
                src={featuredNews.image}
                alt={featuredNews.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--edu-deep)]/90 via-[color:var(--edu-deep)]/35 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-7 text-white">
                <span className="w-fit rounded-full bg-[color:var(--edu-accent)] px-3 py-1 text-[11px] font-bold">
                  {featuredNews.category}
                </span>
                <h3 className="mt-3 text-2xl font-bold leading-snug">{featuredNews.title}</h3>
                <p className="mt-2 text-xs text-slate-200">
                  {featuredNews.date} · {featuredNews.readTime}
                </p>
              </div>
            </button>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              {smallNews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openArticle(item)}
                  className="group overflow-hidden rounded-[18px] border border-[#ECEEF6] bg-[#FAFAFD] p-3 text-left transition hover:border-[color:var(--edu-accent)]/40 hover:bg-white hover:shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-32 w-full rounded-[12px] object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="px-1 pt-3">
                    <span className="rounded bg-[color:var(--edu-tint)] px-2 py-0.5 text-[10px] font-bold uppercase text-[color:var(--edu-accent)]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 line-clamp-2 text-[14px] font-bold leading-snug text-[color:var(--edu-navy)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#666C84]">
                      <Calendar className="h-3 w-3 text-[color:var(--edu-accent)]" />
                      {item.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
