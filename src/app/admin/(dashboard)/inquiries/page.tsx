import { requirePage } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { InquiriesManager } from "@/components/admin/InquiriesManager";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const user = await requirePage("inquiries");
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return <InquiriesManager canDelete={user.role === "ADMIN"} initialInquiries={inquiries} />;
}
