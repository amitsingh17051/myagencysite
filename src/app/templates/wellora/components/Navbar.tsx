"use client";
import {Heart,ShoppingBasket,Search,MapPin,Palette,Menu,X,ChevronDown,Truck,LayoutGrid,Package} from "lucide-react";
import {useState} from "react";
import {categories} from "@/app/templates/wellora/data/pharmacy";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useShop} from "./ShopProvider";
import {palettes,type Palette as Theme} from "@/app/templates/wellora/data/palettes";
export function Navbar(){
 const {cart,likes,open,theme,colour}=useShop();
 const [menu,show]=useState(false);
 const [cats,expand]=useState(false);
 function close(){show(false);expand(false)}
 const router=useRouter();
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 return <>
 <div className="band"><span><Truck/> Free local delivery on orders over ₹500</span><div><Link href="/templates/wellora/contact"><MapPin/> New Delhi</Link><Link href="/templates/wellora/orders"><Package/> My orders</Link></div></div>
 <header>
 <button className="burger" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>show(!menu)}>{menu?<X/>:<Menu/>}</button>
 <Link href="/templates/wellora" onClick={close} className="logo"><b>✚</b> Wellora</Link>

 <form id="search" onSubmit={e=>{e.preventDefault();close();router.push("/templates/wellora/shop?q="+encodeURIComponent(String(new FormData(e.currentTarget).get("q")||"").trim()))}}>
 <input type="search" name="q" aria-label="Search products" placeholder="Search wellness products, vitamins…"/><button aria-label="Search"><Search/></button></form>
 <div className="tools"><label className="circle"><Palette/><select aria-label="Colour palette" value={theme} onChange={e=>colour(e.target.value as Theme)}>
 {Object.entries(palettes).map(([key,[name]])=><option key={key} value={key}>{name}</option>)}</select></label>
 <Link className="circle" href="/templates/wellora/favourites" onClick={close} aria-label="Favourites"><Heart/>{likes.length>0&&<span className="count">{likes.length}</span>}</Link>
 <button className="circle" onClick={()=>{close();open()}} aria-label="Open basket"><ShoppingBasket/>{count>0&&<span className="count">{count}</span>}</button></div>
 </header>
 <nav className={"store-nav "+(menu?"expanded":"")} onKeyDown={e=>{if(e.key==="Escape")close()}}>
 <div className="department" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))expand(false)}}>
 <button aria-expanded={cats} onClick={()=>expand(!cats)}><LayoutGrid/> Shop by category <ChevronDown/></button>
 {cats&&<div className="drop">{categories.map((name,i)=><Link onClick={close} key={name} href={"/templates/wellora/shop?cat="+i}>{name}</Link>)}</div>}
 </div>
 {[["Home","/templates/wellora"],["Shop all","/templates/wellora/shop"],["Best sellers","/templates/wellora/shop?filter=popular"],["New arrivals","/templates/wellora/shop?filter=new"],["Our story","/templates/wellora/about"],["Help centre","/templates/wellora/help"],["Contact","/templates/wellora/contact"],["Under ₹500","/templates/wellora/shop?filter=budget"]].map(([name,url])=><Link key={name} onClick={close} href={url}>{name}</Link>)}
 <Link className="mobile-order" onClick={close} href="/templates/wellora/orders">My orders</Link>
 </nav>
 </>
}
