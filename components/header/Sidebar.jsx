import { aboutUsData } from "@/utils/data/aboutUsData/data";
import { headerData } from "@/utils/data/headerData/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdCancel } from "react-icons/md";
import Mode from "./Mode";
import Languages from "./Languages";

/**
 * Sidebar component.
 * A slide-out sidebar for mobile navigation.
 * Contains logo, welcome note, settings (Mode, Languages), and navigation links.
 *
 * @param {Object} props - Component props.
 * @param {string} props.path - Current URL path segment.
 * @param {boolean} props.sidebar - State indicating if the sidebar is open.
 * @param {Function} props.setSidebar - Function to toggle the sidebar state.
 */
export default function Sidebar({ path, sidebar, setSidebar }) {

  const languagesDisableRoutes = ["customizer", "contactUs", "models", "blogs"]

  return (
    <>
      <section
        className={`absolute overflow-auto bg-secondary h-screen  w-full max-w-[450px] z-50 top-0  ${sidebar ? "right-0 " : "right-[-100%] "
          }  px-[2em] py-[1em] flex flex-col justify-start items-start duration-300 gap-6 md:gap-8`}
      >
        <div className="flex w-full justify-end items-center">
          <MdCancel
            onClick={() => setSidebar(false)}
            size={50}
            className="hover:rotate-90 hover:cursor-pointer duration-300"
            color="white"
          />
        </div>
        <div className="flex justify-start items-center">
          <Image alt="logo" width={300} height={80}  src={headerData.logoWhite} />
        </div>
        <div className="flex justify-start items-center">
          <p className="text-textPrimary duration-300">
            {aboutUsData.welcomeNote}
          </p>
        </div>
        {/* <div className="flex gap-4">
          {footerData.socialMediaLinks.map((item, index) => {
            return (
              <Link
                key={index}
                href={item.url || '/'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center bg-white h-[35px] w-[35px] rounded-[10px]"
              >
                <Image alt="icon" src={item.icon} />
              </Link>
            );
          })}
        </div> */}
        <div className="flex justify-start gap-6 items-center">
          <Mode setSidebar={setSidebar} />
          {!languagesDisableRoutes.includes(path) && (
            <Languages setSidebar={setSidebar} />
          )}
        </div>
        <div>
          <div className="text-[22px]  relative text-white pb-6 font-medium">
            Quick Links
            <div className="absolute left-0 bottom-4 w-1/3 border-t-4"></div>
          </div>
          <div className="grow flex flex-col gap-3 ">
            {headerData.navLinks.map((item, index) => {
              return (
                <Link
                  onClick={() => setSidebar(false)}
                  key={index}
                  href={item.href}
                >
                  <p
                    className={`text-[18px]  ${path === item.path
                        ? "text-primaryDark"
                        : "text-textPrimary"
                      } hover:text-primaryDark duration-300 font-semibold`}
                  >
                    {item.name}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
        <Link
          className="px-4 py-2 flex justify-center items-center  bg-primaryDark rounded-[10px] text-[#FFFFFF] duration-300 font-semibold hover:bg-[#1c1c1c]/60  hover:dark:bg-[#1c1c1c] -skew-x-12"
          onClick={() => {
            setSidebar(false);
          }}
          href={"/customizer"}
        >
          {"Build Your Own Boat"}
        </Link>
      </section>
      <div
        className={`absolute h-screen ${sidebar ? "w-screen" : "w-0"
          } top-0 right-0 duration-700 bg-black/30`}
      ></div>
    </>
  );
}
