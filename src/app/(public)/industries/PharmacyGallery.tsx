"use client";
import { useState } from "react";
import { Download, Smartphone, Monitor } from "lucide-react";
import { pharmacy } from "./pharmacy";

const themes = [
  ["Evergreen","#023e37","#ffda77"], ["Ocean","#123e78","#99ebed"],
  ["Plum","#552552","#ffc7ad"], ["Terracotta","#86392d","#ffdc94"],
];

export function PharmacyGallery({photo}:{photo:string}) {
  const [main, setMain] = useState(themes[0][1]);
  const [accent, setAccent] = useState(themes[0][2]);
  const [mobile,setMobile] = useState(false);
  const html = pharmacy(photo, main, accent);
  function download(){
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
    link.download = "pharmacy-store.html";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  return <section id="templates" className="mt-14 scroll-mt-28 border-t border-white/10 pt-10">
    <p className="text-xs uppercase tracking-widest text-gold">Interactive template · Pharmacy</p>
    <h2 className="font-display mt-3 text-4xl">Make it your own</h2>
    <p className="my-4 text-muted">Choose a palette or mix your own colours. Download the editable storefront with your colours and photos included.</p>
    <div className="mb-5 flex flex-wrap items-center gap-3">
      {themes.map(([name,m,a])=><button key={name} aria-pressed={main===m && accent===a} onClick={()=>{setMain(m);setAccent(a)}}
        className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:bg-gold/10">
        <span className="size-5 rounded-full border border-white/25" style={{background:"linear-gradient(120deg,"+m+" 58%,"+a+" 58%)"}}/>{name}</button>)}
      {([["Brand",main,setMain],["Buttons",accent,setAccent]] as const).map(([label,value,set])=>
        <label key={label} className="flex items-center gap-2 text-sm">{label}<input type="color" className="h-8 w-10 cursor-pointer" value={value} onChange={e=>set(e.target.value)}/></label>)}
    </div>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="hidden gap-2 md:flex">{[false,true].map(m=><button key={String(m)} aria-pressed={m===mobile} className="flex items-center gap-2 rounded-lg p-2 text-sm aria-pressed:bg-white/10" onClick={()=>setMobile(m)}>{m?<Smartphone size={16}/>:<Monitor size={16}/>}{m?"Mobile":"Desktop"}</button>)}</div>
      <button onClick={download} className="flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian"><Download size={16}/>Download HTML</button>
    </div>
    <iframe title="Pharmacy store preview" sandbox="allow-scripts" srcDoc={html} className={"mx-auto block h-[780px] w-full rounded-2xl bg-white "+(mobile?"max-w-[390px]":"")}/>
    <p className="mt-4 text-sm text-muted">Sample products and prices. The basket is a demo. No payments, prescriptions or customer details are collected.</p>
  </section>;
}
