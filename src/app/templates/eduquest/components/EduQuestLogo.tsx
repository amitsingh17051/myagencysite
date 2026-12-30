import React from "react";

export function EduQuestLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[color:var(--edu-accent)] text-white shadow-sm shadow-orange-500/30">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L2 8l10 5 10-5-10-5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M6 10.5V16c0 1.8 2.7 3.2 6 3.2s6-1.4 6-3.2v-5.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`text-[20px] font-extrabold tracking-tight ${
          light ? "text-white" : "text-[color:var(--edu-navy)]"
        }`}
      >
        Edu<span className="text-[color:var(--edu-accent)]">Quest</span>
      </span>
    </span>
  );
}
