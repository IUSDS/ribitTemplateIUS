import HeroBanner from "@/components/Hero/HeroBanner";
import Warranty from "@/components/warranty/Warranty";
import { warrantyPageMeta } from "@/utils/data/metaData/meta";
import { warrantyData } from "@/utils/data/warranty/data";
import Script from "next/script";
import React from "react";
import { ToastContainer } from "react-toastify";
import WarrantyV2 from "@/components/WarrantyV2/WarrantyV2";

export const metadata = {
  title: warrantyPageMeta.title,
  description: warrantyPageMeta.description,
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
    title: "Warranty | Rib-It Boats",
    description:
      "Explore Rib-It Boats' 15-year aluminum hull warranty and learn what's covered, what's not, and how to file a claim.",
    url: "https://ribitboats.com/warranty",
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
 * WarrantyPage component.
 * Renders the Warranty page, including the Hero, Warranty details, and registration form.
 * Includes JSON-LD structured data for SEO and a ToastContainer for notifications.
 */
export default function page() {
  return (
    <>
      <Script
        strategy="beforeInteractive"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(warrantyPageMeta.jsonLD),
        }}
      />
      <main>
        <HeroBanner heading="Warranty" buttonText={"Register Your Boat"} buttonLink={"#warranty-form"} buttonOnlyDesktop={false} bgImage={"/images/boats/sp820/image1.webp"}  />
        <WarrantyV2 data={warrantyData} />;
        <ToastContainer
          position="top-center"
          autoClose={60000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          limit={2}
        />
      </main>
    </>
  );
}
