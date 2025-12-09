import HeroBanner from "@/components/Hero/HeroBanner";
import Services from "@/components/services/Services";
import { servicesDataFrench } from "@/utils/data/services/data";
import React from "react";

export const metadata = {
  title: "Services | Rib-It Boats",
  description:
    "Découvrez les services experts de Rib-It Boats, y compris la construction personnalisée de RIBs en aluminium, la fabrication de tubes en Hypalon, l’équipement complet, les remorques et la livraison clé en main.",
  keywords: [
    "Rib-It Boats",
    "construction de bateaux sur mesure",
    "services d’équipement",
    "tubes en Hypalon",
    "bateaux à coque en aluminium",
    "bateaux RIB USA",
    "bateaux gonflables de qualité militaire",
    "remorques pour bateaux",
    "livraison clé en main",
    "services de fabrication maritime",
  ],
  openGraph: {
    title: "Services | Rib-It Boats",
    description:
      "Explorez l’offre complète de services de Rib-It Boats — construction sur mesure de RIBs, tubes Hypalon, remorques, équipement et livraison complète.",
    url: "https://ribitboats.com/services",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Services personnalisés de Rib-It Boats",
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
      <HeroBanner heading={"Nos Services"} />
      <Services servicesData={servicesDataFrench} />
    </main>
  );
}
