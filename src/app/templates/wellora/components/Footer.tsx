import Link from "next/link";
import {categories} from "@/app/templates/wellora/data/pharmacy";
import {MapPin,Clock,Mail} from "lucide-react";

export function Footer(){
 return <footer>
 <div className="footgrid">
 <section><Link className="logo" href="/templates/wellora"><b>✚</b> Wellora</Link>
 <p>Everyday essentials for the whole family, from first aid to baby care. Explore our New Delhi pharmacy from home.</p>
 <Link href="/templates/wellora/shop" className="pill">Browse the store →</Link></section>
 <section><h3>Shop</h3>{categories.map((name,i)=><Link key={name} href={"/templates/wellora/shop?cat="+i}>{name}</Link>)}</section>
 <section><h3>Customer care</h3>
 <Link href="/templates/wellora/orders">My orders</Link><Link href="/templates/wellora/favourites">Saved items</Link>
 <Link href="/templates/wellora/delivery">Delivery &amp; pickup</Link><Link href="/templates/wellora/returns">Returns &amp; refunds</Link>
 <Link href="/templates/wellora/help">Help centre</Link><Link href="/templates/wellora/contact">Contact us</Link></section>
 <section><h3>Visit Wellora</h3>
 <span><MapPin/> New Delhi, India</span><span><Clock/> Daily · 9 am – 9 pm</span>
 <span><Mail/> care@wellora.example</span>
 <Link href="/templates/wellora/about">Our story →</Link>
 <small>Sample store details</small></section>
 </div>
 <div className="legal"><span>© 2026 Wellora · Demo store</span><Link href="/templates/wellora/privacy">Privacy</Link><Link href="/templates/wellora/terms">Terms of use</Link><Link href="/industries/pharmacy#templates" target="_blank">Customise template ↗</Link></div>
 </footer>
}
