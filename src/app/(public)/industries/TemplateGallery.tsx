"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import dynamic from "next/dynamic";
import { designs, renderSite } from "./templates";

const StorePreview = dynamic(() => import("./StoreGallery").then(m => m.StorePreview));
const EducationPreview = dynamic(() => import("./EducationPreview").then(m => m.EducationPreview));
const HospitalPreview = dynamic(() => import("./HospitalPreview").then(m => m.HospitalPreview));
const HavenlyPreview = dynamic(() => import("./HavenlyPreview").then(m => m.HavenlyPreview));

export function TemplateGallery({slug, name, photos}:{slug:string; name:string; photos:string[]}) {
  const options = designs.filter(d => d[0] === slug);
  const [selected, choose] = useState(0);
  const education=slug==="education";
  const shop=slug==="e-commerce";
  const hospital=slug==="healthcare";
  const [interactive,showInteractive]=useState(shop || education || hospital || slug==="real-estate");
  const [mobile, resize] = useState(false);
  const design = options[selected];
  if (!design) return null;

  return <section id="templates" className="mt-14 scroll-mt-28 border-t border-white/10 pt-10">
    <p className="text-xs uppercase tracking-widest text-gold">Live previews</p>
    <h2 className="font-display mt-3 text-4xl sm:text-5xl">{name} website templates</h2>
    <p className="mt-3 max-w-2xl leading-7 text-muted">{shop ? "Try the electronics store and its colour presets, or compare Classic and Bold. Use sample details only. The checkout is a demo." : education ? "Browse EduQuest courses, explore events and try the My Learning dashboard. Enrolments are saved in this browser only." : hospital ? "Try ClearMed’s hospital directory, care finder and demo booking." : slug==="real-estate" ? "Explore Havenly’s interactive property map and colour palettes. Saved listings and tour requests are local demos." : "Switch between Classic and Bold to compare the layouts. Booking, payments and other backend features require separate setup."}</p>
    <div className="my-5 flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label="Template design" className="flex flex-wrap gap-2">
        {(shop||education||hospital||slug==="real-estate")&&<button aria-pressed={interactive} onClick={()=>showInteractive(true)} className="rounded-xl border border-white/15 px-4 py-3 text-left text-sm aria-pressed:border-gold aria-pressed:bg-gold/10 aria-pressed:text-gold-soft"><span className="block text-xs uppercase tracking-widest">Next.js · {shop?"Store":education?"Academy":hospital?"Hospital":"Map"}</span>{shop?"e-shop.":education?"EduQuest":hospital?"ClearMed":"Havenly"}</button>}
        {options.map((d,i)=><button key={d[1]} aria-pressed={!interactive && i===selected} onClick={()=>{showInteractive(false);choose(i)}}
          className={"rounded-xl border px-4 py-3 text-left text-sm "+(!interactive && i===selected?"border-gold bg-gold/10 text-gold-soft":"border-white/15 text-zinc-300")}>
          <span className="block text-xs uppercase tracking-widest">{i?"Bold":"Classic"}</span>{d[1]}
        </button>)}
      </div>
      <div className="hidden gap-2 md:flex">
        <button onClick={()=>resize(false)} aria-pressed={!mobile} className="flex items-center gap-2 rounded-lg p-3 text-sm aria-pressed:bg-white/10"><Monitor size={16}/>Full width</button>
        <button onClick={()=>resize(true)} aria-pressed={mobile} className="flex items-center gap-2 rounded-lg p-3 text-sm aria-pressed:bg-white/10"><Smartphone size={16}/>Mobile</button>
      </div>
    </div>
    {interactive?(shop?<StorePreview slug="e-commerce" mobile={mobile}/>:education?<EducationPreview mobile={mobile}/>:hospital?<HospitalPreview mobile={mobile}/>:<HavenlyPreview mobile={mobile}/>):(
    <div className="rounded-2xl border border-white/10 bg-white/5 p-1 sm:p-3">
      <iframe loading="lazy" key={design[1]} title={design[1]+" website preview"} sandbox="allow-scripts" srcDoc={renderSite(design, photos[selected])}
        className={"mx-auto block h-[680px] w-full rounded-xl bg-white "+(mobile?"max-w-[390px]":"")} />
    </div>
    )}
  </section>
}
