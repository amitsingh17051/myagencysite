"use client";

import { useState } from "react";
import type { Inquiry } from "@prisma/client";
import { Trash2, Mail, Phone } from "lucide-react";

const statusStyle: Record<string, string> = {
  NEW: "border-[#d4b886]/40 bg-[#d4b886]/15 text-[#e6d2ad]",
  READ: "border-sky-400/30 bg-sky-500/10 text-sky-300",
  REPLIED: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  ARCHIVED: "border-zinc-500/30 bg-zinc-500/10 text-zinc-400",
};

export function InquiriesManager({ initialInquiries, canDelete }: { canDelete: boolean; initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [filter, setFilter] = useState<string>("ALL");

  const visible = filter === "ALL" ? inquiries : inquiries.filter((i) => i.status === filter);

  async function updateStatus(id: string, status: Inquiry["status"]) {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this inquiry permanently?")) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((i) => i.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">Inquiries Inbox</h1>
          <p className="text-sm text-zinc-400">Leads submitted from the public contact form.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["ALL", "NEW", "READ", "REPLIED", "ARCHIVED"].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                filter === key
                  ? "border-[#d4b886] bg-[#d4b886] text-[#14120e]"
                  : "border-white/10 text-zinc-300 hover:border-white/25"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card-surface rounded-2xl p-10 text-center text-sm text-zinc-400">
          No inquiries in this view yet.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((inq) => (
            <article key={inq.id} className="card-surface rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase ${statusStyle[inq.status]}`}>
                      {inq.status}
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-zinc-300">
                      {inq.type}
                    </span>
                    {inq.serviceInterest && (
                      <span className="text-xs text-[#d4b886]">{inq.serviceInterest}</span>
                    )}
                    {inq.budgetRange && (
                      <span className="text-xs text-zinc-400">· Budget: {inq.budgetRange}</span>
                    )}
                  </div>

                  <h2 className="mt-2.5 text-lg font-semibold text-[#f4f4f5]">{inq.name}</h2>
                  <div className="mt-1 flex flex-wrap gap-4 text-xs text-zinc-400">
                    <a href={`mailto:${inq.email}`} className="inline-flex items-center gap-1 hover:text-[#d4b886]">
                      <Mail className="h-3.5 w-3.5" /> {inq.email}
                    </a>
                    {inq.phone && (
                      <a href={`tel:${inq.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1 hover:text-[#d4b886]">
                        <Phone className="h-3.5 w-3.5" /> {inq.phone}
                      </a>
                    )}
                    <span>{new Date(inq.createdAt).toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    className="input-dark w-auto py-1.5 text-xs"
                    value={inq.status}
                    onChange={(e) => updateStatus(inq.id, e.target.value as Inquiry["status"])}
                  >
                    <option value="NEW" className="bg-[#12141a]">NEW</option>
                    <option value="READ" className="bg-[#12141a]">READ</option>
                    <option value="REPLIED" className="bg-[#12141a]">REPLIED</option>
                    <option value="ARCHIVED" className="bg-[#12141a]">ARCHIVED</option>
                  </select>
                  {canDelete && <button
                    type="button"
                    onClick={() => remove(inq.id)}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/10 hover:text-red-300"
                    title="Delete inquiry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>}
                </div>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-black/25 p-4 text-sm leading-relaxed text-zinc-200">
                {inq.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
