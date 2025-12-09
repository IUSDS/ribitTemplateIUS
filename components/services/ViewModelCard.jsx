import Image from "next/image";
import Link from "next/link";
import React from "react";

/**
 * ViewModelCard component.
 * Displays an image representing a boat model or style option.
 *
 * @param {Object} props - Component props.
 * @param {string} props.img - Image source URL.
 */
export default function ViewModelCard(props) {
  return (
    <div className="flex  w-full  justify-center items-center md:w-[30vw] lg:w-[20vw] flex-col gap-4">
      <Image
        alt="gallery image"
        width={500}
        style={{ objectPosition: "center" }}
        className="sm:hover:scale-125 duration-1000"
        src={props.img}
      />
    </div>
  );
}
