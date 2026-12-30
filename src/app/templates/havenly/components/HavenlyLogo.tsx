import React from "react";

export function HavenlyLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 23V12.5L14 5L23 12.5V23"
          stroke="var(--haven-accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 23V16.5H17.5V23"
          stroke="var(--haven-accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-[18px] font-bold tracking-[-0.02em] ${
          light ? "text-white" : "text-[color:var(--haven-ink)]"
        }`}
      >
        Havenly
      </span>
    </span>
  );
}
