import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { menuItemSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAccess("menu");
  if (denied) return denied;

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = menuItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid menu item." }, { status: 400 });
  }

  try {
    const item = await prisma.menuItem.update({ where: { id }, data: parsed.data });
    revalidatePublicSite();
    return NextResponse.json({ ok: true, item });
  } catch {
    return NextResponse.json({ error: "Menu item not found." }, { status: 404 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const denied = await checkAccess("menu");
  if (denied) return denied;

  const { id } = await context.params;
  try {
    await prisma.menuItem.delete({ where: { id } });
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Menu item not found." }, { status: 404 });
  }
}
