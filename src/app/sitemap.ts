import { industries } from "./(public)/industries/data";
import type { MetadataRoute } from "next";
import { getPublishedProjects, getServicesByScope } from "@/lib/data";
import { getBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const [projects, services] = await Promise.all([getPublishedProjects(), getServicesByScope("AGENCY")]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/cost-calculator`, priority: 0.8 },
    { url: `${baseUrl}/industries`, priority: 0.8 },
    ...industries.map(i=>({url: `${baseUrl}/industries/${i.slug}`, priority: 0.8})),
    { url: `${baseUrl}/about`, priority: 0.8 },
    { url: `${baseUrl}/process`, priority: 0.8 },
    ...services.map(s => ({url: `${baseUrl}/services/${s.slug}`, lastModified: s.updatedAt, priority: 0.8})),
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/work`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/cyber-cafe`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: project.updatedAt,
    changeFrequency: "monthly",
    priority: project.featured ? 0.85 : 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
