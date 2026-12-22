"use client";

import { useState } from "react";
import type { Project } from "@prisma/client";
import { Plus, Pencil, Trash2, Star, ExternalLink, X } from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { categoryLabel, slugify } from "@/lib/format";

type ProjectFormState = {
  id?: string;
  title: string;
  slug: string;
  category: "WEB" | "MOBILE" | "FULLSTACK" | "DEVOPS";
  clientName: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string;
  techStackText: string;
  coverImage: string;
  liveUrl: string;
  repoUrl: string;
  year: string;
  featured: boolean;
  status: "DRAFT" | "PUBLISHED";
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
};

const emptyForm: ProjectFormState = {
  title: "",
  slug: "",
  category: "WEB",
  clientName: "",
  summary: "",
  challenge: "",
  solution: "",
  results: "",
  techStackText: "Next.js, TypeScript, PostgreSQL, Docker",
  coverImage: "",
  liveUrl: "",
  repoUrl: "",
  year: String(new Date().getFullYear()),
  featured: false,
  status: "PUBLISHED",
  sortOrder: 0,
  seoTitle: "",
  seoDescription: "",
};

export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [editing, setEditing] = useState<ProjectFormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function startEdit(p: Project) {
    setMessage(null);
    setEditing({
      id: p.id,
      title: p.title,
      slug: p.slug,
      category: p.category,
      clientName: p.clientName,
      summary: p.summary,
      challenge: p.challenge,
      solution: p.solution,
      results: p.results,
      techStackText: p.techStack.join(", "),
      coverImage: p.coverImage,
      liveUrl: p.liveUrl,
      repoUrl: p.repoUrl,
      year: p.year,
      featured: p.featured,
      status: p.status,
      sortOrder: p.sortOrder,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
    });
  }

  async function refreshList() {
    const res = await fetch("/api/admin/projects");
    if (res.ok) {
      const data = await res.json();
      setProjects(data.projects);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setMessage(null);

    const payload = {
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      category: editing.category,
      clientName: editing.clientName,
      summary: editing.summary,
      challenge: editing.challenge,
      solution: editing.solution,
      results: editing.results,
      techStack: editing.techStackText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      coverImage: editing.coverImage,
      galleryImages: [],
      liveUrl: editing.liveUrl,
      repoUrl: editing.repoUrl,
      year: editing.year,
      featured: editing.featured,
      status: editing.status,
      sortOrder: Number(editing.sortOrder) || 0,
      seoTitle: editing.seoTitle,
      seoDescription: editing.seoDescription,
    };

    try {
      const url = editing.id ? `/api/admin/projects/${editing.id}` : "/api/admin/projects";
      const res = await fetch(url, {
        method: editing.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Failed to save project." });
      } else {
        await refreshList();
        setEditing(null);
        setMessage({ type: "ok", text: editing.id ? "Project updated & live site refreshed." : "Project created." });
      }
    } catch {
      setMessage({ type: "err", text: "Network error." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}" permanently?`)) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setMessage({ type: "ok", text: "Project deleted." });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">Projects</h1>
          <p className="text-sm text-zinc-400">Manage portfolio case studies, featured order, and SEO fields.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMessage(null);
            setEditing({ ...emptyForm, sortOrder: projects.length + 1 });
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d4b886] px-4 py-2.5 text-sm font-semibold text-[#14120e] hover:bg-[#e6d2ad]"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            message.type === "ok"
              ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
              : "border-red-400/25 bg-red-500/10 text-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      {editing && (
        <form onSubmit={handleSave} className="card-surface space-y-5 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h2 className="text-lg font-semibold text-[#f4f4f5]">
              {editing.id ? "Edit Project" : "New Project"}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Title *</label>
              <input
                required
                className="input-dark"
                value={editing.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing((prev) =>
                    prev ? { ...prev, title, slug: prev.id ? prev.slug : slugify(title) } : prev
                  );
                }}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">URL Slug *</label>
              <input
                required
                className="input-dark"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Category</label>
              <select
                className="input-dark"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value as ProjectFormState["category"] })}
              >
                <option value="WEB" className="bg-[#12141a]">Web App</option>
                <option value="MOBILE" className="bg-[#12141a]">Mobile App</option>
                <option value="FULLSTACK" className="bg-[#12141a]">Full-Stack</option>
                <option value="DEVOPS" className="bg-[#12141a]">DevOps &amp; AWS</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Client Name</label>
              <input
                className="input-dark"
                value={editing.clientName}
                onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Year</label>
              <input
                className="input-dark"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Sort Order (lower first)</label>
              <input
                type="number"
                className="input-dark"
                value={editing.sortOrder}
                onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-zinc-300">Summary * (shown on cards)</label>
            <textarea
              required
              rows={2}
              className="input-dark"
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Challenge</label>
              <textarea
                rows={3}
                className="input-dark"
                value={editing.challenge}
                onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Solution</label>
              <textarea
                rows={3}
                className="input-dark"
                value={editing.solution}
                onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Outcomes / Results</label>
              <textarea
                rows={3}
                className="input-dark"
                value={editing.results}
                onChange={(e) => setEditing({ ...editing, results: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-zinc-300">Tech Stack (comma separated)</label>
            <input
              className="input-dark"
              value={editing.techStackText}
              onChange={(e) => setEditing({ ...editing, techStackText: e.target.value })}
            />
          </div>

          <ImageUploader
            value={editing.coverImage}
            onChange={(url) => setEditing({ ...editing, coverImage: url })}
            label="Cover Image (optional)"
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Live URL</label>
              <input
                className="input-dark"
                placeholder="https://..."
                value={editing.liveUrl}
                onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">Repository URL</label>
              <input
                className="input-dark"
                placeholder="https://github.com/..."
                value={editing.repoUrl}
                onChange={(e) => setEditing({ ...editing, repoUrl: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">SEO Title (optional)</label>
              <input
                className="input-dark"
                value={editing.seoTitle}
                onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-300">SEO Description (optional)</label>
              <input
                className="input-dark"
                value={editing.seoDescription}
                onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-200">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                className="h-4 w-4 accent-[#d4b886]"
              />
              Featured on Home page
            </label>

            <div className="flex items-center gap-2 text-sm text-zinc-200">
              <span>Status:</span>
              <select
                className="input-dark w-auto py-1.5"
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value as "DRAFT" | "PUBLISHED" })}
              >
                <option value="PUBLISHED" className="bg-[#12141a]">Published</option>
                <option value="DRAFT" className="bg-[#12141a]">Draft</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#d4b886] px-5 py-2.5 text-sm font-semibold text-[#14120e] hover:bg-[#e6d2ad] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Project"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-white/15 px-5 py-2.5 text-sm text-zinc-300 hover:bg-white/5"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-white/[0.08] bg-white/[0.03] text-xs uppercase tracking-wider text-zinc-400">
            <tr>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2 font-medium text-[#f4f4f5]">
                    {p.featured && <Star className="h-3.5 w-3.5 fill-[#d4b886] text-[#d4b886]" />}
                    {p.title}
                  </div>
                  <div className="text-xs text-zinc-500">/work/{p.slug}</div>
                </td>
                <td className="px-4 py-3.5 text-zinc-300">{categoryLabel(p.category)}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${
                      p.status === "PUBLISHED"
                        ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                        : "border-zinc-500/30 bg-zinc-500/10 text-zinc-400"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3.5 font-mono text-zinc-400">{p.sortOrder}</td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1">
                    {p.status === "PUBLISHED" && (
                      <a
                        href={`/work/${p.slug}`}
                        target="_blank"
                        className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
                        title="View live"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-[#d4b886]"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id, p.title)}
                      className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/10 hover:text-red-300"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
