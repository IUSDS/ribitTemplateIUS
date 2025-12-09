import HeroBanner from "@/components/Hero/HeroBanner";
import Services from "@/components/services/Services";
import { servicesDataGerman } from "@/utils/data/services/data";
import React from "react";

export const metadata = {
  title: "Leistungen | Rib-It Boats",
  description:
    "Entdecken Sie die professionellen Leistungen von Rib-It Boats, darunter maßgeschneiderte Aluminium-RIBs, Hypalon-Schläuche, Komplett-Rigg, Anhänger und betriebsbereite Bootsübergabe.",
  keywords: [
    "Rib-It Boats",
    "individueller Bootsbauservice",
    "Rigg-Dienstleistungen",
    "Hypalon-Schläuche",
    "Boote mit Aluminiumrumpf",
    "RIB-Boote USA",
    "aufblasbare Boote in Militärqualität",
    "Bootsanhänger",
    "schlüsselfertige Bootsübergabe",
    "maritime Fertigungsdienstleistungen",
  ],
  openGraph: {
    title: "Leistungen | Rib-It Boats",
    description:
      "Entdecken Sie das vollständige Serviceangebot von Rib-It Boats – von maßgeschneiderten RIBs über Hypalon-Schläuche bis hin zu Anhängern und kompletter Auslieferung.",
    url: "https://ribitboats.com/services",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Rib-It Boats individuelle Leistungen",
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
      <HeroBanner heading={"Unsere Dienstleistungen"} />
      <Services servicesData={servicesDataGerman} />
    </main>
  );
}
