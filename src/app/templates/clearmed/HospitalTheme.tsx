"use client";
import {useEffect} from "react";
import {hospitalColours,type HospitalColour} from "./colours";
export function HospitalTheme(){
  useEffect(()=>{
    function apply(key:string|null){
      if(!key||!Object.hasOwn(hospitalColours,key))return;
      document.querySelector<HTMLElement>(".clearmed")?.style.setProperty("--cm-brand",hospitalColours[key as HospitalColour][1]);
    }
    apply(new URLSearchParams(location.search).get("palette"));
    function receive(e:MessageEvent){
      if(e.origin===location.origin && e.source===parent && e.data?.type==="hospital.palette")apply(e.data.key);
    }
    window.addEventListener("message",receive);
    if(parent!==window)parent.postMessage({type:"hospital.ready"},location.origin);
    return ()=>window.removeEventListener("message",receive);
  },[]);
  return null;
}
