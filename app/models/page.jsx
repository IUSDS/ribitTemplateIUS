import HeroBanner from '@/components/Hero/HeroBanner'
import BoatCatalog from '@/components/HomeV2/BoatCatalog';
import ModelGallery from '@/components/modelsPage/ModelGallery'
import ModelsPageHeadingSection from '@/components/modelsPage/ModelsPageHeadingSection'
import { modelsPageMeta } from '@/utils/data/metaData/meta';
import { homeV2Data } from '@/utils/HomeV2Data/data';
import Script from 'next/script';
import React from 'react'

export const metadata = {
  title: modelsPageMeta.title,
  description:
    modelsPageMeta.description,
  keywords: [
    "About Rib-It Boats",
    "custom RIBs",
    "boat builder USA",
    "military-grade boats",
    "aluminum hull RIBs",
    "marine craftsmanship",
    "RIB company story",
    "inflatable boat manufacturer",
    "durable custom boats",
    "handcrafted boats USA",
  ],
  openGraph: {
    title: modelsPageMeta.title,
    description:
      modelsPageMeta.description,
    url: "https://ribitboats.com/models",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "About Rib-It Boats Team",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * ModelsPage component.
 * Renders the Models page, including the Hero, Heading Section, and Model Gallery.
 * Includes JSON-LD structured data for SEO.
 */
export default function page() {

  return (
    <>
      <Script
        strategy='beforeInteractive'
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(modelsPageMeta.jsonLD),
        }}
      />
      <main className='flex flex-col gap-20'>
        <HeroBanner heading={"Models"} />
        <ModelsPageHeadingSection />
        <BoatCatalog data={homeV2Data} />
      </main>
    </>
  )
}
