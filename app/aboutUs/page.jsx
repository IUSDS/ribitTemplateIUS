import React from "react";
import HeroBanner from "@/components/Hero/HeroBanner";
import {
  AboutStoryHeader,
  AboutStorySplit,
  AboutStatsStrip,
  AboutValuesGrid,
} from "@/components/AboutUsV2";
import { aboutPageDataEn } from "@/utils/AboutV2Data/data";
import { aboutPageMeta } from "@/utils/data/metaData/meta";
import Script from "next/script";

export const metadata = {
  title: aboutPageMeta.title,
  description:
    aboutPageMeta.description,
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
    title: "About Us | Rib-It Boats",
    description:
      "Discover the story behind Rib-It Boats—handcrafted aluminum RIBs, built in the USA with precision and purpose.",
    url: "https://ribitboats.com/aboutUs",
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
 * AboutUsPage component.
 * Renders the About Us page, including Hero, AboutUs details, Standard Equipment, and Team gallery.
 * Includes JSON-LD structured data for SEO.
 */
export default function page() {

  return (
    <>
      <Script
        strategy="beforeInteractive"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageMeta.jsonLD),
        }}
      />
      <main className="flex flex-col gap-20">
      <HeroBanner
        heading={"About Us"}
        bgImage={"/images/boats/cl390/image1.webp"} 
      />

      <AboutStoryHeader data={aboutPageDataEn.header} />
      <AboutStorySplit data={aboutPageDataEn.split} />
      <AboutStatsStrip data={aboutPageDataEn.stats} />
      <AboutValuesGrid data={aboutPageDataEn.values} />
    </main>
    </>
  );
}
