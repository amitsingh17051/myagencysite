"use client";
import {useEffect,useState} from "react";
import {Palette} from "lucide-react";
import {palettes,knownPalette,type PaletteKey} from "../data/palettes";

export function PalettePicker(){
  const [current,setCurrent]=useState<PaletteKey>("coral");
  function apply(key:unknown){
    if(!knownPalette(key))return;
    const [,accent,ink,canvas]=palettes[key];
    const root=document.documentElement;
    root.style.setProperty("--haven-accent",accent);
    root.style.setProperty("--haven-ink",ink);
    root.style.setProperty("--haven-canvas",canvas);
    setCurrent(key);
    if(parent!==window){
      parent.postMessage({type:"havenly.selected",key},location.origin);
    } else {
      try{localStorage.setItem("havenly.palette",key)}catch{}
    }
  }
  useEffect(()=>{
    let key=new URLSearchParams(location.search).get("palette");
    if(!knownPalette(key)&&window===parent){
      try{key=localStorage.getItem("havenly.palette")}catch{}
    }
    apply(key);
    function receive(e:MessageEvent){
      if(e.origin===location.origin && e.source===parent && e.data?.type==="havenly.apply")apply(e.data.key);
    }
    window.addEventListener("message",receive);
    if(window!==parent)parent.postMessage({type:"havenly.ready"},location.origin);
    return ()=>window.removeEventListener("message",receive);
  },[]);
  return <label className="relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/15 bg-white px-3 focus-within:ring-2" title="Change colour palette">
    <Palette size={18} color="var(--haven-accent)"/>
    <span className="hidden text-xs font-semibold xl:inline">{palettes[current][0]}</span>
    <select aria-label="Colour palette" className="absolute inset-0 w-full cursor-pointer opacity-0" value={current} onChange={e=>{
      apply(e.target.value);
      if(parent===window){
        const url=new URL(location.href);
        url.searchParams.set("palette",e.target.value);
        history.replaceState(history.state,"",url);
      }
    }}>{Object.entries(palettes).map(([key,[label]])=><option value={key} key={key}>{label}</option>)}</select>
  </label>
}
