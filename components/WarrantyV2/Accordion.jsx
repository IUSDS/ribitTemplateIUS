"use client";

import { useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function Accordion({ items = [], allowMultiple = false }) {
  const baseId = useId();
  const [open, setOpen] = useState(allowMultiple ? {} : null);

  const isOpen = (idx) => (allowMultiple ? !!open[idx] : open === idx);

  const toggle = (idx) => {
    if (allowMultiple) {
      setOpen((prev) => ({ ...prev, [idx]: !prev[idx] }));
      return;
    }
    setOpen((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="space-y-3">
      {items.map((it, idx) => {
        const panelId = `${baseId}-panel-${idx}`;
        const btnId = `${baseId}-btn-${idx}`;
        const openNow = isOpen(idx);

        return (
          <div
            key={`${it.question}-${idx}`}
            className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
          >
            <button
              id={btnId}
              type="button"
              aria-expanded={openNow}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F41E1E] focus-visible:ring-offset-2"
            >
              <span className="text-lg text-slate-900">{it.question}</span>
              <span
                className={`shrink-0 h-9 w-9 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center transition-transform ${
                  openNow ? "rotate-180" : "rotate-0"
                }`}
                aria-hidden="true"
              >
                <FiChevronDown />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                openNow ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-6 text-slate-600 text-base sm:text-md">
                  {it.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
