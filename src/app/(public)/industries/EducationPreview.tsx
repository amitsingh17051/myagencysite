"use client";
import {useEffect,useRef,useState} from "react";
import {ExternalLink} from "lucide-react";
import {educationColours,type EducationColour} from "@/app/templates/eduquest/colours";

export function EducationPreview({mobile}:{mobile:boolean}){
 const frame=useRef<HTMLIFrameElement>(null);
 const [theme,setTheme]=useState<EducationColour>("classic");
 useEffect(()=>{
   function update(){frame.current?.contentWindow?.postMessage({type:"education.palette",key:theme},location.origin)}
   function ready(e:MessageEvent){
     if(e.source===frame.current?.contentWindow && e.origin===location.origin && e.data?.type==="education.ready")update();
   }
   update();
   window.addEventListener("message",ready);
   return ()=>window.removeEventListener("message",ready);
 },[theme]);
 return <>
  <div role="group" aria-label="Education colours" className="mb-4 flex flex-wrap items-center gap-2">
   {(Object.keys(educationColours) as EducationColour[]).map(key=>
    <button key={key} onClick={()=>setTheme(key)} aria-pressed={theme===key} className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:bg-gold/10">
     <span className="size-5 rounded-full" style={{background:"linear-gradient(115deg,"+educationColours[key][2]+" 50%,"+educationColours[key][1]+" 50%)"}}/>{educationColours[key][0]}
    </button>)}
   <a href={"/templates/eduquest?palette="+theme} target="_blank" rel="noopener" className="ml-auto flex items-center gap-2 text-sm text-gold-soft">Open academy site <ExternalLink size={16}/></a>
  </div>
  <iframe loading="lazy" title="EduQuest academy preview" src="/templates/eduquest" ref={frame} className={"mx-auto block h-[800px] w-full rounded-2xl bg-white "+(mobile?"max-w-[390px]":"")}/>
 </>;
}
