"use client";

import photo5 from "../images/prop-5.webp";
import photo6 from "../images/prop-6.webp";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { type ListingMode, type Property, type PropertyType } from "../data/properties";

export function ListPropertyModal({
  isOpen,
  defaultMode = "rent",
  onClose,
  onAddProperty,
}: {
  isOpen: boolean;
  defaultMode?: ListingMode;
  onClose: () => void;
  onAddProperty: (property: Property) => void;
}) {
  const [mode, setMode] = useState<ListingMode>(defaultMode);
  const [title, setTitle] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState<PropertyType>("Apartment");
  const [price, setPrice] = useState("2150");
  const [beds, setBeds] = useState("2");
  const [baths, setBaths] = useState("2");
  const [areaSqm, setAreaSqm] = useState("85");

  useEffect(() => {
    if (isOpen) {
      setMode(defaultMode);
      setPrice(defaultMode === "rent" ? "2150" : "580000");
    }
  }, [isOpen, defaultMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !address.trim()) return;
    const jitterLat = 41.06 + (Math.random() - 0.5) * 0.14;
    const jitterLng = -73.54 + (Math.random() - 0.5) * 0.18;
    const next: Property = {
      id: `user-${Date.now()}`,
      title: title.trim(),
      address: address.trim(),
      neighborhood: "Brookhaven",
      mode,
      type,
      price: Number(price) || (mode === "rent" ? 2000 : 500000),
      beds: Number(beds) || 2,
      baths: Number(baths) || 1,
      areaSqm: Number(areaSqm) || 80,
      badge: "New",
      image: mode === "rent" ? photo5.src : photo6.src,
      lat: jitterLat,
      lng: jitterLng,
      featuredRank: 0,
      yearBuilt: 2024,
      petFriendly: true,
      parking: "1 Garage Spot",
      description:
        "Newly published owner listing submitted directly through Havenly's interactive client-side template.",
      amenities: ["In-Unit Laundry", "Central AC", "Smart Locks"],
      agent: {
        name: "Havenly Concierge",
        role: "Listing Desk",
        phone: "+1 (800) 428-3659",
        email: "info@havenly.com",
      },
    };
    onAddProperty(next);
    setTitle("");
    setAddress("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[color:var(--haven-ink)]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            className="relative z-10 w-full max-w-lg rounded-[26px] border border-[#E8E8EC] bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[color:var(--haven-ink)]">
                  Publish with{" "}
                  <span className="editorial-italic text-[color:var(--haven-accent)]">Havenly</span>
                </h2>
                <p className="mt-1 text-xs text-[#6C6C75]">
                  Your listing appears instantly on the map and grid (browser demo).
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[color:var(--haven-ink)] hover:bg-[#EAEAEF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-2 rounded-full bg-[#F4F4F6] p-1">
                {(["rent", "sale"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMode(m);
                      setPrice(m === "rent" ? "2150" : "580000");
                    }}
                    className={`rounded-full py-2 text-xs font-semibold transition ${
                      mode === m
                        ? "bg-[color:var(--haven-ink)] text-white"
                        : "text-[#52525B] hover:text-[color:var(--haven-ink)]"
                    }`}
                  >
                    List for {m === "rent" ? "Rent" : "Sale"}
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                  Property Title *
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Sunlit Brookhaven Corner Loft"
                  className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3.5 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                  Street Address *
                </label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="142 Linden Street, Brookhaven, NY"
                  className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3.5 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                    Property Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as PropertyType)}
                    className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)]"
                  >
                    {["Apartment", "House", "Townhouse", "Loft", "Villa"].map(
                      (t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                    Price ({mode === "rent" ? "$/month" : "$"})
                  </label>
                  <input
                    type="number"
                    min={100}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                    Beds
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={beds}
                    onChange={(e) => setBeds(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                    Baths
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={baths}
                    onChange={(e) => setBaths(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                    Area (m²)
                  </label>
                  <input
                    type="number"
                    min={20}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E2E7] bg-[#FAFAFB] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[color:var(--haven-ink)] py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--haven-accent)]"
              >
                Publish Listing Now
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
