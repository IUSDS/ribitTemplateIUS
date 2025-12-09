import React from "react";
import { LuShipWheel } from "react-icons/lu";

/**
 * ServiceCard component.
 * Displays a single service or customization option with an icon.
 *
 * @param {Object} props - Component props.
 * @param {string} props.question - Text to display (e.g., a customization option).
 * @param {string} [props.height] - Optional height for the card.
 */
export default function ServiceCard(props) {
  return (
    <div
      className={`w-full  sm:max-w-[22vw] group flex p-[1em] shadow-md gap-4   rounded-[10px]  `}
    >
      {props.question && (
        <div className="flex justify-between w-full items-center">
          <p className="text-textPrimary ">{props.question}</p>
          <LuShipWheel className="text-primary dark:text-primaryDark" size={30} />
        </div>
      )}


    </div>
  );
}
