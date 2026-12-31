import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { AgencyIntro, NextStep } from "@/components/public/AgencyIntro";
export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import { getServicesByScope } from "@/lib/data";
import { Check } from "lucide-react";
import { cache } from "react";

type Props = { params: Promise<{slug:string}> };
const findService = cache(async (slug:string) => {
  const services = await getServicesByScope("AGENCY");
  const service = services.find(s => s.slug === slug);
  if (!service) notFound();
  return { service, others: services.filter(s => s.slug !== slug) };
});

const searchCopy: Record<string, { title: string; description: string }> = {
  "web-application-development": {
    title: "Custom Web Application Development",
    description: "Build a customer portal, booking system or business dashboard with Next.js and TypeScript. Explore features and estimate the cost of your web application.",
  },
  "mobile-app-development": {
    title: "Android & iOS App Development",
    description: "Plan a cross-platform app for Android and iOS. Discuss offline access, notifications and app store releases, then estimate your mobile development budget.",
  },
  "production-aws-deployment": {
    title: "AWS Deployment & Docker Services",
    description: "Plan an AWS deployment or migration with Docker, automated releases and rollback options. Discuss your current setup, expected traffic and downtime.",
  },
  "security-hardening": {
    title: "Web Application Security & Server Hardening",
    description: "Request a review of your website, access controls and server configuration. Prioritise security fixes and plan how to verify them after deployment.",
  },
  "technical-seo": {
    title: "Technical SEO Audits & Implementation",
    description: "Find crawl issues, duplicate URLs and slow pages. Get a technical SEO audit and help implementing fixes for metadata, sitemaps and structured data.",
  },
};

export async function generateMetadata({params}:Props) {
  const {service} = await findService((await params).slug);
  const metadata = Object.hasOwn(searchCopy, service.slug)
    ? searchCopy[service.slug]
    : { title: service.title, description: service.shortDesc };
  return pageMetadata(`/services/${service.slug}`, metadata);
}

const briefs: Record<string,string> = {
  "web-application-development":"Share a page you like and describe the most important action a visitor should take. Tell us who will update your content.",
  "mobile-app-development":"Which devices do customers use? Describe one task they should be able to finish on a phone, including what should work offline.",
  "production-aws-deployment":"Tell us where the app runs today, what traffic you expect and how long it can be offline during a move. Keep credentials private.",
  "security-hardening":"List the systems you own, who uses them and which permissions need review. Please leave passwords and customer records out of your enquiry.",
  "technical-seo":"Share your public website URL, the pages you want customers to discover and any recent changes in search traffic.",
};

export default async function Service({params}:Props) {
  const {service,others} = await findService((await params).slug);
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
    <AgencyIntro label="Services" title={service.title} intro={service.shortDesc}/>
    <div className="grid gap-10 py-12 lg:grid-cols-[1.45fr_1fr]">
      <div>
        {service.fullDesc && <p className="mb-7 leading-7 text-zinc-300">{service.fullDesc}</p>}
        {service.highlights.length > 0 && <>
          <h2 className="font-display text-4xl">What’s included</h2>
          <ul className="mt-5 divide-y divide-white/10">{service.highlights.map((item,i)=>
            <li key={i} className="flex gap-3 py-4"><Check size={19} className="shrink-0 text-gold"/>{item}</li>)}</ul>
        </>}
      </div>
      <aside className="card-surface self-start rounded-2xl p-7">
        <h2 className="font-display text-3xl text-gold-soft">What to send us</h2>
        <p className="my-5 leading-7 text-zinc-300">{Object.hasOwn(briefs,service.slug) ? briefs[service.slug] : "Tell us about your goals, current setup and preferred timeline."}</p>
        <NextStep href={`/contact?type=AGENCY&service=${encodeURIComponent(service.slug)}`} label="Discuss this service"/>
      </aside>
    </div>
    <nav aria-label="More services" className="flex flex-wrap gap-5 border-t border-white/10 pt-7 text-sm text-gold">
      <Link href="/cost-calculator">Estimate project costs →</Link>
      <Link href="/services#work">View project case studies →</Link>
      <Link href="/process">How we work →</Link>
      {others.map(s=><Link key={s.id} href={`/services/${s.slug}`}>{s.title} →</Link>)}
    </nav>
  </section>;
}
