import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AgencyIntro({ label, title, intro }: {label:string; title:string; intro:string}) {
  return <header className="border-b border-white/10 pb-12">
    <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap gap-3 text-sm text-zinc-400">
      <Link className="hover:text-gold" href="/">Home</Link> /
      {label === "Services" ? <Link className="text-gold" href="/services">Services</Link> : <span className="text-gold">{label}</span>}
    </nav>
    <h1 className="font-display max-w-4xl text-5xl leading-[1.05] text-ink sm:text-7xl">{title}</h1>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">{intro}</p>
  </header>
}

export function NextStep({href="/contact?type=AGENCY", label="Start a project"}:{href?:string;label?:string}) {
  return <Link href={href} className="inline-flex items-center gap-3 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-[#14120e] hover:bg-gold-soft">{label}<ArrowUpRight size={17}/></Link>
}
