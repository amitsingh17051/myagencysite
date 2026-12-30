import { requirePage } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { FaqsManager } from "@/components/admin/FaqsManager";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  await requirePage("faqs");
  const faqs = await prisma.faq.findMany({
    orderBy: [{ scope: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return <FaqsManager initialFaqs={faqs} />;
}
