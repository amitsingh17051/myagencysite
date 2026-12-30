"use client";
import {total,useShop} from "@/app/templates/wellora/components/ShopProvider";
import {products} from "@/app/templates/wellora/data/pharmacy";
import Link from "next/link";
export default function Orders(){
 const {orders}=useShop();
 return <><h2>My demo orders</h2><p className="my-5">Stored on this device only. No payment or delivery.</p>
 {orders.map(({time,cart},i)=><article key={i} className="mb-4 rounded-2xl bg-[var(--paper)] p-6">
 <strong>{time} · ₹{total(cart)}</strong>
 {products.map(([name],j)=>cart[j]?<p key={j}>{name} × {cart[j]}</p>:null)}</article>)}
 {!orders.length&&<Link className="pill" href="/templates/wellora/shop">Explore the shop →</Link>}</>
}
