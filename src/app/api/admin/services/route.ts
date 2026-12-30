import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { serviceSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await checkAccess("services");
  if (denied) return denied;

  const services = await prisma.service.findMany({
    orderBy: [{ scope: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ services });
}

export async function POST(request: Request) {
  const denied = await checkAccess("services");
  if (denied) return denied;

  const body = await request.json().catch(() => null);
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid service." }, { status: 400 });
  }

  try {
    const service = await prisma.service.create({ data: parsed.data });
    revalidatePublicSite();
    return NextResponse.json({ ok: true, service }, { status: 201 });
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") return NextResponse.json({ error: "Service slug already exists." }, { status: 409 });
    return NextResponse.json({ error: "Failed to create service." }, { status: 500 });
  }
}
