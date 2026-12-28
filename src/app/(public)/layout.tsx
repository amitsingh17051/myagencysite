import "./agency.css";
import { getSiteSettings } from "@/lib/data";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";
import { JsonLd } from "@/components/public/JsonLd";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <div className="mts relative flex min-h-screen flex-col">

      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <SiteHeader agencyName={settings.agencyName} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
    </div>
  );
}
