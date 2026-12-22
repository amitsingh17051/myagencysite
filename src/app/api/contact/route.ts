import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { contactInquirySchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 8, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  // Silently accept bots that filled in the hidden honeypot field
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: "accepted" });
  }

  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        type: parsed.data.type,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        serviceInterest: parsed.data.serviceInterest,
        budgetRange: parsed.data.budgetRange,
        message: parsed.data.message,
      },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json({ ok: true, inquiry }, { status: 201 });
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json({ error: "Unable to save your message right now." }, { status: 500 });
  }
}
