"use client";

import React, { useState } from "react";
import TeamCard from "./TeamCard";
import { galleryData } from "@/utils/data/gallery/data";

/**
 * Team component.
 * Displays a gallery of images with a "Show More/Less" toggle.
 * Note: Despite the name, it currently renders the gallery section.
 */
export default function Team() {
  const [currentState, setCurrentState] = useState("less");

  const handleButton = () => {
    setCurrentState((prev) => (prev === "less" ? "more" : "less"));
    if (currentState === "more") {
      document
        .getElementById("gallery")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <article id="gallery" className="flex flex-col gap-6 pb-12 p-[1em]">
      <p className="text-[18px] text-primary text-center"></p>
      <h2 className="text-[48px] text-center font-medium text-[#1c1c1c] pb-4">
        Gallery
      </h2>
      <div className="flex justify-center duration-500 items-center flex-wrap gap-8 sm:gap-12">
        {galleryData.images
          .slice(0, currentState === "less" ? 6 : galleryData.images.length)
          .map((item, index) => {
            return (
              <TeamCard
                key={index}
                img={item.src}
                position={item.position}
                index={index}
              />
            );
          })}
      </div>
      <div className="flex justify-center items-centers">
        <button
          onClick={handleButton}
          className="text-primary dark:text-primaryDark py-2 px-4 hover:text-secondary duration-300 hover:cursor-pointer text-center"
        >
          {currentState === "less" ? "Show More" : "Show Less"}
        </button>
      </div>
    </article>
  );
}
