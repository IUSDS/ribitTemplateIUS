import React from "react";
import HeroBanner from "../Hero/HeroBanner";
import WarrantyCard from "./WarrantyCard";
import ExclusionCard from "./ExclusionCard";
import WarrantyForm from "./WarrantyForm";

/**
 * Warranty component.
 * Main layout for the Warranty page.
 * Displays warranty coverage details, exclusions, limitations, and the registration form.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.warrantyData - Data for the warranty page.
 */
export default function Warranty({ warrantyData }) {
  return (
    <article className="flex relative flex-col justify-start gap-24 p-[1em] items-center">
      <section className="flex-col w-full lg:w-[80vw] lg:flex-row flex  gap-12 2xl:gap-28 justify-between items-start lg:items-center">
        <div className="h-full  flex flex-col gap-4 r">
          <p className="text-[#1c1c1c] text-[28px] font-medium">
            {warrantyData.section1.heading}
          </p>
          <p className="text-textPrimary w-full lg:max-w-[570px] 2xl:max-w-[700px]">
            {warrantyData.section1.text}
          </p>
        </div>
        <div className="h-full w-full flex-wrap justify-center flex lg:flex-col lg:w-auto gap-8 ">
          {warrantyData.section1.timeframe.map((item, index) => {
            return (
              <WarrantyCard
                heading={item.title}
                icon={item.icon}
                text={item.warrantyTime}
                key={index}
              />
            );
          })}
        </div>
      </section>
      <section className="flex flex-col  w-full gap-8 lg:w-[80vw] ">
        <p className="text-[#1c1c1c] text-[28px] font-medium">
          {warrantyData.section2.heading}
        </p>
        <div className="flex flex-col gap-4">
          <p className="text-textPrimary w-full ">
            {warrantyData.section2.para1}
          </p>
          <p className="text-textPrimary w-full ">
            {warrantyData.section2.para2}
          </p>
        </div>
      </section>
      <section className="flex flex-col  w-full gap-8 lg:w-[80vw] ">
        <p className="text-[#1c1c1c] text-[28px] font-medium">
          {warrantyData.section3.heading}
        </p>
        <div className="flex flex-wrap gap-4 justify-center items-center">
          {warrantyData.section3.exclusions.map((item, index) => {
            return (
              <ExclusionCard
                key={index}
                question={item.question}
                answer={item.answer}
              />
            );
          })}
        </div>
      </section>
      <section className="flex flex-col  w-full gap-8 lg:w-[80vw] ">
        <p className="text-[#1c1c1c] text-[28px] font-medium">
          {warrantyData.section4.heading}
        </p>
        <div className="flex flex-col gap-4">
          <p className="text-textPrimary w-full ">
            {warrantyData.section4.para1}
          </p>
          <p className="text-textPrimary w-full ">
            {warrantyData.section4.para2}
          </p>
        </div>
      </section>
      <section className="flex flex-col  w-full gap-8 lg:w-[80vw] ">
        <p className="text-[#1c1c1c] text-[28px] font-medium">
          {warrantyData.section5.heading}
        </p>
        <div className="flex flex-wrap gap-4 justify-center items-center">
          {warrantyData.section5.limitations.map((item, index) => {
            return (
              <ExclusionCard
                key={index}
                type={"warranty"}
                question={item.question}
                answer={item.answer}
                minHeight={"270px"}
              />
            );
          })}
        </div>
      </section>

      <section>
        <WarrantyForm />
      </section>
      <a
        href={"/Warranty.pdf"}
        download
        className="bg-primary dark:bg-primaryDark fixed animate-bounce hover:bg-secondary duration-300 right-5 bottom-5 text-white px-4 py-2 rounded-[10px]"
      >
        Download PDF
      </a>
      <section className="flex dark:text-textPrimary justify-center w-full gap-8 lg:w-[80vw] ">
        <p className="text-[14px]">
          Have questions regarding a RIB you purchased from us, please send us a detailed email to warranties@ribitboats.com
        </p>
      </section>
    </article>
  );
}
