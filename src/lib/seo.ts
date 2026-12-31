import type { SiteSettings } from "@prisma/client";

export function getBaseUrl(): string {
  const raw = process.env.SITE_URL || (process.env.NODE_ENV === "production"
    ? "https://metrotechseva.com" : "http://localhost:3000");
  if (/^(www[.])?metrotechseva[.]com$/i.test(new URL(raw).hostname)) {
    return "https://metrotechseva.com";
  }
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
    "@type": "Organization",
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
    "@id": baseUrl + "/#organization",
    areaServed: "Worldwide",
    knowsAbout: [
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
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: settings.cafeHoursOpen,
      closes: settings.cafeHoursClose,
    },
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
