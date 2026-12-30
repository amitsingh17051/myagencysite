"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bath,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  PawPrint,
  Phone,
  X,
} from "lucide-react";
import { type Property } from "../data/properties";

export function PropertyModal({
  property,
  isSaved,
  onToggleSave,
  onClose,
  onScheduleTour,
}: {
  property: Property | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onScheduleTour: (payload: {
    propertyId: string;
    propertyTitle: string;
    name: string;
    email: string;
    date: string;
    note: string;
  }) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("2027-01-08");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setNote("");
  }, [property]);

  useEffect(() => {
    if (!property) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [property, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!property || !name.trim() || !email.trim()) return;
    onScheduleTour({
      propertyId: property.id,
      propertyTitle: property.title,
      name: name.trim(),
      email: email.trim(),
      date,
      note: note.trim(),
    });
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {property && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prop-detail-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[color:var(--haven-ink)]/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#E8E8EC] bg-white shadow-2xl"
          >
            <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleSave(property.id)}
                aria-label={isSaved ? "Remove from saved" : "Save property"}
                className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md backdrop-blur transition ${
                  isSaved
                    ? "bg-[color:var(--haven-accent)] text-white"
                    : "bg-white/95 text-[color:var(--haven-ink)] hover:bg-white"
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close property details"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[color:var(--haven-ink)] shadow-md backdrop-blur transition hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-[260px] w-full sm:h-[340px]">
              <img
                src={property.image}
                alt={property.title}
                className="h-full w-full object-cover"
              />
              {property.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[color:var(--haven-accent)] shadow-sm">
                  {property.badge}
                </span>
              )}
            </div>

            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-3xl font-bold tracking-tight text-[color:var(--haven-ink)]">
                    ${property.price.toLocaleString("en-US")}
                    {property.mode === "rent" && (
                      <span className="text-sm font-normal text-[#6C6C75]">
                        {" "}
                        /month
                      </span>
                    )}
                  </p>
                  <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[color:var(--haven-ink)]">
                    For {property.mode === "rent" ? "Rent" : "Sale"} · {property.type}
                  </span>
                </div>

                <h2
                  id="prop-detail-title"
                  className="mt-2 text-2xl font-bold tracking-tight text-[color:var(--haven-ink)]"
                >
                  {property.title}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6C6C75]">
                  <MapPin className="h-4 w-4 text-[color:var(--haven-accent)]" />
                  {property.address}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#ECECEF] bg-[#FAFAFB] p-4 text-xs sm:grid-cols-4">
                  <div className="flex items-center gap-2 font-semibold text-[color:var(--haven-ink)]">
                    <BedDouble className="h-4 w-4 text-[color:var(--haven-accent)]" />
                    {property.beds} Beds
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-[color:var(--haven-ink)]">
                    <Bath className="h-4 w-4 text-[color:var(--haven-accent)]" />
                    {property.baths} Baths
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-[color:var(--haven-ink)]">
                    <Maximize2 className="h-4 w-4 text-[color:var(--haven-accent)]" />
                    {property.areaSqm} m²
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-[color:var(--haven-ink)]">
                    <Car className="h-4 w-4 text-[color:var(--haven-accent)]" />
                    {property.parking.split(" ")[0]} Spot
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#52525B]">
                  {property.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {property.amenities.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-[#E8E8EC] bg-white px-3 py-1 text-xs font-medium text-[#3F3F46]"
                    >
                      {a}
                    </span>
                  ))}
                  {property.petFriendly && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--haven-soft)] px-3 py-1 text-xs font-semibold text-[color:var(--haven-accent)]">
                      <PawPrint className="h-3 w-3" />
                      Pet Friendly
                    </span>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECECEF] pt-5">
                  <div>
                    <p className="text-sm font-bold text-[color:var(--haven-ink)]">
                      {property.agent.name}
                    </p>
                    <p className="text-xs text-[#6C6C75]">
                      {property.agent.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${property.agent.phone.replace(/[^+\d]/g, "")}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E7] px-3.5 py-2 text-xs font-semibold text-[color:var(--haven-ink)] transition hover:bg-[#F5F5F7]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[color:var(--haven-accent)]" />
                      Call
                    </a>
                    <a
                      href={`mailto:${property.agent.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E7] px-3.5 py-2 text-xs font-semibold text-[color:var(--haven-ink)] transition hover:bg-[#F5F5F7]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[color:var(--haven-accent)]" />
                      Email
                    </a>
                  </div>
                </div>
              </div>

              {/* Tour Request Box */}
              <div className="rounded-2xl border border-[#ECECEF] bg-[#FAFAFB] p-5 lg:col-span-5">
                {submitted ? (
                  <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--haven-soft)] text-[color:var(--haven-accent)]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-[color:var(--haven-ink)]">
                      Tour Requested!
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6C6C75]">
                      {property.agent.name} will confirm your visit on{" "}
                      <span className="font-semibold text-[color:var(--haven-ink)]">{date}</span>{" "}
                      via email. Saved locally in your browser.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-5 rounded-full bg-[color:var(--haven-ink)] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div>
                      <h3 className="text-base font-bold text-[color:var(--haven-ink)]">
                        Schedule a Private Tour
                      </h3>
                      <p className="text-xs text-[#6C6C75]">
                        In-person or live video walkthrough available.
                      </p>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-[#E2E2E7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#E2E2E7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#3F3F46]">
                        <Calendar className="h-3.5 w-3.5 text-[color:var(--haven-accent)]" />
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-[#E2E2E7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[color:var(--haven-ink)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#3F3F46]">
                        Notes (optional)
                      </label>
                      <textarea
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Questions about move-in date, parking, pets..."
                        className="w-full resize-none rounded-xl border border-[#E2E2E7] bg-white px-3.5 py-2 text-sm outline-none focus:border-[color:var(--haven-ink)]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[color:var(--haven-ink)] py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--haven-accent)]"
                    >
                      Request Tour
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
