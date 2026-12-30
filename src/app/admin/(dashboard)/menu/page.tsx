import { requirePage } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSiteSettings } from "@/lib/data";
import { MenuManager } from "@/components/admin/MenuManager";

export const dynamic = "force-dynamic";

export default async function AdminMenuPage() {
  await requirePage("menu");
  const [categories, settings] = await Promise.all([
    prisma.menuCategory.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { items: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] } },
    }),
    getSiteSettings(),
  ]);

  return <MenuManager initialCategories={categories} currencySymbol={settings.currencySymbol} />;
}
