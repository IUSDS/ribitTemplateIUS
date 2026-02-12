"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${direction === "left" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 6l6 6-6 6" />
    </svg>
  );
}

export default function AutoScrollRail({
  ariaLabel,
  children,
  className = "",
  scrollStep = 1,
  intervalMs = 18,
  pauseAfterInteractionMs = 1800,
  showProgress = false,
}) {
  const scrollerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [lastInteraction, setLastInteraction] = useState(0);
  const [progress, setProgress] = useState(0);

  const markInteraction = useCallback(() => {
    setLastInteraction(Date.now());
  }, []);

  const scrollByAmount = useCallback(
    (dir) => {
      const el = scrollerRef.current;
      if (!el) return;
      markInteraction();

      const amount = Math.max(320, Math.floor(el.clientWidth * 0.8));
      el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
    },
    [markInteraction]
  );

  // Auto-scroll loop
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const id = window.setInterval(() => {
      if (paused) return;

      const recentlyInteracted = Date.now() - lastInteraction < pauseAfterInteractionMs;
      if (recentlyInteracted) return;

      const maxScrollLeft = el.scrollWidth - el.clientWidth;
      if (maxScrollLeft <= 0) return;

      if (el.scrollLeft >= maxScrollLeft - 2) {
        el.scrollLeft = 0;
        return;
      }

      el.scrollLeft += scrollStep;
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [paused, lastInteraction, intervalMs, pauseAfterInteractionMs, scrollStep]);

  // Progress bar tracking
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;

    const compute = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max <= 0 ? 1 : el.scrollLeft / max;
      setProgress(Number.isFinite(p) ? p : 0);
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(compute);
    };

    compute();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute);

    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const progressPct = Math.min(100, Math.max(0, progress * 100));

  return (
    <section
      aria-label={ariaLabel}
      className={`relative w-full ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Controls */}
      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-between px-2 sm:px-3">
        <button
          type="button"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#0B204F] shadow-sm backdrop-blur transition hover:bg-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F41E1E]/40"
          aria-label="Scroll left"
          onClick={() => scrollByAmount("left")}
          onPointerDown={markInteraction}
        >
          <ArrowIcon direction="left" />
        </button>

        <button
          type="button"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#0B204F] shadow-sm backdrop-blur transition hover:bg-white hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F41E1E]/40"
          aria-label="Scroll right"
          onClick={() => scrollByAmount("right")}
          onPointerDown={markInteraction}
        >
          <ArrowIcon direction="right" />
        </button>
      </div>

      {/* Rail */}
      <div
        ref={scrollerRef}
        className={[
          "flex w-full gap-5 overflow-x-auto scroll-smooth px-2 py-4 sm:px-4",
          "snap-x snap-mandatory",
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        ].join(" ")}
        onPointerDown={markInteraction}
        onWheel={markInteraction}
        onTouchStart={markInteraction}
      >
        {children}
      </div>

      {/* Progress bar */}
      {showProgress ? (
        <div className="px-2 pb-1 sm:px-4">
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70 ring-1 ring-black/5"
            role="progressbar"
            aria-label="Scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progressPct)}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0B204F] via-[#1A3A52] to-[#F41E1E] transition-[width] duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
