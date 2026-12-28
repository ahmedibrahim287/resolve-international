"use client";

import { useState } from "react";
import { sectors } from "@/data/resolve";

export function SectorAccordion() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col lg:flex-row gap-3 min-h-[340px]">
      {sectors.map((s, i) => {
        const isOpen = i === active;
        return (
          <button
            key={s.num}
            onClick={() => setActive(i)}
            className={`text-start p-7 border transition-all duration-300 flex flex-col justify-between gap-6 ${
              isOpen
                ? "lg:flex-[3] bg-brand text-charcoal border-brand"
                : "lg:flex-1 bg-white text-heading border-line hover:border-brand"
            }`}
          >
            <div className="flex items-center justify-between w-full">
              <span className={`text-3xl font-black ${isOpen ? "text-charcoal/40" : "text-brand/70"}`}>{s.num}</span>
              <span className={`text-xs font-bold uppercase tracking-widest ${isOpen ? "text-charcoal" : "text-muted"}`}>
                {isOpen ? "Active" : "View"}
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-extrabold uppercase tracking-wide">{s.name}</h3>
              {isOpen && <p className="text-sm font-medium mt-3 leading-relaxed">{s.items}</p>}
            </div>
          </button>
        );
      })}
    </div>
  );
}
