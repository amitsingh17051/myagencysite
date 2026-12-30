import type { Metadata } from "next";
import { Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./clearmed.css";
import { HospitalTheme } from "./HospitalTheme";
import { BookingProvider } from "@/app/templates/clearmed/components/BookingProvider";
import { Navbar } from "@/app/templates/clearmed/components/Navbar";
import { Footer } from "@/app/templates/clearmed/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  robots: {index:false},
  title: "ClearMed — Modern Hospital & Telehealth Website Template",
  description:
    "Responsive Next.js + Tailwind CSS hospital website template featuring interactive care finder, department directory, doctor profiles, telehealth booking, and local patient portal demo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`clearmed ${plusJakarta.variable} ${caveat.variable} flex min-h-screen flex-col bg-white text-[#0F172A] antialiased`}>
      <HospitalTheme />
      <div className="bg-[color:var(--cm-brand)] px-4 py-2 text-center text-xs text-white">ClearMed demo · Use fictional details only. No appointments are sent.</div>
      <BookingProvider>
        <Navbar />
        <main className="w-full flex-1">{children}</main>
        <Footer />
      </BookingProvider>
    </div>
  );
}
