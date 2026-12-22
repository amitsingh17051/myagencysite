"use client";

import { useState } from "react";
import type { SiteSettings } from "@prisma/client";
import { Save } from "lucide-react";

export function SettingsManager({ initialSettings }: { initialSettings: SiteSettings }) {
  const [form, setForm] = useState(initialSettings);
  const [specsText, setSpecsText] = useState(initialSettings.cafeSpecs.join(", "));
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agencyName: form.agencyName,
          cafeName: form.cafeName,
          tagline: form.tagline,
          heroBadge: form.heroBadge,
          heroHeadline: form.heroHeadline,
          heroSubcopy: form.heroSubcopy,
          aboutSummary: form.aboutSummary,
          email: form.email,
          phone: form.phone,
          whatsapp: form.whatsapp,
          address: form.address,
          city: form.city,
          mapUrl: form.mapUrl,
          currencySymbol: form.currencySymbol,
          cafeTagline: form.cafeTagline,
          cafeHoursOpen: form.cafeHoursOpen,
          cafeHoursClose: form.cafeHoursClose,
          cafeHoursLabel: form.cafeHoursLabel,
          cafeStatusOverride: form.cafeStatusOverride,
          cafeSpecs: specsText.split(",").map((s) => s.trim()).filter(Boolean),
          githubUrl: form.githubUrl,
          linkedinUrl: form.linkedinUrl,
          instagramUrl: form.instagramUrl,
          twitterUrl: form.twitterUrl,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          seoKeywords: form.seoKeywords,
          ogImageUrl: form.ogImageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", text: data.error || "Failed to save settings." });
      } else {
        setForm(data.settings);
        setStatus({ type: "ok", text: "Settings saved and live site updated!" });
      }
    } catch {
      setStatus({ type: "err", text: "Network error." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">Site Settings &amp; Contact</h1>
          <p className="text-sm text-zinc-400">Update brand names, hero text, phone/WhatsApp, address, cafe hours, and SEO defaults.</p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d4b886] px-5 py-2.5 text-sm font-semibold text-[#14120e] hover:bg-[#e6d2ad] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save All Changes"}
        </button>
      </div>

      {status && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            status.type === "ok"
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
              : "border-red-400/25 bg-red-500/10 text-red-200"
          }`}
        >
          {status.text}
        </div>
      )}

      {/* Brand & Hero */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#d4b886]">Brand &amp; Agency Hero</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Agency Name (80%)</label>
            <input className="input-dark" value={form.agencyName} onChange={(e) => setForm({ ...form, agencyName: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Cyber Cafe Name (20%)</label>
            <input className="input-dark" value={form.cafeName} onChange={(e) => setForm({ ...form, cafeName: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Tagline</label>
            <input className="input-dark" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Hero Badge Text</label>
            <input className="input-dark" value={form.heroBadge} onChange={(e) => setForm({ ...form, heroBadge: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Hero Headline</label>
          <input className="input-dark" value={form.heroHeadline} onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Hero Description</label>
          <textarea rows={2} className="input-dark" value={form.heroSubcopy} onChange={(e) => setForm({ ...form, heroSubcopy: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Process / About Summary</label>
          <textarea rows={2} className="input-dark" value={form.aboutSummary} onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })} />
        </div>
      </section>

      {/* Contact Details */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#d4b886]">Contact Details &amp; Socials</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Email</label>
            <input type="email" className="input-dark" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Phone</label>
            <input className="input-dark" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">WhatsApp (digits with country code)</label>
            <input className="input-dark" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs text-zinc-300">Full Address</label>
            <input className="input-dark" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">City</label>
            <input className="input-dark" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs text-zinc-300">Google Maps URL</label>
            <input className="input-dark" value={form.mapUrl} onChange={(e) => setForm({ ...form, mapUrl: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Currency Symbol</label>
            <input className="input-dark" value={form.currencySymbol} onChange={(e) => setForm({ ...form, currencySymbol: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">GitHub URL</label>
            <input className="input-dark" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">LinkedIn URL</label>
            <input className="input-dark" value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Instagram URL</label>
            <input className="input-dark" value={form.instagramUrl} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} />
          </div>
        </div>
      </section>

      {/* Cafe Hours & Specs */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Cyber Cafe Hours &amp; Highlights</h2>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Cafe Tagline</label>
          <textarea rows={2} className="input-dark" value={form.cafeTagline} onChange={(e) => setForm({ ...form, cafeTagline: e.target.value })} />
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Open Time (24h HH:MM)</label>
            <input className="input-dark" value={form.cafeHoursOpen} onChange={(e) => setForm({ ...form, cafeHoursOpen: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Close Time (24h HH:MM)</label>
            <input className="input-dark" value={form.cafeHoursClose} onChange={(e) => setForm({ ...form, cafeHoursClose: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Status Badge</label>
            <select
              className="input-dark"
              value={form.cafeStatusOverride}
              onChange={(e) => setForm({ ...form, cafeStatusOverride: e.target.value as SiteSettings["cafeStatusOverride"] })}
            >
              <option value="AUTO" className="bg-[#12141a]">Auto (by IST time)</option>
              <option value="OPEN" className="bg-[#12141a]">Force Open</option>
              <option value="CLOSED" className="bg-[#12141a]">Force Closed</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-300">Hours Display Label</label>
            <input className="input-dark" value={form.cafeHoursLabel} onChange={(e) => setForm({ ...form, cafeHoursLabel: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Cafe Specs / Badges (comma separated)</label>
          <input className="input-dark" value={specsText} onChange={(e) => setSpecsText(e.target.value)} />
        </div>
      </section>

      {/* SEO Defaults */}
      <section className="card-surface space-y-4 rounded-2xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#d4b886]">Global SEO Metadata</h2>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Default SEO Title</label>
          <input className="input-dark" value={form.seoTitle} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">Default Meta Description</label>
          <textarea rows={2} className="input-dark" value={form.seoDescription} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-zinc-300">SEO Keywords (comma separated)</label>
          <input className="input-dark" value={form.seoKeywords} onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })} />
        </div>
      </section>
    </form>
  );
}
