import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { menuItemSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = menuItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid menu item." }, { status: 400 });
  }

  try {
    const item = await prisma.menuItem.create({ data: parsed.data });
    revalidatePublicSite();
    return NextResponse.json({ ok: true, item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create menu item. Check category." }, { status: 400 });
  }
}
