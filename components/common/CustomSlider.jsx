"use client"

import Image from "next/image"
import { useRef } from "react";
import { FaArrowRight } from "react-icons/fa6";

/**
 * CustomSlider component.
 * A horizontal image slider with left/right navigation buttons.
 *
 * @param {Object} props - Component props.
 * @param {Array} props.data - Array of image objects to display.
 * @param {string} props.data[].src - Image source URL.
 */
const CustomSlider = ({ data = [] }) => {

    const containerRef = useRef(null)

    const scroll = (dir) => {
        containerRef.current?.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
    }

    const scrollLeft = () => {
        scroll("left")
    }

    const scrollRight = () => {
        scroll("right")
    }

    return (
        <section className="relative">
            <section ref={containerRef} className="relative flex flex-row gap-4 p-4 w-full overflow-x-auto hide-scrollbar">
                {data?.map((el, i) => {
                    return <Image width={500} alt="boat model images" key={i} src={el.src} className="rounded-[20px] max-h-[300px]" />
                })}

            </section>
            <div
                onClick={scrollLeft}
                className={`absolute h-6 w-6 md:h-8 md:w-8 flex hover:cursor-pointer duration-300  justify-center items-center rounded-full bg-black/70 dark:bg-white/30 rotate-180 my-auto inset-y-0 left-0 md:left-10 `}
            >
                <FaArrowRight
                    className={`text-white  duration-1000 text-sm md:text-md`}
                />
            </div>
            <div
                onClick={scrollRight}
                className={`absolute h-6 w-6 md:h-8 md:w-8 flex hover:cursor-pointer duration-300  justify-center items-center rounded-full bg-black/70 dark:bg-white/30 my-auto inset-y-0 right-0 md:right-10`}
            >
                <FaArrowRight
                    className={`text-white duration-1000 text-sm md:text-md`}
                />
            </div>
        </section>

    )
}

export default CustomSlider
