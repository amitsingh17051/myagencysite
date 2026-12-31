import { industries } from "./(public)/industries/data";
import type { MetadataRoute } from "next";
import { getPublishedProjects, getServicesByScope } from "@/lib/data";
import { getBaseUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const [projects, services] = await Promise.all([getPublishedProjects(), getServicesByScope("AGENCY")]);

  // Only publish dates for records with a real modification timestamp.
  const paths = [
    "/", "/cost-calculator", "/about", "/process", "/services", "/cyber-cafe", "/contact",
    ...industries.map(({ slug }) => `/industries/${slug}`),
  ];
  return [
    ...paths.map(path => ({ url: baseUrl + path })),
    ...services.map(service => ({
      url: `${baseUrl}/services/${service.slug}`,
      ...(service.updatedAt.getTime() > 0 ? { lastModified: service.updatedAt } : {}),
    })),
    ...projects.map(project => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified: project.updatedAt,
    })),
  ];
}
