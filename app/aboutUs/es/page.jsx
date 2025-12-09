import Team from "@/components/team/Team";
import React from "react";
import HeroBanner from "@/components/Hero/HeroBanner";
import AboutUs from "@/components/AboutUs/AboutUs";
import StandardEquipment from "@/components/standardEquipment/StandardEquipment";
import { aboutUsDataSpanish } from "@/utils/data/aboutUsData/data";
import { standardEquipmentDataSpanish } from "@/utils/data/standardEquipments/data";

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
      <HeroBanner heading={"Sobre Nosotros"} />
      <AboutUs aboutUsData={aboutUsDataSpanish} />
      <StandardEquipment standardEquipmentData={standardEquipmentDataSpanish} />
      <Team />
      {/* <div className="h-[50vh] flex justify-center items-center">
        <span className="animate-bounce text-[22px] text-textPrimary">Coming Soon</span>
      </div> */}
    </main>
  );
}
