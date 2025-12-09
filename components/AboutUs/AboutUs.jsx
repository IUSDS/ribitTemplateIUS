"use client"
import Image from "next/image";
import React, { useState } from "react";


import Slogan from "./Slogan";
import Link from "next/link";
import AboutUsImg from "./AboutUsImg";
import CustomBullet from "../common/CustomBullet";

// This About Us is for Home Page.k

/**
 * AboutUs component for the Home Page.
 * Displays the mission, vision, and goal sections along with contact info.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.aboutUsData - Data for the About Us section.
 */
export default function AboutUs({ aboutUsData }) {
  const [current, setCurrent] = useState("mission");
  return (
    <article className="flex flex-col p-4 gap-9 mt-16">
      <section
        id="aboutUs-section"
        className="md:py-[2em] px-[1em] lg:px-[3em] flex flex-col gap-24 mb-12 justify-center lg:flex-row"
      >

        <section className="h-full flex flex-col gap-4 ">
          <Link href={aboutUsData.titleHref} className="lg:-translate-x-10">
            <div className="flex gap-5 items-start">
              <CustomBullet />
              <h2 className="text-[18px]  leading-6 md:text-[30px] font-medium text-primary dark:text-primaryDark  hover:text-secondary duration-300">
                {aboutUsData.titleHeading}
              </h2>
            </div>
          </Link>

          <div className="flex flex-col ">
            <h3 className="text-[32px] sm:whitespace-nowrap leading-10 text-center md:text-start sm:text-[40px] dark:text-textPrimary font-medium mb-2 text-primary2">
              {aboutUsData.mainHeading1}
            </h3>
            <h3 className="text-[26px] text-center md:text-start dark:text-textPrimary mb-[30px] md:mb-[52px] text-primary">
              {aboutUsData.mainHeading2}
            </h3>
          </div>

          <section className="h-full flex md:hidden mb-[30px] justify-center items-center ">
            <AboutUsImg />
          </section>
          <div className="">
            <p className="text-[19px] w-full text-center md:text-start lg:max-w-[550px] mb-[52px] text-primary dark:text-textPrimary">
              {aboutUsData.welcomeNote}
            </p>
          </div>
          <Slogan current={current} setCurrent={setCurrent} />

        </section>
        <section className="h-full hidden md:flex justify-center items-center ">
          <AboutUsImg />
        </section>
      </section>
      <section className="flex flex-col px-4 lg:flex-row gap-10 mb-28 justify-center items-center lg:items-stretch">
        <div className="flex justify-center relative items-center gap-8 w-full md:max-w-[661px] p-4 pl-6 sm:p-10">
          <div className="absolute w-full h-full top-4  -left-3 -skew-x-6 bg-primary2 translate-x-1 md:translate-x-0"></div>
          <div className="absolute w-full h-full inset-0 bg-primary -skew-x-6 z-10 translate-x-1 md:translate-x-0"></div>
          <Image height={85} width={64} alt="icon" src={"/icons/rocket.svg"} className="z-10 hidden sm:block" />
          <p className={`text-[19px] text-center md:text-start w-full lg:max-w-[476px] z-10 font-normal text-white`}>
            {aboutUsData[current]}
          </p>
        </div>
        <div className="flex gap-10 relative p-4 pl-6 sm:p-10 sm:pl-14 w-full md:max-w-[661px] justify-start items-center">
          <Image alt="phone icon" width={64} height={85} src={"/icons/phone.png"} className="z-10" />
          <div className="flex flex-col z-10">
            <p className="text-white text-[14px] ">Need Help?</p>
            <p className="text-white text-[18px] mb-2 font-semibold">
              {aboutUsData.phoneNo}
            </p>
            <Link href={aboutUsData.buttoonHref}>
              <button className="px-6 py-1 bg-primary2 hover:bg-[#1c1c1c] duration-300 text-white text-[14px] -skew-x-6 font-semibold rounded-[6px]">
                Get in Touch
              </button>
            </Link>
          </div>
          <div className="absolute w-full h-full top-4 -skew-x-6 translate-x-1 md:translate-x-0  -left-3 bg-primary2"></div>
          <div className="absolute w-full h-full inset-0 -skew-x-6 translate-x-1 md:translate-x-0 bg-primary"></div>
        </div>
      </section>
    </article>
  );
}
