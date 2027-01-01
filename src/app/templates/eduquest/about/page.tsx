"use client";

import photo14 from "@/app/templates/eduquest/images/video-banner.webp";
import React from "react";
import Link from "next/link";
import { ArrowRight, Award, BadgeCheck, BookOpen, Globe, Users } from "lucide-react";
import { PARTNER_LOGOS, REGISTER_STATS } from "@/app/templates/eduquest/data/education";
import { PageBanner } from "@/app/templates/eduquest/components/PageBanner";

const VALUES = [
  {
    icon: BadgeCheck,
    title: "Practical, Project-First Curriculum",
    desc: "Every track centers on portfolio-ready apps, dashboards, and design systems reviewed by practicing mentors.",
  },
  {
    icon: Users,
    title: "Small-Cohort Live Feedback",
    desc: "Weekly office hours, peer critiques, and responsive Discord study channels keep you supported from week one.",
  },
  {
    icon: Award,
    title: "Career-Ready Outcomes",
    desc: "Hiring fairs, mock interviews, and direct introductions to our partner engineering and design teams.",
  },
  {
    icon: BookOpen,
    title: "Lifetime Material Access",
    desc: "Revisit every recorded lesson, starter kit, and updated framework guide whenever your career evolves.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageBanner
        title="About"
        accent="EduQuest"
        subtitle="We build practical, mentor-led education pathways that empower ambitious learners around the globe."
        crumb="About Us"
      />

      <section className="w-full bg-white py-16 sm:py-24">
        <div className="edu-shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={photo14.src}
              alt="EduQuest seminar hall"
              className="aspect-[16/10.5] w-full rounded-[24px] object-cover shadow-xl"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[color:var(--edu-accent)]">
              Our Mission
            </span>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[color:var(--edu-navy)] sm:text-4xl">
              Making World-Class Mentorship Accessible Anywhere
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#666C84]">
              Founded by educators, software architects, and product designers,
              EduQuest closes the gap between passive video libraries and real
              workplace readiness. We combine flexible online study with human
              feedback so learners finish what they start—and build work they are
              proud to share.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-[#ECEEF6] bg-[#F7F8FD] p-5 text-center">
              {REGISTER_STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-[color:var(--edu-navy)]">{s.value}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#666C84]">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/templates/eduquest/courses"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--edu-accent)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[color:var(--edu-hover)]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/templates/eduquest/contact"
                className="rounded-full border border-[#DDE0F2] px-6 py-3 text-sm font-semibold text-[color:var(--edu-navy)] transition hover:border-[color:var(--edu-accent)]"
              >
                Talk to Admissions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F7F8FD] py-16 sm:py-24">
        <div className="edu-shell">
          <h2 className="text-center text-3xl font-extrabold text-[color:var(--edu-navy)]">
            Why Students <span className="text-[color:var(--edu-accent)]">Choose Us</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-[20px] border border-[#E7E9F4] bg-white p-6 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--edu-tint)] text-[color:var(--edu-accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[color:var(--edu-navy)]">{v.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#666C84]">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 text-center">
        <div className="edu-shell">
          <p className="text-xs font-bold uppercase tracking-wider text-[#666C84]">
            Trusted by learners &amp; teams at
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER_LOGOS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center gap-2 text-sm font-bold text-[#8A90A8]"
              >
                <Globe className="h-4 w-4" />
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
