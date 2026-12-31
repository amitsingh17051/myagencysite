import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { AgencyIntro, NextStep } from "@/components/public/AgencyIntro";
export const dynamic = "force-dynamic";

export function generateMetadata() {
  return pageMetadata("/process", {title:"Our Website & App Development Process", description:"See how we scope, design, build and launch websites and apps. Find out what to prepare and when you can review each stage."});
}
import {stages} from "./stages";

export default function Process() {
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
    <AgencyIntro label="Process" title="From a first conversation to launch" intro="Bring a rough idea, a link to your current website or a sketch. Here is what we review together as a typical project takes shape." />
    <ol className="mb-10">{stages.map(([title,body,result],index) =>
      <li key={title} className="grid gap-4 border-b border-white/10 py-9 md:grid-cols-[4rem_1fr_1.5fr]">
        <span className="font-mono text-gold">0{index+1}</span>
        <h2 className="font-display text-3xl">{title}</h2>
        <div className="leading-7 text-zinc-300"><p>{body}</p><p className="mt-3 text-gold-soft">{result}</p></div>
      </li>)}</ol>
    <div className="flex flex-wrap items-center gap-6"><NextStep/><Link href="/services" className="text-gold">Browse services →</Link></div>
  </section>;
}
