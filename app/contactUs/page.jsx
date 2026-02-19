import ContactUs from "@/components/contact/ContactUs";
import HeroBanner from "@/components/Hero/HeroBanner";
import React from "react";
import { contactData } from "@/utils/data/contact/data";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { contactPageMeta } from "@/utils/data/metaData/meta";
import Script from "next/script";

export const metadata = {
  title: contactPageMeta.title,
  description: contactPageMeta.description,
  keywords: [
    "Contact Rib-It Boats",
    "boat inquiry",
    "RIB customer support",
    "custom boat contact",
    "marine service questions",
    "boat builder USA",
    "aluminum RIB inquiry",
    "contact inflatable boat company",
    "get a quote boat",
    "marine support Rib-It",
  ],
  openGraph: {
    title: "Contact Us | Rib-It Boats",
    description:
      "Reach out to Rib-It Boats for custom orders, service requests, or general questions. We're ready to help you get on the water.",
    url: "https://ribitboats.com/contactUs",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg", // Replace with real image if needed
        width: 1200,
        height: 630,
        alt: "Contact Rib-It Boats",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * ContactPage component.
 * Renders the Contact Us page, including the contact form, map, and details.
 * Includes JSON-LD structured data for SEO and a ToastContainer for notifications.
 */
export default function page() {
  return (
    <>
      <Script
        strategy="beforeInteractive"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageMeta.jsonLD),
        }}
      />
      <main>
        <HeroBanner heading={"Contact Us"} bgImage={"/images/boats/h360/image1.webp"}  />
        <ContactUs contactData={contactData} />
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
    </>
  );
}
