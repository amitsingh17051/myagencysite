import {Catalogue,Categories} from "@/app/templates/wellora/components/Catalogue";
import {categories} from "@/app/templates/wellora/data/pharmacy";
export default async function Shop({searchParams}:{searchParams:Promise<{q?:string;filter?:string;cat?:string}>}){
 const {q,filter,cat}=await searchParams;
 const title=q?"Search · "+q:filter==="budget"?"Under ₹500":filter==="popular"?"Best sellers":filter==="new"?"New arrivals":categories[Number(cat)]??"All products";
 return <><Categories active={cat}/><Catalogue title={title} filter={filter} query={q} cat={cat}/></>
}
