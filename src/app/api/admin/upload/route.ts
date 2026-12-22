import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveUploadedImage } from "@/lib/storage";

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const altText = String(formData.get("altText") || "").slice(0, 200);

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please attach an image file." }, { status: 400 });
    }

    const saved = await saveUploadedImage(file);
    const record = await prisma.media.create({
      data: {
        filename: saved.filename,
        storageKey: saved.storageKey,
        url: saved.url,
        altText,
        mimeType: saved.mimeType,
        sizeBytes: saved.sizeBytes,
      },
    });

    return NextResponse.json({ ok: true, media: record }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
