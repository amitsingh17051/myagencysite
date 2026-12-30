import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { faqSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await checkAccess("faqs");
  if (denied) return denied;

  const faqs = await prisma.faq.findMany({
    orderBy: [{ scope: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ faqs });
}

export async function POST(request: Request) {
  const denied = await checkAccess("faqs");
  if (denied) return denied;

  const body = await request.json().catch(() => null);
  const parsed = faqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid FAQ." }, { status: 400 });
  }

  const faq = await prisma.faq.create({ data: parsed.data });
  revalidatePublicSite();
  return NextResponse.json({ ok: true, faq }, { status: 201 });
}
