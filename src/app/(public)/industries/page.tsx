import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {industries} from "./data";

export const metadata = {
  title:"Industries we serve",
  description:"Explore websites and custom software for clinics, property agencies, education, restaurants, online stores and logistics teams.",
};

export default function Industries(){
  return <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
    <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">Industries we serve</p>
    <h1 className="font-display mt-4 text-5xl leading-tight sm:text-7xl">What does your <em className="text-gold-soft">business need?</em></h1>
    <p className="mt-4 max-w-xl leading-7 text-muted">Choose your industry to compare a starter website with a custom application and plan your first release.</p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map(({name,slug,icon:Icon,title,steps})=>
        <Link key={slug} href={"/industries/"+slug} className="card-surface group rounded-2xl p-6">
          <div className="flex items-center justify-between text-gold"><Icon size={27}/><ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></div>
          <h2 className="font-display mt-7 text-4xl">{name}</h2>
          <p className="mt-2 text-sm text-gold-soft">{title}</p>
          <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-muted">{steps[0][0]} → {steps[1][0]} → {steps[2][0]}</p>
        </Link>)}
    </div>
    <Link href="/contact?type=AGENCY" className="mt-9 inline-flex items-center gap-2 text-gold-soft">Work in another industry? Tell us about it <ArrowUpRight size={17}/></Link>
  </section>
}
