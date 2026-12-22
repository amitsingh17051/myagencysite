import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { projectSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project data.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  try {
    const project = await prisma.project.update({ where: { id }, data: parsed.data });
    revalidatePublicSite([`/work/${project.slug}`]);
    return NextResponse.json({ ok: true, project });
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") {
      return NextResponse.json({ error: "Slug is already used by another project." }, { status: 409 });
    }
    if (code === "P2025") {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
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
    const deleted = await prisma.project.delete({ where: { id } });
    revalidatePublicSite([`/work/${deleted.slug}`]);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
}
