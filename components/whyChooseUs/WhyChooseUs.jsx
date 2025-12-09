import Image from "next/image";
import React from "react";

/**
 * WhyChooseUs component.
 * Displays a list of reasons to choose the company, organized in two columns.
 * Features expandable/collapsible details on hover/active state.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.whyChooseUsData - Data containing the reasons and details.
 */
export default function WhyChooseUs({ whyChooseUsData }) {
  return (
    <article className="py-[2em] relative gap-20  justify-center items-start min-h-[65vh]  overflow-hidden px-[1em] flex flex-col lg:flex-row-reverse">
      <section className="h-full z-10 bg-black/10 max-w-[560px]  lg:max-w-none  p-[1em] rounded-[20px]  flex flex-col gap-6 justify-start items-center">
        {whyChooseUsData.questionsArray.map((item, index) => {
          return (
            <div
              key={index}
              className="flex relative  group rounded-[10px] duration-300 flex-col py-4"
            >
              <div className=" group w-full sm:w-[600px]  rounded-[10px] flex justify-between items-center px-[2em]">
                <p className="text-[#1c1c1c] dark:text-textPrimary font-semibold text-[20px] ">
                  {item.question}
                </p>
                <div className="flex  p-1 text-primary dark:text-primaryDark rounded-[10px]">
                  {item.icon}
                </div>
              </div>
              <p className="max-w-[550px] text-[#1c1c1c] dark:text-textPrimary duration-500 max-h-0 overflow-hidden group-active:max-h-[200px]  group-hover:max-h-[200px] px-[2em]">
                {item.info}
              </p>
            </div>
          );
        })}
      </section>
      <section className="h-full  bg-black/10 max-w-[560px]  lg:max-w-none  p-[1em] rounded-[20px]  flex flex-col gap-6 justify-start items-center">
        {whyChooseUsData.questionsArray2.map((item, index) => {
          return (
            <div
              key={index}
              className="flex relative  group rounded-[10px] duration-300 flex-col py-4"
            >
              <div className=" group w-full sm:w-[600px]  rounded-[10px] flex justify-between items-center px-[2em]">
                <p className="text-[#1c1c1c] dark:text-textPrimary font-semibold text-[20px] ">
                  {item.question}
                </p>
                <div className="flex  p-1 text-primary dark:text-primaryDark rounded-[10px]">
                  {item.icon}
                </div>
              </div>
              <p className="max-w-[550px] text-[#1c1c1c] dark:text-textPrimary duration-500 max-h-0 overflow-hidden group-active:max-h-[200px]  group-hover:max-h-[200px] px-[2em]">
                {item.info}
              </p>
            </div>
          );
        })}
      </section>
      <div className="absolute hidden lg:inline-block opacity-30 bottom-0">
        <h2 className="text-[44px] font-bold  text-primary dark:text-primaryDark">
          {whyChooseUsData.mainHeading}
        </h2>
      </div>
    </article>
  );
}
