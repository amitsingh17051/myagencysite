import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { testimonialSchema } from "@/lib/validators";
import { revalidatePublicSite } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await checkAccess("testimonials");
  if (denied) return denied;

  const testimonials = await prisma.testimonial.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ testimonials });
}

export async function POST(request: Request) {
  const denied = await checkAccess("testimonials");
  if (denied) return denied;

  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid testimonial." }, { status: 400 });
  }

  const testimonial = await prisma.testimonial.create({
    data: {
      ...parsed.data,
      projectId: parsed.data.projectId || null,
    },
  });
  revalidatePublicSite();
  return NextResponse.json({ ok: true, testimonial }, { status: 201 });
}
