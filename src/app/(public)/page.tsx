import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  SearchCheck,
  Server,
  Wifi,
  Coffee,
  Printer,
} from "lucide-react";
import {
  getSiteSettings,
  getPublishedProjects,
  getServicesByScope,
  getActiveMenuCategories,
  getFeaturedTestimonials,
  getFaqsByScope,
} from "@/lib/data";
import { computeCafeOpenStatus, formatPrice, safeHref } from "@/lib/format";
import { buildFaqJsonLd } from "@/lib/seo";
import { ProjectCard } from "@/components/public/ProjectCard";
import { ServiceIcon } from "@/components/public/ServiceIcon";
import { CafeStatusBadge } from "@/components/public/CafeStatusBadge";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { ContactForm } from "@/components/public/ContactForm";
import { JsonLd } from "@/components/public/JsonLd";

export const dynamic = "force-dynamic";

const processSteps = [
  { num: "01", title: "Discovery & Architecture", desc: "Scope, stack, database schema, security model, and SEO plan defined up front." },
  { num: "02", title: "Web & Mobile Build", desc: "Clean TypeScript/Next.js and mobile code with a tailored backend admin panel." },
  { num: "03", title: "Security & QA Hardening", desc: "OWASP checks, validation, strict headers, auth testing, and responsive QA." },
  { num: "04", title: "Docker & AWS Production", desc: "Containerized deploy, SSL, firewall rules, automated backups, and CI/CD." },
  { num: "05", title: "SEO & Ongoing Support", desc: "Sitemaps, structured data, Core Web Vitals tuning, and continuous improvements." },
];

export default async function HomePage() {
  const [settings, featuredProjects, agencyServices, menuCategories, testimonials, agencyFaqs] =
    await Promise.all([
      getSiteSettings(),
      getPublishedProjects({ featuredOnly: true, limit: 4 }),
      getServicesByScope("AGENCY"),
      getActiveMenuCategories(),
      getFeaturedTestimonials(),
      getFaqsByScope("AGENCY"),
    ]);

  const cafeStatus = computeCafeOpenStatus(settings);
  const previewMenuItems = menuCategories
    .flatMap((c) => c.items.filter((i) => i.isAvailable).map((i) => ({ ...i, category: c.name })))
    .slice(0, 6);

  return (
    <>
      {agencyFaqs.length > 0 && <JsonLd data={buildFaqJsonLd(agencyFaqs)} />}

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
              href="/work"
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
              End-to-end engineering, <em className="text-[#e6d2ad]">zero handoff gaps.</em>
            </h2>
          </div>
          <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4b886] hover:text-[#e6d2ad]">
            Explore all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {agencyServices.map((service, idx) => (
            <article key={service.id} className="card-surface flex flex-col rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#d4b886]">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#f4f4f5]">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{service.shortDesc}</p>
              {service.highlights.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-xs text-zinc-300">
                  {service.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4b886]/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ======================== FEATURED WORK ======================== */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.07] px-5 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Selected Work</p>
            <h2 className="font-display mt-2 text-4xl leading-tight text-[#f4f4f5] sm:text-5xl">
              Built, secured &amp; shipped <em className="text-[#e6d2ad]">to production.</em>
            </h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4b886] hover:text-[#e6d2ad]">
            View full portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* ======================== PROCESS ======================== */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.07] px-5 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">How We Ship</p>
          <h2 className="font-display mt-2 text-4xl leading-tight text-[#f4f4f5] sm:text-5xl">
            From idea to hardened AWS stack.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{settings.aboutSummary}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <div key={step.num} className="card-surface rounded-2xl p-5">
              <span className="font-mono text-xs font-semibold text-[#d4b886]">{step.num}</span>
              <h3 className="mt-3 text-sm font-semibold text-[#f4f4f5]">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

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

      {/* ======================== CYBER CAFE SPOTLIGHT (20%) ======================== */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-950/35 via-[#0e1312] to-[#0c0d10] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  Local Space · 20% Cafe
                </span>
                <CafeStatusBadge isOpen={cafeStatus.isOpen} label={cafeStatus.label} />
              </div>

              <h2 className="font-display mt-4 text-4xl leading-tight text-[#f4f4f5] sm:text-5xl">
                {settings.cafeName}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">
                {settings.cafeTagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {settings.cafeSpecs.slice(0, 6).map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-black/30 px-3 py-1 text-xs text-zinc-200"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2 text-xs text-zinc-300 sm:flex-row sm:flex-wrap sm:gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-emerald-400" />
                  {settings.cafeHoursLabel}
                </span>
                <a
                  href={safeHref(settings.mapUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-300"
                >
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  {settings.address}
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/cyber-cafe"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#071510] transition hover:bg-emerald-300"
                >
                  Full Menu &amp; Rates
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact?type=CAFE"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.06]"
                >
                  Cafe Inquiry
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.08] bg-black/35 p-5">
                <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    Popular Cafe Rates
                  </span>
                  <div className="flex items-center gap-2 text-emerald-300">
                    <Wifi className="h-3.5 w-3.5" />
                    <Printer className="h-3.5 w-3.5" />
                    <Coffee className="h-3.5 w-3.5" />
                  </div>
                </div>

                <ul className="divide-y divide-white/[0.06]">
                  {previewMenuItems.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-4 py-2.5">
                      <div>
                        <p className="text-sm font-medium text-[#f4f4f5]">{item.name}</p>
                        <p className="text-[11px] text-zinc-500">{item.category}</p>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-semibold text-emerald-300">
                        {formatPrice(item.price, settings.currencySymbol)}
                        {item.unit ? <span className="text-[11px] font-normal text-zinc-400"> / {item.unit}</span> : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== FAQ + CONTACT ======================== */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.07] px-5 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">FAQ</p>
            <h2 className="font-display mt-2 text-4xl leading-tight text-[#f4f4f5]">
              Common questions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Have a project idea, existing AWS server, or security/SEO audit in mind? Send a message and we&apos;ll reply promptly.
            </p>
            <div className="mt-7">
              <FaqAccordion items={agencyFaqs.slice(0, 4)} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4b886]">Get in Touch</p>
            <h2 className="font-display mt-2 mb-6 text-4xl leading-tight text-[#f4f4f5]">
              Let&apos;s build something solid.
            </h2>
            <ContactForm defaultType="AGENCY" />
          </div>
        </div>
      </section>
    </>
  );
}
