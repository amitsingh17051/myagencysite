"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Smartphone, Monitor, ExternalLink } from "lucide-react";
import { palettes, type Palette } from "./pharmacy-palettes";

export function PharmacyGallery() {
  const [theme, setTheme] = useState<Palette>("evergreen");
  const frame = useRef<HTMLIFrameElement>(null);
  const [mobile,setMobile] = useState(false);
  const url = "/templates/wellora?palette=" + theme;
  function apply(key: Palette) {

    frame.current?.contentWindow?.postMessage({type:"pharmacy.palette",key},location.origin);
  }
  useEffect(()=>{
    function receive(e:MessageEvent){
      if(e.origin!==location.origin||e.source!==frame.current?.contentWindow)return;
      if(e.data?.type==="pharmacy.ready")apply(theme);
      if(e.data?.type==="pharmacy.selected" && Object.hasOwn(palettes,e.data.key))setTheme(e.data.key);
    }
    window.addEventListener("message",receive);
    return ()=>window.removeEventListener("message",receive);
  },[theme]);
  return <section id="templates" className="mt-14 scroll-mt-28 border-t border-white/10 pt-10">
    <p className="text-xs uppercase tracking-widest text-gold">Interactive template · Pharmacy</p>
    <h2 className="font-display mt-3 text-4xl">Make it your own</h2>
    <p className="my-4 text-muted">Pick a colour combination to try it in the store. Your selection is included in the HTML download.</p>
    <div className="mb-5 flex flex-wrap items-center gap-3">
      {(Object.keys(palettes) as Palette[]).map(key=>{
        const [name,m,a]=palettes[key];
        return <button key={key} aria-pressed={theme===key} onClick={()=>{setTheme(key);apply(key)}}
          className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:bg-gold/10">
          <span className="size-6 rounded-full border border-white/25" style={{background:"linear-gradient(120deg,"+m+" 58%,"+a+" 58%)"}}/>{name}</button>
      })}
    </div>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="hidden gap-2 md:flex">{[false,true].map(m=><button key={String(m)} aria-pressed={m===mobile} className="flex items-center gap-2 rounded-lg p-2 text-sm aria-pressed:bg-white/10" onClick={()=>setMobile(m)}>{m?<Smartphone size={16}/>:<Monitor size={16}/>}{m?"Mobile":"Desktop"}</button>)}</div>
      <a href={url} target="_blank" rel="noopener" className="flex items-center gap-2 text-sm"><ExternalLink size={16}/>Open full site</a>
      <a href={"/templates/pharmacy?palette="+theme+"&download=1"} download="pharmacy-store.html" className="flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian"><Download size={16}/>Download HTML</a>
    </div>
    <iframe title="Pharmacy store preview" ref={frame} src="/templates/wellora" onLoad={()=>apply(theme)} className={"mx-auto block h-[780px] w-full rounded-2xl bg-white "+(mobile?"max-w-[390px]":"")}/>
    <p className="mt-4 text-sm text-muted">Sample products and prices. The basket is a demo. No payments, prescriptions or customer details are collected.</p>
  </section>;
}
