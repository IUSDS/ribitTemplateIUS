
import Image from "next/image";
import React from "react";
import CustomBullet from "../common/CustomBullet";


/**
 * Secondary About Us component.
 * Displays an image and text content, with optional direction control.
 *
 * @param {Object} props - Component props.
 * @param {string} props.direction - Layout direction ('lr' or 'rl').
 * @param {string} props.abtUsImg - Image source.
 * @param {string} props.heading1 - Main heading.
 * @param {string} [props.heading2] - Secondary heading.
 * @param {string} props.text - Main text content.
 * @param {string} [props.text2] - Additional text content.
 * @param {string} [props.text3] - More text content.
 * @param {string} [props.type] - Page type ('home' or others).
 */
export default function AboutUs2(props) {
  return (
    <article
      className={`gap-4 lg:gap-24 overflow-hidden  px-[1em] lg:px-[3em] flex flex-col-reverse justify-center items-center ${props.direction === "lr" ? "lg:flex-row-reverse" : "lg:flex-row"
        } `}
    >
      <section className="h-full justify-center items-center  flex flex-col gap-4  ">
        {/* <div className="relative   h-full">
          <Image
            width={700}
            alt="about us image"
            src={aboutUsData2.aboutUsimg}
            className="rounded-[10px]"
          />
          
        </div> */}
        <div className="relative hidden md:flex  h-full">
          <Image
            width={700}
            height={500}
            alt="about us image"
            src={props.abtUsImg}
            className="rounded-[10px] max-h-[435px]"
            
          />
        </div>
      </section>
      <section
        className={`h-full p-4 flex flex-col gap-4  `}
      >
        {/* <div>
          <p className="text-[26px]  text-primary">
            {aboutUsData2.titleHeading}
          </p>
        </div> */}
        <div className="flex flex-col w-full lg:max-w-[550px] items-start  ">
          <div className={`flex flex-col  items-start mb-[52px] w-full`}>
            <div className="flex gap-6 lg:-translate-x-11">
              <CustomBullet />
              <h2 className="text-[22px] leading-[70%] text-start mb-2 md:mb-4 whitespace-nowrap sm:text-[42px] dark:text-textPrimary   font-medium text-primary">
                {props.heading1}
              </h2>
            </div>

            {props.heading2 && (
              <p className="text-[32px] w-full text-center md:text-start capitalize leading-10 sm:text-[40px] dark:text-textPrimary font-medium mb-2 text-primary2">
                {props.heading2}
              </p>
            )}
          </div>
          <div className="relative md:hidden mb-[60px]  h-full">
            <Image
              width={700}
              height={500}
              alt="about us image"
              src={props.abtUsImg}
              className="rounded-[10px] max-h-[435px]"
              
            />
          </div>
          <div className={`flex flex-col gap-4 items-start`}>
            <p
              className={`text-center md:text-start ${props.type === "home" ? "text-[19px]" : "text-[16px]"
                } w-full  text-primary dark:text-textPrimary`}
            >
              {props.text}
            </p>
            {props.text2 && (
              <p
                className={`text-center md:text-start ${props.type === "home" ? "text-[19px]" : "text-[16px]"
                  } w-full   text-primary dark:text-textPrimary`}
              >
                {props.text2}
              </p>
            )}
            {props.text3 && (
              <p
                className={`text-center md:text-start ${props.type === "home" ? "text-[19px]" : "text-[16px]"
                  } w-full   text-primary dark:text-textPrimary`}
              >
                {props.text3}
              </p>
            )}
          </div>
        </div>

        {/* {aboutUsData2.questionsArray.map((item, index) => {
          return (
            <div
              key={index}
              className="flex group w-full lg:w-auto rounded-[10px] duration-300 flex-col py-4 bg-black "
            >
              <div className=" group w-full  lg:w-[600px]  rounded-[10px] flex justify-between items-center px-[2em]">
                <h3 className="text-white text-[20px] ">{item.question}</h3>
                <div className="flex  p-4 bg-[#2f2f2f] rounded-[10px]">
                  <Image alt="arrow down icon" width={18} src={downArrowIcon} />
                </div>
              </div>
              <p className="w-full  duration-500 text-[18px] overflow-hidden  px-[2em] text-white">
                {item.info}
              </p>
            </div>
          );
        })} */}
      </section>
    </article>
  );
}
