"use client";
import {useEffect} from "react";
import {educationColours,type EducationColour} from "./colours";
export function EducationTheme(){
  useEffect(()=>{
    function apply(key:string|null){
      if(!key||!Object.hasOwn(educationColours,key))return;
      const root=document.querySelector<HTMLElement>(".eduquest");
      const [,accent,navy]=educationColours[key as EducationColour];
      root?.style.setProperty("--edu-accent",accent);
      root?.style.setProperty("--edu-navy",navy);
    }
    apply(new URLSearchParams(location.search).get("palette"));
    function receive(e:MessageEvent){
      if(e.origin===location.origin && e.source===parent && e.data?.type==="education.palette")apply(e.data.key);
    }
    window.addEventListener("message",receive);
    if(parent!==window)parent.postMessage({type:"education.ready"},location.origin);
    return ()=>window.removeEventListener("message",receive);
  },[]);
  return null;
}
