import Hero from "@/components/Hero/Hero";
import WhyRibit from "@/components/HomeV2/WhyRibit";
import SeriesSection from "@/components/HomeV2/SeriesSection";
import BoatCatalog from "@/components/HomeV2/BoatCatalog";
import DealerQuote from "@/components/HomeV2/DealerQuote";
import { homeV2Data } from "@/utils/HomeV2Data/data";
import { heroData } from "@/utils/data/heroData/data";
import { homePageMeta } from "@/utils/data/metaData/meta";
import Script from "next/script";

// app/layout.js

export const metadata = {
  title: homePageMeta.title,
  description: homePageMeta.description,
  keywords: [
    "Rib-It Boats",
    "custom RIB",
    "rigid inflatable boats",
    "aluminum RIB",
    "Hypalon tubes",
    "USA boat builder",
    "lightweight boats",
    "handcrafted boats",
    "inflatable boats",
    "durable marine craft",
  ],
  openGraph: {
    title: "Home | Rib-It Boats",
    description:
      "Explore Rib-It Boats: premium custom rigid inflatable boats built in the USA. Featuring aluminum hulls, Hypalon tubes, and sizes from 11' to 28'.",
    url: "https://ribitboats.com",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Rib-It Custom RIB Boat",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * Home component.
 * The landing page of the application.
 * Renders the Hero section, About Us sections, and includes JSON-LD structured data for SEO.
 */
export default function Home() {
  return (
    <>


      <Script
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageMeta.jsonLD),
        }}
      />


    <main className="flex flex-col">
      <div id="home" className="scroll-mt-[120px]">
        <Hero heroData={heroData} />
      </div>

      <SeriesSection data={homeV2Data} />
      <BoatCatalog data={homeV2Data} />
      <WhyRibit data={homeV2Data} />
      <DealerQuote data={homeV2Data} />
    </main>
    </>
  );
}
