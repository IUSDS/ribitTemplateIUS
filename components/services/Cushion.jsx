import { servicesData } from "@/utils/data/services/data";
import Image from "next/image";
import React from "react";

/**
 * Cushion component.
 * Displays cushion and floor customization options with images.
 */
export default function Cushion() {
  return (
    <section className="w-full flex flex-col gap-8 sm:flex-row justify-center items-center lg:w-[70vw]">
      <div className="flex flex-col gap-4 md:gap-12">
        <h5 className="text-[20px] text-secondary dark:text-textPrimary">
          {servicesData.cushion.heading}
        </h5>
        <Image alt="cushion image" src={servicesData.cushion.mainImg} />
      </div>
      <div className="flex flex-col  justify-center items-center gap-4">
        <h5 className="text-[20px] text-textPrimary">
          {servicesData.cushion.floorHeading}
        </h5>
        <Image alt="floor coloe images" src={servicesData.cushion.floorImg} />
      </div>
    </section>
  );
}
