import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { inquiryUpdateSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAccess("inquiries");
  if (denied) return denied;

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = inquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  try {
    const inquiry = await prisma.inquiry.update({ where: { id }, data: parsed.data });
    return NextResponse.json({ ok: true, inquiry });
  } catch {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAccess("deleteInquiry");
  if (denied) return denied;

  const { id } = await context.params;
  try {
    await prisma.inquiry.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }
}
