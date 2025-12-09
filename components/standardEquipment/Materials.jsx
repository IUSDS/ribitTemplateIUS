
import React from "react";
import ExclusionCard from "../warranty/ExclusionCard";

/**
 * Materials component.
 * Displays material information using ExclusionCard components.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.standardEquipmentData - Data containing materials info.
 */
export default function Materials({ standardEquipmentData }) {
  return (
    <section className="flex flex-col gap-8 justify-start items-center">
      <div className="flex justify-center w-full lg-[80vw]  ">
        <h1 className="text-[32px] font-medium text-[#1c1c1c]">
          {standardEquipmentData.materialsHeading}
        </h1>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-4 w-full md:w-[80vw]">
        {standardEquipmentData.materials.map((item, index) => {
          return (
            <ExclusionCard
              key={index}
              question={item.title}
              answer={item.benefit}
              height={"240px"}
            />
          );
        })}
      </div>
    </section>
  );
}
