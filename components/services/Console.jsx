import React from "react";
import ViewModelCard from "./ViewModelCard";
import { servicesData } from "@/utils/data/services/data";

/**
 * Console component.
 * Displays available console styles using ViewModelCard components.
 */
export default function Console() {
  return (
    <section className="w-full flex flex-col justify-center items-center lg:w-[90vw]">
      <h3 className="text-[32px] text-secondary dark:text-textPrimary">
        {servicesData.consoleHeading}
      </h3>
      <div className=" flex flex-wrap gap-12 justify-center items-center">
        {servicesData.consoleStyles.map((item) => {
          return <ViewModelCard key={item.id} img={item.img} />;
        })}
      </div>
    </section>
  );
}
