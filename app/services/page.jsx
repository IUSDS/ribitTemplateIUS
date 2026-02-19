import HeroBanner from "@/components/Hero/HeroBanner";
import Services from "@/components/services/Services";
import { servicesPageMeta } from "@/utils/data/metaData/meta";
import Script from "next/script";
import React from "react";
import ModelV2 from "@/components/services/ModelV2";
import { servicesData } from "@/utils/data/services/data";

export const metadata = {
  title: servicesPageMeta.title,
  description: servicesPageMeta.description,
  keywords: [
    "Rib-It Boats",
    "custom boat building",
    "rigging services",
    "Hypalon sponsons",
    "aluminum hull boats",
    "RIB boats USA",
    "military-grade inflatable",
    "boat trailer setup",
    "turnkey boat delivery",
    "marine fabrication services",
  ],
  openGraph: {
    title: "Services | Rib-It Boats",
    description:
      "Explore Rib-It Boats’ full-service offerings—custom RIB builds, Hypalon sponsons, trailers, rigging, and complete delivery.",
    url: "https://ribitboats.com/services",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Rib-It Boats Custom Services",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * ServicesPage component.
 * Renders the Services page, including the Hero and Services details.
 * Includes JSON-LD structured data for SEO.
 */
export default function page() {
  return (
    <>
      <Script
        strategy="beforeInteractive"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesPageMeta.jsonLD),
        }}
      />
      <main>
        <HeroBanner heading={"Our Services"} bgImage={"/images/boats/sp660/image1.webp"}  />
        <ModelV2 servicesData={servicesData} />
      </main>
    </>
  );
}
