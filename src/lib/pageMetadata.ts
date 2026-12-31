import type { Metadata } from "next";
import logo from "@/components/public/metro-tech-seva.png";
import { getSiteSettings } from "./data";
import { getBaseUrl } from "./seo";

export async function pageMetadata(
  path: string,
  page?: { title: string; description: string; image?: string | null },
): Promise<Metadata> {
  const settings = await getSiteSettings();
  const url = new URL(path, getBaseUrl()).href;
  const title = page?.title || settings.seoTitle || settings.agencyName;
  const description = page?.description || settings.seoDescription;
  const cover = page?.image || settings.ogImageUrl;
  const images = [new URL(cover || logo.src, getBaseUrl()).href];
  return {
    title: page ? title : { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "en_IN", siteName: settings.agencyName,
      title, description, url, images,
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title, description, images,
    },
  };
}
