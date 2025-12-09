import HeroBanner from "@/components/Hero/HeroBanner";
import Warranty from "@/components/warranty/Warranty";
import { warrantyDataItalian } from "@/utils/data/warranty/data";
import React from "react";

export const metadata = {
  title: "Garanzia | Rib-It Boats",
  description:
    "Consulta la garanzia strutturale di 15 anni sullo scafo offerta da Rib-It Boats, la copertura per i tubolari in Hypalon e i termini di servizio per i gommoni rigidi personalizzati.",
  keywords: [
    "garanzia Rib-It Boats",
    "garanzia scafo 15 anni",
    "garanzia strutturale barche",
    "copertura tubolari Hypalon",
    "garanzia RIB USA",
    "protezione barca su misura",
    "termini garanzia marina",
    "garanzia scafo in alluminio",
    "copertura difetti barca",
    "reclamo garanzia RIB",
  ],
  openGraph: {
    title: "Garanzia | Rib-It Boats",
    description:
      "Scopri la garanzia di 15 anni sullo scafo in alluminio di Rib-It Boats: cosa è coperto, cosa no e come presentare un reclamo.",
    url: "https://ribitboats.com/warranty",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Copertura di garanzia Rib-It Boats",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

export default function page() {
  return (
    <main>
      <HeroBanner heading="Garanzia" />
      <Warranty warrantyData={warrantyDataItalian} />
    </main>
  );
}
