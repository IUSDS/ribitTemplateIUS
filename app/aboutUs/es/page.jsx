import {
  AboutStoryHeader,
  AboutStorySplit,
  AboutStatsStrip,
  AboutValuesGrid,
} from "@/components/AboutUsV2";
import HeroBanner from "@/components/Hero/HeroBanner";
import { aboutPageDataEs } from "@/utils/AboutV2Data/data";

export const metadata = {
  title: "Sobre Nosotros | Rib-It Boats",
  description:
    "Conozca la misión, la artesanía y el compromiso de Rib-It Boats con la construcción de botes inflables rígidos personalizados de grado militar en los Estados Unidos.",
  keywords: [
    "Sobre Rib-It Boats",
    "RIBs personalizados",
    "fabricante de botes en EE.UU.",
    "botes de grado militar",
    "RIBs con casco de aluminio",
    "artesanía marina",
    "historia de la empresa RIB",
    "fabricante de botes inflables",
    "botes personalizados duraderos",
    "botes hechos a mano en EE.UU.",
  ],
  openGraph: {
    title: "Sobre Nosotros | Rib-It Boats",
    description:
      "Descubra la historia de Rib-It Boats: RIBs de aluminio hechos a mano, construidos con precisión y dedicación en EE.UU.",
    url: "https://ribitboats.com/aboutUs",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Equipo de Rib-It Boats",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * AboutUsPage (Spanish) component.
 * Renders the Spanish version of the About Us page.
 */
export default function page() {
  return (
    <main className="flex flex-col gap-20">
      <HeroBanner heading={"Sobre Nosotros"} bgImage={"/images/boats/cl390/image1.webp"} />
      <AboutStoryHeader data={aboutPageDataEs.header} />
      <AboutStorySplit data={aboutPageDataEs.split} />
      <AboutStatsStrip data={aboutPageDataEs.stats} />
      <AboutValuesGrid data={aboutPageDataEs.values} />
    </main>
  );
}
