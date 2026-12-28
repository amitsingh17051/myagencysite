"use client";

import Link from "next/link";
import {useState} from "react";
import {FileSearch, MessagesSquare, ReceiptText, FileUser, Workflow, ArrowUpRight, ArrowRight, ShieldCheck, Download, Upload, Check, RotateCcw} from "lucide-react";
import {analyze,demos} from "./engine";

const icons=[FileSearch,MessagesSquare,ReceiptText,FileUser,Workflow];

async function extract(file:File){
  if(file.size>8*1024*1024) throw Error("Choose a PDF under 8 MB.");
  const pdf=await import("pdfjs-dist");
  pdf.GlobalWorkerOptions.workerSrc=new URL("pdfjs-dist/build/pdf.worker.min.mjs",import.meta.url).toString();
  const task=pdf.getDocument({data:await file.arrayBuffer()});
  try{
    const doc=await task.promise;
    if(doc.numPages>40) throw Error("Choose a PDF with 40 pages or fewer.");
    const pages:string[]=[];
    for(let n=1;n<=doc.numPages;n++){
      const page=await doc.getPage(n);
      const content=await page.getTextContent();
      pages.push(content.items.map(i=>"str" in i?i.str+(i.hasEOL?"\n":" "):"").join("").trim());
    }
    const text=pages.join("\f");
    if(!text.trim())throw Error("No selectable text found. Paste text from an OCR tool instead.");
    if(text.length>100000)throw Error("Choose a shorter PDF or paste an excerpt.");
    return text;
  } finally {await task.destroy()}
}

export default function Playground(){
  const [active,setActive]=useState(0);
  return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
    <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">AI solutions / Live playground</p>
    <h1 className="font-display mt-4 text-5xl sm:text-7xl">Try it with <em className="text-gold-soft">your data.</em></h1>
    <p className="mt-4 max-w-2xl leading-7 text-muted">Explore five business tasks with sample data or your own text. Each demo runs in your browser using local search, rules or a small classification model.</p>
    <div role="group" aria-label="Select a demo" className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
      {demos.map((d,i)=>{
        const Icon=icons[i];
        return <button key={d.title} aria-pressed={active===i} onClick={()=>setActive(i)}
          className={"rounded-2xl border p-4 text-left text-sm transition "+(active===i?"border-gold bg-gold/10 text-gold-soft":"border-white/10 bg-white/[.02] text-zinc-300 hover:border-gold/50")}>
          <span className="mb-3 flex justify-between"><Icon size={21}/>{active===i&&<Check size={16}/>}</span>{d.title}
        </button>
      })}
    </div>
    <Demo key={active} id={active}/>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
      <div><h2 className="font-display text-3xl">Have a workflow in mind?</h2><p className="mt-1 text-sm text-muted">Tell us what your team spends time doing manually.</p></div>
      <Link href="/contact?type=AGENCY&service=ai-solutions" className="flex items-center gap-2 rounded-full border border-gold/50 px-5 py-3 text-sm text-gold-soft">Discuss an AI project <ArrowUpRight size={16}/></Link>
    </div>
  </section>
}

function Demo({id}:{id:number}){
  const d=demos[id];
  const [text,setText]=useState(d.sample);
  const [query,setQuery]=useState(d.prompt);
  const [rows,result]=useState<string[][]>(()=>analyze(id,d.sample,d.prompt));
  const [busy,loading]=useState(false);
  const [notice,report]=useState("");
  const [filename,name]=useState("");
  function reset(){
    setText(d.sample);setQuery(d.prompt);result(analyze(id,d.sample,d.prompt));report("");name("");
  }
  async function upload(file:File){
    loading(true);report("");result([]);setText("");name("");
    try{
      const value=await extract(file);
      setText(value);name(file.name);
      if(id===0)setQuery("");
    }catch(e){
      const msg=e instanceof Error?e.message:"";
      report(/^(Choose |No selectable)/.test(msg)?msg:"Unable to read this PDF. Try an unlocked text PDF or paste the text.");
    }finally{loading(false)}
  }
  return <div className="mt-5 grid overflow-hidden rounded-3xl border border-white/10 bg-[#111216] lg:grid-cols-[1.2fr_1fr]">
    <form className="min-w-0 space-y-5 p-5 sm:p-7" onSubmit={e=>{e.preventDefault();result(analyze(id,text,query))}}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-3xl">{d.title}</h2>
        <button type="button" disabled={busy} onClick={reset} className="flex items-center gap-1 text-xs text-gold-soft"><RotateCcw size={14}/>Restore example</button>
      </div>
      <p className="text-sm leading-6 text-muted">{d.hint}</p>
      <fieldset disabled={busy} className="min-w-0 space-y-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
            <label htmlFor="source">{d.input}</label>
            {[0,2,3].includes(id)&&<label className="relative flex cursor-pointer items-center gap-2 text-gold-soft focus-within:outline">
              <Upload size={14}/>{busy?"Reading…":"Open PDF"}
              <input type="file" accept=".pdf,application/pdf" aria-label="Open PDF" className="absolute inset-0 w-full cursor-pointer opacity-0" onChange={e=>{const f=e.target.files?.[0];e.target.value="";if(f)void upload(f)}}/>
            </label>}
          </div>
          {filename&&<p className="mb-2 truncate text-xs text-muted">{filename}</p>}
          {notice&&<p role="alert" className="mb-2 text-sm text-amber-200">{notice}</p>}
          <textarea id="source" spellCheck={false} required maxLength={100000} className="input-dark resize-y leading-6" rows={id===1||id===4?5:8} value={text} onChange={e=>{setText(e.target.value);result([]);report("");name("")}}/>
        </div>
        {d.label&&<label className="block text-sm">{d.label}
          <input required maxLength={500} className="input-dark mt-2" value={query} onChange={e=>{setQuery(e.target.value);result([])}}/>
        </label>}
        <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-obsidian hover:bg-gold-soft disabled:opacity-50">{d.action}<ArrowRight size={16}/></button>
      </fieldset>
    </form>
    <div className="flex min-w-0 flex-col border-t border-white/10 bg-gradient-to-br from-[#25231f] to-[#151619] p-5 sm:p-7 lg:border-t-0 lg:border-l">
      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-widest text-gold-soft">
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-400"/>Result</span>
        <span className="text-right">{d.method}</span>
      </div>
      <div aria-live="polite" className="my-6 flex-1">
        {!rows.length?<p className="text-sm text-muted">{busy?"Reading PDF…":"Select “"+d.action+"” to update your result."}</p>:
        <dl className="divide-y divide-white/10">{rows.map(([key,value],i)=><div key={key} className="py-3 first:pt-0">
          <dt className="text-xs text-zinc-400">{key}</dt>
          <dd className={"mt-1 max-h-64 overflow-auto break-words "+(i===0?"text-xl leading-8":"text-sm leading-6")}>{value}</dd>
        </div>)}</dl>}
      </div>
      {rows.length>0&&<a download="demo-result.json" href={"data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(Object.fromEntries(rows),null,2))} className="mb-5 flex items-center gap-2 text-sm text-gold-soft"><Download size={15}/>Download JSON</a>}
      <p className="flex gap-2 border-t border-white/10 pt-4 text-xs leading-5 text-zinc-400"><ShieldCheck size={18} className="shrink-0"/>Local processing. Switching demos clears your inputs. Review results before use.</p>
    </div>
  </div>
}
