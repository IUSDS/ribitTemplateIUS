import React from "react";
import Materials from "./Materials";
import Benefits from "./Benefits";
import Features from "./Features";

/**
 * StandardEquipment component.
 * Main layout for the Standard Equipment page, aggregating Benefits, Materials, and Features.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.standardEquipmentData - Data for the standard equipment page.
 */
export default function StandardEquipment({ standardEquipmentData }) {
  return (
    <article className="flex flex-col p-[1em] justify-center items-center gap-20">
      <Benefits standardEquipmentData={standardEquipmentData} />
      <Materials standardEquipmentData={standardEquipmentData} />
      <Features boatFeaturesData={standardEquipmentData} />
    </article>
  );
}
