"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Monitor, Smartphone } from "lucide-react";
import previews from "./previews.json";

export function StorePreview({slug, mobile}: {slug:keyof typeof previews; mobile:boolean}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [theme, select] = useState("original");
  const {name, colors} = previews[slug];
  const url = "/templates/" + slug;
  const presets = [
    ["original", "Original", ...colors], ["ocean", "Ocean", "#102E50", "#0866AD"],
    ["grove", "Grove", "#123E33", "#147256"], ["berry", "Berry", "#541D42", "#A62C58"],
    ["iris", "Iris", "#30235E", "#6244B7"],
  ];

  useEffect(() => {
    function apply() {
      frame.current?.contentWindow?.postMessage({ type: "mts.palette", key: theme }, location.origin);
    }
    function ready(event: MessageEvent) {
      if (event.origin === location.origin && event.source === frame.current?.contentWindow &&
          event.data?.type === "mts.ready") apply();
    }
    window.addEventListener("message", ready);
    apply();
    return () => window.removeEventListener("message", ready);
  }, [theme]);

  return <>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label="Colour presets" className="flex flex-wrap gap-2">
        {presets.map(([key,label,main,accent]) =>
          <button key={key} type="button" aria-pressed={theme===key} onClick={()=>select(key)}
            className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:bg-gold/10">
            <span className="size-6 rounded-full border border-white/30" style={{background:`linear-gradient(125deg,${main} 52%,${accent} 52%)`}}/>{label}
          </button>)}
      </div>
      <a href={url+"?palette="+theme} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sm text-gold-soft">
        Open full site <ExternalLink size={16}/>
      </a>
    </div>
    <iframe ref={frame} loading="lazy" title={name+" preview"} src={url}
      className={"mx-auto block h-[800px] w-full rounded-2xl bg-white "+(mobile?"max-w-[390px]":"")}/>
  </>;
}

export function StoreGallery({slug}: {slug:keyof typeof previews}) {
  const [mobile, resize] = useState(false);
  return <section id="templates" className="mt-14 scroll-mt-28 border-t border-white/10 pt-10">
    <p className="text-xs uppercase tracking-widest text-gold">Interactive website preview</p>
    <div className="my-5 flex flex-wrap items-center justify-between gap-4">
      <h2 className="font-display text-4xl">{previews[slug].name}</h2>
      <div className="hidden gap-2 md:flex">{[false,true].map(m=>
        <button type="button" key={String(m)} aria-pressed={mobile===m} onClick={()=>resize(m)}
          className="flex items-center gap-2 rounded-lg p-2 text-sm aria-pressed:bg-white/10">
          {m?<Smartphone size={16}/>:<Monitor size={16}/>}{m?"Mobile":"Full width"}
        </button>)}</div>
    </div>
    <p className="mb-5 text-muted">Choose a colour preset and explore the demo. Use sample details only. No real orders, bookings or payments are processed.</p>
    <StorePreview slug={slug} mobile={mobile}/>
  </section>;
}
