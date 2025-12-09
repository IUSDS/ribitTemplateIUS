import HeroBanner from "@/components/Hero/HeroBanner";
import Warranty from "@/components/warranty/Warranty";
import { warrantyDataGerman } from "@/utils/data/warranty/data";
import React from "react";

export const metadata = {
  title: "Garantie | Rib-It Boats",
  description:
    "Lesen Sie die 15-jährige strukturelle Rumpfgarantie von Rib-It Boats, den Schutz für Hypalon-Schläuche und die Servicebedingungen für maßgeschneiderte Festrumpfschlauchboote.",
  keywords: [
    "Rib-It Boats Garantie",
    "15 Jahre Rumpfgarantie",
    "strukturelle Bootsgarantie",
    "Hypalon-Schlauch Abdeckung",
    "RIB-Garantie USA",
    "Schutz für maßgefertigte Boote",
    "Garantiebedingungen Marine",
    "Garantie für Aluminiumrumpf",
    "Abdeckung bei Bootsmängeln",
    "RIB-Garantieanspruch",
  ],
  openGraph: {
    title: "Garantie | Rib-It Boats",
    description:
      "Erfahren Sie mehr über die 15-jährige Aluminiumrumpfgarantie von Rib-It Boats – was abgedeckt ist, was nicht, und wie Sie einen Anspruch geltend machen.",
    url: "https://ribitboats.com/warranty",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Rib-It Boats Garantieabdeckung",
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
      <HeroBanner heading="Garantie" />
      <Warranty warrantyData={warrantyDataGerman} />
    </main>
  );
}
