import { NextResponse } from "next/server";
import { checkAccess } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await checkAccess("inquiries");
  if (denied) return denied;

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return NextResponse.json({ inquiries });
}
