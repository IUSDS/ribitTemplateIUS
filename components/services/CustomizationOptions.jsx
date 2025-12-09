import React from "react";
import ServiceCard from "./ServiceCard";

/**
 * CustomizationOptions component.
 * Lists various customization options available for the boats.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.servicesData - Data containing customization options.
 */
export default function CustomizationOptions({ servicesData }) {
  return (
    <section className="w-full lg:w-[90vw] flex gap-4 justify-center items-center flex-wrap">
      {servicesData.customizationOptions.map((items, index) => {
        return (
          <ServiceCard question={items.option} key={index} height={"120px"} />
        );
      })}
    </section>
  );
}
