"use client"

import React from "react";
import { modelsPageData } from "@/utils/data/modelsPage/data";
import ModelCard from "./ModelCard";

/**
 * ModelGallery component.
 * Renders a grid of ModelCard components based on the modelsPageData.
 */
export default function ModelGallery() {

    return (
        <article id="gallery" className="flex flex-col gap-6 pb-12 p-[1em]">
            <p className="text-[18px] text-primary text-center"></p>
            <h2 className="text-[48px] text-center font-medium text-secondary dark:text-textPrimary pb-4">
                Models
            </h2>
            <div className="flex justify-center duration-500 items-start flex-wrap gap-y-8 gap-x-8 sm:gap-x-16">
                {modelsPageData.galleryData
                    .map((item, index) => {
                        return (
                            <ModelCard
                                key={index}
                                data={item}
                            />
                        );
                    })}
            </div>
        </article>
    );
}
