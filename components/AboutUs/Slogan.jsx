import React from "react";

/**
 * Slogan component.
 * Renders buttons to switch between Mission, Vision, and Goal.
 *
 * @param {Object} props - Component props.
 * @param {string} props.current - Current active tab.
 * @param {Function} props.setCurrent - Function to update the active tab.
 */
export default function Slogan({ current, setCurrent }) {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex gap-2 sm:gap-4">
        <button
          onClick={() => setCurrent("mission")}
          className={`px-4 md:px-6 whitespace-nowrap py-2 ${current === "mission" ? "bg-primary dark:bg-primaryDark" : "bg-primary2"}  duration-300 text-white text-[14px] font-semibold rounded-[6px]`}
        >
          Our Mission
        </button>
        <button
          onClick={() => setCurrent("vision")}
          className={`px-4 md:px-6 whitespace-nowrap py-2 ${current === "vision" ? "bg-primary dark:bg-primaryDark" : "bg-primary2"}  duration-300 text-white text-[14px] font-semibold rounded-[6px]`}
        >
          Our Vision
        </button>
        <button
          onClick={() => setCurrent("goal")}
          className={`px-4 md:px-6 whitespace-nowrap py-2 ${current === "goal" ? "bg-primary dark:bg-primaryDark" : "bg-primary2"}  duration-300 text-white text-[14px] font-semibold rounded-[6px]`}
        >
          Our Goal
        </button>
      </div>
    </div>
  );
}
