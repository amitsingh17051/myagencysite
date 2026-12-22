import Link from "next/link";
import type { Project } from "@prisma/client";
import { ArrowUpRight } from "lucide-react";
import { categoryLabel } from "@/lib/format";

const categoryGradients: Record<string, string> = {
  WEB: "from-[#d4b886]/20 via-[#2a241b]/40 to-[#0c0d10]",
  MOBILE: "from-sky-500/20 via-indigo-950/50 to-[#0c0d10]",
  FULLSTACK: "from-emerald-500/18 via-zinc-900/60 to-[#0c0d10]",
  DEVOPS: "from-amber-500/18 via-slate-900/60 to-[#0c0d10]",
};

export function ProjectCard({ project }: { project: Project }) {
  const gradient = categoryGradients[project.category] || categoryGradients.WEB;

  return (
    <Link
      href={`/work/${project.slug}`}
      className="card-surface group flex flex-col overflow-hidden rounded-2xl"
    >
      <div className={`relative h-48 overflow-hidden border-b border-white/[0.07] bg-gradient-to-br ${gradient}`}>
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-200">
                {categoryLabel(project.category)}
              </span>
              <span className="text-xs text-zinc-400">{project.year}</span>
            </div>
            <div className="font-display text-3xl leading-tight text-white/85 italic">
              {project.title.split("—")[0]?.trim()}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#d4b886]">
              {categoryLabel(project.category)} · {project.year}
            </p>
            <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#f4f4f5] transition group-hover:text-[#e6d2ad]">
              {project.title}
            </h3>
          </div>
          <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition group-hover:border-[#d4b886]/50 group-hover:text-[#d4b886]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        {project.techStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-1 py-0.5 text-[11px] text-zinc-500">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
