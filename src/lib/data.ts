import { cache } from "react";
import { prisma } from "./db";
import type { SiteSettings } from "@prisma/client";

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  agencyName: "MetroTechSeva",
  cafeName: "MetroTechSeva Cafe",
  tagline: "Web & Mobile Engineering · Security · SEO · Production",
  heroBadge: "Web & Mobile Agency · Built for Production",
  heroHeadline: "Web & mobile systems built to launch, rank, and stay secure.",
  heroSubcopy:
    "We design websites for small businesses in Delhi and build custom web and mobile apps. Starter websites include up to five pages and start at ₹5,000. Hosting and domains are extra.",
  aboutSummary:
    "Every build leaves our studio Dockerized, security-audited, Core-Web-Vitals tuned, and ready for real traffic.",
  email: "amitsingh@metrotechseva.com",
  phone: "+91 87005 25407",
  whatsapp: "918700525407",
  address: "Main Market Road, Near City Square, New Delhi 110001",
  city: "New Delhi",
  mapUrl: "https://maps.google.com/?q=New+Delhi",
  currencySymbol: "₹",
  cafeTagline: "High-speed fiber internet, gaming PCs, printing & online services, and cold drinks.",
  cafeHoursOpen: "09:00",
  cafeHoursClose: "22:00",
  cafeHoursLabel: "Mon – Sun · 9:00 AM – 10:00 PM",
  cafeStatusOverride: "AUTO",
  cafeSpecs: [
    "300 Mbps Fiber",
    "144Hz Gaming Rigs",
    "Color Printing",
    "Online Forms",
    "Snacks & Drinks",
  ],
  githubUrl: "https://github.com/amitsingh17051/myagencysite",
  linkedinUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  seoTitle: "Website & Mobile App Development in Delhi | Metro Tech Seva",
  seoDescription:
    "Get a business website in Delhi from ₹5,000 for up to five pages. Preview designs, estimate costs or request a custom web or mobile app. Hosting is extra.",
  seoKeywords: "website design Delhi, web application development, mobile app development, AWS deployment, technical SEO",
  ogImageUrl: "",
  updatedAt: new Date(),
};

// Keep existing installations in sync with new defaults without writing to the
// database. Any value an editor has customised takes precedence.
const legacyDefaults = {
  seoTitle: [
    "MetroTechSeva — Web & Mobile Development Agency & Cyber Cafe",
    "Northstar Studio — Web & Mobile Development Agency & Cyber Cafe",
  ],
  seoDescription: [
    "End-to-end web and mobile app development from build to AWS production, security hardening, and technical SEO. Plus neighborhood cyber cafe services.",
    "Full-stack web and mobile app development from idea to AWS production, security hardening, and technical SEO. Plus high-speed cyber cafe, gaming, printing, and snacks.",
  ],
  heroSubcopy: [
    "From initial architecture to AWS deployment, security hardening, and technical SEO — we ship resilient software end to end.",
    "From initial product architecture to AWS deployment, security hardening, and technical SEO — we ship resilient software end to end. Alongside the studio, our neighborhood cyber cafe keeps students, gamers, and creators connected.",
  ],
  seoKeywords: [
    "web development agency, mobile app development, AWS deployment, Docker, security, SEO, cyber cafe",
    "web development agency, mobile app development, AWS Lightsail Docker, security hardening, technical SEO, Next.js agency, cyber cafe",
  ],
};

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (!settings) return DEFAULT_SETTINGS;
    for (const key of Object.keys(legacyDefaults) as Array<keyof typeof legacyDefaults>) {
      if (legacyDefaults[key].includes(settings[key])) settings[key] = DEFAULT_SETTINGS[key];
    }
    return settings;
  } catch {
    return DEFAULT_SETTINGS;
  }
});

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

const previewServices = [
    {
      title: "Web Application Development",
      slug: "web-application-development",
      scope: "AGENCY",
      shortDesc: "Fast, scalable marketing sites, SaaS dashboards, e-commerce platforms, and custom admin portals.",
      fullDesc:
        "We build maintainable TypeScript and Next.js web applications designed for speed, accessibility, and effortless content updates through tailored backend dashboards.",
      highlights: [
        "Next.js App Router, React, TypeScript & Tailwind CSS",
        "Custom CMS / Admin dashboards with role-based access",
        "PostgreSQL database design, REST APIs & third-party integrations",
        "Mobile-first responsive design & Core Web Vitals optimization",
      ],
      icon: "Globe",
      sortOrder: 1,
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      scope: "AGENCY",
      shortDesc: "Cross-platform iOS & Android apps engineered with smooth UX, offline readiness, and secure APIs.",
      fullDesc:
        "Ship to both Google Play and the Apple App Store from a shared, well-structured codebase — complete with push notifications, analytics, authentication, and store release support.",
      highlights: [
        "React Native & Expo / Flutter cross-platform builds",
        "Secure JWT/session auth, payments & push notifications",
        "Backend API engineering & real-time syncing",
        "Play Store & App Store build, review & launch handling",
      ],
      icon: "Smartphone",
      sortOrder: 2,
    },
    {
      title: "Production & AWS Deployment",
      slug: "production-aws-deployment",
      scope: "AGENCY",
      shortDesc: "Dockerized deployments, CI/CD pipelines, SSL automation, backups, and uptime monitoring on AWS.",
      fullDesc:
        "Stop fighting fragile manual server setups. We containerize your stack with Docker Compose or ECS, automate SSL and zero-downtime deploys, and configure nightly off-server backups.",
      highlights: [
        "Multi-stage Docker builds & Compose / ECS architectures",
        "AWS Lightsail, EC2, RDS, S3 & CloudFront setup",
        "Certbot / Caddy SSL, Nginx reverse proxy & firewall rules",
        "Automated PostgreSQL backups & GitHub Actions CI/CD",
      ],
      icon: "Server",
      sortOrder: 3,
    },
    {
      title: "Security Hardening & Audits",
      slug: "security-hardening",
      scope: "AGENCY",
      shortDesc: "OWASP-aligned hardening, auth security, strict headers, input validation, and vulnerability fixes.",
      fullDesc:
        "Security isn't bolted on after launch. Every project receives defense-in-depth reviews covering authentication, authorization, uploads, headers, database isolation, and server posture.",
      highlights: [
        "Argon2/bcrypt auth, HttpOnly cookies, CSRF & rate limiting",
        "Strict CSP, HSTS, X-Frame-Options & API validation",
        "SQLi/XSS/SSRF review & safe file upload pipelines",
        "Linux firewall, non-root containers & secrets hygiene",
      ],
      icon: "ShieldCheck",
      sortOrder: 4,
    },
    {
      title: "Technical SEO & Growth",
      slug: "technical-seo",
      scope: "AGENCY",
      shortDesc: "Search-engine architecture, structured data, dynamic sitemaps, and blazing Core Web Vitals.",
      fullDesc:
        "Great products deserve to be discovered. We combine clean SSR HTML, JSON-LD rich schemas, metadata workflows, and local SEO foundations so search engines index you cleanly.",
      highlights: [
        "SSR/ISR rendering, clean URL structure & canonical tags",
        "Dynamic XML sitemaps, robots.txt & Open Graph previews",
        "JSON-LD schemas (Organization, LocalBusiness, FAQ, Product)",
        "Performance tuning for LCP, INP & CLS scores",
      ],
      icon: "SearchCheck",
      sortOrder: 5,
    },
    ].map(item => ({ ...item, id: item.slug, isActive: true, scope: "AGENCY" as const, createdAt: new Date(0), updatedAt: new Date(0) }));

export async function getServicesByScope(scope: "AGENCY" | "CAFE") {
  try {
    return await prisma.service.findMany({
      where: { scope, isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return process.env.NODE_ENV === "development" && scope === "AGENCY" ? previewServices : [];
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
