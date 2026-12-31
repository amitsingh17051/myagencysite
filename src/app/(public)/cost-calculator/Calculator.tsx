"use client";

import {useState} from "react";
import {ArrowRight, Check, Globe, Smartphone, Layers, BrainCircuit, Download, RotateCcw, Clock3} from "lucide-react";
import {ContactForm} from "@/components/public/ContactForm";
import {estimate, projects, extras} from "./pricing";

const icons = [Globe, Smartphone, Layers, BrainCircuit];
const choice = (on:boolean) => "rounded-xl p-4 border text-left transition " + (on ? "border-gold bg-gold/10 text-gold-soft" : "border-white/10 hover:border-gold/60 bg-white/[.02]");
const note = "Planning estimate only. The upper end allows 20% for scope changes. Final pricing and dates depend on scope review.";

export default function Calculator(){
  const [index,project] = useState(0);
  const [selected,select] = useState<number[]>([]);
  const [fast,priority] = useState(false);
  const [usd,currency] = useState(false);
  const current = projects[index];
  const {money,lines,range,delivery,summary} = estimate(index,selected,fast,usd);
  const billing = "Note — Hosting, domain registration, third-party services and applicable taxes are billed separately.";
  const file = ["Metro Tech Seva · Project estimate", "metrotechseva.com",summary,note,billing].join("\n\n");
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="text-xs font-semibold tracking-[.18em] text-gold uppercase">Project cost calculator</p>
        <h1 className="font-display mt-3 text-5xl sm:text-6xl">Website and app <em className="text-gold-soft">cost calculator</em></h1>
        <p className="mt-3 text-muted">Choose a starting point and see how each feature affects cost and delivery.</p>
      </div>
      <div className="flex rounded-full border border-white/15 p-1">
        {["₹ INR","$ USD"].map((c,i)=><button key={c} aria-pressed={usd===!!i} onClick={()=>currency(!!i)} className={"rounded-full px-4 py-2 text-sm "+(usd===!!i?"bg-gold text-obsidian":"text-muted")}>{c}</button>)}
      </div>
    </div>
    <a href="#estimate" className="sticky top-[73px] z-30 flex flex-wrap justify-between gap-2 border-b border-gold/30 bg-obsidian p-4 text-sm text-gold-soft lg:hidden">View estimate ↓ <strong>{range}</strong></a>
    <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1.45fr_1fr]">
      <div className="space-y-8">
        <fieldset>
          <legend className="mb-4 text-lg"><span className="mr-3 text-sm text-gold">01</span>What are you building?</legend>
          <div className="grid grid-cols-2 gap-3">
            {projects.map((p,i)=>{
              const Icon=icons[i];
              return <button key={p.name} aria-pressed={index===i} onClick={()=>project(i)} className={choice(index===i)}>
                <span className="flex items-center justify-between"><Icon size={21}/>{index===i && <Check size={17}/>}</span>
                <span className="mt-3 block font-semibold">{p.name}</span>
                <span className="text-sm text-muted">From {money(p.price[Number(usd)])}</span>
              </button>
            })}
          </div>
          <p className="mt-3 text-sm text-zinc-300">Included · {current.scope}</p>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-lg"><span className="mr-3 text-sm text-gold">02</span>Which features do you need?</legend>
          {extras.map((item,i)=>{
            const included=index===2 && i===0;
            return <label key={item.name} className="flex cursor-pointer items-center gap-3 border-b border-white/10 py-3.5 text-sm">
              <input type="checkbox" className="size-5 shrink-0 accent-gold" disabled={included} checked={included||selected.includes(i)} onChange={e=>select(e.target.checked?[...selected,i]:selected.filter(x=>x!==i))}/>
              {item.name}<span className="ml-auto whitespace-nowrap text-gold-soft">{included?"Included":"+ "+money(item.price[Number(usd)])}</span>
            </label>
          })}
        </fieldset>
        <fieldset>
          <legend className="mb-4 text-lg"><span className="mr-3 text-sm text-gold">03</span>Delivery speed</legend>
          <div className="grid grid-cols-2 gap-3">
            {["Standard","Priority"].map((label,i)=><button key={label} aria-pressed={fast===!!i} className={choice(fast===!!i)} onClick={()=>priority(!!i)}>
              {label}<span className="block text-sm text-muted">{i?"25% surcharge":"Base price"}</span>
            </button>)}
          </div>
        </fieldset>
      </div>
      <aside id="estimate" className="scroll-mt-40 rounded-2xl border border-gold/30 bg-gradient-to-b from-[#29241e] to-[#15161a] p-5 sm:p-7 lg:sticky lg:top-24">
        <div className="flex items-center justify-between">
          <h2 className="text-xs tracking-widest text-gold uppercase">Your estimate</h2>
          <button className="flex items-center gap-1 text-xs text-zinc-300" onClick={()=>{project(0);select([]);priority(false);currency(false)}}><RotateCcw size={14}/>Reset</button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className="font-display my-4 text-3xl text-gold-soft sm:text-4xl">{range}</p>
          <p className="flex items-center gap-2 text-sm"><Clock3 size={16}/>{delivery} from kickoff</p>
        </div>
        <dl className="my-5 space-y-2 border-y border-white/10 py-4 text-sm">
          {lines.map(([label,value])=><div key={label} className="flex justify-between gap-3"><dt className="text-zinc-300">{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="text-xs leading-5 text-zinc-400">{note} INR and USD use separate fixed rates.</p>
        <a className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-gold p-3 text-sm font-semibold text-obsidian hover:bg-gold-soft" href="#enquire">Request a quote <ArrowRight size={16}/></a>
        <div className="mt-4 flex flex-wrap justify-center gap-5 text-sm text-gold-soft">
          <a download="MetroTechSeva-estimate.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(file)} className="flex items-center gap-2"><Download size={15}/>Download</a>
          <button onClick={()=>window.print()}>Print / Save PDF</button>
        </div>
        <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-5 text-gold-soft">{billing}</p>
      </aside>
    </div>
    <div id="enquire" className="mt-14 max-w-2xl scroll-mt-40">
      <h2 className="font-display mb-4 text-4xl">Discuss your project</h2>
      <ContactForm estimate={{project:current.name, range, summary}}/>
    </div>

    <div id="paper-estimate" className="hidden whitespace-pre-line">{file}</div>
    <style>{'@media print { body:has(#paper-estimate) * {visibility:hidden} #paper-estimate {display:block; visibility:visible; position:absolute; top:0; left:0; width:100%; padding:2cm; color:black; background:white; font:16px/2 sans-serif} body:has(#paper-estimate){background:white} body:has(#paper-estimate) :is(header,footer,main section>div:not(#paper-estimate),main section>a){display:none!important} }'}</style>
  </section>
}
