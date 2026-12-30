import photos from "@/app/(public)/industries/pharmacy-assets.json";
import Image from "next/image";
import Link from "next/link";
import {Catalogue,Categories} from "@/app/templates/wellora/components/Catalogue";
export default function Home(){
 return <>
 <section className="hero tinted"><div className="copy"><small>Your local pharmacy</small>
 <h1>Everyday care,<br/>made simple.</h1>
 <p>Find your family’s favourites, from first aid to baby care, in one local pharmacy.</p>
 <Link href="/templates/wellora/shop" className="pill">Shop essentials &nbsp; →</Link></div>
 <div className="portrait"><Image priority unoptimized fill src={photos[0]} alt="Pharmacist at the counter"/></div></section>
 <div className="between category-title"><h2>Shop by category</h2><Link href="/templates/wellora/shop">All products →</Link></div>
 <Categories/>
 <Catalogue title="Featured this month" limit={8}/>
 <section className="spot"><div><small>Everyday essentials</small><h2>Find favourites under ₹500</h2></div><Link className="pill" href="/templates/wellora/shop?filter=budget">Explore the range →</Link></section>
 <Catalogue title="Our best sellers" filter="popular"/>
 <h2>From shelf to doorstep</h2>
 <div className="steps">{[
 ["Choose your items","Browse the range and save favourites for later."],
 ["Check availability","Your pharmacy checks stock before confirming."],
 ["Choose pickup or delivery","Collect in store or arrange a local delivery."]
 ].map(([title,text],i)=><article key={title}><strong>0{i+1}</strong><h3>{title}</h3><p>{text}</p></article>)}</div>
 <section id="faq"><h2>Frequently asked questions</h2>
 <details open><summary>Can I place an order?</summary><p>This is a demonstration. Orders stay in your browser and do not trigger payment or delivery.</p></details>
 <details><summary>Where can I see my saved items?</summary><p>Select the heart in the header to open your favourites.</p></details>
 <details><summary>Can I send a prescription?</summary><p>This template does not collect prescriptions or patient information.</p></details></section>
 </>
}
