"use client";

import React from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { EVENTS } from "@/app/templates/eduquest/data/education";
import { PageBanner } from "@/app/templates/eduquest/components/PageBanner";
import { useEdu } from "@/app/templates/eduquest/components/EduProvider";

export default function EventsPage() {
  const { bookedEventIds, bookEvent } = useEdu();

  return (
    <div className="w-full">
      <PageBanner
        title="Upcoming Educational"
        accent="Events"
        subtitle="Reserve your seat in live career fairs, executive roundtables, and hands-on creative workshops."
        crumb="Events"
      />

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="edu-shell max-w-5xl space-y-6">
          {EVENTS.map((ev) => {
            const booked = bookedEventIds.includes(ev.id);
            return (
              <article
                key={ev.id}
                className="grid overflow-hidden rounded-[24px] border border-[#E7E9F4] bg-[#FAFBFD] shadow-sm transition hover:border-[color:var(--edu-accent)]/40 md:grid-cols-12"
              >
                <div className="relative h-56 md:col-span-4 md:h-auto">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 rounded-xl bg-[color:var(--edu-accent)] px-3 py-1.5 text-center leading-tight text-white shadow">
                    <span className="block text-base font-extrabold">{ev.day}</span>
                    <span className="block text-[10px] font-bold uppercase">{ev.month}</span>
                  </div>
                </div>
                <div className="flex flex-col justify-between p-6 md:col-span-8 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#666C84]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                        {ev.time}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                        {ev.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[color:var(--edu-accent)]" />
                        {booked ? ev.seatsLeft - 1 : ev.seatsLeft} seats left
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[color:var(--edu-navy)] sm:text-2xl">
                      {ev.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#666C84]">
                      {ev.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEEF6] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--edu-navy)]">
                      <Calendar className="h-4 w-4 text-[color:var(--edu-accent)]" />
                      Free for EduQuest members
                    </span>
                    <button
                      type="button"
                      onClick={() => bookEvent(ev.id, ev.title)}
                      disabled={booked}
                      className={`rounded-full px-7 py-2.5 text-xs font-bold transition ${
                        booked
                          ? "bg-[#E9F8EF] text-[#15803D]"
                          : "bg-[color:var(--edu-navy)] text-white hover:bg-[color:var(--edu-accent)]"
                      }`}
                    >
                      {booked ? "Seat Reserved ✓" : "Book A Seat"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
