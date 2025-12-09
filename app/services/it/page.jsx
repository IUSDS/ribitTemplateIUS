import HeroBanner from "@/components/Hero/HeroBanner";
import Services from "@/components/services/Services";
import { servicesDataItalian } from "@/utils/data/services/data";
import React from "react";

export const metadata = {
  title: "Servizi | Rib-It Boats",
  description:
    "Scopri i servizi specializzati di Rib-It Boats, tra cui costruzione personalizzata di RIB in alluminio, fabbricazione di tubolari in Hypalon, rigging completo, rimorchi e consegna chiavi in mano.",
  keywords: [
    "Rib-It Boats",
    "costruzione barche personalizzate",
    "servizi di rigging",
    "tubolari in Hypalon",
    "barche con scafo in alluminio",
    "gommoni RIB USA",
    "gonfiabili di grado militare",
    "rimorchi per barche",
    "consegna barca chiavi in mano",
    "servizi di fabbricazione marina",
  ],
  openGraph: {
    title: "Servizi | Rib-It Boats",
    description:
      "Esplora l'offerta completa di Rib-It Boats: costruzione personalizzata di RIB, tubolari in Hypalon, rimorchi, rigging e consegna completa.",
    url: "https://ribitboats.com/services",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Servizi personalizzati Rib-It Boats",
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
      <HeroBanner heading={"I Nostri Servizi"} />
      <Services servicesData={servicesDataItalian} />
    </main>
  );
}
