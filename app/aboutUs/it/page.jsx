import Team from "@/components/team/Team";
import React from "react";
import HeroBanner from "@/components/Hero/HeroBanner";
import AboutUs from "@/components/AboutUs/AboutUs";
import StandardEquipment from "@/components/standardEquipment/StandardEquipment";
import { aboutUsDataItalian } from "@/utils/data/aboutUsData/data";
import { standardEquipmentDataItalian } from "@/utils/data/standardEquipments/data";

export const metadata = {
  title: "Chi Siamo | Rib-It Boats",
  description:
    "Scopri la missione, la maestria artigianale e l’impegno di Rib-It Boats nella costruzione di gommoni rigidi personalizzati di livello militare negli Stati Uniti.",
  keywords: [
    "Chi è Rib-It Boats",
    "RIB personalizzati",
    "costruttore di barche USA",
    "barche di livello militare",
    "RIB con scafo in alluminio",
    "artigianato marittimo",
    "storia dell’azienda RIB",
    "produttore di gommoni",
    "barche artigianali durature",
    "barche fatte a mano USA",
  ],
  openGraph: {
    title: "Chi Siamo | Rib-It Boats",
    description:
      "Scopri la storia di Rib-It Boats: RIB in alluminio realizzati a mano con precisione negli Stati Uniti.",
    url: "https://ribitboats.com/aboutUs",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Team di Rib-It Boats",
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
      <HeroBanner heading={"Chi Siamo"} />
      <AboutUs aboutUsData={aboutUsDataItalian} />
      <StandardEquipment standardEquipmentData={standardEquipmentDataItalian} />
      <Team />
      {/* <div className="h-[50vh] flex justify-center items-center">
        <span className="animate-bounce text-[22px] text-textPrimary">Coming Soon</span>
      </div> */}
    </main>
  );
}
