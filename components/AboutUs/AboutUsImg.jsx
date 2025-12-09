"use client";
import { aboutUsData } from "@/utils/data/aboutUsData/data";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { useScroll } from "framer-motion";
import { useRef } from "react";

/**
 * About Us Image component.
 * Displays an image with scroll-triggered scaling and opacity animation.
 */
export default function AboutUsImg() {
  const imgRef = useRef();
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["0 1", "1 1"],
  });
  return (
    <motion.div
      ref={imgRef}
      style={{
        scale: scrollYProgress,
        opacity: scrollYProgress,
      }}
      className="relative"
    >
      <Image  alt="about us image" className="rounded-[20px] max-h-[420px]" height={300} width={667} src={aboutUsData.aboutUsimg} />
    </motion.div>
  );
}
