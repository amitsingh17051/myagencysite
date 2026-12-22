import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/data";
import { getBaseUrl } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = getBaseUrl();

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle || settings.agencyName,
      template: `%s · ${settings.agencyName}`,
    },
    description: settings.seoDescription,
    keywords: settings.seoKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: baseUrl,
      siteName: settings.agencyName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      ...(settings.ogImageUrl ? { images: [{ url: settings.ogImageUrl }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans min-h-screen bg-[#0c0d10] text-[#f4f4f5] selection:bg-[#d4b886]/30 selection:text-[#f4f4f5]">
        {children}
      </body>
    </html>
  );
}
