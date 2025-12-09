import React from "react";
import ContactDetails from "./ContactDetails";
// import Image from "next/image";
import ContactFrom from "./ContactFrom";
import Map from "../map/Map";
// import bgImg from "@/public/images/boats/360h1.jpg"


/**
 * ContactUs component.
 * Main layout for the Contact Us page, integrating ContactDetails, Map, and ContactFrom.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.contactData - Data for the contact section.
 */
export default function ContactUs({ contactData }) {
  return (
    <article className="p-[1em] gap-12 mb-20 flex justify-center items-center flex-col ">
      <ContactDetails contactData={contactData} />
      <div className="h-[50vh] lg:h-[70vh] w-full">  <Map /></div>
      <section className=" relative w-[80vw] gap-4  flex flex-col lg:flex-row rounded-[20px]">
        {/* <div className="grow   w-full  flex justify-center items-center relative">
          <Image
            alt="background image"
            className="rounded-[20px] md:rounded-l-[20px]"
            src={bgImg}
            width={600}
            quality={50}
          />
        </div> */}
        <ContactFrom />
      </section>
    </article>
  );
}
