import React, { useState } from "react";
import Link from "next/link";
import { headerData } from "@/utils/data/headerData/data";

/**
 * Navbar component.
 * Displays the main navigation links for desktop view.
 * Handles "More" dropdown for secondary links.
 *
 * @param {Object} props - Component props.
 * @param {string} props.path - Current URL path segment for active state highlighting.
 */
export default function Navbar({ path }) {
  const moreItems = ["services", "warranty", "financing", "blogs"];
  const mainLinks = headerData.navLinks.filter(item => !moreItems.includes(item.path));
  const dropdownLinks = headerData.navLinks.filter(item => moreItems.includes(item.path));

  return (
    <div className="grow flex justify-center items-center px-9 relative">
      <div className="grow flex gap-6 xl:gap-12 relative">
        {mainLinks.map((item, index) => (
          <Link key={index} href={item.href}>
            <p
              className={`text-[12px] xl:text-[14px] 2xl:text-base ${path === item.path ? "text-primaryDark" : "text-textPrimary"} hover:text-primaryDark duration-300 font-semibold`}
            >
              {item.name}
            </p>
          </Link>
        ))}

        {/* MORE Dropdown */}
        <div
          className="relative group"

        >
          <p className="text-[12px] xl:text-[14px] 2xl:text-base text-textPrimary hover:text-primaryDark duration-300 font-semibold cursor-pointer">
            More
          </p>
          <div className="absolute opacity-0 group-hover:opacity-100  group-hover:max-h-[195px] group-hover:p-4 duration-300 flex flex-col gap-6 top-6 max-h-0 overflow-hidden left-0 bg-white z-50 rounded-md min-w-[160px]">
            {dropdownLinks.map((item, index) => (
              <Link key={index} href={item.href}>
                <p
                  className={`text-[12px] xl:text-[14px] 2xl:text-base ${path === item.path ? "text-primaryDark" : "text-textPrimary"} hover:text-primaryDark duration-300 font-semibold`}
                >
                  {item.name}
                </p>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
