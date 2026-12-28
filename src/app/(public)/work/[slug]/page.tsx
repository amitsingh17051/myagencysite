import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, getSiteSettings } from "@/lib/data";
import { categoryLabel, safeHref } from "@/lib/format";
import { buildBreadcrumbJsonLd, getBaseUrl } from "@/lib/seo";
import { JsonLd } from "@/components/public/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.summary,
    openGraph: {
      title: project.seoTitle || project.title,
      description: project.seoDescription || project.summary,
      ...(project.coverImage ? { images: [{ url: project.coverImage }] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getProjectBySlug(slug), getSiteSettings()]);
  if (!project) notFound();

  const baseUrl = getBaseUrl();

  return (
    <article className="mx-auto max-w-5xl px-5 py-14 sm:px-6 sm:py-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", url: `${baseUrl}/` },
          { name: "Work", url: `${baseUrl}/work` },
          { name: project.title, url: `${baseUrl}/work/${project.slug}` },
        ])}
      />

      <Link
        href="/services#work"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition hover:text-[#d4b886]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      <header className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">
          {categoryLabel(project.category)} · {project.year}
          {project.clientName ? ` · ${project.clientName}` : ""}
        </p>
        <h1 className="font-display mt-3 text-4xl leading-[1.06] text-[#f4f4f5] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-300">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={safeHref(project.liveUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#d4b886] px-5 py-2.5 text-sm font-semibold text-[#14120e] transition hover:bg-[#e6d2ad]"
            >
              Visit Live Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={safeHref(project.repoUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.06]"
            >
              View Repository
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <Link
            href="/contact?type=AGENCY"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.06]"
          >
            Build Something Similar
          </Link>
        </div>
      </header>

      {project.coverImage && (
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
          <img
            src={project.coverImage}
            alt={project.title}
            className="max-h-[520px] w-full object-cover"
          />
        </div>
      )}

      {project.techStack.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2 border-y border-white/[0.08] py-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {project.challenge && (
          <section className="card-surface rounded-2xl p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4b886]">Challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.challenge}</p>
          </section>
        )}
        {project.solution && (
          <section className="card-surface rounded-2xl p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4b886]">Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.solution}</p>
          </section>
        )}
        {project.results && (
          <section className="card-surface rounded-2xl p-6">
            <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> Outcomes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.results}</p>
          </section>
        )}
      </div>

      {project.galleryImages.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {project.galleryImages.map((img, i) => (
            <div key={img + i} className="overflow-hidden rounded-2xl border border-white/10">
              <img src={img} alt={`${project.title} preview ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      )}

      <div className="card-surface mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-3xl text-[#f4f4f5]">Need a build like this?</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Talk directly with {settings.agencyName} about scope, security, SEO, and AWS hosting.
          </p>
        </div>
        <Link
          href="/contact?type=AGENCY"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d4b886] px-6 py-3 text-sm font-semibold text-[#14120e] transition hover:bg-[#e6d2ad]"
        >
          Request a Quote <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
