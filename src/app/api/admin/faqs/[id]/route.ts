import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { faqSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = faqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid FAQ." }, { status: 400 });
  }

  try {
    const faq = await prisma.faq.update({ where: { id }, data: parsed.data });
    revalidatePublicSite();
    return NextResponse.json({ ok: true, faq });
  } catch {
    return NextResponse.json({ error: "FAQ not found." }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  try {
    await prisma.faq.delete({ where: { id } });
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "FAQ not found." }, { status: 404 });
  }
}
