"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, Camera, BriefcaseBusiness, MessageCircle } from "lucide-react";
import { NEWS_ARTICLES } from "@/app/templates/eduquest/data/education";
import { EduQuestLogo } from "./EduQuestLogo";
import { useEdu } from "./EduProvider";

export function EduFooter() {
  const { openArticle, showToast } = useEdu();
  const [newsEmail, setNewsEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim() || !newsEmail.includes("@")) {
      showToast("Please enter a valid email address.");
      return;
    }
    showToast("Subscribed to EduQuest updates!");
    setNewsEmail("");
  };

  const recentPosts = NEWS_ARTICLES.filter((a) => !a.featured).slice(0, 2);

  return (
    <footer className="w-full bg-[#161B45] text-white">
      {/* Newsletter Band */}
      <div className="border-b border-white/10 py-10">
        <div className="edu-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h3 className="text-2xl font-extrabold leading-tight">
            Subscribe Our Newsletter <br className="hidden sm:block" />
            For Latest Updates
          </h3>
          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              placeholder="Enter Your Email"
              className="h-12 flex-1 rounded-full border border-white/15 bg-white/10 px-5 text-sm text-white placeholder:text-slate-300 outline-none focus:border-[color:var(--edu-accent)]"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-[color:var(--edu-accent)] px-7 text-sm font-bold text-white transition hover:bg-[color:var(--edu-hover)]"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="edu-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/templates/eduquest">
            <EduQuestLogo light />
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-300">
            Flexible, mentor-led online education built to turn curiosity into
            real-world creative and engineering careers.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {[MessageCircle, Globe, Camera, BriefcaseBusiness].map((Icon, i) => (
              <button
                key={i}
                type="button"
                onClick={() => showToast("Social preview link.")}
                aria-label="Social link"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--edu-accent)] text-white transition hover:bg-white hover:text-[color:var(--edu-navy)]"
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-sm font-bold">Useful Links</h4>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
            <li><Link href="/templates/eduquest/about" className="transition hover:text-[color:var(--edu-accent)]">About Us</Link></li>
            <li><Link href="/templates/eduquest/courses" className="transition hover:text-[color:var(--edu-accent)]">All Courses</Link></li>
            <li><Link href="/templates/eduquest/events" className="transition hover:text-[color:var(--edu-accent)]">Upcoming Events</Link></li>
            <li><Link href="/templates/eduquest/instructors" className="transition hover:text-[color:var(--edu-accent)]">Instructors</Link></li>
            <li><Link href="/templates/eduquest/blog" className="transition hover:text-[color:var(--edu-accent)]">Blog &amp; News</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-sm font-bold">Tracks</h4>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
            {["Web Development", "UI/UX Design", "Data Science", "Digital Marketing"].map((c) => (
              <li key={c}>
                <Link href="/templates/eduquest/courses" className="transition hover:text-[color:var(--edu-accent)]">
                  {c}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/templates/eduquest/contact" className="transition hover:text-[color:var(--edu-accent)]">
                Contact Admissions
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="text-sm font-bold">Recent Post</h4>
          <div className="mt-4 space-y-3.5">
            {recentPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => openArticle(post)}
                className="flex items-center gap-3 text-left transition hover:opacity-85"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-14 w-16 shrink-0 rounded-lg object-cover"
                />
                <div>
                  <p className="line-clamp-2 text-xs font-semibold leading-snug text-white">
                    {post.title}
                  </p>
                  <p className="mt-1 text-[10.5px] text-slate-400">{post.date}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#12173B] py-4">
        <div className="edu-shell flex flex-col items-center justify-between gap-2 text-[11px] text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} EduQuest Academy. Multi-page Next.js template (no database).</p>
          <div className="flex gap-4">
            <Link href="/templates/eduquest/about" className="hover:text-white">Privacy Policy</Link>
            <Link href="/templates/eduquest/contact" className="hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
