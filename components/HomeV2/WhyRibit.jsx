"use client";

import React from "react";
import { FEATURE_ICON_BY_ID } from "./catalog/constants";

export default function WhyRibit({ data }) {
  const copy = data?.whyRibit;

  return (
    <section className="py-20 bg-[#0B204F] scroll-mt-[120px]" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-medium text-white mb-16 text-center">
          {copy?.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {(copy?.features || []).map((feature) => {
            const Icon = FEATURE_ICON_BY_ID[feature.id];
            return (
              <div key={feature.id} className="flex flex-col items-center group">
                <div className="w-20 h-20 rounded-full bg-[#F41E1E] flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 border-4 border-gray-100">
                  {Icon ? (
                    <Icon
                      className="w-9 h-9 text-white transition-colors duration-300"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <h3 className="text-xl font-medium text-white mb-3">{feature.title}</h3>
                <p className="text-white/80 max-w-xs mx-auto leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
