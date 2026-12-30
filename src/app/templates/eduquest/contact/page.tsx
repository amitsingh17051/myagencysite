"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageBanner } from "@/app/templates/eduquest/components/PageBanner";
import { useEdu } from "@/app/templates/eduquest/components/EduProvider";

export default function ContactPage() {
  const { showToast } = useEdu();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [track, setTrack] = useState("Web Development");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    showToast("Registration submitted! Admissions will reply shortly.");
  };

  return (
    <div className="w-full">
      <PageBanner
        title="Contact &"
        accent="Apply Now"
        subtitle="Have questions about cohorts, scholarships, or team access? Reach our admissions team anytime."
        crumb="Contact"
      />

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="edu-shell grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {[
              { icon: Phone, label: "Admissions Hotline", value: "+1 (800) 456-7890" },
              { icon: Mail, label: "Email Support", value: "hello@eduquest.edu" },
              { icon: MapPin, label: "Learning Hub", value: "88 Innovation Blvd, Austin, TX 78701" },
              { icon: Clock, label: "Office Hours", value: "Mon – Sat · 8:00 AM – 7:00 PM CST" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-[20px] border border-[#E7E9F4] bg-[#F7F8FD] p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[color:var(--edu-accent)] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#666C84]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[color:var(--edu-navy)]">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-[24px] border border-[#E7E9F4] bg-[#FAFBFD] p-6 shadow-sm sm:p-9 lg:col-span-7">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--edu-tint)] text-[color:var(--edu-accent)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-4 text-2xl font-bold text-[color:var(--edu-navy)]">
                  We&apos;ve Got Your Application!
                </h2>
                <p className="mt-2 text-sm text-[#666C84]">
                  Thanks, {name}. Our advisor will reach out to{" "}
                  <span className="font-semibold text-[color:var(--edu-navy)]">{email}</span> regarding{" "}
                  <span className="font-semibold text-[color:var(--edu-navy)]">{track}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="mt-6 rounded-full bg-[color:var(--edu-navy)] px-6 py-2.5 text-xs font-bold text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-2xl font-bold text-[color:var(--edu-navy)]">
                  Fill Your Registration
                </h2>
                <p className="text-xs text-[#666C84]">
                  Demo mode — no database required.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name *"
                    className="h-12 rounded-xl border border-[#E4E6F2] bg-white px-4 text-sm outline-none focus:border-[color:var(--edu-accent)]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="h-12 rounded-xl border border-[#E4E6F2] bg-white px-4 text-sm outline-none focus:border-[color:var(--edu-accent)]"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="h-12 rounded-xl border border-[#E4E6F2] bg-white px-4 text-sm outline-none focus:border-[color:var(--edu-accent)]"
                  />
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="h-12 rounded-xl border border-[#E4E6F2] bg-white px-4 text-sm text-[color:var(--edu-navy)] outline-none focus:border-[color:var(--edu-accent)]"
                  >
                    <option>Web Development</option>
                    <option>UI/UX Design</option>
                    <option>Data Science &amp; AI</option>
                    <option>Digital Marketing</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your career goals, timeline, or questions..."
                  className="w-full resize-none rounded-xl border border-[#E4E6F2] bg-white p-4 text-sm outline-none focus:border-[color:var(--edu-accent)]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[color:var(--edu-accent)] px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-[color:var(--edu-hover)]"
                >
                  Apply For It
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
