"use client";
import {motion} from "framer-motion";
import {Heart,X,ShoppingBasket} from "lucide-react";
import {useRef,useState} from "react";
import photos from "@/app/(public)/industries/pharmacy-assets.json";
import Image from "next/image";
import Link from "next/link";
import {categories,products} from "@/app/templates/wellora/data/pharmacy";
import {useShop} from "./ShopProvider";

export function Categories({active=""}:{active?:string}){
 return <div className="cats">{categories.map((name,i)=><Link key={name} href={"/templates/wellora/shop?cat="+i} aria-current={active===String(i)?"page":undefined}>
 <Image unoptimized alt="" width={120} height={120} src={photos[(products.findIndex(p=>p[1]===i)+1)]}/>{name}</Link>)}</div>
}
export function Catalogue({title,filter="",query="",cat="",limit=12}:{title:string;filter?:string;query?:string;cat?:string;limit?:number}){
 const {likes,toggle,open,change}=useShop();
 const dialog=useRef<HTMLDialogElement>(null);
 const [id,select]=useState(0);
 const [name,category,price,size]=products[id];
 const items=products.map((p,i)=>({p,i})).filter(({p,i})=>{
  if(cat!==""&&cat!==String(p[1]))return false;
  if(query&&!(p[0]+" "+categories[p[1]]).toLowerCase().includes(query.toLowerCase()))return false;
  if(filter==="budget")return p[2]<500;
  if(filter==="new")return [0,3,6,9].includes(i);
  if(filter==="popular")return [1,2,4,10].includes(i);
  if(filter==="saved")return likes.includes(i);
  return true;
 }).slice(0,limit);
 function add(i:number){dialog.current?.close();change(i,1);open()}
 return <section className="mb-10">
 <div className="between"><h2>{title}</h2><Link href="/templates/wellora/shop" className="text-sm font-semibold">View all →</Link></div>
 <div className="grid">{items.map(({p:[label,,cost,pack],i})=>
 <motion.article key={i} className="item" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:(i%4)*.045}}>
 <button className="product block w-full" aria-label={"View "+label} onClick={()=>{select(i);dialog.current?.showModal()}}>
 <Image unoptimized width={275} height={285} alt={label} src={photos[(i+1)]}/></button>
 {[0,3,6,9].includes(i)&&<span className="badge pointer-events-none">New</span>}
 <button aria-label={"Save "+label} className="fav" aria-pressed={likes.includes(i)} onClick={()=>toggle(i)}><Heart/></button>
 <strong>₹{cost}</strong><h3>{label}</h3><small>{pack}</small><button className="add" onClick={()=>add(i)}>Add to basket +</button>
 </motion.article>)}</div>
 {!items.length&&<p className="py-10">{filter==="saved"?"Tap a product heart to save it here.":"No matches. Try another category or search."}</p>}
 <dialog ref={dialog}>
 <div className="between">{categories[category]}<button aria-label="Close details" onClick={()=>dialog.current?.close()}><X/></button></div>
 <Image unoptimized width={165} height={180} className="mx-auto mb-5" src={photos[(id+1)]} alt={name}/>
 <h2>{name}</h2><p>{size} · ₹{price}</p><button className="pill" onClick={()=>add(id)}><ShoppingBasket className="inline"/> Add to basket</button>
 </dialog></section>
}
