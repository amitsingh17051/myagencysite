"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

// A single SVG path keeps the decorative curves out of the carousel update loop.
const waves = Array.from({ length: 95 }, (_, n) =>
  `M-20 ${30+n*4} C210 ${750-n*8} 720 ${-340+n*13} 1220 ${350-n*3}`
).join(" ");

export function Showcase({slides}:{slides:{brand:string;title:string;sector:string;image:string;href:string}[]}){
  const [index,select]=useState(0);
  const [playing,play]=useState(false);
  const reel = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(reel.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(()=>{play(!matchMedia("(prefers-reduced-motion: reduce)").matches)},[]);
  useEffect(()=>{
    if(!playing || !visible)return;
    const timer=setInterval(()=>select(n=>(n+1)%slides.length),6500);
    return ()=>clearInterval(timer);
  },[playing,visible,slides.length]);
  const item=slides[index];
  function step(n:number){play(false);select((index+n+slides.length)%slides.length)}
  return <section ref={reel} className="mts-reel" aria-label="Website design examples">
    <div className="mts-stage">
      <svg className="mts-waves" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
        <path d={waves} fill="none" stroke="#2061fe" strokeWidth=".9" opacity=".32"/>
      </svg>
      <Link href={item.href} key={item.brand} className="mts-screen" aria-label={"Preview "+item.brand}>
        <div className="mts-browser"><span>● ● ●</span><b>{item.brand}</b><span>↗</span></div>
        <div className="mts-photo">
          <img loading="lazy" decoding="async" src={item.image} alt=""/>
          <div><small>{item.sector}</small><h2>{item.title}</h2><span>Explore design ↗</span></div>
        </div>
      </Link>
    </div>
    <div className="mts-row mts-controls">
      <span>{index+1} / {slides.length}　·　{item.brand}</span>
      <div>
        <button aria-label="Previous design" onClick={()=>step(-1)}><ArrowLeft size={17}/></button>
        <button aria-label={playing?"Pause showcase":"Play showcase"} onClick={()=>play(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>}</button>
        <button aria-label="Next design" onClick={()=>step(1)}><ArrowRight size={17}/></button>
      </div>
    </div>
  </section>
}
