import { prisma } from "./db";
import type { SiteSettings } from "@prisma/client";

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  agencyName: "Northstar Studio",
  cafeName: "Northstar Cyber Hub",
  tagline: "Web & Mobile Engineering · Security · SEO · Production",
  heroBadge: "Web & Mobile Agency · Built for Production",
  heroHeadline: "Web & mobile systems built to launch, rank, and stay secure.",
  heroSubcopy:
    "From initial architecture to AWS deployment, security hardening, and technical SEO — we ship resilient software end to end.",
  aboutSummary:
    "Every build leaves our studio Dockerized, security-audited, Core-Web-Vitals tuned, and ready for real traffic.",
  email: "hello@northstarstudio.example",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "Main Market Road, Near City Square, New Delhi 110001",
  city: "New Delhi",
  mapUrl: "https://maps.google.com/?q=New+Delhi",
  currencySymbol: "₹",
  cafeTagline: "High-speed fiber internet, gaming PCs, printing & online services, and cold drinks.",
  cafeHoursOpen: "09:00",
  cafeHoursClose: "22:00",
  cafeHoursLabel: "Mon – Sun · 9:00 AM – 10:00 PM",
  cafeStatusOverride: "AUTO",
  cafeSpecs: ["300 Mbps Fiber", "144Hz Gaming Rigs", "Color Printing", "Online Forms", "Snacks & Drinks"],
  githubUrl: "https://github.com/amitsingh17051/myagencysite",
  linkedinUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  seoTitle: "Northstar Studio — Web & Mobile Development Agency & Cyber Cafe",
  seoDescription:
    "End-to-end web and mobile app development from build to AWS production, security hardening, and technical SEO. Plus neighborhood cyber cafe services.",
  seoKeywords: "web development agency, mobile app development, AWS deployment, Docker, security, SEO, cyber cafe",
  ogImageUrl: "",
  updatedAt: new Date(),
};

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    return settings ?? DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getPublishedProjects(options?: { featuredOnly?: boolean; limit?: number }) {
  try {
    return await prisma.project.findMany({
      where: {
        status: "PUBLISHED",
        ...(options?.featuredOnly ? { featured: true } : {}),
      },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      ...(options?.limit ? { take: options.limit } : {}),
    });
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    return await prisma.project.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: { testimonials: { where: { isFeatured: true }, orderBy: { sortOrder: "asc" } } },
    });
  } catch {
    return null;
  }
}

export async function getServicesByScope(scope: "AGENCY" | "CAFE") {
  try {
    return await prisma.service.findMany({
      where: { scope, isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}

export async function getActiveMenuCategories() {
  try {
    return await prisma.menuCategory.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: {
        items: {
          orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        },
      },
    });
  } catch {
    return [];
  }
}

export async function getFeaturedTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      where: { isFeatured: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch {
    return [];
  }
}

export async function getFaqsByScope(scope?: "AGENCY" | "CAFE") {
  try {
    return await prisma.faq.findMany({
      where: {
        isActive: true,
        ...(scope ? { scope } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}
