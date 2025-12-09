"use client";

import { languagesData } from "@/utils/data/languagesData/data";
import { FaGlobeAsia } from "react-icons/fa";
import React from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

/**
 * Languages component.
 * A language switcher that allows users to toggle between supported languages.
 * Updates the URL path based on the selected language code.
 *
 * @param {Object} props - Component props.
 * @param {Function} props.setSidebar - Function to close the sidebar upon selection.
 */
export default function Languages({ setSidebar }) {
  const path = usePathname();
  const router = useRouter();
  let currPath = path.split("/");
  const codes = ["en", "es"];

  let language = null;
  // function handleLanguages(e) {
  //   let currPath = path.split("/");
  //   language = e.currentTarget.id;
  //   console.log(currPath);

  //   router.push(`${currPath[1] == "" ? `/` : `${currPath[1]}/${language}`}`);
  // }

  return (
    <div className="flex gap-6 ">
      <div className="flex justify-center items-center">
        {" "}
        <FaGlobeAsia size={28} className="text-textPrimary" />
      </div>
      <div className="flex justify-center items-center gap-4">
        {languagesData.codes.map((item) => {
          return (
            <Link
              key={item.code}
              onClick={() => setSidebar(false)}
              href={`${currPath[1] == "" || codes.includes(currPath[1])
                  ? `${item.code === "en" ? "/" : `/${item.code}`}`
                  : `/${currPath[1]}${item.code === "en" ? "" : `/${item.code}`
                  } `
                }`}
            >
              <span
                id={item.path ? item.path : item.code}
                className="text-white focus:animate-ping bg-primaryDark h-7 flex justify-center items-center w-7 hover:rotate-[360deg]  hover:scale-110 duration-700 hover:cursor-pointer p-2 rounded-full text-md"
              >
                {item.code}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
