"use client";

import React from "react";
import { CalendarCheck2, Star, Video } from "lucide-react";
import { type Doctor } from "@/app/templates/clearmed/data/hospital";
import { useBooking } from "./BookingProvider";

export function DoctorCard({
  doctor,
  onSelect,
}: {
  doctor: Doctor;
  onSelect?: (doctor: Doctor) => void;
}) {
  const { openBooking } = useBooking();

  return (
    <article className="subtle-card group flex flex-col overflow-hidden p-3">
      <button
        type="button"
        onClick={() => onSelect?.(doctor)}
        className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[16px] bg-[#EEF4FD] text-left"
      >
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur">
          <Star className="h-3 w-3 fill-[color:var(--cm-brand)] text-[color:var(--cm-brand)]" />
          {doctor.rating.toFixed(1)}
        </span>
        {doctor.telehealth && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[color:var(--cm-brand)]/92 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            <Video className="h-3 w-3" />
            Video
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[16px] font-bold tracking-tight text-[#0F172A]">
              {doctor.name}
            </h3>
            <p className="text-xs font-medium text-[color:var(--cm-brand)]">{doctor.role}</p>
          </div>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5A6679]">
          {doctor.bio}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#F1F6FE] px-2.5 py-0.5 text-[11px] font-medium text-[#3562D8]">
            {doctor.experience}
          </span>
          <span className="rounded-full bg-[#ECFBF4] px-2.5 py-0.5 text-[11px] font-medium text-[#148A5A]">
            {doctor.availability}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() =>
              openBooking({
                departmentId: doctor.departmentId,
                doctorId: doctor.id,
                visitType: doctor.telehealth ? "Video Visit" : "In-Person",
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--cm-tint)] px-4 py-2.5 text-xs font-semibold text-[color:var(--cm-dark)] transition hover:bg-[color:var(--cm-brand)] hover:text-white"
          >
            <CalendarCheck2 className="h-3.5 w-3.5" />
            Book · Next {doctor.nextSlot}
          </button>
        </div>
      </div>
    </article>
  );
}
