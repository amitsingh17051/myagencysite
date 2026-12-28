import Link from "next/link";
import {ArrowRight,ArrowUpRight,Plus} from "lucide-react";
import {getServicesByScope,getPublishedProjects,getFeaturedTestimonials,getSiteSettings,DEFAULT_SETTINGS} from "@/lib/data";
import {ProjectCard} from "@/components/public/ProjectCard";
import {Showcase} from "@/components/public/Showcase";
import {ContactForm} from "@/components/public/ContactForm";
import photos from "./industries/photography.json";
import {industries} from "./industries/data";
import {designs} from "./industries/templates";

export const dynamic="force-dynamic";

export default async function HomePage(){
  const [services,projects,quotes,settings]=await Promise.all([
    getServicesByScope("AGENCY"),getPublishedProjects({featuredOnly:true,limit:2}),getFeaturedTestimonials(),getSiteSettings()
  ]);
  const slides=["real-estate","restaurants","e-commerce","healthcare","education","logistics"].map(slug=>{
    const design=designs.find(d=>d[0]===slug)!;
    return {brand:design[1],title:design[2],sector:industries.find(i=>i.slug===slug)!.name,
      image:photos[slug as keyof typeof photos][0],href:"/industries/"+slug+"#templates"};
  });
  return <>
    <div className="mts-wrap">
      <section className="mts-hero">
        <div><p className="mts-label">{settings.heroBadge===DEFAULT_SETTINGS.heroBadge ? "Software development agency · New Delhi" : settings.heroBadge}</p>
          <h1>{settings.heroHeadline===DEFAULT_SETTINGS.heroHeadline ? <>We build websites<br/><em>and custom apps.</em></> : settings.heroHeadline}</h1>
        </div>
        <div className="mts-intro">
          <p>{settings.heroSubcopy===DEFAULT_SETTINGS.heroSubcopy ? "From your first website to a booking system for your whole team, we design, build and launch software that fits how you work." : settings.heroSubcopy}</p>
          <Link className="mts-button" href="#start">Tell us about your project <ArrowRight size={17}/></Link>
          <Link className="mts-more" href="/cost-calculator">Estimate your project cost <ArrowRight size={16}/></Link>
        </div>
      </section>
      <Showcase slides={slides}/>
      <div className="mts-stack">{["React","Next.js","TypeScript","Python","PostgreSQL","AWS","Docker"].map(tool=><span key={tool}>{tool}</span>)}</div>
    </div>
    <div className="mts-white">
      <section className="mts-wrap mts-split">
        <div><p className="mts-label">Services</p><h2>What can we<br/><em>build for you?</em></h2>
        <Link className="mts-more" href="/process">How we work <ArrowRight size={17}/></Link></div>
        <div>{services.map((s,i)=><Link key={s.id} className="mts-service" href={"/services/"+s.slug}><small>0{i+1}</small>{s.title}<ArrowUpRight size={20}/></Link>)}</div>
      </section>
    </div>
    <section className="mts-wrap mts-split">
      <div><p className="mts-label">Industries</p><h2>Start with <em>your business.</em></h2>
      <p className="mts-body">Explore twelve editable designs, from clinic appointment pages to restaurant menus. Download a template or ask us to build a custom version.</p></div>
      <div>{industries.map((item,i)=><details key={item.slug} name="industries" open={i===0}>
        <summary>{item.name}<Plus size={20}/></summary><p>{item.title}</p>
        <Link className="mts-more" href={"/industries/"+item.slug}>View solutions and templates <ArrowRight size={16}/></Link>
      </details>)}</div>
    </section>
    {projects.length>0&&<section className="mts-wrap pb-16"><h2 className="mts-heading">Selected work</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">{projects.map(project=><ProjectCard key={project.id} project={project}/>)}</div>
      <Link href="/services#work" className="mts-more">See all projects <ArrowRight size={17}/></Link>
    </section>}
    {quotes.length>0&&<div className="mts-white"><section className="mts-wrap mts-split">
      <h2>Client <em>stories.</em></h2><div>{quotes.map(q=><blockquote className="mb-6" key={q.id}>“{q.quote}”<cite className="mt-3 block text-sm">{[q.clientName,q.role,q.company].filter(Boolean).join(" · ")}</cite></blockquote>)}</div>
    </section></div>}
    <section id="start" className="mts-wrap mts-split scroll-mt-16">
      <div><p className="mts-label">Start a project</p><h2>What would you <em>like to change?</em></h2>
        <p className="mts-body">Share a task you want to simplify, a site you want to improve or a rough idea for a new product.</p>
        <a className="mts-more" href={"mailto:"+settings.email}>{settings.email} ↗</a></div>
      <ContactForm/>
    </section>
  </>
}
