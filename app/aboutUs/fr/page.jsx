import Team from "@/components/team/Team";
import React from "react";
import HeroBanner from "@/components/Hero/HeroBanner";
import AboutUs from "@/components/AboutUs/AboutUs";
import StandardEquipment from "@/components/standardEquipment/StandardEquipment";
import { aboutUsDataFrench } from "@/utils/data/aboutUsData/data";
import { standardEquipmentDataFrench } from "@/utils/data/standardEquipments/data";

export const metadata = {
  title: "À Propos | Rib-It Boats",
  description:
    "Découvrez la mission, le savoir-faire et l'engagement de Rib-It Boats dans la construction de bateaux pneumatiques rigides personnalisés de qualité militaire aux États-Unis.",
  keywords: [
    "À propos de Rib-It Boats",
    "RIBs personnalisés",
    "constructeur de bateaux USA",
    "bateaux de qualité militaire",
    "RIBs à coque en aluminium",
    "artisanat maritime",
    "histoire de l'entreprise RIB",
    "fabricant de bateaux pneumatiques",
    "bateaux sur mesure durables",
    "bateaux faits main USA",
  ],
  openGraph: {
    title: "À Propos | Rib-It Boats",
    description:
      "Découvrez l'histoire de Rib-It Boats — des RIBs en aluminium faits main, conçus avec précision aux États-Unis.",
    url: "https://ribitboats.com/aboutUs",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Équipe Rib-It Boats",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

export default function page() {
  return (
    <main className="flex flex-col gap-20">
      <HeroBanner heading={"À Propos de Nous"} />
      <AboutUs aboutUsData={aboutUsDataFrench} />
      <StandardEquipment standardEquipmentData={standardEquipmentDataFrench} />
      <Team />
      {/* <div className="h-[50vh] flex justify-center items-center">
        <span className="animate-bounce text-[22px] text-textPrimary">Coming Soon</span>
      </div> */}
    </main>
  );
}
