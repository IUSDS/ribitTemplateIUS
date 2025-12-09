"use client";
import React, { useState } from "react";

import Image from "next/image";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import { useSelectedLayoutSegment } from "next/navigation";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { IoSettings } from "react-icons/io5";

/**
 * Header component.
 * The main header of the application, containing the TopBar, Navbar, and Sidebar.
 * Handles responsive layout and sidebar toggling.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.headerData - Data for the header section (logo, links, etc.).
 */
export default function Header({ headerData }) {
  const [sidebar, setSidebar] = useState(false);
  const path = useSelectedLayoutSegment();

  return (
    <section className="flex flex-col fixed w-full top-0 bg-primary dark:bg-secondary z-50">
      <div className="lg:hidden">
        <TopBar />
      </div>

      <div className="h-auto shadow-md  p-[0.5em] px-0 lg:p-0 bg-white dark:bg-secondary z-[99] mobile-landscape-nav  lg:h-[100px]  flex justify-between lg:justify-center items-center gap-12">
        <div id="logo-section" className="flex justify-center items-center pl-4 ">
          <Image
            alt="Logo (Light)"
            src={headerData.logoBlue}
            width={300}
            height={80}
            className="block dark:hidden"
            priority
            
          />

          {/* Dark mode logo */}
          <Image
            alt="Logo (Dark)"
            src={headerData.logoWhite}
            width={300}
            height={80}
            className="hidden dark:block"
            priority
            
          />
        </div>

        <div
          id="navbar"
          className="hidden lg:flex  flex-col h-full  grow relative"
        >
          <TopBar />
          <Navbar path={path} />
          <div className="absolute left-0 h-full border-r-2 dark:border-textPrimary skew-x-6"></div>
          <div className="absolute right-0 h-full  border-r-2 dark:border-textPrimary -skew-x-6"></div>
        </div>
        <div
          id="header-button"
          className="pr-4 lg:pr-12 flex gap-6 justify-center items-center"
        >


          <div
            onClick={() => setSidebar(true)}
            className="border-[1px] hover:cursor-pointer duration-300 p-2   shadow-black  rounded-[10px] -skew-x-12  flex justify-center items-center"
          >
            <IoSettings className="skew-x-12 h-5 w-5   sm:h-6 sm:w-6   text-primaryLight dark:text-primaryDark" />
          </div>
          <Link
            className="w-[90px] 2xl:flex justify-center items-center hidden  h-[30px] bg-primary dark:bg-primaryDark rounded-[10px] text-[#FFFFFF] duration-300 hover:bg-[#1c1c1c]  hover:dark:bg-[#1c1c1c] -skew-x-12"
            href={headerData.buttonHref}
          >
            {headerData.buttonText}
          </Link>
        </div>

        <Sidebar path={path} sidebar={sidebar} setSidebar={setSidebar} />
      </div>
    </section>
  );
}
