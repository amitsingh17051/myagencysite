import type { SiteSettings } from "@prisma/client";

export function getBaseUrl(): string {
  const raw = process.env.SITE_URL || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  const baseUrl = getBaseUrl();
  const sameAs = [
    settings.githubUrl,
    settings.linkedinUrl,
    settings.instagramUrl,
    settings.twitterUrl,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.agencyName,
    description: settings.seoDescription,
    url: baseUrl,
    email: settings.email,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: settings.city,
      addressCountry: "IN",
    },
    areaServed: "Worldwide",
    serviceType: [
      "Web Development",
      "Mobile App Development",
      "AWS & Docker Deployment",
      "Web Security Hardening",
      "Technical SEO",
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function buildCafeJsonLd(settings: SiteSettings) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.cafeName,
    description: settings.cafeTagline,
    url: `${baseUrl}/cyber-cafe`,
    telephone: settings.phone,
    priceRange: settings.currencySymbol,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: settings.city,
      addressCountry: "IN",
    },
    openingHours: `Mo-Su ${settings.cafeHoursOpen}-${settings.cafeHoursClose}`,
    hasMap: settings.mapUrl || undefined,
  };
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
