import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServicesByScope, getFaqsByScope, getPublishedProjects } from "@/lib/data";
import { ServiceIcon } from "@/components/public/ServiceIcon";
import { FaqAccordion } from "@/components/public/FaqAccordion";
import { WorkFilterGrid } from "@/components/public/WorkFilterGrid";
import { industries } from "../industries/data";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return pageMetadata("/services", {
    title: "Web, Mobile & Cloud Development Services",
    description: "Explore our web and mobile development, AWS, security and SEO services, eleven industry solutions and published project case studies.",
  });
}

export default async function ServicesPage() {
  const [services, projects, faqs] = await Promise.all([
    getServicesByScope("AGENCY"),
    getPublishedProjects(),
    getFaqsByScope("AGENCY"),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">Metro Tech Seva / Agency</p>
      <h1 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">
        Web, mobile <em className="text-gold-soft">&amp; cloud services</em>
      </h1>
      <nav aria-label="On this page" className="sticky top-[73px] z-20 mt-7 flex gap-1 border-y border-white/10 bg-obsidian/95 py-3 text-sm backdrop-blur-lg sm:top-[69px]">
        {["Services", "Industries", "Work"].map(label => (
          <a key={label} href={"#" + label.toLowerCase()} className="rounded-full px-3 py-2 text-gold-soft hover:bg-gold/10 sm:px-5">{label}</a>
        ))}
      </nav>

      <section id="services" className="scroll-mt-36 pt-10">
        <h2 className="font-display text-4xl sm:text-5xl">What we do</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <Link key={service.id} href={"/services/" + service.slug} className="card-surface rounded-2xl p-6">
              <div className="flex items-center justify-between text-gold">
                <ServiceIcon name={service.icon} className="size-6" />
                <ArrowUpRight size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{service.shortDesc}</p>
            </Link>
          ))}
          <Link href="/cost-calculator" className="flex flex-col justify-between gap-6 rounded-2xl border border-gold/30 bg-gold/10 p-6 text-gold-soft">
            <div><h3 className="font-display text-3xl">Plan your budget</h3>
            <p className="mt-2 text-sm leading-6">Choose features and compare estimated costs and delivery times.</p></div>
            <span className="flex items-center gap-2 text-sm">Open calculator <ArrowUpRight size={17}/></span>
          </Link>
        </div>
      </section>

      <section id="industries" className="scroll-mt-36 pt-14">
        <h2 className="font-display text-4xl sm:text-5xl">Industries we serve</h2>
        <p className="mt-3 text-muted">Explore 21 website templates across eleven industries. Compare layouts and try the interactive previews.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({name, slug, icon: Icon, title, steps}) => (
            <article key={slug} className="card-surface rounded-2xl p-6">
            <Link href={"/industries/" + slug} className="block hover:text-gold">
              <div className="flex items-center justify-between text-gold"><Icon size={25}/><ArrowUpRight size={20}/></div>
              <h3 className="font-display mt-5 text-3xl">{name}</h3>
              <p className="mt-2 text-sm text-gold-soft">{title}</p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-6 text-muted">{steps.map(step => step[0]).join(" → ")}</p>
            </Link>
            <Link href={"/industries/" + slug + "#templates"} className="mt-4 inline-flex text-sm text-gold-soft hover:underline">{slug==="education" ? "Preview EduQuest + 2 templates →" : slug==="healthcare" ? "Preview ClearMed hospital + 2 templates →" : ["b2b","travel","sweets","e-commerce","furniture","pharmacy"].includes(slug) ? "Preview & change colours →" : slug==="real-estate" ? "Preview Havenly + 2 templates →" : "View 2 templates →"}</Link>
            </article>
          ))}
        </div>
        <Link href="/contact?type=AGENCY" className="mt-6 inline-flex items-center gap-2 text-gold-soft">Tell us about another industry <ArrowUpRight size={16}/></Link>
      </section>

      <section id="work" className="scroll-mt-36 pt-14">
        <h2 className="font-display mb-6 text-4xl sm:text-5xl">Our work &amp; case studies</h2>
        <WorkFilterGrid projects={projects} />
      </section>
      {faqs.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display mb-6 text-4xl">Frequently asked questions</h2>
          <FaqAccordion items={faqs} />
        </section>
      )}
    </div>
  );
}
