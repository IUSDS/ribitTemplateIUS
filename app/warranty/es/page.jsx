import HeroBanner from "@/components/Hero/HeroBanner";
import Warranty from "@/components/warranty/Warranty";
import { warrantyDataSpanish } from "@/utils/data/warranty/data";
import React from "react";
import WarrantyV2 from "@/components/WarrantyV2/WarrantyV2";
import { ToastContainer } from "react-toastify";

export const metadata = {
  title: "Garantía | Rib-It Boats",
  description:
    "Consulta la garantía estructural del casco de 15 años de Rib-It Boats, la cobertura de los tubos Hypalon y los términos del servicio para botes inflables rígidos personalizados.",
  keywords: [
    "garantía Rib-It Boats",
    "garantía casco 15 años",
    "garantía estructural de botes",
    "cobertura tubos Hypalon",
    "garantía RIB en EE.UU.",
    "protección para botes personalizados",
    "términos de garantía marina",
    "garantía casco de aluminio",
    "cobertura de defectos en botes",
    "reclamo de garantía RIB",
  ],
  openGraph: {
    title: "Garantía | Rib-It Boats",
    description:
      "Explora la garantía de casco de aluminio por 15 años de Rib-It Boats y conoce qué está cubierto, qué no, y cómo presentar un reclamo.",
    url: "https://ribitboats.com/warranty",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/gallery-img1.jpg",
        width: 1200,
        height: 630,
        alt: "Cobertura de garantía Rib-It Boats",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * WarrantyPage (Spanish) component.
 * Renders the Spanish version of the Warranty page.
 */
export default function page() {
  return (
    <main>
      <HeroBanner heading="Garantía" bgImage={"/images/boats/sp820/image1.webp"} />
      <WarrantyV2 data={warrantyDataSpanish} />
       <ToastContainer
        position="top-center"
        autoClose={60000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        limit={2}
      />
    </main>
  );
}
