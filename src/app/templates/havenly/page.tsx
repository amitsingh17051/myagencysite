import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./havenly.css";
import { RealtorsApp } from "./components/RealtorsApp";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata:Metadata={title:"Havenly real estate template",robots:{index:false}};
export default function Havenly(){
 return <div className={`havenly ${plusJakarta.variable} ${playfair.variable}`}><RealtorsApp/></div>;
}
