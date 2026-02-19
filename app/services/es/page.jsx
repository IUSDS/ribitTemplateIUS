import HeroBanner from "@/components/Hero/HeroBanner";
import Services from "@/components/services/Services";
import ModelV2 from "@/components/services/ModelV2";
import { servicesDataSpanish } from "@/utils/data/services/data";
import React from "react";

export const metadata = {
  title: "Servicios | Rib-It Boats",
  description:
    "Descubre los servicios expertos de Rib-It Boats, incluyendo construcción personalizada de RIBs de aluminio, fabricación de tubos de Hypalon, aparejamiento completo, remolques y entrega llave en mano.",
  keywords: [
    "Rib-It Boats",
    "construcción de botes personalizada",
    "servicios de aparejamiento",
    "tubos de Hypalon",
    "botes con casco de aluminio",
    "botes RIB en EE.UU.",
    "inflables de grado militar",
    "remolques para botes",
    "entrega de bote llave en mano",
    "servicios de fabricación marina",
  ],
  openGraph: {
    title: "Servicios | Rib-It Boats",
    description:
      "Explora todos los servicios de Rib-It Boats: construcción de RIBs a medida, tubos de Hypalon, remolques, aparejamiento y entrega completa.",
    url: "https://ribitboats.com/services",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Servicios personalizados de Rib-It Boats",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * ServicesPage (Spanish) component.
 * Renders the Spanish version of the Services page.
 */
export default function page() {
  return (
    <main>
      <HeroBanner heading={"Nuestros Servicios"} bgImage={"/images/boats/sp660/image1.webp"}  />
      <ModelV2 servicesData={servicesDataSpanish} />
    </main>
  );
}
