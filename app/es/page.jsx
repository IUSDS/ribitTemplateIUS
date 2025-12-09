import AboutUs from "@/components/AboutUs/AboutUs";
import AboutUs2 from "@/components/AboutUs/AboutUs2";
import Hero from "@/components/Hero/Hero";
import {
  aboutUsData2Spanish,
  aboutUsDataSpanish,
} from "@/utils/data/aboutUsData/data";
import { heroDataSpanish } from "@/utils/data/heroData/data";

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
    <main className="flex flex-col gap-36">
      <Hero heroData={heroDataSpanish} />
      <AboutUs aboutUsData={aboutUsDataSpanish} />
      <AboutUs2
        text={aboutUsData2Spanish.welcomeNote}
        abtUsImg={aboutUsData2Spanish.aboutUsimg2}
        heading1={aboutUsData2Spanish.mainHeading1}
        heading2={
          aboutUsData2Spanish.mainHeading2
            ? aboutUsData2Spanish.mainHeading2
            : ""
        }
        direction={"lr"}
        type={"home"}
      />
    </main>
  );
}
