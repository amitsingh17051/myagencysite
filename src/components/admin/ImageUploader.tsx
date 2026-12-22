"use client";

import { useState } from "react";
import { UploadCloud, X } from "lucide-react";

export function ImageUploader({
  value,
  onChange,
  label = "Cover Image",
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        onChange(data.media.url);
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-zinc-300">{label}</label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          className="input-dark flex-1"
          placeholder="Paste image URL or upload below"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#d4b886]/50">
          <UploadCloud className="h-4 w-4 text-[#d4b886]" />
          {uploading ? "Uploading..." : "Upload"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
      </div>
      {error && <p className="text-xs text-red-300">{error}</p>}
      {value && (
        <div className="relative inline-block overflow-hidden rounded-xl border border-white/10">
          <img src={value} alt="Preview" className="h-24 w-40 object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-1.5 top-1.5 rounded-full bg-black/75 p-1 text-zinc-200 hover:bg-red-600"
            aria-label="Remove image"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
}
