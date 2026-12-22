import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

export function getUploadsDir(): string {
  return process.env.UPLOADS_DIR || path.join(process.cwd(), "uploads");
}

function getMaxBytes(): number {
  const mb = Number(process.env.MAX_UPLOAD_MB || "5");
  return (Number.isFinite(mb) && mb > 0 ? mb : 5) * 1024 * 1024;
}

// Verify real file magic bytes (prevents disguised HTML/JS/SVG XSS uploads)
function detectSafeImageType(buf: Buffer): { mime: string; ext: string } | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: "image/jpeg", ext: "jpg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { mime: "image/png", ext: "png" };
  }

  // GIF: 47 49 46 38
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return { mime: "image/gif", ext: "gif" };
  }

  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { mime: "image/webp", ext: "webp" };
  }

  // AVIF: ....ftypavif / ftypavis
  if (buf.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buf.subarray(8, 12).toString("ascii");
    if (brand === "avif" || brand === "avis") {
      return { mime: "image/avif", ext: "avif" };
    }
  }

  return null;
}

export async function saveUploadedImage(file: File): Promise<{
  storageKey: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  filename: string;
}> {
  const maxBytes = getMaxBytes();
  if (file.size <= 0) {
    throw new Error("Empty file uploaded.");
  }
  if (file.size > maxBytes) {
    throw new Error(`File exceeds maximum size of ${Math.round(maxBytes / (1024 * 1024))} MB.`);
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectSafeImageType(buffer);
  if (!detected) {
    throw new Error("Only JPEG, PNG, WebP, GIF, and AVIF images are allowed.");
  }

  const now = new Date();
  const folder = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const randomName = `${crypto.randomUUID()}.${detected.ext}`;
  const storageKey = `${folder}/${randomName}`;

  const uploadsDir = path.resolve(getUploadsDir());
  const targetDir = path.join(uploadsDir, folder);
  const fullPath = path.join(uploadsDir, storageKey);

  if (!fullPath.startsWith(uploadsDir + path.sep)) {
    throw new Error("Invalid storage path.");
  }

  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(fullPath, buffer);

  return {
    storageKey,
    url: `/api/uploads/${storageKey}`,
    mimeType: detected.mime,
    sizeBytes: buffer.length,
    filename: file.name.slice(0, 180),
  };
}

export async function readUploadedFile(segments: string[]): Promise<{
  buffer: Buffer;
  contentType: string;
} | null> {
  if (!segments.length) return null;
  for (const seg of segments) {
    if (!seg || seg.includes("..") || seg.includes("/") || seg.includes("\\")) {
      return null;
    }
  }

  const uploadsDir = path.resolve(getUploadsDir());
  const resolved = path.resolve(uploadsDir, ...segments);
  if (!resolved.startsWith(uploadsDir + path.sep)) {
    return null;
  }

  try {
    const buffer = await fs.readFile(resolved);
    const ext = path.extname(resolved).toLowerCase();
    const mimeMap: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
      ".gif": "image/gif",
      ".avif": "image/avif",
    };
    const contentType = mimeMap[ext];
    if (!contentType) return null;
    return { buffer, contentType };
  } catch {
    return null;
  }
}
