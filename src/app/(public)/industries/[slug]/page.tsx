import { StoreGallery } from "../StoreGallery";
import previews from "../previews.json";
import { pageMetadata } from "@/lib/pageMetadata";
import { PharmacyGallery } from "../PharmacyGallery";
import photos from "../photography";
import { TemplateGallery } from "../TemplateGallery";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft,ArrowUpRight,ArrowRight} from "lucide-react";
import {industryFor,industries} from "../data";
import {estimate} from "../../cost-calculator/pricing";

type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){
  const item=industryFor((await params).slug);
  if(!item)return {};
  return pageMetadata(`/industries/${item.slug}`, {title:item.searchTitle,description:item.searchDescription});
}

export default async function Industry({params}:Props){
  const item=industryFor((await params).slug);
  if(!item)notFound();
  const {name,searchTitle,lead,starter,steps,question,answer,slug,icon:Icon}=item;
  const quote=estimate(0,[],false,false);
  const contact="/contact?type=AGENCY&industry="+slug;
  return <article className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
    <Link href="/services#industries" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold"><ArrowLeft size={15}/>All industries</Link>
    <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.55fr_1fr]">
      <div>
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em] text-gold"><Icon size={23}/>{name}</p>
        <h1 className="font-display mt-5 text-5xl leading-[1.06] sm:text-6xl">{searchTitle}</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-300">{lead}</p>
        <Link href={contact} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-obsidian hover:bg-gold-soft">Request a consultation <ArrowUpRight size={17}/></Link>
        <a href="#templates" className="mt-5 block text-gold-soft hover:underline">{Object.hasOwn(previews,slug) ? "Preview and change colours ↓" : slug==="education" ? "Preview EduQuest academy ↓" : slug==="healthcare" ? "Preview ClearMed hospital ↓" : slug==="pharmacy" ? "Customise the pharmacy template ↓" : slug==="real-estate" ? "Preview Havenly and 2 HTML templates ↓" : "Compare two website designs ↓"}</a>
      </div>
      <aside className="rounded-3xl border border-gold/25 bg-gradient-to-br from-[#2b251f] to-[#141519] p-7">
        <h2 className="text-xs uppercase tracking-widest text-gold">Starter website · Up to 5 pages</h2>
        <p className="font-display mt-4 text-4xl text-gold-soft">{quote.range}</p>
        <p className="mt-1 text-sm text-muted">{quote.delivery} from kickoff</p>
        <p className="my-5 border-y border-white/10 py-5 leading-7">{starter}</p>
        <p className="text-sm leading-6 text-muted">Hosting, domains, third-party services and applicable taxes are billed separately.</p>
        <Link href="/cost-calculator" className="mt-5 inline-flex items-center gap-2 text-sm text-gold-soft">Estimate website costs <ArrowRight size={16}/></Link>
      </aside>
    </div>
    {slug === "pharmacy" ? <PharmacyGallery /> : slug!=="e-commerce" && Object.hasOwn(previews,slug) ? <StoreGallery slug={slug as keyof typeof previews}/> : <TemplateGallery photos={photos[slug as keyof typeof photos]} slug={slug} name={name} />}
    <section className="mt-16 border-t border-white/10 pt-10">
      <p className="text-xs uppercase tracking-widest text-gold">Custom application · Quoted separately</p>
      <h2 className="font-display mt-3 text-4xl sm:text-5xl">Custom features for {name.toLowerCase()}</h2>
      <ol className="mt-7 grid gap-4 md:grid-cols-3">{steps.map(([label,description],i)=>
        <li className="card-surface rounded-2xl p-6" key={label}>
          <span className="text-sm text-gold">0{i+1}</span>
          <h3 className="mt-5 text-lg font-semibold">{label}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
        </li>)}</ol>
    </section>
    <section className="my-12 max-w-3xl">
      <h2 className="font-display text-3xl">{question}</h2>
      <p className="mt-3 leading-7 text-zinc-300">{answer}</p>
      <Link href={contact+"&scope=custom"} className="mt-5 inline-flex items-center gap-2 text-gold-soft">Discuss a custom application <ArrowUpRight size={16}/></Link>
    </section>
    <nav aria-label="Other industries" className="flex flex-wrap gap-4 border-t border-white/10 pt-6 text-sm text-muted">
      {industries.filter(i=>i.slug!==slug).map(i=><Link key={i.slug} className="hover:text-gold" href={"/industries/"+i.slug}>{i.name}</Link>)}
    </nav>
  </article>
}
