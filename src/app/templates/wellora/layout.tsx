import "./store.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ShopProvider } from "@/app/templates/wellora/components/ShopProvider";

const font = Plus_Jakarta_Sans({subsets:["latin"], variable:"--font-store",display:"swap"});
export const metadata = {robots:{index:false},title:"Wellora | Your neighbourhood pharmacy",description:"Browse everyday essentials, compare prices and build a demo pharmacy order."};
export default function Layout({children}:{children:React.ReactNode}){
 return <div className={`wellora ${font.variable}`}><ShopProvider>{children}</ShopProvider></div>
}
