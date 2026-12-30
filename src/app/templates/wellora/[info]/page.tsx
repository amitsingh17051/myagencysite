import Link from "next/link";
import photos from "@/app/(public)/industries/pharmacy-assets.json";
import Image from "next/image";
import {notFound} from "next/navigation";

const pages:Record<string,[string,string,string[][]]>={
 about:["Our story","A neighbourhood pharmacy for everyday needs.",[
 ["Why Wellora","The idea behind Wellora is simple. Finding a travel first aid kit should be as easy as picking up your usual toothpaste."],
 ["Made for families","Browse six departments, compare pack sizes and keep a list of the products your household uses most."],
 ["A local connection","This sample storefront imagines a New Delhi pharmacy that offers both local delivery and collection."]]],
 contact:["Contact us","Store hours and ways to get help.",[
 ["Visit the store","New Delhi, India · Daily from 9 am to 9 pm. This is a demonstration location."],
 ["Email the team","care@wellora.example is a placeholder address. This demo cannot receive messages or prescriptions."],
 ["Order questions","Open My orders to review a demo basket you placed on this device."]]],
 help:["Help centre","Answers about shopping and your account.",[
 ["How do I search?","Enter a product or category in the search bar and press Enter. Use the category menu to narrow your choices."],
 ["Where are my saved items?","Select the heart on a product. Your favourites are kept on this browser."],
 ["Can I pay for an order?","No. The basket simulates checkout without charging you or sending your details."],
 ["Can I upload a prescription?","This demo does not accept prescriptions or medical information."]]],
 delivery:["Delivery & pickup","How fulfilment would work at a participating store.",[
 ["Local delivery","The sample offer includes free local delivery on baskets over ₹500. No deliveries are dispatched through this demo."],
 ["Collect in store","A participating pharmacy would confirm availability and a collection time before you travel."],
 ["Track your selections","Use My orders to review the contents and total of a demo order."]]],
 returns:["Returns & refunds","A guide to resolving an order issue.",[
 ["Wrong or damaged item","For a real purchase, contact the dispensing store with the order reference and packaging details."],
 ["Refunds","Only the original seller can confirm eligibility. This demo never collects payment, so there is no charge to refund."]]],
 privacy:["Privacy","What stays on your device.",[
 ["Browser storage","The shop saves your basket, favourites, demo orders and palette under wellora-v1 in local storage. Clear site data to remove them."],
 ["Search","Search terms appear in the page URL and may appear in browser history and server logs. Keep personal information out of searches."],
 ["No patient records","This template does not ask for medical records, payment details or prescriptions."]]],
 terms:["Terms of use","Wellora is a sample storefront.",[
 ["Products and prices","Images, availability, offers and prices are illustrative. This site does not sell or dispense medicines."],
 ["Demo checkout","Using the basket creates a local example order only. It does not create a purchase or delivery agreement."]]]
};
export function generateStaticParams(){return Object.keys(pages).map(info=>({info}))}
export default async function Info({params}:{params:Promise<{info:string}>}){
 const {info}=await params;
 if(!Object.hasOwn(pages,info))notFound();
 const [title,summary,items]=pages[info];
 return <article className="information">
 <div><Link href="/templates/wellora">Home / Wellora</Link><h1>{title}</h1><p>{summary}</p>
 {items.map(([name,text])=>info==="help"?<details key={name}><summary>{name}</summary><p>{text}</p></details>:<section key={name}><h3>{name}</h3><p>{text}</p></section>)}
 <Link href={info==="contact"?"/templates/wellora/help":"/templates/wellora/shop"} className="pill">{info==="contact"?"Visit help centre":"Explore the shop"} →</Link></div>
 <aside><Image unoptimized src={photos[0]} alt="Wellora pharmacist" width={1122} height={510}/><h3>More from Wellora</h3>
 {["about","contact","help","delivery","returns"].filter(slug=>slug!==info).map(slug=><Link key={slug} href={"/templates/wellora/"+slug}>{pages[slug][0]} →</Link>)}</aside>
 </article>
}
