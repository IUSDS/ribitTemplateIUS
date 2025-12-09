import AboutUs from "@/components/AboutUs/AboutUs";
import AboutUs2 from "@/components/AboutUs/AboutUs2";
import Hero from "@/components/Hero/Hero";
import {
  aboutUsData2French,
  aboutUsDataFrench,
} from "@/utils/data/aboutUsData/data";
import { heroDataFrench } from "@/utils/data/heroData/data";

// app/layout.js

export const metadata = {
  title: "Accueil | Rib-It Boats",
  description:
    "Découvrez Rib-It Boats : des bateaux pneumatiques rigides personnalisés de haute qualité, fabriqués aux États-Unis avec coques en aluminium, tubes en Hypalon et tailles de 11 à 28 pieds.",
  keywords: [
    "Rib-It Boats",
    "RIB personnalisé",
    "bateaux pneumatiques rigides",
    "RIB en aluminium",
    "tubes Hypalon",
    "constructeur de bateaux USA",
    "bateaux légers",
    "bateaux faits main",
    "bateaux pneumatiques",
    "embarcations marines durables",
  ],
  openGraph: {
    title: "Accueil | Rib-It Boats",
    description:
      "Découvrez Rib-It Boats : des RIBs sur mesure de qualité supérieure avec coques en aluminium et tubes Hypalon, fabriqués aux États-Unis.",
    url: "https://ribitboats.com",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Bateau RIB personnalisé Rib-It",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * Home (French) component.
 * Renders the French version of the landing page.
 */
export default function Home() {
  return (
    <main className="flex flex-col gap-36">
      <Hero heroData={heroDataFrench} />
      <AboutUs aboutUsData={aboutUsDataFrench} />
      <AboutUs2
        text={aboutUsData2French.welcomeNote}
        abtUsImg={aboutUsData2French.aboutUsimg2}
        heading1={aboutUsData2French.mainHeading1}
        heading2={
          aboutUsData2French.mainHeading2 ? aboutUsData2French.mainHeading2 : ""
        }
        direction={"lr"}
        type={"home"}
      />
    </main>
  );
}
