"use client";

import Image from "next/image";
import AutoScrollRail from "@/components/services/v2/AutoScrollRail";

function RailCard({ img, alt, variant }) {
  const frame =
    variant === "console"
      ? "bg-slate-50 border-black/10"
      : "bg-white border-black/10";

  return (
    <div className="snap-start">
      <div
        className={[
          "group relative overflow-hidden rounded-2xl border shadow-sm",
          // Bigger cards
          "min-w-[260px] max-w-[260px] sm:min-w-[300px] sm:max-w-[300px] lg:min-w-[340px] lg:max-w-[340px]",
          frame,
        ].join(" ")}
      >
        <div className="relative aspect-square w-full">
          <Image
            src={img}
            alt={alt}
            fill
            sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px"
            className="object-contain p-4 transition duration-500 ease-out group-hover:scale-[1.12]"
          />
        </div>

        <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent transition group-hover:ring-[#F41E1E]/35" />
      </div>
    </div>
  );
}

export default function StylesRailV2({ title, ariaLabel, items = [], variant = "stripe" }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      {/* Max width increased (8xl-ish) */}
      <div className="mx-auto max-w-8xl px-4 sm:px-6 2xl:max-w-screen-2xl">
        {/* Heading: medium + uppercase, size aligned to previous sections */}
        <h3 className="text-center text-2xl font-medium uppercase tracking-tight text-[#0B204F] sm:text-3xl lg:text-5xl">
          {title}
        </h3>

        <div className="mt-8 sm:mt-10">
          <AutoScrollRail ariaLabel={ariaLabel} showProgress>
            {items.map((item) => (
              <RailCard
                key={item.id}
                img={item.img}
                alt={`${variant} style ${item.id}`}
                variant={variant}
              />
            ))}
          </AutoScrollRail>
        </div>
      </div>
    </section>
  );
}
