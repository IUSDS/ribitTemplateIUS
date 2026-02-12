import { modelsPageData } from '@/utils/data/modelsPage/data'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import HeroButtonDesktop from '../Hero/HeroButtonDesktop'

/**
 * ModelsPageHeadingSection component.
 * Displays the heading section for the models page, including a CTA button and header image.
 */
export default function ModelsPageHeadingSection() {
  return (
    <section className='flex flex-col gap-8 justify-center items-center'>
      <HeroButtonDesktop buttonText={"Built your own RIB live in 3D"} buttonLink={"/customizer"} onlyDesktop={true} />
      <Link
        className="w-[260px] animate-bounce lg:hidden flex justify-center items-center h-[45px] bg-primary border-2 border-black dark:bg-sectext-secondary rounded-[10px] text-[#FFFFFF] duration-300 font-semibold hover:bg-[#1c1c1c] hover:dark:bg-[#1c1c1c] -skew-x-12"
        href={"/customizer"}
      >Build your own RIB live in 3D
      </Link>
      <div>
        <Image alt='heading image' width={1000} src={modelsPageData.headerImg} />
      </div>
      <h2 className='text-[24px] sm:text-[32px] text-secondary dark:text-textPrimary font-medium max-w-[1200px] text-center'>RIB-IT will finance 100% of your RIB boat, click here for financing options</h2>
      <Link href={modelsPageData.headerButtonHref}>
        <button className="w-[160px]  hidden 2xl:block h-[50px] bg-primary dark:bg-primaryDark rounded-[10px] text-[#FFFFFF] duration-300 font-semibold hover:bg-[#1c1c1c]  hover:dark:bg-[#1c1c1c] -skew-x-12">
          {modelsPageData.headerButtonText}
        </button>
      </Link>
    </section>
  )
}
