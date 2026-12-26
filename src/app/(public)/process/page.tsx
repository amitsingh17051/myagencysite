import Link from "next/link";
import { AgencyIntro, NextStep } from "@/components/public/AgencyIntro";
export const dynamic = "force-dynamic";

export const metadata = {title:"Our process", description:"What to prepare, review and expect from the first conversation through launch."};
const stages = [
  ["Define the first release","Tell us who will use the product, what they need to do and where they get stuck today.","A short brief with priorities and a proposed scope."],
  ["Walk through the screens","We sketch the main journey, including what happens when information is missing. You review the flow on the devices your customers use.","A screen plan and a list of decisions to approve."],
  ["Build and review","We connect the interface to the database and any external services. You try the main tasks with sample data.","A working preview and a list of changes before launch."],
  ["Prepare for launch","We check mobile layouts, permissions, search visibility and backups. Together we agree on a launch window and a rollback plan.","A launch checklist and a deployment plan."],
  ["Hand over the site","We walk through the everyday admin tasks and agree on who will monitor the service and handle future changes.","An operating guide and clear support responsibilities."],
];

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
