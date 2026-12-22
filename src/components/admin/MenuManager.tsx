"use client";

import { useState } from "react";
import type { MenuCategory, MenuItem } from "@prisma/client";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { formatPrice, slugify } from "@/lib/format";

type CategoryWithItems = MenuCategory & { items: MenuItem[] };

export function MenuManager({
  initialCategories,
  currencySymbol,
}: {
  initialCategories: CategoryWithItems[];
  currencySymbol: string;
}) {
  const [categories, setCategories] = useState<CategoryWithItems[]>(initialCategories);
  const [catForm, setCatForm] = useState<{ id?: string; name: string; slug: string; description: string; sortOrder: number; isActive: boolean } | null>(null);
  const [itemForm, setItemForm] = useState<{ id?: string; categoryId: string; name: string; description: string; price: number; unit: string; badge: string; isAvailable: boolean; sortOrder: number } | null>(null);
  const [msg, setMsg] = useState<string>("");

  async function reload() {
    const res = await fetch("/api/admin/menu/categories");
    if (res.ok) {
      const data = await res.json();
      setCategories(data.categories);
    }
  }

  async function saveCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!catForm) return;
    const res = await fetch(
      catForm.id ? `/api/admin/menu/categories/${catForm.id}` : "/api/admin/menu/categories",
      {
        method: catForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...catForm, slug: catForm.slug || slugify(catForm.name) }),
      }
    );
    if (res.ok) {
      await reload();
      setCatForm(null);
      setMsg("Menu category saved.");
    } else {
      const d = await res.json();
      setMsg(d.error || "Failed to save category.");
    }
  }

  async function deleteCategory(id: string, name: string) {
    if (!confirm(`Delete category "${name}" and all items inside it?`)) return;
    await fetch(`/api/admin/menu/categories/${id}`, { method: "DELETE" });
    await reload();
    setMsg("Category deleted.");
  }

  async function saveItem(e: React.FormEvent) {
    e.preventDefault();
    if (!itemForm) return;
    const res = await fetch(
      itemForm.id ? `/api/admin/menu/items/${itemForm.id}` : "/api/admin/menu/items",
      {
        method: itemForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemForm),
      }
    );
    if (res.ok) {
      await reload();
      setItemForm(null);
      setMsg("Menu item saved.");
    } else {
      const d = await res.json();
      setMsg(d.error || "Failed to save item.");
    }
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this menu item?")) return;
    await fetch(`/api/admin/menu/items/${id}`, { method: "DELETE" });
    await reload();
    setMsg("Item deleted.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[#f4f4f5]">Cyber Cafe Menu &amp; Rates</h1>
          <p className="text-sm text-zinc-400">Update PC hourly rates, printing charges, snacks, drinks, and availability.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setCatForm({ name: "", slug: "", description: "", sortOrder: categories.length + 1, isActive: true })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-[#071510] hover:bg-emerald-300"
        >
          <Plus className="h-4 w-4" />
          New Category
        </button>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-200">
          {msg}
        </div>
      )}

      {catForm && (
        <form onSubmit={saveCategory} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[#f4f4f5]">{catForm.id ? "Edit Category" : "New Menu Category"}</h2>
            <button type="button" onClick={() => setCatForm(null)} className="text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <input
              required
              className="input-dark"
              placeholder="Category name (e.g. Drinks & Snacks)"
              value={catForm.name}
              onChange={(e) => setCatForm({ ...catForm, name: e.target.value, slug: catForm.id ? catForm.slug : slugify(e.target.value) })}
            />
            <input
              required
              className="input-dark"
              placeholder="Slug"
              value={catForm.slug}
              onChange={(e) => setCatForm({ ...catForm, slug: slugify(e.target.value) })}
            />
            <input
              type="number"
              className="input-dark"
              placeholder="Sort order"
              value={catForm.sortOrder}
              onChange={(e) => setCatForm({ ...catForm, sortOrder: Number(e.target.value) })}
            />
          </div>
          <input
            className="input-dark"
            placeholder="Short description"
            value={catForm.description}
            onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
          />
          <label className="inline-flex items-center gap-2 text-sm text-zinc-200">
            <input type="checkbox" checked={catForm.isActive} onChange={(e) => setCatForm({ ...catForm, isActive: e.target.checked })} className="accent-emerald-400" />
            Visible on public site
          </label>
          <div>
            <button type="submit" className="rounded-xl bg-emerald-400 px-5 py-2 text-sm font-semibold text-[#071510]">
              Save Category
            </button>
          </div>
        </form>
      )}

      {itemForm && (
        <form onSubmit={saveItem} className="card-surface space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[#f4f4f5]">{itemForm.id ? "Edit Menu Item" : "Add Menu Item"}</h2>
            <button type="button" onClick={() => setItemForm(null)} className="text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <input
              required
              className="input-dark lg:col-span-2"
              placeholder="Item name"
              value={itemForm.name}
              onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
            />
            <input
              required
              type="number"
              min={0}
              className="input-dark"
              placeholder="Price"
              value={itemForm.price}
              onChange={(e) => setItemForm({ ...itemForm, price: Number(e.target.value) })}
            />
            <input
              className="input-dark"
              placeholder="Unit (per hr / cup / page)"
              value={itemForm.unit}
              onChange={(e) => setItemForm({ ...itemForm, unit: e.target.value })}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <input
              className="input-dark md:col-span-2"
              placeholder="Description"
              value={itemForm.description}
              onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
            />
            <input
              className="input-dark"
              placeholder="Badge (Popular / Save ₹30)"
              value={itemForm.badge}
              onChange={(e) => setItemForm({ ...itemForm, badge: e.target.value })}
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-zinc-200">
            <input type="checkbox" checked={itemForm.isAvailable} onChange={(e) => setItemForm({ ...itemForm, isAvailable: e.target.checked })} className="accent-emerald-400" />
            Available now
          </label>
          <div>
            <button type="submit" className="rounded-xl bg-emerald-400 px-5 py-2 text-sm font-semibold text-[#071510]">
              Save Item
            </button>
          </div>
        </form>
      )}

      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat.id} className="card-surface rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <h2 className="text-lg font-semibold text-[#f4f4f5]">
                  {cat.name}{" "}
                  {!cat.isActive && (
                    <span className="ml-2 rounded-full border border-zinc-500/30 px-2 py-0.5 text-[10px] text-zinc-400">Hidden</span>
                  )}
                </h2>
                {cat.description && <p className="text-xs text-zinc-400">{cat.description}</p>}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setItemForm({
                      categoryId: cat.id,
                      name: "",
                      description: "",
                      price: 30,
                      unit: "per hr",
                      badge: "",
                      isAvailable: true,
                      sortOrder: cat.items.length + 1,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Item
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCatForm({
                      id: cat.id,
                      name: cat.name,
                      slug: cat.slug,
                      description: cat.description,
                      sortOrder: cat.sortOrder,
                      isActive: cat.isActive,
                    })
                  }
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteCategory(cat.id, cat.name)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <ul className="divide-y divide-white/[0.06]">
              {cat.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${item.isAvailable ? "text-[#f4f4f5]" : "text-zinc-500 line-through"}`}>
                        {item.name}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.description && <p className="text-xs text-zinc-500">{item.description}</p>}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-emerald-300">
                      {formatPrice(item.price, currencySymbol)}
                      {item.unit ? <span className="text-[11px] font-normal text-zinc-400"> / {item.unit}</span> : null}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setItemForm({
                          id: item.id,
                          categoryId: item.categoryId,
                          name: item.name,
                          description: item.description,
                          price: item.price,
                          unit: item.unit,
                          badge: item.badge,
                          isAvailable: item.isAvailable,
                          sortOrder: item.sortOrder,
                        })
                      }
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-[#d4b886]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(item.id)}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
