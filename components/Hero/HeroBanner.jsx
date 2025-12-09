import Image from "next/image";
import React from "react";
import heroImg from "@/public/images/hero/heroImg2.jpg";
import HeroButtonDesktop from "./HeroButtonDesktop";

/**
 * HeroBanner component.
 * Displays a banner with a background image, heading, and optional button.
 *
 * @param {Object} props - Component props.
 * @param {string} props.heading - Banner heading text.
 * @param {string} props.buttonText - Text for the CTA button.
 * @param {string} props.buttonLink - Link for the CTA button.
 * @param {boolean} props.buttonOnlyDesktop - Whether the button should only appear on desktop.
 */
export default function HeroBanner({ heading, buttonText, buttonLink, buttonOnlyDesktop }) {
  return (
    <div className="relative flex flex-col w-full  justify-center items-center min-h-[60vh] ">
      <Image
        alt="hero image"
        width={600}
        quality={85}
        className="absolute h-full w-full top-0 left-0"
        style={{ objectFit: "cover", objectPosition: "center" }}
        src={heroImg}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10"></div>
      <h1 className="text-[32px] glow-effect z-20 lg:text-[60px] pt-[1em] text-white font-semibold">
        {heading ? heading : ""}
      </h1>
      <div className="relative z-10">
        {buttonText && <HeroButtonDesktop buttonText={buttonText} buttonLink={buttonLink} onlyDesktop={buttonOnlyDesktop} />}
      </div>

    </div>
  );
}
