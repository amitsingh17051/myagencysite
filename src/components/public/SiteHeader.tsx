"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

const pages = [
  ["/services","Services & work"],["/process","How we work"],
  ["/services#industries","Industries"],["/about","About"],["/cost-calculator","Cost calculator"]
];

export function SiteHeader({agencyName}:{agencyName:string}){
  const [open,setOpen]=useState(false);
  const path=usePathname();
  return <>
    <Link href="/cost-calculator" className="mts-strip">Planning a project? <strong>Get a free estimate <ArrowRight size={14}/></strong></Link>
    <header className="mts-head">
      <div className="mts-wrap mts-row">
        <Link href="/" className="mts-logo" onClick={()=>setOpen(false)} aria-label={agencyName+" home"}>
          <svg aria-hidden="true" viewBox="0 0 40 32" width="37" fill="currentColor"><path d="M0 30 10 2h8L8 30zm12 0L22 2h8L20 30zm12 0 8-22 8 22h-8l-1-5-2 5z"/></svg>
          {agencyName}
        </Link>
        <nav aria-label="Main" id="public-nav" data-open={open}>
          {pages.map(([href,text])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={path===href?"page":undefined}>{text}</Link>)}
          <Link className="mts-contact" href="/contact?type=AGENCY" onClick={()=>setOpen(false)}>Let’s talk <ArrowRight size={15}/></Link>
        </nav>
        <button className="mts-menu" aria-controls="public-nav" aria-expanded={open} aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
  </>
}
