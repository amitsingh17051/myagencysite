"use client";

import {useEffect,useRef,useState} from "react";
import {ArrowRight, CalendarDays, Check, Clock3, Inbox, MousePointer2, Pause, Play, Send} from "lucide-react";

const scenes = [
  ["On your website","A buyer requests","a viewing.","The buyer chooses a property and a time that works for them."],
  ["In your sales inbox","Your team gets","the details.","The enquiry arrives with the listing and preferred time already attached."],
  ["On the calendar","An agent confirms","the visit.","After the agent approves the slot, the buyer receives a confirmation."]
];

export function Walkthrough({photo}:{photo:string}){
  const [step,setStep]=useState(0);
  const [running,run]=useState(false);
  const [visible,show]=useState(false);
  const box=useRef<HTMLElement>(null);
  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    const change=()=>run(!media.matches);
    change();
    media.addEventListener("change",change);
    const obs=new IntersectionObserver(([entry])=>show(entry.isIntersecting),{threshold:.15});
    obs.observe(box.current!);
    return ()=>{obs.disconnect();media.removeEventListener("change",change)};
  },[]);
  const moving=running&&visible;
  useEffect(()=>{
    if(!moving)return;
    const timer=setInterval(()=>setStep(n=>(n+1)%3),6000);
    return ()=>clearInterval(timer);
  },[moving]);
  const [label,title,accent,description]=scenes[step];
  return <section ref={box} className="flow-demo" aria-label="Example property booking workflow" data-motion={moving}>
    <div className="flow-stage">
      <div className="flow-grid" key={step}>
        <div className="flow-copy">
          <small>0{step+1} / 03　{label}</small>
          <h2>{title} <em>{accent}</em></h2>
          <p>{description}</p>
        </div>
        <div className="flow-window">
          <div className="flow-bar"><span>● ● ●</span>{["Courtyard Homes","Enquiries","Visit confirmed"][step]}<span>✦</span></div>
          {step===0?<><img decoding="async" src={photo} alt="Example courtyard villa"/><b>Parkside Villa</b>
          <div className="flow-line"><CalendarDays/> Saturday, 11 am</div>
          <span className="flow-action">Request viewing <ArrowRight size={16}/></span></>:
          step===1?<><div className="flow-line"><Inbox/> New enquiry</div><b>Parkside Villa</b>
          <div className="flow-line">Anaya Rao · Website</div>
          <div className="flow-line"><Clock3/> Saturday, 11 am</div>
          <span className="flow-action">Confirm time <Check size={16}/></span></>:
          <><span className="flow-tick"><Check size={38}/></span><b>Viewing booked</b>
          <div className="flow-line"><CalendarDays/> Saturday, 11 am</div>
          <div className="flow-line">Parkside Villa · Anaya Rao</div>
          <span className="flow-action"><Send size={16}/> Confirmation sent</span></>}
          {step!==2&&<MousePointer2 className="flow-pointer" fill="#031c40" color="white" size={34}/>}
        </div>
      </div>
      <div className="flow-controls">
        <button onClick={()=>run(!running)} aria-label={running?"Pause walkthrough":"Play walkthrough"}>{running?<Pause size={16}/>:<Play size={16}/>}</button>
        {["Request","Review","Confirm"].map((name,n)=><button key={name} aria-pressed={step===n} onClick={()=>{run(false);setStep(n)}}>{name}</button>)}
      </div>
    </div>
    <p className="flow-note">Illustrative booking workflow · Fictional customer and property</p>
  </section>
}

export function TimeExample(){
  const [count,setCount]=useState(20);
  const [minutes,setMinutes]=useState(3);
  return <div className="time-example">
    <label>Enquiries per day <strong>{count}</strong><input type="range" min="1" max="100" value={count} onChange={e=>setCount(+e.target.value)}/></label>
    <label>Minutes spent copying each enquiry <strong>{minutes}</strong><input type="range" min="1" max="15" value={minutes} onChange={e=>setMinutes(+e.target.value)}/></label>
    <output><b key={count*minutes}>{+(count*minutes*22/60).toFixed(1)}</b> hours per month</output>
    <p>Example based on 22 working days. This measures manual effort. Actual savings depend on the workflow.</p>
  </div>
}
