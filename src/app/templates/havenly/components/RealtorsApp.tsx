"use client";

import photo1 from "../images/prop-1.webp";
import photo2 from "../images/prop-2.webp";
import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bath,
  BedDouble,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Heart,
  Home,
  Camera,
  BriefcaseBusiness,
  List,
  Mail,
  Map as MapIcon,
  Maximize2,
  Menu,
  Phone,
  RotateCcw,
  Search,
  Share2,
  SlidersHorizontal,
  User,
  Users,
  X,
} from "lucide-react";
import {
  INITIAL_PROPERTIES,
  NEIGHBORHOOD_FEATURES,
  NEIGHBORHOOD_STATS,
  QUICK_SEARCH_LINKS,
  type ListingMode,
  type Property,
} from "../data/properties";
import { PalettePicker } from "./PalettePicker";
import { HavenlyLogo } from "./HavenlyLogo";
import { PropertyModal } from "./PropertyModal";
import { ListPropertyModal } from "./ListPropertyModal";

const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[420px] w-full items-center justify-center rounded-[22px] border border-[#E8E8EC] bg-[#F1F3F5] text-sm font-medium text-[#6C6C75]">
      Loading interactive map...
    </div>
  ),
});

interface TourRequest {
  id: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  email: string;
  date: string;
  note: string;
}

const STORAGE_PROPS_KEY = "havenly_properties_v1";
const STORAGE_SAVED_KEY = "havenly_saved_v1";
const STORAGE_TOURS_KEY = "havenly_tours_v1";

const FEATURE_ICONS = {
  Home,
  GraduationCap,
  Users,
};

export function RealtorsApp() {
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [savedIds, setSavedIds] = useState<string[]>(["prop-1"]);
  const [tours, setTours] = useState<TourRequest[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Filters
  const [mode, setMode] = useState<ListingMode>("rent");
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [bedsFilter, setBedsFilter] = useState("All");
  const [petOnly, setPetOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "area-desc">("recommended");

  // UI state
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [detailProperty, setDetailProperty] = useState<Property | null>(null);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [listDefaultMode, setListDefaultMode] = useState<ListingMode>("rent");
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedP = window.localStorage.getItem(STORAGE_PROPS_KEY);
      const savedS = window.localStorage.getItem(STORAGE_SAVED_KEY);
      const savedT = window.localStorage.getItem(STORAGE_TOURS_KEY);
      if (savedP) setProperties(JSON.parse(savedP));
      if (savedS) setSavedIds(JSON.parse(savedS));
      if (savedT) setTours(JSON.parse(savedT));
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_PROPS_KEY, JSON.stringify(properties));
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
      window.localStorage.setItem(STORAGE_TOURS_KEY, JSON.stringify(tours));
    } catch {
      // Ignore storage quota errors
    }
  }, [properties, savedIds, tours, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "Removed from saved homes." : "Saved to your favorites.");
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const resetFilters = () => {
    setSearchText("");
    setTypeFilter("All");
    setPriceFilter("All");
    setBedsFilter("All");
    setPetOnly(false);
    setSortBy("recommended");
    setSelectedId(null);
  };

  const filteredProperties = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const list = properties.filter((p) => {
      if (p.mode !== mode) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.address.toLowerCase().includes(q) &&
        !p.neighborhood.toLowerCase().includes(q) &&
        !p.type.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (typeFilter !== "All" && p.type !== typeFilter) return false;
      if (bedsFilter !== "All" && p.beds < Number(bedsFilter)) return false;
      if (petOnly && !p.petFriendly) return false;

      if (priceFilter !== "All") {
        if (mode === "rent") {
          if (priceFilter === "low" && p.price > 2000) return false;
          if (priceFilter === "mid" && (p.price < 2000 || p.price > 2800)) return false;
          if (priceFilter === "high" && p.price < 2800) return false;
        } else {
          if (priceFilter === "low" && p.price > 550000) return false;
          if (priceFilter === "mid" && (p.price < 550000 || p.price > 750000)) return false;
          if (priceFilter === "high" && p.price < 750000) return false;
        }
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "area-desc") sorted.sort((a, b) => b.areaSqm - a.areaSqm);
    else sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    return sorted;
  }, [properties, mode, searchText, typeFilter, priceFilter, bedsFilter, petOnly, sortBy]);

  const savedProperties = properties.filter((p) => savedIds.includes(p.id));

  const scrollToListings = () => {
    const el = document.getElementById("listings-section");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const applyQuickFilter = (filter: {
    mode?: ListingMode;
    type?: string;
    query?: string;
    beds?: number;
    petFriendly?: boolean;
    maxPrice?: number;
  }) => {
    resetFilters();
    if (filter.mode) setMode(filter.mode);
    if (filter.type) setTypeFilter(filter.type);
    if (filter.query !== undefined) setSearchText(filter.query);
    if (filter.beds) setBedsFilter(String(filter.beds));
    if (filter.petFriendly) setPetOnly(true);
    if (filter.maxPrice) setPriceFilter("low");
    scrollToListings();
  };

  const handleAddProperty = (next: Property) => {
    setProperties((prev) => [next, ...prev]);
    setMode(next.mode);
    setSelectedId(next.id);
    showToast(`Published "${next.title}" live on the map.`);
    scrollToListings();
  };

  const handleScheduleTour = (payload: Omit<TourRequest, "id">) => {
    setTours((prev) => [{ ...payload, id: `tour-${Date.now()}` }, ...prev]);
    showToast(`Tour request saved for ${payload.propertyTitle}.`);
  };

  return (
    <div className="min-h-screen w-full bg-[color:var(--haven-canvas)] text-[color:var(--haven-ink)]">
      {/* 1. FULL-WIDTH STICKY HEADER */}
      <header className="sticky top-0 z-40 w-full border-b border-[#EAEAEF] bg-white/95 backdrop-blur-md">
        <div className="page-shell flex h-[74px] items-center justify-between gap-4">
          <a href="#top" className="shrink-0">
            <HavenlyLogo />
          </a>

          {/* Center Pill Nav */}
          <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary">
            <button
              type="button"
              onClick={() => {
                setMode("rent");
                scrollToListings();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-medium transition ${
                mode === "rent"
                  ? "border-[#D8D8DF] bg-[#F6F6F8] text-[color:var(--haven-ink)]"
                  : "border-[#EAEAEF] bg-white text-[#52525B] hover:border-[#D4D4DC]"
              }`}
            >
              Rent Properties
              <ChevronDown className="h-3.5 w-3.5 text-[#71717A]" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("sale");
                scrollToListings();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-medium transition ${
                mode === "sale"
                  ? "border-[#D8D8DF] bg-[#F6F6F8] text-[color:var(--haven-ink)]"
                  : "border-[#EAEAEF] bg-white text-[#52525B] hover:border-[#D4D4DC]"
              }`}
            >
              Buy Properties
            </button>
            <button
              type="button"
              onClick={() => {
                setListDefaultMode("rent");
                setListModalOpen(true);
              }}
              className="rounded-full border border-[#EAEAEF] bg-white px-4 py-2 text-[13px] font-medium text-[#52525B] transition hover:border-[color:var(--haven-ink)] hover:text-[color:var(--haven-ink)]"
            >
              List for Rent
            </button>
            <button
              type="button"
              onClick={() => {
                setListDefaultMode("sale");
                setListModalOpen(true);
              }}
              className="rounded-full border border-[#EAEAEF] bg-white px-4 py-2 text-[13px] font-medium text-[#52525B] transition hover:border-[color:var(--haven-ink)] hover:text-[color:var(--haven-ink)]"
            >
              List for Sale
            </button>
            <button
              type="button"
              onClick={() => setPetOnly((v) => !v)}
              title="Toggle pet-friendly filter"
              aria-label="Toggle pet-friendly filter"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                petOnly
                  ? "border-[color:var(--haven-accent)] bg-[color:var(--haven-soft)] text-[color:var(--haven-accent)]"
                  : "border-[#EAEAEF] bg-white text-[#52525B] hover:border-[#D4D4DC]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </nav>

          <PalettePicker/>
          {/* Right Account / Saved Pill */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setSavedDrawerOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full border border-[#EAEAEF] bg-white px-3.5 py-2 text-[13px] font-semibold text-[color:var(--haven-ink)] transition hover:border-[#D4D4DC]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--haven-ink)] text-white">
                <User className="h-3.5 w-3.5" />
              </span>
              <span>Saved</span>
              {savedIds.length + tours.length > 0 && (
                <span className="rounded-full bg-[color:var(--haven-accent)] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                  {savedIds.length + tours.length}
                </span>
              )}
              <ChevronDown className="h-3.5 w-3.5 text-[#71717A]" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E6EB] bg-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border-t border-[#ECECEF] bg-white px-5 py-4 lg:hidden"
            >
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode("rent");
                    setMobileMenuOpen(false);
                    scrollToListings();
                  }}
                  className="rounded-xl bg-[#F5F5F7] px-4 py-2.5 text-left text-sm font-semibold"
                >
                  Search Rentals
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("sale");
                    setMobileMenuOpen(false);
                    scrollToListings();
                  }}
                  className="rounded-xl bg-[#F5F5F7] px-4 py-2.5 text-left text-sm font-semibold"
                >
                  Search Homes for Sale
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setListDefaultMode("rent");
                    setListModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl border border-[#E4E4E9] px-4 py-2.5 text-left text-sm font-medium"
                >
                  List for Rent / Sale
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSavedDrawerOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl bg-[color:var(--haven-ink)] px-4 py-2.5 text-left text-sm font-semibold text-white"
                >
                  Saved Homes &amp; Tours ({savedIds.length + tours.length})
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        {/* 2. SEARCH & FILTER BAR — Full width crisp band */}
        <section className="w-full border-b border-[#EAEAEF] bg-white py-3.5">
          <div className="page-shell">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                scrollToListings();
              }}
              className="grid gap-2.5 md:grid-cols-12"
            >
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E98]" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search by region or municipality..."
                  aria-label="Search by region or municipality"
                  className="h-11 w-full rounded-full border border-[#E8E8EC] bg-[#FAFAFB] pl-10 pr-4 text-[13px] text-[color:var(--haven-ink)] outline-none transition placeholder:text-[#8E8E98] focus:border-[color:var(--haven-ink)] focus:bg-white"
                />
              </div>

              <div className="md:col-span-2">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  aria-label="Property type"
                  className="h-11 w-full rounded-full border border-[#E8E8EC] bg-[#FAFAFB] px-4 text-[13px] text-[#27272A] outline-none transition focus:border-[color:var(--haven-ink)]"
                >
                  <option value="All">Property Type</option>
                  <option value="Apartment">Apartment</option>
                  <option value="House">House</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Loft">Loft</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  aria-label="Price range"
                  className="h-11 w-full rounded-full border border-[#E8E8EC] bg-[#FAFAFB] px-4 text-[13px] text-[#27272A] outline-none transition focus:border-[color:var(--haven-ink)]"
                >
                  <option value="All">Price Range</option>
                  {mode === "rent" ? (
                    <>
                      <option value="low">Up to $2,000 / mo</option>
                      <option value="mid">$2,000 – $2,800 / mo</option>
                      <option value="high">$2,800+ / mo</option>
                    </>
                  ) : (
                    <>
                      <option value="low">Up to $550K</option>
                      <option value="mid">$550K – $750K</option>
                      <option value="high">$750K+</option>
                    </>
                  )}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={bedsFilter}
                  onChange={(e) => setBedsFilter(e.target.value)}
                  aria-label="Bedrooms"
                  className="h-11 w-full rounded-full border border-[#E8E8EC] bg-[#FAFAFB] px-4 text-[13px] text-[#27272A] outline-none transition focus:border-[color:var(--haven-ink)]"
                >
                  <option value="All">Bedrooms</option>
                  <option value="2">2+ Beds</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                </select>
              </div>

              <div className="flex gap-2 md:col-span-2">
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-full bg-[color:var(--haven-ink)] px-6 text-[13px] font-semibold text-white transition hover:bg-[color:var(--haven-accent)]"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* 3. HERO SPLIT: LIVE PROPERTY LISTINGS + INTERACTIVE LEAFLET MAP */}
        <section
          id="listings-section"
          className="w-full border-b border-[#EAEAEF] bg-white py-6 sm:py-8"
        >
          <div className="page-shell">
            {/* Mobile View Toggle */}
            <div className="mb-4 flex items-center justify-between lg:hidden">
              <h1 className="text-xl font-bold tracking-tight">
                {filteredProperties.length} Homes{" "}
                <span className="editorial-italic">
                  for {mode === "rent" ? "Rent" : "Sale"}
                </span>
              </h1>
              <div className="inline-flex rounded-full border border-[#E5E5EA] bg-[#F5F5F7] p-1">
                <button
                  type="button"
                  onClick={() => setMobileView("list")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    mobileView === "list" ? "bg-white text-[color:var(--haven-ink)] shadow-sm" : "text-[#6C6C75]"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  List
                </button>
                <button
                  type="button"
                  onClick={() => setMobileView("map")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    mobileView === "map" ? "bg-white text-[color:var(--haven-ink)] shadow-sm" : "text-[#6C6C75]"
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  Map
                </button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left Listings Panel */}
              <div
                className={`lg:col-span-6 ${
                  mobileView === "map" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h1 className="hidden text-[24px] font-bold tracking-[-0.02em] text-[color:var(--haven-ink)] lg:block">
                    {filteredProperties.length}{" "}
                    {mode === "rent" ? "Apartments" : "Homes"}{" "}
                    <span className="editorial-italic font-normal">
                      for {mode === "rent" ? "Rent" : "Sale"}
                    </span>
                  </h1>

                  <div className="flex items-center gap-2">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      aria-label="Sort listings"
                      className="rounded-full border border-[#E6E6EB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[color:var(--haven-ink)] outline-none"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="area-desc">Largest First</option>
                    </select>
                    <button
                      type="button"
                      onClick={resetFilters}
                      title="Reset filters"
                      aria-label="Reset all filters"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E6EB] bg-white text-[#52525B] transition hover:border-[color:var(--haven-ink)] hover:text-[color:var(--haven-ink)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {petOnly && (
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[color:var(--haven-soft)] px-3 py-1 text-xs font-semibold text-[color:var(--haven-accent)]">
                    Pet-Friendly Filter Active
                    <button type="button" onClick={() => setPetOnly(false)}>
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}

                <div className="listings-scroll max-h-[680px] overflow-y-auto pr-1">
                  {filteredProperties.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8D8DF] bg-[#FAFAFB] py-20 text-center">
                      <p className="text-base font-bold text-[color:var(--haven-ink)]">
                        No homes match those filters
                      </p>
                      <p className="mt-1 text-xs text-[#6C6C75]">
                        Try clearing a filter or switching between Rent and Buy.
                      </p>
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-4 rounded-full bg-[color:var(--haven-ink)] px-5 py-2 text-xs font-semibold text-white"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {filteredProperties.map((prop) => {
                        const saved = savedIds.includes(prop.id);
                        const focused = selectedId === prop.id;
                        return (
                          <article
                            key={prop.id}
                            onMouseEnter={() => setHoveredId(prop.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => setSelectedId(prop.id)}
                            className={`group cursor-pointer overflow-hidden rounded-[20px] border bg-white p-2.5 transition-all duration-200 ${
                              focused
                                ? "border-[color:var(--haven-ink)] shadow-lg shadow-black/[0.08]"
                                : "border-[#ECECEF] hover:border-[#D0D0D8] hover:shadow-md hover:shadow-black/[0.05]"
                            }`}
                          >
                            <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[14px] bg-[#F1F3F5]">
                              <img
                                src={prop.image}
                                alt={prop.title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                              />
                              {prop.badge && (
                                <span className="absolute right-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-semibold text-[color:var(--haven-accent)] shadow-sm">
                                  {prop.badge}
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSave(prop.id);
                                }}
                                aria-label={saved ? "Remove saved home" : "Save home"}
                                className={`absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full shadow-sm backdrop-blur transition ${
                                  saved
                                    ? "bg-[color:var(--haven-accent)] text-white"
                                    : "bg-white/90 text-[#27272A] hover:bg-white"
                                }`}
                              >
                                <Heart className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                              </button>
                            </div>

                            <div className="px-1.5 pb-1 pt-3">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-[19px] font-bold tracking-tight text-[color:var(--haven-ink)]">
                                  ${prop.price.toLocaleString("en-US")}
                                  {prop.mode === "rent" && (
                                    <span className="text-[11px] font-normal text-[#71717A]">
                                      /month
                                    </span>
                                  )}
                                </p>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDetailProperty(prop);
                                  }}
                                  className="whitespace-nowrap rounded-full border border-[#DCDCE2] px-3 py-1 text-[11px] font-semibold text-[color:var(--haven-ink)] transition hover:border-[color:var(--haven-ink)] hover:bg-[color:var(--haven-ink)] hover:text-white"
                                >
                                  View Details
                                </button>
                              </div>

                              <h2 className="mt-1.5 truncate text-[14.5px] font-semibold text-[color:var(--haven-ink)]">
                                {prop.title}
                              </h2>
                              <p className="truncate text-[11.5px] text-[#7A7A84]">
                                {prop.address}
                              </p>

                              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#F2F2F5] pt-2.5 text-[11px] font-medium text-[#52525B]">
                                <span className="inline-flex items-center gap-1">
                                  <BedDouble className="h-3.5 w-3.5 text-[color:var(--haven-accent)]" />
                                  {prop.beds} Beds
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Bath className="h-3.5 w-3.5 text-[color:var(--haven-accent)]" />
                                  {prop.baths} Bath{prop.baths === 1 ? "" : "s"}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Maximize2 className="h-3 w-3 text-[color:var(--haven-accent)]" />
                                  {prop.areaSqm} m²
                                </span>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Interactive Leaflet Map */}
              <div
                className={`lg:col-span-6 ${
                  mobileView === "list" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="h-[520px] lg:sticky lg:top-[96px] lg:h-[718px]">
                  <PropertyMap
                    properties={filteredProperties}
                    selectedId={selectedId}
                    hoveredId={hoveredId}
                    onSelect={(id) => setSelectedId(id)}
                    onViewDetails={(prop) => setDetailProperty(prop)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHY CHOOSE BROOKHAVEN? — Asymmetric Bento Cards */}
        <section className="w-full bg-[color:var(--haven-canvas)] py-20 sm:py-28">
          <div className="page-shell">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-[34px] font-bold tracking-[-0.03em] text-[color:var(--haven-ink)] sm:text-[46px]">
                Why Choose <span className="editorial-italic">Brookhaven?</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6C6C75] sm:text-[15.5px]">
                The perfect combination of comfort, safety, and community
                lifestyle. Brookhaven offers everything you need for a peaceful,
                connected life with great schools and vibrant local attractions.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-12">
              {/* Transport Wide Card */}
              <div className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#EAEAEF] bg-[#EFEFF1] p-7 sm:p-8 lg:col-span-6">
                <img
                  src={photo2.src}
                  alt="Modern residential architecture near transit"
                  className="pointer-events-none absolute -bottom-10 -right-10 h-[250px] w-[62%] rounded-tl-[48px] object-cover opacity-90 shadow-2xl transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="relative z-10 max-w-[260px]">
                  <h3 className="text-[26px] font-semibold tracking-tight text-[color:var(--haven-ink)]">
                    Transport
                  </h3>
                </div>
                <p className="relative z-10 max-w-[290px] rounded-2xl bg-[#EFEFF1]/85 pr-2 text-[13.5px] leading-relaxed text-[#52525B] backdrop-blur-sm">
                  Brookhaven&apos;s public rail and road corridors connect easily to
                  nearby cities, ensuring effortless commutes every day.
                </p>
              </div>

              {/* Security Card */}
              <div className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#EAEAEF] bg-[#F2F2F4] p-7 sm:p-8 lg:col-span-3">
                <img
                  src={photo1.src}
                  alt="Secure modern apartment complex"
                  className="pointer-events-none absolute -bottom-8 -right-8 h-[180px] w-[75%] rounded-tl-[36px] object-cover opacity-85 transition duration-500 group-hover:scale-[1.03]"
                />
                <h3 className="relative z-10 text-[24px] font-semibold tracking-tight text-[color:var(--haven-ink)]">
                  Security
                </h3>
                <p className="relative z-10 rounded-xl bg-[#F2F2F4]/88 pr-1 text-[13px] leading-relaxed text-[#52525B] backdrop-blur-sm">
                  Well-lit streets and attentive neighborhood care create a calm,
                  secure environment for every household.
                </p>
              </div>

              {/* Places of Interest — Signature Obsidian Black Card */}
              <div className="relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[26px] bg-[color:var(--haven-ink)] p-7 text-white sm:p-8 lg:col-span-3">
                {/* Subtle geometric house watermark */}
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -right-3 h-40 w-40 text-white/[0.06]"
                >
                  <path
                    d="M15 105V52L60 15L105 52V105"
                    stroke="currentColor"
                    strokeWidth="12"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M42 105V68H78V105"
                    stroke="currentColor"
                    strokeWidth="12"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3 className="relative z-10 text-[24px] font-semibold tracking-tight">
                  Places of Interest
                </h3>
                <p className="relative z-10 text-[13px] leading-relaxed text-zinc-300">
                  From waterfront parks to cozy cafés and weekend farmers markets,
                  Brookhaven is rich with places to explore and connect.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. WHAT MAKES BROOKHAVEN SPECIAL */}
        <section className="w-full border-y border-[#EAEAEF] bg-white py-20 sm:py-28">
          <div className="page-shell grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy + By The Numbers Card */}
            <div className="lg:col-span-5">
              <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[color:var(--haven-ink)] sm:text-[44px]">
                What Makes <br />
                <span className="editorial-italic">Brookhaven Special</span>
              </h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-[#6C6C75]">
                Safe streets, top-rated schools, effortless commutes, and vibrant
                neighborhood life—everything designed for a fulfilling home.
              </p>

              {/* By The Numbers Card */}
              <div className="relative mt-9 overflow-hidden rounded-[24px] border border-[#EAEAEF] bg-[#FAFAFB] p-6">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <div className="shrink-0 sm:w-28">
                    <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--haven-ink)]">
                      By The Numbers
                    </p>
                  </div>
                  <div className="grid w-full grid-cols-2 gap-3">
                    {NEIGHBORHOOD_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-[#ECECEF] bg-white p-4 text-center"
                      >
                        <p className="text-2xl font-bold tracking-tight text-[color:var(--haven-ink)]">
                          {stat.value}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-[#6C6C75]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Vertical Feature Stack with Accent Bar */}
            <div className="relative flex gap-6 lg:col-span-7">
              <div className="hidden w-[3px] shrink-0 overflow-hidden rounded-full bg-[#ECECEF] sm:block">
                <div className="h-1/3 w-full rounded-full bg-[color:var(--haven-ink)]" />
              </div>
              <div className="flex-1 space-y-4">
                {NEIGHBORHOOD_FEATURES.map((feat) => {
                  const Icon = FEATURE_ICONS[feat.icon];
                  return (
                    <div
                      key={feat.id}
                      className="rounded-[22px] border border-[#ECECEF] bg-[#FAFAFB] p-6 transition hover:border-[#DCDCE2] hover:bg-white hover:shadow-md hover:shadow-black/[0.04]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--haven-accent)] text-white shadow-sm shadow-red-500/25">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="text-[18px] font-bold tracking-tight text-[color:var(--haven-ink)]">
                          {feat.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#6C6C75]">
                        {feat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. MAKE BROOKHAVEN YOUR ESCAPE */}
        <section className="w-full bg-[color:var(--haven-canvas)] py-20 sm:py-28">
          <div className="page-shell">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-[34px] font-bold tracking-[-0.03em] text-[color:var(--haven-ink)] sm:text-[46px]">
                Make Brookhaven{" "}
                <span className="editorial-italic">Your Escape</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6C6C75] sm:text-[15.5px]">
                Step into a calm neighborhood where architecture meets comfort.
                From modern apartments to tree-lined family streets, Brookhaven
                blends relaxation with everyday convenience.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              {/* Left Links Card */}
              <div className="rounded-[26px] border border-[#EAEAEF] bg-white p-7 sm:p-9 lg:col-span-6">
                <h3 className="text-xl font-bold tracking-tight text-[color:var(--haven-ink)]">
                  Rentals in Other Areas
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {QUICK_SEARCH_LINKS.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => applyQuickFilter(item.filter)}
                        className="text-left text-[13px] font-medium text-[#D94B43] underline decoration-[color:var(--haven-border)] underline-offset-4 transition hover:text-[color:var(--haven-ink)] hover:decoration-[color:var(--haven-ink)]"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    scrollToListings();
                  }}
                  className="mt-7 rounded-full bg-[color:var(--haven-ink)] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[color:var(--haven-accent)]"
                >
                  View All Options
                </button>
              </div>

              {/* Right Editorial + Publish CTA */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[color:var(--haven-ink)]">
                    Benefits of Living in Brookhaven
                  </h3>
                  <div className="mt-4 space-y-4 text-[14px] leading-relaxed text-[#52525B]">
                    <p>
                      Living in Brookhaven means more than having a roof over your
                      head—it&apos;s{" "}
                      <strong className="font-semibold text-[color:var(--haven-ink)]">
                        joining a thriving community where quality of life is
                        paramount
                      </strong>
                      . Every street balances welcoming green spaces with
                      effortless urban transit.
                    </p>
                    <p>
                      The blend of modern apartment living and suburban quiet
                      creates a{" "}
                      <strong className="font-semibold text-[color:var(--haven-ink)]">
                        unique lifestyle
                      </strong>{" "}
                      surrounded by neighbors who care, amenities that fit every
                      routine, and room for both personal growth and connection.
                    </p>
                  </div>
                </div>

                {/* Soft Coral Callout Box */}
                <div className="mt-8 rounded-[22px] border border-[color:var(--haven-border)] bg-[color:var(--haven-soft)] p-6 sm:p-7">
                  <h4 className="text-[16px] font-bold text-[color:var(--haven-ink)]">
                    Publish with Havenly
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4B4A]">
                    List your apartment or house with Havenly in Brookhaven. Reach
                    verified renters and buyers directly on our interactive map
                    with zero upfront platform hassle.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setListDefaultMode("rent");
                      setListModalOpen(true);
                    }}
                    className="mt-4 text-xs font-bold text-[color:var(--haven-accent)] underline underline-offset-4 transition hover:text-[color:var(--haven-ink)]"
                  >
                    Start Publishing Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. OBSIDIAN DARK FOOTER WITH GIANT WATERMARK */}
      <footer className="relative w-full overflow-hidden bg-[color:var(--haven-ink)] pt-16 text-white sm:pt-20">
        <div className="page-shell relative z-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-[20px] font-semibold leading-snug tracking-tight text-white">
                Every Home Has A Story.
                <br />
                We Help You Write Yours.
              </p>
              <div className="mt-5">
                <HavenlyLogo light />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-5">
              <div>
                <h4 className="text-xs font-semibold text-white">Browse Havenly</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("rent");
                        scrollToListings();
                      }}
                      className="transition hover:text-white"
                    >
                      List for rent
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("sale");
                        scrollToListings();
                      }}
                      className="transition hover:text-white"
                    >
                      Explore for sale
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setListDefaultMode("sale");
                        setListModalOpen(true);
                      }}
                      className="transition hover:text-white"
                    >
                      Publish to sell
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-white">Work At Havenly</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
                  <li>Become a real estate agent</li>
                  <li>Partner photographers</li>
                  <li>Neighborhood guides</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-white">About Havenly</h4>
                <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
                  <li>Frequently Asked Questions</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="text-zinc-400">Email</span>
                  <a href="mailto:info@havenly.com" className="font-medium text-white hover:text-[color:var(--haven-accent)]">
                    info@havenly.com
                  </a>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="text-zinc-400">Phone</span>
                  <a href="tel:+18004283659" className="font-medium text-white hover:text-[color:var(--haven-accent)]">
                    +1-800-HAVENLY
                  </a>
                </div>
              </div>
              <p className="mt-5 text-xs text-zinc-400">Follow Us</p>
              <div className="mt-3 flex items-center gap-2.5">
                {[Camera, BriefcaseBusiness, Mail, Phone, Share2].map((Icon, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => showToast("Social preview link copied.")}
                    aria-label="Social link"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-zinc-300 transition hover:bg-[color:var(--haven-accent)] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Giant Watermark Wordmark */}
        <div
          aria-hidden="true"
          className="page-shell pointer-events-none select-none overflow-hidden pt-10"
        >
          <p className="-mb-4 text-[clamp(4.5rem,17vw,15.5rem)] font-bold leading-[0.82] tracking-[-0.04em] text-white/[0.08]">
            Havenly
          </p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <PropertyModal
        property={detailProperty}
        isSaved={detailProperty ? savedIds.includes(detailProperty.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setDetailProperty(null)}
        onScheduleTour={handleScheduleTour}
      />

      <ListPropertyModal
        isOpen={listModalOpen}
        defaultMode={listDefaultMode}
        onClose={() => setListModalOpen(false)}
        onAddProperty={handleAddProperty}
      />

      {/* Saved Homes & Tour Requests Drawer */}
      <AnimatePresence>
        {savedDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSavedDrawerOpen(false)}
              className="fixed inset-0 bg-[color:var(--haven-ink)]/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#ECECEF] px-6 py-5">
                <div>
                  <h2 className="text-lg font-bold text-[color:var(--haven-ink)]">
                    Saved Homes &amp; Tours
                  </h2>
                  <p className="text-xs text-[#6C6C75]">
                    Stored locally in your browser (no DB)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSavedDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[color:var(--haven-ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                    Favorite Listings ({savedProperties.length})
                  </h3>
                  {savedProperties.length === 0 ? (
                    <p className="mt-3 text-xs text-[#6C6C75]">
                      Tap the heart on any property card to save it here.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-3">
                      {savedProperties.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center gap-3 rounded-2xl border border-[#ECECEF] p-2.5"
                        >
                          <img
                            src={p.image}
                            alt={p.title}
                            className="h-16 w-20 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-[color:var(--haven-ink)]">
                              ${p.price.toLocaleString("en-US")}
                              {p.mode === "rent" ? "/mo" : ""}
                            </p>
                            <p className="truncate text-xs font-medium text-[#52525B]">
                              {p.title}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setSavedDrawerOpen(false);
                                setDetailProperty(p);
                              }}
                              className="mt-1 text-[11px] font-semibold text-[color:var(--haven-accent)] underline"
                            >
                              View Details
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSave(p.id)}
                            aria-label="Remove saved"
                            className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                    Tour Requests ({tours.length})
                  </h3>
                  {tours.length === 0 ? (
                    <p className="mt-3 text-xs text-[#6C6C75]">
                      No tour requests yet. Open any property to schedule one.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2.5">
                      {tours.map((t) => (
                        <div
                          key={t.id}
                          className="rounded-2xl border border-[#ECECEF] bg-[#FAFAFB] p-3.5 text-xs"
                        >
                          <p className="font-bold text-[color:var(--haven-ink)]">{t.propertyTitle}</p>
                          <p className="mt-1 text-[#52525B]">
                            {t.date} · {t.name} ({t.email})
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-[color:var(--haven-ink)] px-5 py-2.5 text-xs font-semibold text-white shadow-xl"
            role="status"
          >
            <CheckCircle2 className="h-4 w-4 text-[color:var(--haven-accent)]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
