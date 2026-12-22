import { revalidatePath } from "next/cache";

export function revalidatePublicSite(extraPaths: string[] = []) {
  const paths = ["/", "/work", "/services", "/cyber-cafe", "/contact", "/sitemap.xml", ...extraPaths];
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // Safe no-op outside request context
    }
  }
}
