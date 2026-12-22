"use client";

import { useState } from "react";
import type { Testimonial } from "@prisma/client";
import { Plus, Pencil, Trash2, X } from "lucide-react";

type TForm = {
  id?: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  isFeatured: boolean;
  sortOrder: number;
};

export function TestimonialsManager({ initialTestimonials }: { initialTestimonials: Testimonial[] }) {
  const [items, setItems] = useState<Testimonial[]>(initialTestimonials);
  const [form, setForm] = useState<TForm | null>(null);

  async function reload() {
    const res = await fetch("/api/admin/testimonials");
    if (res.ok) setItems((await res.json()).testimonials);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const res = await fetch(form.id ? `/api/admin/testimonials/${form.id}` : "/api/admin/testimonials", {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      await reload();
      setForm(null);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    await reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">Testimonials</h1>
          <p className="text-sm text-zinc-400">Manage client quotes featured on the home page.</p>
        </div>
        <button
          type="button"
          onClick={() => setForm({ clientName: "", role: "", company: "", quote: "", isFeatured: true, sortOrder: items.length + 1 })}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d4b886] px-4 py-2.5 text-sm font-semibold text-[#14120e]"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
      </div>

      {form && (
        <form onSubmit={save} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex justify-between">
            <h2 className="font-semibold text-[#f4f4f5]">{form.id ? "Edit Testimonial" : "New Testimonial"}</h2>
            <button type="button" onClick={() => setForm(null)}><X className="h-4 w-4 text-zinc-400" /></button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <input required className="input-dark" placeholder="Client Name" value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} />
            <input className="input-dark" placeholder="Role (e.g. Founder)" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
            <input className="input-dark" placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>
          <textarea required rows={3} className="input-dark" placeholder="Client quote" value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} />
          <label className="inline-flex items-center gap-2 text-sm text-zinc-200">
            <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="accent-[#d4b886]" />
            Featured on Home page
          </label>
          <div>
            <button type="submit" className="rounded-xl bg-[#d4b886] px-5 py-2 text-sm font-semibold text-[#14120e]">Save</button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((t) => (
          <div key={t.id} className="card-surface flex flex-col justify-between rounded-2xl p-5">
            <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
              <div>
                <div className="text-sm font-semibold text-[#f4f4f5]">{t.clientName}</div>
                <div className="text-xs text-zinc-500">{[t.role, t.company].filter(Boolean).join(" · ")}</div>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => setForm(t)} className="rounded-lg p-1.5 text-zinc-400 hover:text-[#d4b886]"><Pencil className="h-4 w-4" /></button>
                <button type="button" onClick={() => remove(t.id)} className="rounded-lg p-1.5 text-zinc-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
