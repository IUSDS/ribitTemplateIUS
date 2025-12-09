import React from 'react'
import financingImg from "@/public/images/financing/financing.jpg"
import Link from 'next/link'
import { financingPageMeta } from '@/utils/data/metaData/meta';
import Script from 'next/script';

export const metadata = {
  title: financingPageMeta.title,
  description: financingPageMeta.description,
  keywords: [
    "Rib-It Boats warranty",
    "15-year hull warranty",
    "boat structural warranty",
    "Hypalon tube coverage",
    "RIB warranty USA",
    "custom boat protection",
    "marine warranty terms",
    "aluminum hull guarantee",
    "boat defects coverage",
    "RIB warranty claim",
  ],
  openGraph: {
    title: financingPageMeta.title,
    description: financingPageMeta.description,
    url: "https://ribitboats.com/financing",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Rib-It Boats Warranty Coverage",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * FinancingPage component.
 * Renders the financing information page with links to apply for financing.
 * Includes JSON-LD structured data for SEO.
 */
const page = () => {
  return (
    <>
      <Script
        strategy='beforeInteractive'
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(financingPageMeta.jsonLD),
        }}
      />
      <main className='flex flex-col gap-8 justify-center items-center mt-[100px] mb-12 lg:mt-[150px]'>
        <Link
          className="w-[300px] flex justify-center items-center   h-[45px] bg-primary dark:bg-primaryDark rounded-[10px] text-[#FFFFFF] duration-300 font-semibold hover:bg-[#1c1c1c]  hover:dark:bg-[#1c1c1c] -skew-x-12"
          href={"https://apply.sweetwaytopay.com/talk6kz/SLF87"}
        >
          CLick Here to Apply for Financing
        </Link>
        <img className='lg:max-w-[60vw]' src={financingImg.src} />
        <Link
          className="w-[300px] flex justify-center items-center  h-[45px] bg-primary dark:bg-primaryDark rounded-[10px] text-[#FFFFFF] duration-300 font-semibold hover:bg-[#1c1c1c]  hover:dark:bg-[#1c1c1c] -skew-x-12"
          href={"https://apply.sweetwaytopay.com/talk6kz/SLF87"}
        >
          CLick Here to Apply for Financing
        </Link>
      </main>
    </>
  )
}

export default page
