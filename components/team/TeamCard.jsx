"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

/**
 * TeamCard component.
 * Displays a single image card with animation for the gallery.
 *
 * @param {Object} props - Component props.
 * @param {string} props.img - Image source URL.
 * @param {string} props.position - Object position for the image.
 * @param {number} props.index - Index of the item (unused in rendering but passed).
 */
export default function TeamCard({ img, position, index }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      transition={{ delay: 0.15, duration: 0.75 }}
      whileInView={{ y: 0, opacity: 1 }}
      className="flex  w-full  sm:w-[450px] flex-col gap-4"
    >
      <div className="">
        <Image
          alt="gallery image"
          className="hover:scale-110 duration-1000  rounded-[20px]"
          style={{ objectFit: "cover", objectPosition: position }}
          src={img}
        />
      </div>
      <div className="flex flex-col ">
        <p className="text-[22px] text-[#1c1c1c] font-medium text-center"></p>
        <p className="text-[14px] text-textPrimary  text-center font-light"></p>
      </div>
    </motion.div>
  );
}
