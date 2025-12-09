"use client";

import React from "react";
import Link from "next/link";
import HeroButtonDesktop from "./HeroButtonDesktop";


/**
 * Hero component.
 * Displays a full-screen video background with an overlay and call-to-action button.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.heroData - Data for the hero section (currently unused in this component).
 */
export default function Hero({ heroData }) {
  const videoUrl = "/videos/hero-video.mp4"
  const posterImgUrl = "/images/hero/video-poster-img.webp"
  return (
    <>
      <div className={`h-[100vh] overflow-hidden  relative`}>
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          loop
          muted
          playsInline
          poster={posterImgUrl}
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Optional overlay for dark effect */}
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-end py-[6em] bg-black/10 z-20">
          {/* Content goes here */}
          <Link
            className="w-[260px] animate-bounce lg:hidden flex justify-center items-center h-[45px] bg-white dark:bg-sectext-secondary rounded-[10px] text-primary duration-300 font-semibold hover:bg-[#1c1c1c]  hover:dark:bg-[#1c1c1c] -skew-x-12"
            href={"/customizer"}
          >BUILD YOUR OWN RIB lIVE IN 3D
          </Link>
          <HeroButtonDesktop buttonText={"BUILD YOUR OWN RIB lIVE IN 3D"} buttonLink={"/customizer"} onlyDesktop={true} />
        </div>
        <div className="absolute bg-black/30 inset-0" />
      </div>
    </>
  );
}