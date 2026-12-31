import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { AgencyIntro, NextStep } from "@/components/public/AgencyIntro";
export const dynamic = "force-dynamic";
import { getSiteSettings } from "@/lib/data";

export function generateMetadata() {
  return pageMetadata("/about", { title: "About Our Software Agency in Delhi", description: "Meet the team behind Metro Tech Seva in Delhi and learn how we build websites, mobile apps and cloud infrastructure for businesses." });
}

export default async function About() {
  const site = await getSiteSettings();
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
    <AgencyIntro label="About" title={site.agencyName} intro="We build websites and mobile apps for businesses, and run a neighbourhood cyber cafe. Both parts of our work start with watching how people use technology." />
    <div className="grid gap-10 py-12 md:grid-cols-2">
      <article>
        <h2 className="font-display text-4xl text-gold">The agency</h2>
        <p className="my-5 leading-7 text-zinc-300">A shop owner needs to update prices. A customer wants to book from a phone. We turn everyday tasks like these into screens you can try, then build the software and set up its hosting.</p>
        <Link href="/services#work" className="text-gold hover:underline">Explore our work →</Link>
      </article>
      <article>
        <h2 className="font-display text-4xl text-gold">{site.cafeName}</h2>
        <p className="my-5 leading-7 text-zinc-300">At the cafe we help people fill in forms, prepare documents and print from their phones. That experience shapes how we design file uploads, instructions and error messages.</p>
        <Link href="/cyber-cafe" className="text-gold hover:underline">Find the cafe and check prices →</Link>
      </article>
    </div>
    <NextStep href="/process" label="See how we work" />
  </section>;
}
