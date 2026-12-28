import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, SearchCheck, Server } from "lucide-react";
import { getSiteSettings, getPublishedProjects, getServicesByScope, getFeaturedTestimonials } from "@/lib/data";
import { computeCafeOpenStatus } from "@/lib/format";
import { ProjectCard } from "@/components/public/ProjectCard";
import { ServiceIcon } from "@/components/public/ServiceIcon";
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, featuredProjects, agencyServices, testimonials] = await Promise.all([
    getSiteSettings(), getPublishedProjects({ featuredOnly: true, limit: 2 }),
    getServicesByScope("AGENCY"), getFeaturedTestimonials(),
  ]);
  const cafeStatus = computeCafeOpenStatus(settings);
  return (
    <>
      {/* ======================== HERO (AGENCY 80%) ======================== */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-6 sm:pt-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4b886]/25 bg-[#d4b886]/[0.08] px-3.5 py-1.5 text-xs font-medium text-[#e6d2ad]">
            <span className="h-2 w-2 rounded-full bg-[#d4b886] shadow-[0_0_10px_rgba(212,184,134,0.8)]" />
            <span>{settings.heroBadge}</span>
          </div>

          <h1 className="font-display mt-7 text-[clamp(2.85rem,6.6vw,5.4rem)] leading-[1.03] tracking-[-0.02em] text-[#f4f4f5]">
            {settings.heroHeadline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {settings.heroSubcopy}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact?type=AGENCY"
              className="inline-flex items-center gap-2 rounded-full bg-[#d4b886] px-6 py-3.5 text-sm font-semibold text-[#14120e] transition hover:bg-[#e6d2ad]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#f4f4f5] transition hover:border-white/30 hover:bg-white/[0.06]"
            >
              View Case Studies
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/cyber-cafe"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/[0.07] px-4 py-2.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/15"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${cafeStatus.isOpen ? "bg-emerald-400" : "bg-zinc-400"}`} />
              {settings.cafeName}: {cafeStatus.label}
            </Link>
          </div>
        </div>

        {/* Core Pillars Strip */}
        <div className="mt-16 grid gap-3.5 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d4b886]/25 bg-[#d4b886]/10 text-[#d4b886]">
              <Server className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#f4f4f5]">Dev to AWS Production</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">Dockerized builds, SSL, CI/CD, PostgreSQL backups &amp; monitoring.</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d4b886]/25 bg-[#d4b886]/10 text-[#d4b886]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#f4f4f5]">Security by Default</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">Hardened auth, strict headers, Zod validation &amp; OWASP hygiene.</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d4b886]/25 bg-[#d4b886]/10 text-[#d4b886]">
              <SearchCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#f4f4f5]">Technical SEO Ready</h2>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">SSR speed, dynamic sitemaps, Open Graph &amp; JSON-LD schemas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== AGENCY SERVICES ======================== */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.07] px-5 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Capabilities</p>
            <h2 className="font-display mt-2 text-4xl leading-tight text-[#f4f4f5] sm:text-5xl">
              What can we <em className="text-[#e6d2ad]">build together?</em>
            </h2>
          </div>
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4b886] hover:text-[#e6d2ad]">
            Explore all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {agencyServices.map((service, idx) => (
            <Link href={`/services/${service.slug}`} key={service.id} className="card-surface flex flex-col transition hover:border-gold rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#d4b886]">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#f4f4f5]">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{service.shortDesc}</p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm text-gold">View service <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>
      {featuredProjects.length > 0 && (
      <section className="mx-auto max-w-6xl border-t border-white/[0.07] px-5 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Selected Work</p>
            <h2 className="font-display mt-2 text-4xl leading-tight text-[#f4f4f5] sm:text-5xl">
              Built, secured &amp; shipped <em className="text-[#e6d2ad]">to production.</em>
            </h2>
          </div>
          <Link href="/services#work" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4b886] hover:text-[#e6d2ad]">
            View full portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      )}
      {/* ======================== TESTIMONIALS ======================== */}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-6xl border-t border-white/[0.07] px-5 py-20 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Client Feedback</p>
          <h2 className="font-display mt-2 text-4xl text-[#f4f4f5] sm:text-5xl">Trusted for reliable launches.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <blockquote key={t.id} className="card-surface flex flex-col justify-between rounded-2xl p-6">
                <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 border-t border-white/[0.07] pt-4">
                  <div className="text-sm font-semibold text-[#f4f4f5]">{t.clientName}</div>
                  <div className="text-xs text-zinc-400">
                    {[t.role, t.company].filter(Boolean).join(" · ")}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl border-t border-white/10 px-5 py-16 sm:px-6">
        <h2 className="font-display text-4xl text-ink">Explore MetroTechSeva</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["/about","About the agency","Meet the business behind the builds."],
            ["/process","How we work","See what to expect at each stage."],
            ["/cyber-cafe","Cyber Cafe","Check rates, opening hours and directions."],
            ["/contact","Get in touch","Send a brief or ask a question."],
          ].map(([href,title,copy]) => (
            <Link key={href} href={href} className="border-t border-gold/40 pt-4 hover:text-gold">
              <span className="flex items-center justify-between font-semibold">{title}<ArrowUpRight size={17} /></span>
              <span className="mt-2 block text-sm text-zinc-400">{copy}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
