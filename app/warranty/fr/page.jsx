import HeroBanner from "@/components/Hero/HeroBanner";
import Warranty from "@/components/warranty/Warranty";
import { warrantyDataFrench } from "@/utils/data/warranty/data";
import React from "react";

export const metadata = {
  title: "Garantie | Rib-It Boats",
  description:
    "Consultez la garantie structurelle de 15 ans sur la coque des bateaux Rib-It, la couverture des tubes en Hypalon, ainsi que les conditions de service pour les bateaux gonflables rigides personnalisés.",
  keywords: [
    "garantie Rib-It Boats",
    "garantie coque 15 ans",
    "garantie structurelle bateau",
    "couverture tubes Hypalon",
    "garantie RIB France / USA",
    "protection bateau sur mesure",
    "conditions de garantie marine",
    "garantie coque aluminium",
    "couverture défauts bateau",
    "réclamation garantie RIB",
  ],
  openGraph: {
    title: "Garantie | Rib-It Boats",
    description:
      "Découvrez la garantie de 15 ans sur les coques en aluminium de Rib-It Boats : ce qui est couvert, ce qui ne l'est pas et comment faire une réclamation.",
    url: "https://ribitboats.com/warranty",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Couverture de garantie Rib-It Boats",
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
      <Warranty warrantyData={warrantyDataFrench} />
    </main>
  );
}
