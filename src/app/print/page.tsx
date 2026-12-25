"use client";
import {useState,useEffect,useRef} from "react";
import {Printer,UploadCloud,Minus,Plus,CheckCircle2,ArrowRight,LoaderCircle} from "lucide-react";
import {price,rates,selection} from "@/lib/print";
import type {PDFDocumentProxy} from "pdfjs-dist";
import "./print.css";

type Checkout = (opts:{mode:string})=>{checkout:(opts:{paymentSessionId:string;redirectTarget:string})=>Promise<{error?:unknown}>};
declare global { interface Window {Cashfree?:Checkout} }
const messages:Record<string,string>={
  waiting:"Waiting for Cashfree confirmation. If you paid, do not pay again.",
  paid:"Payment confirmed. Your order is in the print queue.",
  sending:"Payment confirmed. Sending your pages to the Canon printer…",
  sent:"Sent to the printer. Show this code at the counter and collect your pages once printing finishes.",
  tested:"Test payment verified. Sandbox orders do not print.",
  review:"Please show this code to staff. Printing needs a manual check. Do not pay again.",
  expired:"Order expired. If money was deducted, show this code to staff."
};
const assets="/print-assets/";
async function renderPage(doc:PDFDocumentProxy|null,files:File[],n:number){
  const canvas=document.createElement("canvas");
  const ctx=canvas.getContext("2d",{alpha:false})!;
  if(doc){
    const page=await doc.getPage(n), view=page.getViewport({scale:1});
    const viewport=page.getViewport({scale:Math.min(1654/view.width,2339/view.height)});
    canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
    await page.render({canvas,canvasContext:ctx,viewport,background:"white"}).promise;
    page.cleanup();
  }else{
    const img=await createImageBitmap(files[n-1]);
    const scale=Math.min(1,1654/img.width,2339/img.height);
    canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
    ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();
  }
  const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("Cannot prepare page")),"image/jpeg",0.94));
  canvas.width=canvas.height=0;
  return blob;
}

export default function Print(){
  const pdf=useRef<PDFDocumentProxy|null>(null);
  const [files,setFiles]=useState<File[]>([]),[total,setTotal]=useState(0),[range,setRange]=useState("");
  const [copies,count]=useState(1),[colour,choose]=useState(false),[phone,number]=useState("");
  const [busy,setBusy]=useState(""),[error,setError]=useState(""),[online,setOnline]=useState(false);
  const [sandbox,test]=useState(false),[order,setOrder]=useState(""),[status,setStatus]=useState("");
  const [preview,setPreview]=useState("");
  const pages=selection(range,total), amount=price(colour,pages.length,copies);

  useEffect(()=>{
    const id=new URLSearchParams(location.search).get("order")||"";
    setOrder(id);
    let active=true;
    async function refresh(){
      try{
        const res=await fetch("/api/print"+(id?"?id="+encodeURIComponent(id):""),{cache:"no-store"});
        const data=await res.json();
        if(!active)return;
        if(id){setStatus(data.status||"");setError(data.error||"");}
        else{setOnline(!!data.online);test(data.sandbox);}
      }catch{if(active){setOnline(false);if(id)setError("Reconnecting. Please keep your order code.");}}
    }
    refresh();const timer=setInterval(refresh,id?4500:15000);
    return ()=>{active=false;clearInterval(timer);};
  },[]);
  useEffect(()=>{
    if(!pages.length)return;
    let active=true,url="";
    renderPage(pdf.current,files,pages[0]).then(blob=>{
      if(active){url=URL.createObjectURL(blob);setPreview(url);}
    }).catch(()=>{if(active)setError("Cannot preview this page. Please check your file.");});
    return ()=>{active=false;if(url)URL.revokeObjectURL(url);setPreview("");};
  },[files,pages[0]]);

  async function load(list:File[]){
    if(!list.length)return;
    setBusy("Reading document…");setError("");setTotal(0);setRange("");setFiles([]);
    try{
      await pdf.current?.loadingTask.destroy();pdf.current=null;
      if(list.reduce((s,f)=>s+f.size,0)>30*1024*1024)throw Error("Choose files under 30 MB in total.");
      if(list.length===1 && list[0].type==="application/pdf"){
        const lib:typeof import("pdfjs-dist")=await import(/* webpackIgnore: true */ assets+"pdf.min.mjs");
        lib.GlobalWorkerOptions.workerSrc=assets+"pdf.worker.min.mjs";
        const task=lib.getDocument({data:await list[0].arrayBuffer(),cMapUrl:assets+"cmaps/",cMapPacked:true,standardFontDataUrl:assets+"standard_fonts/",wasmUrl:assets+"wasm/"});
        pdf.current=await task.promise;
        setTotal(pdf.current.numPages);
      }else{
        if(list.length>20 || list.some(f=>!["image/png","image/jpeg","image/webp"].includes(f.type)))throw Error("Choose one PDF or up to 20 JPG, PNG or WebP images.");
        setTotal(list.length);
      }
      setFiles(list);
    }catch(e){setError(e instanceof Error && e.message.startsWith("Choose")?e.message:"Cannot open this document. Try an unlocked PDF or JPG.");}
    finally{setBusy("");}
  }

  async function pay(){
    setError("");setBusy("Opening checkout…");
    try{
      if(!window.Cashfree)await new Promise<void>((resolve,reject)=>{
        const script=document.createElement("script");script.src="https://sdk.cashfree.com/js/v3/cashfree.js";
        script.onload=()=>resolve();script.onerror=()=>reject(Error("Unable to load Cashfree."));document.head.append(script);
      });
      const form=new FormData();form.set("phone",phone);form.set("mode",colour?"colour":"mono");form.set("copies",String(copies));
      let bytes=0;
      for(const page of pages){
        setBusy("Preparing page "+page+"…");
        const blob=await renderPage(pdf.current,files,page);bytes+=blob.size;
        if(bytes>15*1024*1024)throw Error("Selected pages exceed 15 MB. Choose fewer pages.");
        form.append("page",blob,"page.jpg");
      }
      setBusy("Uploading securely…");
      const res=await fetch("/api/print",{method:"POST",body:form});
      const data=await res.json();
      if(!res.ok)throw Error(data.error);
      if(data.amount!==amount)throw Error("Price changed. Refresh and check the total.");
      history.replaceState(null,"","/print?order="+data.id);
      const result=await window.Cashfree!({mode:data.mode}).checkout({paymentSessionId:data.session,redirectTarget:"_self"});
      if(result?.error)throw Error("Checkout interrupted. Refresh to check payment status.");
    }catch(e){setError(e instanceof Error?e.message:"Please retry.");setBusy("");}
  }

  return <main className="sp">
    <header><Printer size={23}/> Metro Tech Seva <small>A4 · Single-sided</small></header>
    {order?<section aria-live="polite">
      {status==="sent"?<CheckCircle2/>:<Printer/>}
      <p>Order code</p><h1>{order.slice(-8).toUpperCase()}</h1>
      <p>{error||messages[status]||"Checking your order…"}</p>
      <a href="/print">Start a new order →</a>
    </section>:<>
      <h1>Scan &amp; Print</h1>
      <p>Choose your pages, pay by UPI and collect at the counter.</p>
      <fieldset disabled={!!busy}>
      <label className="pick"><UploadCloud size={30}/><strong>{files.length>1?files.length+" images":files[0]?.name||"Choose a PDF or images"}</strong>
        <small>{total?total+" pages · Tap to change":"JPG, PNG, WebP or one PDF · 30 MB"}</small>
        <input type="file" multiple accept="application/pdf,image/png,image/jpeg,image/webp" onChange={e=>{load(Array.from(e.target.files||[]));e.target.value="";}}/>
      </label>
      <section>
        <div className="row">
          {preview&&<img alt="First selected page" src={preview} style={{filter:colour?"none":"grayscale(1)"}}/>}
          <label>Pages<input placeholder="All pages" value={range} onChange={e=>setRange(e.target.value)}/>
            <small>{total&&!pages.length?"Check page numbers. Select up to 20.":"Example 1–3, 5 · Up to 20 pages"}</small></label>
        </div>
        <div className="row">{[false,true].map(c=><button type="button" key={String(c)} aria-pressed={colour===c} onClick={()=>choose(c)}>
          {c?"Colour":"Black & white"}<small>₹{c?rates.colour:rates.mono} / side</small></button>)}</div>
        <div className="row"><strong>Copies</strong><button aria-label="Remove copy" disabled={copies===1} onClick={()=>count(copies-1)}><Minus size={16}/></button>
          {copies}<button aria-label="Add copy" disabled={copies===10} onClick={()=>count(copies+1)}><Plus size={16}/></button></div>
        <label>Mobile number for Cashfree<input type="tel" inputMode="numeric" maxLength={10} value={phone} placeholder="10-digit number" onChange={e=>number(e.target.value.replace(/\D/g,""))}/></label>
      </section>
      <div className="row"><span>{pages.length} pages × {copies} copies</span><b>₹{amount}</b></div>
      <button className="pay" disabled={!online||!preview||!amount||!(/^[6-9]\d{9}$/.test(phone))} onClick={pay}>
        {busy?<><LoaderCircle className="animate-spin"/>{busy}</>:<>Pay ₹{amount} with UPI <ArrowRight size={19}/></>}</button>
      </fieldset>
      <div role="status">{error||(!online?"Printing offline · Please ask at the counter.":sandbox?"Test checkout only · No physical printing.":"")}</div>
      <small>Only selected pages are uploaded. The server clears the document after the printer agent reports submission. Collect promptly to protect your privacy.</small>
    </>}
  </main>;
}
