"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_MODELS,
  BOAT_SERIES,
  GLOBAL_MAX_LENGTH,
  GLOBAL_MIN_LENGTH,
  SERIES_TITLE_TO_ID,
  getLengthValue,
} from "./catalog/constants";
import {
  Ruler,
  Anchor,
  X,
  CheckCircle,
  Ship,
  ArrowRight,
  ArrowUpRight,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";

function BoatImage({ src, alt, className, comingSoonLabel }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  // Reset error state when the src changes (important when browsing models)
  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  // Production-safe: handle cases where load/error happens before React hydration
  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    const raf = window.requestAnimationFrame(() => {
      const node = imgRef.current;
      if (!node) return;
      if (node.complete) {
        if (node.naturalWidth > 0) setLoaded(true);
        else setFailed(true);
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [src]);

  return (
    <div className="relative w-full h-full">
      {/* Coming Soon is always present behind the image so broken-img UI never shows */}
      <div
        className={`absolute inset-0 flex items-center justify-center text-white font-normal tracking-wide ${
          className || ""
        }`}
        style={{ background: "linear-gradient(135deg, #F41E1E 0%, #0B204F 100%)" }}
        aria-label={`${alt} ${comingSoonLabel}`}
      >
        {comingSoonLabel}
      </div>

      {/* Only render the <img> if we have a src and it hasn't failed */}
      {src && !failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${className || ""} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
        />
      ) : null}
    </div>
  );
}

function buildCandidateGalleryUrls(model, maxImages = 4) {
  const base = model?.galleryBasePath || `/images/boats/${model?.id}`;
  return Array.from({ length: maxImages }, (_, i) => `${base}/image${i + 1}.webp`);
}

export default function BoatCatalog({ data }) {
  const router = useRouter();

  const copy = data?.catalog;
  const seriesCopy = data?.series?.cards || {};
  const comingSoonLabel = copy?.common?.comingSoon || "Coming Soon";

  const categories = useMemo(() => {
    const all = { id: "all", label: copy?.filters?.all || "All" };
    const series = BOAT_SERIES.map((s) => ({
      id: s.id,
      label: seriesCopy[s.id]?.title || s.legacyTitle,
    }));
    return [all, ...series];
  }, [copy, seriesCopy]);

  const [activeSeriesId, setActiveSeriesId] = useState("all");
  const [selectedModel, setSelectedModel] = useState(null);
  const [lengthRange, setLengthRange] = useState([GLOBAL_MIN_LENGTH, GLOBAL_MAX_LENGTH]);

  // Modal gallery
  const [galleryUrls, setGalleryUrls] = useState([]);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const closeBtnRef = useRef(null);

  const filteredModels = useMemo(() => {
    const filtered = ALL_MODELS.filter((model) => {
      const len = getLengthValue(model.length);
      const matchesSeries = activeSeriesId === "all" || model.seriesId === activeSeriesId;
      const matchesLength = len >= lengthRange[0] && len <= lengthRange[1];
      return matchesSeries && matchesLength;
    });

    return filtered.sort((a, b) => getLengthValue(a.length) - getLengthValue(b.length));
  }, [activeSeriesId, lengthRange]);

  const getSeriesLabel = (seriesId) => seriesCopy[seriesId]?.title || seriesId;
  const getSeriesDescription = (seriesId) =>
    seriesCopy[seriesId]?.description || copy?.modal?.defaultDescriptionPrefix || "";

  // Lock body scroll + focus close button + ESC close
  useEffect(() => {
    if (!selectedModel) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 0);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedModel(null);
        return;
      }

      if (galleryUrls.length > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        setActiveGalleryIndex((prev) => {
          const max = galleryUrls.length;
          const next = e.key === "ArrowRight" ? prev + 1 : prev - 1;
          return (next + max) % max;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev || "unset";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedModel, galleryUrls.length]);

  // Probe which gallery images exist for this boat.
  // IMPORTANT: If no images exist, we show ONLY the Coming Soon fallback (no "false" model images).
  useEffect(() => {
    if (!selectedModel) {
      setGalleryUrls([]);
      setActiveGalleryIndex(0);
      return;
    }

    let cancelled = false;
    const candidates = buildCandidateGalleryUrls(selectedModel, 4);

    const probe = (url) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve({ url, ok: true });
        img.onerror = () => resolve({ url, ok: false });
        img.src = url;
      });

    Promise.all(candidates.map(probe)).then((results) => {
      if (cancelled) return;

      const okUrls = results.filter((r) => r.ok).map((r) => r.url);
      setGalleryUrls(okUrls);
      setActiveGalleryIndex(0);
    });

    return () => {
      cancelled = true;
    };
  }, [selectedModel]);

  // Listen for SeriesSection clicks (translation-safe)
  useEffect(() => {
    const handler = (e) => {
      const detail = e?.detail;

      let seriesId = null;

      // New pattern: { seriesId }
      if (detail && typeof detail === "object" && detail.seriesId) {
        seriesId = String(detail.seriesId);
      }

      // Legacy pattern: string title (Classic/Sport/...)
      if (!seriesId && typeof detail === "string") {
        seriesId = SERIES_TITLE_TO_ID[detail] || null;
      }

      if (!seriesId) return;

      setSelectedModel(null);
      setActiveSeriesId(seriesId);
    };

    window.addEventListener("ribit:setCatalogCategory", handler);
    return () => window.removeEventListener("ribit:setCatalogCategory", handler);
  }, []);

  const clampMinGap = 0.5;

  const handleMinChange = (e) => {
    const next = Math.min(Number(e.target.value), lengthRange[1] - clampMinGap);
    setLengthRange([next, lengthRange[1]]);
  };

  const handleMaxChange = (e) => {
    const next = Math.max(Number(e.target.value), lengthRange[0] + clampMinGap);
    setLengthRange([lengthRange[0], next]);
  };

  const getPercent = (value) =>
    Math.round(((value - GLOBAL_MIN_LENGTH) / (GLOBAL_MAX_LENGTH - GLOBAL_MIN_LENGTH)) * 100);

  const resultsText = useMemo(() => {
    const count = filteredModels.length;
    const plural = count === 1 ? copy?.filters?.modelSingular : copy?.filters?.modelPlural;
    let s = `${copy?.filters?.showing} ${count} ${plural}`;
    if (activeSeriesId !== "all") {
      s += ` ${copy?.filters?.in} ${getSeriesLabel(activeSeriesId)}`;
    }
    return s;
  }, [filteredModels.length, activeSeriesId, copy, seriesCopy]);

  const clearFilters = () => {
    setActiveSeriesId("all");
    setLengthRange([GLOBAL_MIN_LENGTH, GLOBAL_MAX_LENGTH]);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openModel = (model) => setSelectedModel(model);
  const closeModel = () => setSelectedModel(null);

  const modalDescription = (m) => {
    if (m?.description) return m.description;

    const seriesDesc = getSeriesDescription(m.seriesId);
    const template = copy?.modal?.defaultDescriptionTemplate || "";
    const rendered = template.replace("{model}", m.name);

    return `${seriesDesc} ${rendered}`.trim();
  };

  const activeGalleryUrl = selectedModel
    ? galleryUrls[activeGalleryIndex] || selectedModel.imageUrl
    : "";

  const hasMultipleImages = galleryUrls.length > 1;

  return (
    <section className="py-24 bg-white scroll-mt-[120px]" id="catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-medium text-center text-[#0B204F] mb-6">
            {copy?.heading}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{copy?.subheading}</p>
        </div>

        {/* Filters */}
        <div className="max-w-4xl mx-auto mb-16 space-y-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveSeriesId(c.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm border ${
                  activeSeriesId === c.id
                    ? "bg-[#F41E1E] border-[#F41E1E] text-white shadow-md transform scale-105"
                    : "bg-white border-gray-200 text-[#0B204F] hover:bg-gray-50 hover:border-gray-300"
                }`}
                type="button"
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Length Filter Slider */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 max-w-xl mx-auto shadow-inner">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-[#0B204F] font-bold">
                <SlidersHorizontal className="w-5 h-5 text-[#F41E1E]" aria-hidden="true" />
                <span>{copy?.filters?.filterByLength}</span>
              </div>
              <div className="text-sm font-mono bg-white px-3 py-1 rounded border border-gray-200 text-[#0B204F] font-bold shadow-sm">
                {lengthRange[0].toFixed(1)}
                {copy?.common?.unit} — {lengthRange[1].toFixed(1)}
                {copy?.common?.unit}
              </div>
            </div>

            <div className="relative h-6 flex items-center select-none" aria-label={copy?.filters?.filterByLength}>
              <div className="absolute w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-[#F41E1E]/80"
                  style={{
                    left: `${getPercent(lengthRange[0])}%`,
                    width: `${getPercent(lengthRange[1]) - getPercent(lengthRange[0])}%`,
                  }}
                />
              </div>

              {/* Min */}
              <input
                type="range"
                min={GLOBAL_MIN_LENGTH}
                max={GLOBAL_MAX_LENGTH}
                step={0.1}
                value={lengthRange[0]}
                onChange={handleMinChange}
                aria-label="Min length"
                className="absolute w-full h-full appearance-none bg-transparent pointer-events-none z-20
                  [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#F41E1E] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#F41E1E] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-grab"
              />

              {/* Max */}
              <input
                type="range"
                min={GLOBAL_MIN_LENGTH}
                max={GLOBAL_MAX_LENGTH}
                step={0.1}
                value={lengthRange[1]}
                onChange={handleMaxChange}
                aria-label="Max length"
                className="absolute w-full h-full appearance-none bg-transparent pointer-events-none z-20
                  [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#F41E1E] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#F41E1E] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-grab"
              />
            </div>

            <div className="flex justify-between mt-2 text-xs font-medium text-gray-400">
              <span>
                {GLOBAL_MIN_LENGTH}
                {copy?.common?.unit}
              </span>
              <span>
                {GLOBAL_MAX_LENGTH}
                {copy?.common?.unit}
              </span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6 text-sm text-gray-500 font-medium">{resultsText}</div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredModels.map((model) => (
            <div
              key={model.id}
              onClick={() => openModel(model)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") openModel(model);
              }}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F41E1E] focus:ring-offset-2"
              aria-label={model.name}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <BoatImage
                  src={model.imageUrl}
                  alt={model.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 opacity-95 group-hover:opacity-100"
                  comingSoonLabel={comingSoonLabel}
                />
                <div className="absolute top-3 right-3 bg-[#0B204F]/90 backdrop-blur-sm text-white text-xs font-normal px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">
                  {getSeriesLabel(model.seriesId)}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B204F]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-5 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-[#0B204F] group-hover:text-[#F41E1E] transition-colors duration-300">
                    {model.name}
                  </h3>
                  <div className="flex items-center text-gray-500 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100 group-hover:border-[#F41E1E]/20 transition-colors">
                    <Ruler className="w-3.5 h-3.5 mr-1.5 text-[#F41E1E]" aria-hidden="true" />
                    <span className="text-xs font-bold">{model.length}</span>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-wide group-hover:text-gray-600 transition-colors">
                    {copy?.filters?.viewSpecs}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center group-hover:bg-[#F41E1E] group-hover:text-white transition-all duration-300 shadow-sm">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty */}
        {filteredModels.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200 mt-8">
            <Anchor className="w-16 h-16 text-gray-300 mx-auto mb-4" aria-hidden="true" />
            <h3 className="text-lg font-bold text-gray-900">{copy?.filters?.noBoatsTitle}</h3>
            <p className="text-gray-500">{copy?.filters?.noBoatsDesc}</p>
            <button onClick={clearFilters} className="mt-4 text-[#F41E1E] font-bold hover:underline" type="button">
              {copy?.filters?.clearAll}
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedModel && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <button
            className="absolute inset-0 bg-[#0B204F]/80 backdrop-blur-sm"
            onClick={closeModel}
            aria-label={copy?.modal?.closeLabel}
            type="button"
          />

          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] md:h-[90vh] flex flex-col md:flex-row overflow-hidden overflow-y-auto md:overflow-y-hidden"
            role="dialog"
            aria-modal="true"
            aria-label={selectedModel.name}
          >
            <button
              ref={closeBtnRef}
              onClick={closeModel}
              className="absolute top-4 right-4 z-20 p-2 bg-[#0B204F] rounded-full text-white focus:outline-none"
              aria-label={copy?.modal?.closeLabel}
              type="button"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>

            {/* Left: Gallery */}
            <div className="w-full md:w-1/2 md:h-full bg-gray-50 md:shrink-0 flex flex-col">
              <div className="relative w-full h-72 md:h-auto md:flex-1 bg-white">
                {galleryUrls.length > 0 ? (
                  <a
                    href={activeGalleryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full h-full"
                    aria-label={copy?.modal?.openImageLabel || "Open image"}
                  >
                    <BoatImage
                      src={activeGalleryUrl}
                      alt={selectedModel.name}
                      className="w-full h-full object-contain bg-white"
                      comingSoonLabel={comingSoonLabel}
                    />
                  </a>
                ) : (
                  <BoatImage
                    src={selectedModel.imageUrl}
                    alt={selectedModel.name}
                    className="w-full h-full object-contain bg-white"
                    comingSoonLabel={comingSoonLabel}
                  />
                )}

                {hasMultipleImages && (
                  <>
                    <button
                      onClick={() =>
                        setActiveGalleryIndex((prev) => (prev - 1 + galleryUrls.length) % galleryUrls.length)
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-[#0B204F] focus:outline-none focus:ring-2 focus:ring-[#F41E1E]"
                      aria-label={copy?.modal?.prevImageLabel || "Previous image"}
                      type="button"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      onClick={() =>
                        setActiveGalleryIndex((prev) => (prev + 1) % galleryUrls.length)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-md flex items-center justify-center text-[#0B204F] focus:outline-none focus:ring-2 focus:ring-[#F41E1E]"
                      aria-label={copy?.modal?.nextImageLabel || "Next image"}
                      type="button"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {galleryUrls.length > 0 && (
                <div className="px-4 md:px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <div className="flex w-full gap-3 overflow-x-auto pb-1 justify-center">
                    {galleryUrls.map((url, idx) => {
                      const isActive = idx === activeGalleryIndex;
                      return (
                        <button
                          key={url}
                          onClick={() => setActiveGalleryIndex(idx)}
                          className={`relative w-20 h-14 rounded-xl overflow-hidden border transition-all flex-shrink-0 bg-white ${
                            isActive
                              ? "border-[#F41E1E] ring-2 ring-[#F41E1E]/30"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          aria-label={`${copy?.modal?.thumbnailLabel || "Thumbnail"} ${idx + 1}`}
                          type="button"
                        >
                          <BoatImage
                            src={url}
                            alt={`${selectedModel.name} ${idx + 1}`}
                            className="w-full h-full object-contain bg-white"
                            comingSoonLabel={comingSoonLabel}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="w-full md:w-1/2 p-8 md:p-10 md:pb-12 flex flex-col bg-white md:overflow-y-auto">

              {/* Mobile heading (remove from image area) */}
              <div className="md:hidden mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#0B204F]/10 text-[#0B204F] text-xs font-bold uppercase tracking-wide mb-3 border border-gray-200">
                  {getSeriesLabel(selectedModel.seriesId)} {copy?.modal?.seriesSuffix}
                </span>
                <h3 className="text-3xl font-normal text-[#0B204F] mb-1">{selectedModel.name}</h3>
              </div>

              <div className="hidden md:block mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#0B204F]/10 text-[#0B204F] text-xs font-bold uppercase tracking-wide mb-3 border border-gray-200">
                  {getSeriesLabel(selectedModel.seriesId)} {copy?.modal?.seriesSuffix}
                </span>
                <h3 className="text-4xl font-normal text-[#0B204F] mb-1">{selectedModel.name}</h3>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed text-base">
                {modalDescription(selectedModel)}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col items-center text-center hover:border-[#0B204F]/20 transition-colors">
                  <Ruler className="w-6 h-6 text-[#F41E1E] mb-2" aria-hidden="true" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {copy?.modal?.lengthLabel}
                  </span>
                  <span className="text-xl font-bold text-[#0B204F]">{selectedModel.length}</span>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col items-center text-center hover:border-[#0B204F]/20 transition-colors">
                  <Ship className="w-6 h-6 text-[#F41E1E] mb-2" aria-hidden="true" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {copy?.modal?.seriesLabel}
                  </span>
                  <span className="text-xl font-bold text-[#0B204F]">{getSeriesLabel(selectedModel.seriesId)}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="font-bold text-[#0B204F]">{copy?.modal?.keyFeaturesTitle}</h4>
                <ul className="space-y-2">
                  {(copy?.modal?.keyFeatures || []).map((t) => (
                    <li key={t} className="flex items-center gap-3 text-sm text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100">

                <button
                  onClick={() => {
                    closeModel();
                    router.push("/contactUs")
                  }}
                  className="flex-1 bg-[#F41E1E] hover:bg-[#F41E1E] text-white py-4 rounded-lg font-bold text-center transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#F41E1E] focus:ring-offset-2"
                  type="button"
                >
                  {copy?.modal?.requestQuote} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  onClick={() => {
                    closeModel();
                    router.push("/customizer")
                  }}
                  className="flex-1 border-2 border-gray-200 text-[#0B204F] hover:border-[#0B204F] hover:text-[#0B204F] py-4 rounded-lg font-bold text-center transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#F41E1E] focus:ring-offset-2"
                  type="button"
                >
                  {copy?.modal?.configure}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
