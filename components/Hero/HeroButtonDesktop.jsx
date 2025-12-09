'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

/**
 * HeroButtonDesktop component.
 * An animated button designed primarily for desktop view, with bounce effect.
 *
 * @param {Object} props - Component props.
 * @param {string} props.buttonText - Text to display on the button.
 * @param {string} props.buttonLink - URL the button links to.
 * @param {boolean} props.onlyDesktop - If true, hides the button on mobile devices.
 */
const HeroButtonDesktop = ({ buttonText, buttonLink, onlyDesktop }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1.25, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`${onlyDesktop ? "hidden lg:block" : ""} `}
    >
      <Link
        href={buttonLink || ""}
        className="z-[60] relative group inline-block animate-bounce"
      >
        <button className="lg:px-8 px-4 lg:py-3 py-2 bg-white hover:text-white dark:bg-primary dark:text-white duration-300 hover:bg-secondary rounded-lg text-primary">
          {buttonText}
        </button>

        {/* Left hover sailboat */}
        {/* <div className="absolute h-full w-0 duration-1000 top-0 flex justify-center items-center rounded-lg left-[100%] group-hover:w-[200%]">
          <FaSailboat size={64} className="text-secondary" />
        </div> */}

        {/* Right hover sailboat */}
        {/* <div className="absolute h-full w-0 duration-1000 top-0 flex justify-center items-center rounded-lg right-[100%] group-hover:w-[200%]">
          <FaSailboat size={64} className="text-secondary" />
        </div> */}
      </Link>
    </motion.div>
  )
}

export default HeroButtonDesktop
