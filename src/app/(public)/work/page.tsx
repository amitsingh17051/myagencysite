import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/data";
import { WorkFilterGrid } from "@/components/public/WorkFilterGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description: "Explore our web applications, mobile apps, security hardening, and Docker/AWS production case studies.",
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Portfolio</p>
        <h1 className="font-display mt-3 text-5xl leading-[1.06] text-[#f4f4f5] sm:text-6xl">
          Selected builds &amp; <em className="text-[#e6d2ad]">case studies.</em>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Every project below can be created, edited, reordered, or toggled between draft and published directly from the admin panel.
        </p>
      </div>

      <div className="mt-12">
        <WorkFilterGrid projects={projects} />
      </div>
    </section>
  );
}
