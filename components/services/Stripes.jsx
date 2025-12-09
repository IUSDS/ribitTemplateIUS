import { servicesData } from "@/utils/data/services/data";
import React from "react";
import ViewModelCard from "./ViewModelCard";

/**
 * Stripes component.
 * Displays available stripe styles using ViewModelCard components.
 */
export default function Stripes() {
  return (
    <section className="w-full flex flex-col justify-center items-center lg:w-[90vw]">
      <h3 className="text-[32px] text-secondary dark:text-textPrimary">
        {servicesData.stylesHeading}
      </h3>
      <div className=" flex flex-wrap gap-8 justify-center items-center">
        {servicesData.boatStyles.map((item) => {
          return <ViewModelCard key={item.id} img={item.img} />;
        })}
      </div>
    </section>
  );
}
