"use client";
import {createContext,useContext,useState,useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import { Minus,Plus,ShoppingBasket,X } from "lucide-react";
import {products} from "@/app/templates/wellora/data/pharmacy";
import {palettes,type Palette} from "@/app/templates/wellora/data/palettes";
import {Footer} from "./Footer";
import {Navbar} from "./Navbar";

type Cart=Record<number,number>;
type Store={cart:Cart;likes:number[];orders:{time:string;cart:Cart}[];theme:Palette};
const initial:Store={cart:{},likes:[],orders:[],theme:"evergreen"};
type Actions={change:(id:number,delta:number)=>void;toggle:(id:number)=>void;open:()=>void;colour:(key:Palette)=>void};
const Shop=createContext<(Store & Actions)|null>(null);
export function useShop(){return useContext(Shop)!}
export function total(cart:Cart){return products.reduce((sum,item,i)=>sum+item[2]*(cart[i]||0),0)}

export function ShopProvider({children}:{children:React.ReactNode}){
 const path=usePathname();
 const [state,set]=useState(initial);
 const [ready,init]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const [confirmed,confirm]=useState(false);
 const {cart,theme}=state;
 function colour(key:Palette){
   if(!Object.hasOwn(palettes,key))return;
   set(s=>({...s,theme:key}));
   if(window!==parent)parent.postMessage({type:"pharmacy.selected",key},location.origin);
 }
 useEffect(()=>{
   let saved=initial;
   try{saved=JSON.parse(localStorage.getItem("wellora-v1")||"null")||initial}catch{}
   const key=new URLSearchParams(location.search).get("palette")||saved.theme;
   set({...saved,theme:Object.hasOwn(palettes,key)?key as Palette:"evergreen"});
   init(true);
   function receive(event:MessageEvent){
    if(window!==parent && event.origin===location.origin && event.source===parent && event.data?.type==="pharmacy.palette" && typeof event.data.key==="string")colour(event.data.key);
   }
   window.addEventListener("message",receive);
   if(window!==parent)parent.postMessage({type:"pharmacy.ready"},location.origin);
   return ()=>window.removeEventListener("message",receive);
 },[]);
 useEffect(()=>{
   if(!ready||path==="/industries/pharmacy#templates")return;
   const root=document.querySelector<HTMLElement>(".wellora");if(!root)return;
   root.style.setProperty("--brand",palettes[theme][1]);
   root.style.setProperty("--accent",palettes[theme][2]);
   try{localStorage.setItem("wellora-v1",JSON.stringify(state))}catch{}
 },[ready,state,theme,path]);
 function change(id:number,delta:number){
   set(s=>{const next={...s.cart};next[id]=(next[id]||0)+delta;if(next[id]<=0)delete next[id];return {...s,cart:next}});
 }
 function toggle(id:number){set(s=>({...s,likes:s.likes.includes(id)?s.likes.filter(i=>i!==id):[...s.likes,id]}))}
 function open(){confirm(false);dialog.current?.showModal()}
 function checkout(){
   const order={time:new Date().toLocaleString("en-IN"),cart};
   set(s=>({...s,orders:[order,...s.orders],cart:{}}));confirm(true);
 }
 if(path==="/industries/pharmacy#templates")return children;
 return <Shop.Provider value={{...state,change,toggle,open,colour}}>
 <Navbar/>
 <main>{children}</main>
 <Footer/>
 <dialog ref={dialog}>
 <div className="between"><h2>{confirmed?"Demo complete":"Your basket"}</h2><button aria-label="Close basket" onClick={()=>dialog.current?.close()}><X/></button></div>
 {confirmed?<><p>Your example order is saved in this browser. No payment or order was sent.</p><Link className="pill" href="/templates/wellora/orders" onClick={()=>dialog.current?.close()}>View orders</Link></>:total(cart)?<>
 {products.map(([name,,price],i)=>cart[i]?<div key={name} className="row"><strong>{name}<br/>₹{price*cart[i]}</strong>
 <button aria-label={"Remove one "+name} onClick={()=>change(i,-1)}><Minus/></button>{cart[i]}<button aria-label={"Add one "+name} onClick={()=>change(i,1)}><Plus/></button></div>:null)}
 <p>Subtotal · ₹{total(cart)}</p><button className="pill" onClick={checkout}>Place demo order</button><p className="text-sm">No payment or delivery. Saved on this device only.</p></>:<p><ShoppingBasket className="inline"/> Your basket is empty.</p>}
 </dialog>
 </Shop.Provider>
}
