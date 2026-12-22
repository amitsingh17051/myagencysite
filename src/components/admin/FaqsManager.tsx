"use client";

import { useState } from "react";
import type { Faq } from "@prisma/client";
import { Plus, Pencil, Trash2, X } from "lucide-react";

type FaqForm = {
  id?: string;
  question: string;
  answer: string;
  scope: "AGENCY" | "CAFE";
  sortOrder: number;
  isActive: boolean;
};

export function FaqsManager({ initialFaqs }: { initialFaqs: Faq[] }) {
  const [faqs, setFaqs] = useState<Faq[]>(initialFaqs);
  const [form, setForm] = useState<FaqForm | null>(null);

  async function reload() {
    const res = await fetch("/api/admin/faqs");
    if (res.ok) setFaqs((await res.json()).faqs);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const res = await fetch(form.id ? `/api/admin/faqs/${form.id}` : "/api/admin/faqs", {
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
    if (!confirm("Delete this FAQ?")) return;
    await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    await reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">FAQs</h1>
          <p className="text-sm text-zinc-400">Powers the FAQ accordion and Google FAQPage JSON-LD schema.</p>
        </div>
        <button
          type="button"
          onClick={() => setForm({ question: "", answer: "", scope: "AGENCY", sortOrder: faqs.length + 1, isActive: true })}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d4b886] px-4 py-2.5 text-sm font-semibold text-[#14120e]"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      {form && (
        <form onSubmit={save} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex justify-between">
            <h2 className="font-semibold text-[#f4f4f5]">{form.id ? "Edit FAQ" : "New FAQ"}</h2>
            <button type="button" onClick={() => setForm(null)}><X className="h-4 w-4 text-zinc-400" /></button>
          </div>
          <input required className="input-dark" placeholder="Question" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
          <textarea required rows={3} className="input-dark" placeholder="Answer" value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} />
          <div className="flex flex-wrap items-center gap-4">
            <select className="input-dark w-36" value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value as "AGENCY" | "CAFE" })}>
              <option value="AGENCY" className="bg-[#12141a]">Agency</option>
              <option value="CAFE" className="bg-[#12141a]">Cyber Cafe</option>
            </select>
            <input type="number" className="input-dark w-24" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
            <label className="inline-flex items-center gap-2 text-sm text-zinc-200">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="accent-[#d4b886]" />
              Active
            </label>
          </div>
          <button type="submit" className="rounded-xl bg-[#d4b886] px-5 py-2 text-sm font-semibold text-[#14120e]">Save FAQ</button>
        </form>
      )}

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div key={faq.id} className="card-surface flex items-start justify-between gap-4 rounded-2xl p-5">
            <div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                faq.scope === "AGENCY" ? "bg-[#d4b886]/15 text-[#e6d2ad]" : "bg-emerald-500/15 text-emerald-300"
              }`}>{faq.scope}</span>
              <h3 className="mt-2 font-medium text-[#f4f4f5]">{faq.question}</h3>
              <p className="mt-1 text-sm text-zinc-400">{faq.answer}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button type="button" onClick={() => setForm(faq)} className="rounded-lg p-1.5 text-zinc-400 hover:text-[#d4b886]"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => remove(faq.id)} className="rounded-lg p-1.5 text-zinc-400 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
