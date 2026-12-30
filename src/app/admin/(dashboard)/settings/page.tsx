import { requirePage } from "@/lib/auth";
import { getSiteSettings } from "@/lib/data";
import { SettingsManager } from "@/components/admin/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requirePage("settings");
  const settings = await getSiteSettings();
  return <SettingsManager initialSettings={settings} />;
}
