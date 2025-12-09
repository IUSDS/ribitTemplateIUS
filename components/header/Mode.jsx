"use client";
import React, { useState } from "react";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

/**
 * Mode component.
 * Toggles between light and dark themes for the application.
 *
 * @param {Object} props - Component props.
 * @param {Function} props.setSidebar - Function to close the sidebar upon toggle.
 */
export default function Mode({ setSidebar }) {
  const [mode, setMode] = useState("light");

  function toggleMode(e) {
    if (e.currentTarget.id === "light") {
      document.documentElement.classList.add("dark");
      setMode("dark");
      setSidebar(false);
    } else {
      document.documentElement.classList.remove("dark");
      setMode("light");
      setSidebar(false);
    }
  }

  return (
    <>
      {mode === "light" && (
        <span id="light" onClick={toggleMode}>
          <MdDarkMode
            className="hover:scale-125 duration-150 hover:cursor-pointer text-white"
            size={35}
          />
        </span>
      )}
      {mode === "dark" && (
        <span id="dark" onClick={toggleMode}>
          <MdLightMode
            className="text-white hover:scale-125 duration-150 hover:cursor-pointer"
            size={35}
          />
        </span>
      )}
    </>
  );
}
