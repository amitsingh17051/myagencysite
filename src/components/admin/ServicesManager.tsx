"use client";

import { useState } from "react";
import type { Service } from "@prisma/client";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { slugify } from "@/lib/format";

const ICONS = ["Globe", "Smartphone", "Server", "ShieldCheck", "SearchCheck", "Monitor", "Printer", "Code2", "Cpu", "Lock", "Layers", "Zap"];

type ServiceFormState = {
  id?: string;
  title: string;
  slug: string;
  scope: "AGENCY" | "CAFE";
  shortDesc: string;
  fullDesc: string;
  highlightsText: string;
  icon: string;
  sortOrder: number;
  isActive: boolean;
};

export function ServicesManager({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [form, setForm] = useState<ServiceFormState | null>(null);
  const [msg, setMsg] = useState("");

  async function reload() {
    const res = await fetch("/api/admin/services");
    if (res.ok) {
      const data = await res.json();
      setServices(data.services);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;

    const res = await fetch(
      form.id ? `/api/admin/services/${form.id}` : "/api/admin/services",
      {
        method: form.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug || slugify(form.title),
          scope: form.scope,
          shortDesc: form.shortDesc,
          fullDesc: form.fullDesc,
          highlights: form.highlightsText.split("\n").map((s) => s.trim()).filter(Boolean),
          icon: form.icon,
          sortOrder: Number(form.sortOrder) || 0,
          isActive: form.isActive,
        }),
      }
    );

    if (res.ok) {
      await reload();
      setForm(null);
      setMsg("Service saved.");
    } else {
      const d = await res.json();
      setMsg(d.error || "Error saving service.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this service?")) return;
    await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    await reload();
    setMsg("Service deleted.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">Services</h1>
          <p className="text-sm text-zinc-400">Manage Agency (80%) and Cyber Cafe (20%) service cards.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setForm({
              title: "",
              slug: "",
              scope: "AGENCY",
              shortDesc: "",
              fullDesc: "",
              highlightsText: "",
              icon: "Code2",
              sortOrder: services.length + 1,
              isActive: true,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-[#d4b886] px-4 py-2.5 text-sm font-semibold text-[#14120e]"
        >
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-200">{msg}</div>
      )}

      {form && (
        <form onSubmit={handleSave} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[#f4f4f5]">{form.id ? "Edit Service" : "New Service"}</h2>
            <button type="button" onClick={() => setForm(null)} className="text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <input
              required
              className="input-dark lg:col-span-2"
              placeholder="Service title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.id ? form.slug : slugify(e.target.value) })}
            />
            <select
              className="input-dark"
              value={form.scope}
              onChange={(e) => setForm({ ...form, scope: e.target.value as "AGENCY" | "CAFE" })}
            >
              <option value="AGENCY" className="bg-[#12141a]">Agency</option>
              <option value="CAFE" className="bg-[#12141a]">Cyber Cafe</option>
            </select>
            <select
              className="input-dark"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
            >
              {ICONS.map((ic) => <option key={ic} value={ic} className="bg-[#12141a]">{ic}</option>)}
            </select>
          </div>
          <input
            required
            className="input-dark"
            placeholder="Short description (shown on home cards)"
            value={form.shortDesc}
            onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
          />
          <textarea
            rows={2}
            className="input-dark"
            placeholder="Full description (shown on /services)"
            value={form.fullDesc}
            onChange={(e) => setForm({ ...form, fullDesc: e.target.value })}
          />
          <textarea
            rows={3}
            className="input-dark"
            placeholder="Highlights (one bullet per line)"
            value={form.highlightsText}
            onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          />
          <div className="flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-sm text-zinc-200">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="accent-[#d4b886]" />
              Active
            </label>
            <input
              type="number"
              className="input-dark w-28"
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              title="Sort order"
            />
          </div>
          <button type="submit" className="rounded-xl bg-[#d4b886] px-5 py-2 text-sm font-semibold text-[#14120e]">
            Save Service
          </button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="card-surface flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  s.scope === "AGENCY" ? "bg-[#d4b886]/15 text-[#e6d2ad]" : "bg-emerald-500/15 text-emerald-300"
                }`}>
                  {s.scope}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        id: s.id,
                        title: s.title,
                        slug: s.slug,
                        scope: s.scope,
                        shortDesc: s.shortDesc,
                        fullDesc: s.fullDesc,
                        highlightsText: s.highlights.join("\n"),
                        icon: s.icon,
                        sortOrder: s.sortOrder,
                        isActive: s.isActive,
                      })
                    }
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-[#d4b886]"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => handleDelete(s.id)} className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-300">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <h3 className="mt-3 text-base font-semibold text-[#f4f4f5]">{s.title}</h3>
              <p className="mt-1 text-xs text-zinc-400">{s.shortDesc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
