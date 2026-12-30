import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { siteSettingsSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";
import { DEFAULT_SETTINGS } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await checkAccess("settings");
  if (denied) return denied;

  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  return NextResponse.json({ settings: settings ?? DEFAULT_SETTINGS });
}

export async function PUT(request: Request) {
  const denied = await checkAccess("settings");
  if (denied) return denied;

  const body = await request.json().catch(() => null);
  const parsed = siteSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid settings payload.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const settings = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: parsed.data,
    create: { id: 1, ...parsed.data },
  });

  revalidatePublicSite();
  return NextResponse.json({ ok: true, settings });
}
