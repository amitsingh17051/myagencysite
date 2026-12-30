import { requirePage } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ServicesManager } from "@/components/admin/ServicesManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  await requirePage("services");
  const services = await prisma.service.findMany({
    orderBy: [{ scope: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return <ServicesManager initialServices={services} />;
}
