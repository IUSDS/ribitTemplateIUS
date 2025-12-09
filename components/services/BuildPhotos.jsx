import { servicesData } from "@/utils/data/services/data";
import React from "react";
import TeamCard from "../team/TeamCard";

/**
 * BuildPhotos component.
 * Displays a gallery of build process photos.
 */
export default function BuildPhotos() {
  return (
    <section className="w-full flex flex-col justify-center items-center gap-6">
      <h3 className="text-[32px] text-secondary dark:text-textPrimary">
        {servicesData.buildHeading}
      </h3>
      <div className="flex flex-wrap w-full gap-2 justify-center items-center">
        {servicesData.buildImages.map((item, index) => {
          return <TeamCard key={index} img={item.img} />;
        })}
      </div>
    </section>
  );
}
