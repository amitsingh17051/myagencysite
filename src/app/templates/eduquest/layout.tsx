import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./eduquest.css";
import { EducationTheme } from "./EducationTheme";
import { EduProvider } from "@/app/templates/eduquest/components/EduProvider";
import { EduHeader } from "@/app/templates/eduquest/components/EduHeader";
import { EduFooter } from "@/app/templates/eduquest/components/EduFooter";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  robots: {index:false},
  title: "EduQuest — Multi-Page Online Academy & Education Template",
  description:
    "Responsive multi-page Next.js + Tailwind CSS online academy and education template featuring courses, events, instructors, blog, registration, and persistent My Learning drawer — no database required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`eduquest ${plusJakarta.variable} flex min-h-screen flex-col bg-white text-[#171B36] antialiased`}>
      <EducationTheme />
      <div className="bg-[color:var(--edu-navy)] px-4 py-2 text-center text-xs text-white">EduQuest demo · Use sample details only. No real enrolments or payments.</div>
      <EduProvider>
        <EduHeader />
        <main className="w-full flex-1">{children}</main>
        <EduFooter />
      </EduProvider>
    </div>
  );
}
