"use client";
import {useEffect,useRef,useState} from "react";
import {ExternalLink} from "lucide-react";
import {palettes,knownPalette,type PaletteKey} from "@/app/templates/havenly/data/palettes";

export function HavenlyPreview({mobile}:{mobile:boolean}){
  const [theme,set]=useState<PaletteKey>("coral");
  const frame=useRef<HTMLIFrameElement>(null);
  function apply(key:PaletteKey){
    frame.current?.contentWindow?.postMessage({type:"havenly.apply",key},location.origin);
  }
  useEffect(()=>{
    function receive(e:MessageEvent){
      if(e.origin!==location.origin || e.source!==frame.current?.contentWindow)return;
      if(e.data?.type==="havenly.ready")apply(theme);
      if(e.data?.type==="havenly.selected" && knownPalette(e.data.key))set(e.data.key);
    }
    window.addEventListener("message",receive);
    return ()=>window.removeEventListener("message",receive);
  },[theme]);
  return <>
    <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Havenly colours">
      {(Object.keys(palettes) as PaletteKey[]).map(key=>{
        const [label,accent,ink]=palettes[key];
        return <button key={key} aria-pressed={theme===key} onClick={()=>{set(key);apply(key)}} className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:bg-gold/10">
          <span className="size-5 rounded-full border border-white/30" style={{background:"linear-gradient(120deg,"+ink+" 50%,"+accent+" 50%)"}}/>{label}
        </button>
      })}
      <a className="ml-auto flex items-center gap-2 text-sm text-gold-soft" href={"/templates/havenly?palette="+theme} target="_blank" rel="noopener">Open full site <ExternalLink size={16}/></a>
    </div>
    <iframe loading="lazy" ref={frame} src="/templates/havenly" title="Havenly real estate preview" className={"mx-auto block h-[800px] w-full rounded-2xl bg-white "+(mobile?"max-w-[390px]":"")}/>
  </>;
}
