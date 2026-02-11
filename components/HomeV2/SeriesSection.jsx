"use client";

import React, { useMemo, useState } from "react";
import { BOAT_SERIES } from "./catalog/constants";

function SeriesImage({ src, alt, className, comingSoonLabel }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center text-white font-normal tracking-wide ${
          className || ""
        }`}
        style={{ background: "linear-gradient(135deg, #D92D20 0%, #0F172A 100%)" }}
        aria-label={`${alt} ${comingSoonLabel}`}
      >
        {comingSoonLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function SeriesSection({ data }) {
  const copy = data?.series;
  const cards = copy?.cards || {};

  const seriesList = useMemo(() => BOAT_SERIES, []);

  const handleSeriesClick = (seriesId) => {
    // Tell BoatCatalog to switch its filter (id-based, translation-safe)
    window.dispatchEvent(
      new CustomEvent("ribit:setCatalogCategory", { detail: { seriesId } })
    );

    // Smooth scroll to catalog (header offset handled by scroll-mt on section root)
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="py-20 bg-gray-50 scroll-mt-[120px]" id="boats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl text-center font-medium text-primary dark:text-primaryDark hover:text-secondary mb-12">
          {copy?.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {seriesList.map((series) => {
            const card = cards[series.id] || {};
            const title = card.title || series.legacyTitle;
            const description = card.description || "";
            return (
              <div
                key={series.id}
                onClick={() => handleSeriesClick(series.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleSeriesClick(series.id);
                }}
                className="group bg-white rounded-xl shadow-sm shadow-black hover:shadow-xl border-b-4 border-[#0B204F] transition-all duration-300 overflow-hidden flex flex-col h-full hover:border-[#F41E1E] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F41E1E] focus:ring-offset-2"
                aria-label={title}
              >
                <div className="relative h-48 overflow-hidden">
                  <SeriesImage
                    src={series.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    comingSoonLabel={copy?.comingSoon}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-medium text-brand-blue mb-2 group-hover:text-[#F41E1E] transition-colors">
                      {title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-[#F41E1E] text-sm font-normal flex items-center">
                      {copy?.viewSeriesCta}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
