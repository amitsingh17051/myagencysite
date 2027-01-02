"use client";

import { useEffect, useState } from "react";

const sections = ["services", "industries", "work"];

export function SectionNav() {
  const [active, setActive] = useState("services");

  useEffect(() => {
    const targets = sections.map(id => document.getElementById(id));
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(section => section && section.getBoundingClientRect().top <= 155);
      setActive(atEnd ? "work" : current.at(-1)?.id ?? "services");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-[66px] z-20 mt-7 flex justify-between gap-2 border-b border-[#c8d9ec] bg-[#f6faff] min-[991px]:top-[76px] sm:justify-start sm:gap-9">
      {sections.map(id => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
          className="border-b-[3px] border-transparent px-1 py-3 text-[15px] font-semibold text-[#173759] hover:text-[#005bbc] focus-visible:outline-2 focus-visible:outline-blue-700 aria-[current=location]:border-[#0064d6] aria-[current=location]:text-[#005bbc] sm:text-lg">
          {id[0].toUpperCase() + id.slice(1)}
        </a>
      ))}
    </nav>
  );
}
