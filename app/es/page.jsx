import WhyRibit from "@/components/homeV2/WhyRibit";
import SeriesSection from "@/components/homeV2/SeriesSection";
import BoatCatalog from "@/components/homeV2/BoatCatalog";
import DealerQuote from "@/components/homeV2/DealerQuote";
import { homeV2DataSpanish } from "@/utils/HomeV2Data/data";
import Hero from "@/components/Hero/Hero";
// app/layout.js

export const metadata = {
  title: "Inicio | Rib-It Boats",
  description:
    "Explora Rib-It Boats: botes inflables rígidos personalizados de primera calidad, fabricados en EE.UU. con cascos de aluminio, tubos de Hypalon y tamaños de 11 a 28 pies.",
  keywords: [
    "Rib-It Boats",
    "RIB personalizado",
    "botes inflables rígidos",
    "RIB de aluminio",
    "tubos de Hypalon",
    "fabricante de botes en EE.UU.",
    "botes ligeros",
    "botes hechos a mano",
    "botes inflables",
    "embarcaciones marinas duraderas",
  ],
  openGraph: {
    title: "Inicio | Rib-It Boats",
    description:
      "Explora Rib-It Boats: botes inflables rígidos personalizados de primera calidad, fabricados en EE.UU. con cascos de aluminio y tubos de Hypalon.",
    url: "https://ribitboats.com",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Bote RIB personalizado Rib-It",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};
/**
 * Home (Spanish) component.
 * Renders the Spanish version of the landing page.
 */
export default function Home() {
  return (
    <main className="flex flex-col">
      <div id="home" className="scroll-mt-[120px]">
        <Hero heroData={homeV2DataSpanish} />
      </div>

      <SeriesSection data={homeV2DataSpanish} />
      <BoatCatalog data={homeV2DataSpanish} />
      <WhyRibit data={homeV2DataSpanish} />
      <DealerQuote data={homeV2DataSpanish} />
    </main>
  );
}
