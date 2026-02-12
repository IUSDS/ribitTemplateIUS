
import React from "react";
import Stripes from "./Stripes";
import CustomizationOptions from "./CustomizationOptions";
import Console from "./Console";
import BuildPhotos from "./BuildPhotos";
import Cushion from "./CushionV2";

/**
 * Services component.
 * Main layout for the Services page, aggregating all service-related sections.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.servicesData - Data for the services page.
 */
export default function Services({ servicesData }) {
  return (
    <article className="flex pt-[6em] px-[1em] gap-16 pb-[6em] flex-col text-black justify-start items-center">
      <h1 className="text-[20px] lg:text-[24px] text-center text-secondary dark:text-textPrimary font-medium w-full lg:w-[70vw]">
        {servicesData.mainHeading}
      </h1>
      <h1 className="text-[20px] lg:text-[24px] text-center text-secondary dark:text-textPrimary font-medium w-full lg:w-[70vw]">
        {servicesData.mainHeading2}
      </h1>
      <h1 className="text-[20px] lg:text-[24px] text-center text-secondary dark:text-textPrimary font-medium w-full lg:w-[70vw]">
        {servicesData.mainHeading3}
      </h1>
      <CustomizationOptions servicesData={servicesData} />
      <section className="w-full lg:w-[70vw]">
        <h3 className="text-[22px] text-secondary dark:text-textPrimary text-center font-medium w-full lg:w-[70vw]">
          {servicesData.getStartedText}
        </h3>
      </section>
      <section className="w-full flex flex-col justify-center items-center lg:w-[40vw]">
        <h4 className="text-[22px] text-textPrimary text-center">
          {servicesData.depositText}
        </h4>
        <h4 className="text-[22px] text-textPrimary">
          {servicesData.turnaroundText}
        </h4>
      </section>
      <Stripes />
      <Console />
      <BuildPhotos />
      <Cushion />
    </article>
  );
}
