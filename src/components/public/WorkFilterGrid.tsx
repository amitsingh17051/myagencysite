"use client";

import { useState } from "react";
import type { Project } from "@prisma/client";
import { ProjectCard } from "./ProjectCard";

const filters = [
  { key: "ALL", label: "All Projects" },
  { key: "FULLSTACK", label: "Full-Stack" },
  { key: "WEB", label: "Web Apps" },
  { key: "MOBILE", label: "Mobile Apps" },
  { key: "DEVOPS", label: "DevOps & AWS" },
];

export function WorkFilterGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("ALL");

  const visible = active === "ALL" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            aria-pressed={active === f.key}
            type="button"
            onClick={() => setActive(f.key)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
              active === f.key
                ? "border-[#d4b886] bg-[#d4b886] text-[#14120e]"
                : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="card-surface rounded-2xl p-10 text-center text-sm text-zinc-400">
          {projects.length ? "No projects in this category yet. Try All Projects." : "Project examples are available on request."}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
