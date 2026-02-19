"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Replace this import later with the universal hero image you select.
 * Keep the import pattern the same (static import from /public).
 */
import heroImg from "@/public/images/hero/heroImgNew.webp";

export default function HeroBanner({
  hero,
  heading,
  subheading,
  bgImage,      // <-- NEW: pass from page (string "/images/..." OR static import)
  bgAlt = "",   // <-- NEW: optional alt
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShow(true), 50);
    return () => window.clearTimeout(id);
  }, []);

  // Keep heading flow compatible with existing pages
  const titleText = heading ?? hero?.title ?? hero?.heading ?? "";
  const subText = subheading ?? hero?.subtitle ?? "";
  const resolvedBg =
  bgImage ?? hero?.bgImage ?? hero?.image ?? heroImg;

  return (
    <section className="relative w-full overflow-hidden bg-black">
      {/* Bigger hero, about full screen height */}
      <div className="relative flex min-h-[105vh] w-full items-center justify-center px-4 pb-20 pt-24 text-center sm:px-6 sm:pb-24 sm:pt-28">
        {/* Background image: stable cover (no abrupt zoom behavior) */}
        <div className="absolute inset-0">
          <Image
            alt={bgAlt}
            src={resolvedBg}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Simple black opacity overlay only */}
          <div className="absolute inset-0 bg-black/55" />
        </div>

        {/* Text */}
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div
            className={[
              "transition-all duration-700 ease-out",
              show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
            ].join(" ")}
          >
            <h1 className="text-balance text-5xl font-medium tracking-tight text-white sm:text-6xl lg:text-7xl">
              {titleText}
            </h1>

            {subText ? (
              <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-white/80 sm:text-xl">
                {subText}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
