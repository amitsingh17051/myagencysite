"use client";

import React, { useEffect, useMemo } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { LocateFixed, Minus, Plus } from "lucide-react";
import { type Property } from "../data/properties";

function formatCompactPrice(price: number, mode: "rent" | "sale") {
  if (mode === "rent") {
    return `$${price.toLocaleString("en-US")}`;
  }
  if (price >= 1_000_000) return `$${(price / 1_000_000).toFixed(1)}M`;
  return `$${Math.round(price / 1000)}K`;
}

function MapViewportSync({
  properties,
  selectedId,
  hoveredId,
}: {
  properties: Property[];
  selectedId: string | null;
  hoveredId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (properties.length === 0) return;
    if (selectedId) {
      const target = properties.find((p) => p.id === selectedId);
      if (target) {
        map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 12), {
          duration: 0.65,
        });
        return;
      }
    }
    const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 12 });
  }, [properties, selectedId, map]);

  useEffect(() => {
    if (!hoveredId) return;
    // keep view gentle on hover
  }, [hoveredId]);

  return null;
}

function CustomMapControls({ properties }: { properties: Property[] }) {
  const map = useMap();

  const handleReset = () => {
    if (properties.length === 0) return;
    const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 12 });
  };

  return (
    <div className="pointer-events-auto absolute bottom-4 right-4 z-[400] flex flex-col gap-2">
      <button
        type="button"
        onClick={handleReset}
        title="Fit all listings"
        aria-label="Fit all listings on map"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5EA] bg-white text-[color:var(--haven-ink)] shadow-md transition hover:bg-[color:var(--haven-canvas)]"
      >
        <LocateFixed className="h-4 w-4" />
      </button>
      <div className="flex flex-col overflow-hidden rounded-full border border-[#E5E5EA] bg-white shadow-md">
        <button
          type="button"
          onClick={() => map.zoomIn()}
          aria-label="Zoom in"
          className="flex h-9 w-9 items-center justify-center text-[color:var(--haven-ink)] transition hover:bg-[color:var(--haven-canvas)]"
        >
          <Plus className="h-4 w-4" />
        </button>
        <span className="h-px w-full bg-[#ECECEF]" />
        <button
          type="button"
          onClick={() => map.zoomOut()}
          aria-label="Zoom out"
          className="flex h-9 w-9 items-center justify-center text-[color:var(--haven-ink)] transition hover:bg-[color:var(--haven-canvas)]"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function PropertyMap({
  properties,
  selectedId,
  hoveredId,
  onSelect,
  onViewDetails,
}: {
  properties: Property[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onViewDetails: (property: Property) => void;
}) {
  const defaultCenter: [number, number] = [41.11, -73.56];

  const icons = useMemo(() => {
    const map = new Map<string, L.DivIcon>();
    properties.forEach((p) => {
      const isFocused = selectedId === p.id || hoveredId === p.id;
      const isPulse = isFocused || p.featuredRank === 1;
      const label = formatCompactPrice(p.price, p.mode);

      const html = `
        <div class="relative flex flex-col items-center">
          <div class="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-bold tracking-tight shadow-md transition-all duration-150 whitespace-nowrap ${
            isFocused
              ? "bg-[color:var(--haven-ink)] text-white scale-110 ring-2 ring-white"
              : "bg-white text-[color:var(--haven-ink)] border border-[#E2E2E7] hover:scale-105"
          }">
            <span class="relative inline-block h-2 w-2 rounded-full bg-[color:var(--haven-accent)] ${
              isPulse ? "pin-pulse" : ""
            }"></span>
            <span>${label}</span>
          </div>
          <span class="mt-0.5 h-1.5 w-1.5 rotate-45 ${
            isFocused ? "bg-[color:var(--haven-ink)]" : "bg-white border-r border-b border-[#E2E2E7]"
          }"></span>
        </div>
      `;

      map.set(
        p.id,
        L.divIcon({
          html,
          className: "havenly-pin-wrap",
          iconSize: [78, 34],
          iconAnchor: [39, 32],
          popupAnchor: [0, -30],
        })
      );
    });
    return map;
  }, [properties, selectedId, hoveredId]);

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-[22px] border border-[#E8E8EC] bg-[#F1F3F5]">
      <MapContainer
        center={defaultCenter}
        zoom={11}
        scrollWheelZoom={true}
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="havenly-map-tiles"
        />
        <MapViewportSync
          properties={properties}
          selectedId={selectedId}
          hoveredId={hoveredId}
        />
        <CustomMapControls properties={properties} />

        {properties.map((prop) => {
          const icon = icons.get(prop.id);
          if (!icon) return null;
          return (
            <Marker
              key={prop.id}
              position={[prop.lat, prop.lng]}
              icon={icon}
              eventHandlers={{
                click: () => onSelect(prop.id),
              }}
            >
              <Popup className="havenly-popup" closeButton={true}>
                <div className="bg-white">
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="h-[118px] w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="text-[15px] font-bold text-[color:var(--haven-ink)]">
                      ${prop.price.toLocaleString("en-US")}
                      {prop.mode === "rent" && (
                        <span className="text-[11px] font-normal text-[#6C6C75]">
                          {" "}
                          /month
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] font-semibold text-[color:var(--haven-ink)]">
                      {prop.title}
                    </p>
                    <p className="truncate text-[11px] text-[#6C6C75]">
                      {prop.beds} Beds · {prop.baths} Baths · {prop.areaSqm} m²
                    </p>
                    <button
                      type="button"
                      onClick={() => onViewDetails(prop)}
                      className="mt-2.5 w-full rounded-full bg-[color:var(--haven-ink)] px-3 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[color:var(--haven-accent)]"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Subtle top-left map pill */}
      <div className="pointer-events-none absolute left-4 top-4 z-[400] inline-flex items-center gap-2 rounded-full border border-[#E6E6EA] bg-white/95 px-3 py-1.5 text-[11.5px] font-semibold text-[color:var(--haven-ink)] shadow-sm backdrop-blur">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--haven-accent)] opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--haven-accent)]" />
        </span>
        {properties.length} live map pin{properties.length === 1 ? "" : "s"}
      </div>
    </div>
  );
}
