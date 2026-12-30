"use client";

import { useState } from "react";
import { Download, Monitor, Smartphone } from "lucide-react";
import { EducationPreview } from "./EducationPreview";
import { HospitalPreview } from "./HospitalPreview";
import { HavenlyPreview } from "./HavenlyPreview";
import { designs, renderSite } from "./templates";

export function TemplateGallery({slug, name, photos}:{slug:string; name:string; photos:string[]}) {
  const options = designs.filter(d => d[0] === slug);
  const [selected, choose] = useState(0);
  const education=slug==="education";
  const hospital=slug==="healthcare";
  const [interactive,showInteractive]=useState(education || hospital || slug==="real-estate");
  const [mobile, resize] = useState(false);
  const design = options[selected];
  if (!design) return null;
  const html = renderSite(design, photos[selected]);
  const file = slug + "-" + design[1].toLowerCase().replace(/[^a-z]+/g, "-") + ".html";

  function download() {
    const url = URL.createObjectURL(new Blob([html], {type:"text/html;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  return <section id="templates" className="mt-14 scroll-mt-28 border-t border-white/10 pt-10">
    <p className="text-xs uppercase tracking-widest text-gold">Free starter designs</p>
    <h2 className="font-display mt-3 text-4xl sm:text-5xl">{name} website templates</h2>
    <p className="mt-3 max-w-2xl leading-7 text-muted">{education ? "Browse EduQuest courses, explore events and try the My Learning dashboard. Enrolments are saved in this browser only. Two downloadable HTML starters are also available." : hospital ? "Try ClearMed’s hospital directory, care finder and demo booking, or download one of the two HTML starters." : slug==="real-estate" ? "Explore Havenly’s interactive property map and colour palettes, or download either HTML starter. Saved listings and tour requests are local demos." : "Try the interactive previews and download an editable HTML site with embedded photography. Replace the sample content and email address before publishing. Booking, payments and other backend features require separate setup."}</p>
    <div className="my-5 flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label="Template design" className="flex flex-wrap gap-2">
        {(education||hospital||slug==="real-estate")&&<button aria-pressed={interactive} onClick={()=>showInteractive(true)} className="rounded-xl border border-white/15 px-4 py-3 text-left text-sm aria-pressed:border-gold aria-pressed:bg-gold/10 aria-pressed:text-gold-soft"><span className="block text-xs uppercase tracking-widest">Next.js · {education?"Academy":hospital?"Hospital":"Map"}</span>{education?"EduQuest":hospital?"ClearMed":"Havenly"}</button>}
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
    {interactive?(education?<EducationPreview mobile={mobile}/>:hospital?<HospitalPreview mobile={mobile}/>:<HavenlyPreview mobile={mobile}/>):<>
    <div className="rounded-2xl border border-white/10 bg-white/5 p-1 sm:p-3">
      <iframe key={file} title={design[1]+" website preview"} sandbox="allow-scripts" srcDoc={html}
        className={"mx-auto block h-[680px] w-full rounded-xl bg-white "+(mobile?"max-w-[390px]":"")} />
    </div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
      <span className="text-sm text-muted">{file} · Works offline</span>
      <button onClick={download} className="flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-obsidian hover:bg-gold-soft"><Download size={16}/>Download HTML</button>
    </div>
    </>}
  </section>
}
