import AboutUs from "@/components/AboutUs/AboutUs";
import AboutUs2 from "@/components/AboutUs/AboutUs2";
import Hero from "@/components/Hero/Hero";
import {
  aboutUsData2German,
  aboutUsDataGerman,
} from "@/utils/data/aboutUsData/data";
import { heroDataGerman } from "@/utils/data/heroData/data";

// app/layout.js

export const metadata = {
  title: "Startseite | Rib-It Boats",
  description:
    "Entdecken Sie Rib-It Boats: maßgeschneiderte Premium-Schlauchboote mit festem Rumpf, hergestellt in den USA. Mit Aluminiumrümpfen, Hypalon-Schläuchen und Größen von 11 bis 28 Fuß.",
  keywords: [
    "Rib-It Boats",
    "maßgeschneidertes RIB",
    "Festrumpfschlauchboote",
    "Aluminium-RIB",
    "Hypalon-Schläuche",
    "Bootsbauer USA",
    "leichte Boote",
    "handgefertigte Boote",
    "aufblasbare Boote",
    "robuste Wasserfahrzeuge",
  ],
  openGraph: {
    title: "Startseite | Rib-It Boats",
    description:
      "Entdecken Sie Rib-It Boats: maßgeschneiderte Premium-Schlauchboote mit Aluminiumrumpf und Hypalon-Schläuchen, gefertigt in den USA.",
    url: "https://ribitboats.com",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Rib-It maßgeschneidertes RIB-Boot",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * Home (German) component.
 * Renders the German version of the landing page.
 */
export default function Home() {
  return (
    <main className="flex flex-col gap-36">
      <Hero heroData={heroDataGerman} />
      <AboutUs aboutUsData={aboutUsDataGerman} />
      <AboutUs2
        text={aboutUsData2German.welcomeNote}
        abtUsImg={aboutUsData2German.aboutUsimg2}
        heading1={aboutUsData2German.mainHeading1}
        heading2={
          aboutUsData2German.mainHeading2 ? aboutUsData2German.mainHeading2 : ""
        }
        direction={"lr"}
        type={"home"}
      />
    </main>
  );
}
