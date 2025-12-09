import Team from "@/components/team/Team";
import React from "react";
import HeroBanner from "@/components/Hero/HeroBanner";
import AboutUs from "@/components/AboutUs/AboutUs";
import StandardEquipment from "@/components/standardEquipment/StandardEquipment";
import { aboutUsDataGerman } from "@/utils/data/aboutUsData/data";
import { standardEquipmentDataGerman } from "@/utils/data/standardEquipments/data";

export const metadata = {
  title: "Über uns | Rib-It Boats",
  description:
    "Erfahren Sie mehr über die Mission, das handwerkliche Können und das Engagement von Rib-It Boats für den Bau maßgeschneiderter, militärtauglicher RIBs in den USA.",
  keywords: [
    "Über Rib-It Boats",
    "maßgeschneiderte RIBs",
    "Bootsbauer USA",
    "militärtaugliche Boote",
    "Aluminium-Rumpf-RIBs",
    "maritimes Handwerk",
    "RIB-Unternehmensgeschichte",
    "Hersteller von Schlauchbooten",
    "robuste Spezialboote",
    "handgefertigte Boote USA",
  ],
  openGraph: {
    title: "Über uns | Rib-It Boats",
    description:
      "Entdecken Sie die Geschichte von Rib-It Boats – handgefertigte Aluminium-RIBs, mit Präzision und Leidenschaft in den USA gebaut.",
    url: "https://ribitboats.com/aboutUs",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Das Team von Rib-It Boats",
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
      <HeroBanner heading={"Über uns"} />
      <AboutUs aboutUsData={aboutUsDataGerman} />
      <StandardEquipment standardEquipmentData={standardEquipmentDataGerman} />
      <Team />
      {/* <div className="h-[50vh] flex justify-center items-center">
        <span className="animate-bounce text-[22px] text-textPrimary">Coming Soon</span>
      </div> */}
    </main>
  );
}
