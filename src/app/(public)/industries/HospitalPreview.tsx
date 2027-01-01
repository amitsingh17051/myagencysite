"use client";
import {useEffect,useRef,useState} from "react";
import {ExternalLink} from "lucide-react";
import {hospitalColours,type HospitalColour} from "@/app/templates/clearmed/colours";

export function HospitalPreview({mobile}:{mobile:boolean}){
 const frame=useRef<HTMLIFrameElement>(null);
 const [theme,setTheme]=useState<HospitalColour>("blue");
 useEffect(()=>{
   function update(){frame.current?.contentWindow?.postMessage({type:"hospital.palette",key:theme},location.origin)}
   function ready(e:MessageEvent){
     if(e.source===frame.current?.contentWindow && e.origin===location.origin && e.data?.type==="hospital.ready")update();
   }
   update();
   window.addEventListener("message",ready);
   return ()=>window.removeEventListener("message",ready);
 },[theme]);
 return <>
  <div role="group" aria-label="Hospital colours" className="mb-4 flex flex-wrap items-center gap-2">
   {(Object.keys(hospitalColours) as HospitalColour[]).map(key=>
    <button key={key} onClick={()=>setTheme(key)} aria-pressed={theme===key} className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:bg-gold/10">
     <span className="size-5 rounded-full" style={{background:hospitalColours[key][1]}}/>{hospitalColours[key][0]}
    </button>)}
   <a href={"/templates/clearmed?palette="+theme} target="_blank" rel="noopener" className="ml-auto flex items-center gap-2 text-sm text-gold-soft">Open hospital site <ExternalLink size={16}/></a>
  </div>
  <iframe loading="lazy" title="ClearMed hospital preview" src="/templates/clearmed" ref={frame} className={"mx-auto block h-[800px] w-full rounded-2xl bg-white "+(mobile?"max-w-[390px]":"")}/>
 </>;
}
