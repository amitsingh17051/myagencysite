"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import {
  CARE_FINDER_STEPS,
  DEPARTMENTS,
  DOCTORS,
  TONE_STYLES,
} from "@/app/templates/clearmed/data/hospital";
import { HospitalIcon } from "./IconRenderer";
import { useBooking } from "./BookingProvider";

export function CareFinder() {
  const { openBooking } = useBooking();
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<string[][]>([
    ["scheduling", "heart"],
    [],
  ]);
  const [showResults, setShowResults] = useState(false);

  const currentConfig = CARE_FINDER_STEPS[step];
  const currentSelected = selections[step] ?? [];

  const toggleOption = (optionId: string) => {
    setSelections((prev) => {
      const next = prev.map((arr) => [...arr]);
      if (currentConfig.multi) {
        if (next[step].includes(optionId)) {
          next[step] = next[step].filter((id) => id !== optionId);
        } else {
          next[step] = [...next[step], optionId];
        }
      } else {
        next[step] = [optionId];
      }
      return next;
    });
  };

  const recommendedDepts = useMemo(() => {
    const score = new Map<string, number>();
    CARE_FINDER_STEPS.forEach((stepCfg, idx) => {
      const chosen = selections[idx] ?? [];
      chosen.forEach((optId) => {
        const opt = stepCfg.options.find((o) => o.id === optId);
        opt?.recommendedDeptIds.forEach((deptId) => {
          score.set(deptId, (score.get(deptId) ?? 0) + 1);
        });
      });
    });

    const ranked = [...DEPARTMENTS].sort(
      (a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0)
    );
    return ranked.slice(0, 3);
  }, [selections]);

  const matchedDoctors = useMemo(() => {
    const deptIds = new Set(recommendedDepts.map((d) => d.id));
    const hits = DOCTORS.filter((d) => deptIds.has(d.departmentId));
    return (hits.length > 0 ? hits : DOCTORS).slice(0, 2);
  }, [recommendedDepts]);

  const handleContinue = () => {
    if (step < CARE_FINDER_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setStep(0);
    setSelections([[], []]);
    setShowResults(false);
  };

  return (
    <section
      id="care-finder"
      className="relative w-full border-y border-[#E4ECF8] bg-[#F4F8FE] py-16 sm:py-24"
    >
      <div className="page-container">
        <div className="mx-auto max-w-4xl text-center">
        {/* Progress dots */}
        <div className="mb-5 flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => {
            const active = showResults ? i === 2 : i === step;
            const done = showResults ? i < 2 : i < step;
            return (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? "w-8 bg-[color:var(--cm-brand)]"
                    : done
                      ? "w-4 bg-[#93BBFD]"
                      : "w-4 bg-[#E2EBF8]"
                }`}
              />
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[34px] sm:leading-[1.16]">
                {currentConfig.title}
              </h2>
              <p className="mt-2 text-sm text-[#5A6679]">
                {currentConfig.subtitle}
              </p>

              {/* 3x2 Selectable Tile Grid — faithful to reference */}
              <div className="mx-auto mt-8 grid max-w-[680px] grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
                {currentConfig.options.map((opt) => {
                  const selected = currentSelected.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleOption(opt.id)}
                      aria-pressed={selected}
                      className={`group relative flex min-h-[146px] flex-col items-center justify-center rounded-2xl border px-3 py-5 text-center transition-all duration-200 sm:min-h-[164px] sm:px-5 ${
                        selected
                          ? "border-[color:var(--cm-brand)] bg-[#DCEAFE] shadow-[0_10px_24px_-12px_rgba(47,90,246,0.35)]"
                          : "border-[#E3ECF8] bg-white hover:border-[#BFD7FE] hover:bg-[#F8FBFF]"
                      }`}
                    >
                      {/* Top-right blue radio dot */}
                      <span
                        className={`absolute right-3 top-3 flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
                          selected
                            ? "border-[color:var(--cm-brand)] bg-[color:var(--cm-brand)]"
                            : "border-[#D6E2F2] bg-white opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        {selected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </span>

                      <span
                        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl transition ${
                          selected
                            ? "bg-white/80 text-[color:var(--cm-brand)]"
                            : "text-[#334155] group-hover:text-[color:var(--cm-brand)]"
                        }`}
                      >
                        <HospitalIcon
                          name={opt.icon}
                          className="h-6 w-6"
                          strokeWidth={1.6}
                        />
                      </span>
                      <span className="text-[13.5px] font-semibold leading-snug text-[#0F172A]">
                        {opt.label}
                      </span>
                      <span className="mt-1 hidden text-[11.5px] leading-snug text-[#64748B] sm:block">
                        {opt.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5FC] px-5 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-[#E2ECFC]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Go back
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleContinue}
                  disabled={currentSelected.length === 0}
                  className="inline-flex items-center gap-2 rounded-full bg-[color:var(--cm-brand)] px-8 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-[color:var(--cm-dark)] disabled:cursor-not-allowed disabled:bg-[#B8CCF8] disabled:shadow-none"
                >
                  {step === CARE_FINDER_STEPS.length - 1
                    ? "See Recommended Care"
                    : "Continue"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
            >
              <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[color:var(--cm-tint)] px-3.5 py-1 text-xs font-semibold text-[color:var(--cm-brand)]">
                <Sparkles className="h-3.5 w-3.5" />
                Your Personalized Care Plan
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[32px]">
                Recommended departments for you
              </h2>
              <p className="mt-1.5 text-sm text-[#5A6679]">
                Based on your selections, you can book directly with these ClearMed teams.
              </p>

              <div className="mt-7 grid gap-4 text-left md:grid-cols-3">
                {recommendedDepts.map((dept) => {
                  const tone = TONE_STYLES[dept.tone];
                  return (
                    <div
                      key={dept.id}
                      className="subtle-card flex flex-col justify-between p-5"
                    >
                      <div>
                        <div
                          className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-2xl ${tone.iconBg} ${tone.text}`}
                        >
                          <HospitalIcon name={dept.icon} className="h-5 w-5" />
                        </div>
                        <h3 className="text-[15.5px] font-bold text-[#0F172A]">
                          {dept.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5A6679]">
                          {dept.shortDesc}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            departmentId: dept.id,
                            visitType:
                              dept.id === "telehealth" ? "Video Visit" : "In-Person",
                          })
                        }
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[color:var(--cm-tint)] px-4 py-2 text-xs font-semibold text-[color:var(--cm-dark)] transition hover:bg-[color:var(--cm-brand)] hover:text-white"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Book {dept.waitTime.replace("avg check-in", "").replace("avg wait", "").trim()}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Matched Doctors row */}
              <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#DCE8F8] bg-white p-4 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  <div className="flex -space-x-2.5">
                    {matchedDoctors.map((doc) => (
                      <img
                        key={doc.id}
                        src={doc.image}
                        alt={doc.name}
                        className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-white"
                      />
                    ))}
                  </div>
                  <div className="text-center text-xs sm:text-left">
                    <p className="font-semibold text-[#0F172A]">
                      {matchedDoctors.map((d) => d.name).join(" & ")}
                    </p>
                    <p className="text-[#5A6679]">
                      Next available today · Video or In-Person
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#475569] ring-1 ring-[#DCE6F5] transition hover:bg-[color:var(--cm-tint)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retake
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        departmentId: recommendedDepts[0].id,
                        doctorId: matchedDoctors[0]?.id,
                        visitType: "Video Visit",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--cm-brand)] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[color:var(--cm-dark)]"
                  >
                    Book First Slot
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
