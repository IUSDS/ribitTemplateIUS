import React from "react";
import Image from "next/image";

import { TiArrowRight } from "react-icons/ti";

import Link from "next/link";

/**
 * Footer component.
 * Displays contact details, logo, welcome note, social links, quick links, and a gallery.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.footerData - Data for the footer section.
 */
export default function Footer({ footerData }) {
  const bgFooterUrl = "/images/bg-footer.png"
  return (
    <>
      <article className="py-12 z-20 flex flex-col justify-start items-center relative ">
        <section className="flex w-full sm:w-auto flex-wrap flex-col sm:flex-row z-10 justify-evenly  border-b-[1px] border-[#2f2f2f] items-start sm:items-center ">
          {footerData.contactDetails.map((info, index) => {
            return (
              <div
                key={index}
                className={`flex gap-4 py-8 ${index < footerData.contactDetails.length - 1
                  ? "lg:border-r-[1px] lg:border-[#2f2f2f]"
                  : ""
                  } px-[1em] lg:px-[2em] xl:px-[5em]`}
              >
                <div className="h-[70px] w-[70px] rounded-full bg-[#1b1b1b] hover:bg-[#1c1c1c] hover:cursor-pointer flex justify-center items-center">
                  <Image alt="icon" src={info.icon} />
                </div>
                <div className="flex flex-col justify-start min-h-[100px] items-start">
                  <p className="text-[16px] font-kanit font-medium text-[#FFFFFF]">
                    {info.mainText}
                  </p>
                  <p className="md:text-[22px] font-kanit font-medium text-[#FFFFFF] whitespace-nowrap">
                    {info.subText}
                  </p>
                  <p className="md:text-[22px] font-kanit font-medium text-[#FFFFFF] whitespace-nowrap">
                    {info.subText2}
                  </p>
                  {info.subText3 && (
                    <p className="text-[14px] md:text-[18px] font-kanit font-medium text-[#FFFFFF] whitespace-nowrap">
                      {info.subText3}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </section>
        <section className="flex w-full   flex-col sm:flex-row z-10 justify-start sm:justify-evenly px-[1em] gap-12  items-start  py-12">
          <div className="flex  flex-col lg:flex-row lg:justify-evenly  grow gap-6">
            <div className="flex flex-col gap-12">
              <Image
                alt="Logo (Dark)"
                src={footerData.logoWhite}
                width={300}
                height={80}
                priority
                
              />

              <p className="max-w-[290px] text-[16px] text-textPrimary ">
                {footerData.welcomeNote}
              </p>
              <div className="flex gap-4">
                {footerData.socialMediaLinks.map((item, index) => {
                  return (
                    <Link
                      key={index}
                      href={item.url || "/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex justify-center items-center bg-white h-[35px] w-[35px] rounded-[10px]"
                    >
                      <Image alt="icon" src={item.icon} />
                    </Link>
                  );
                })}
              </div>
            </div>
            <div className="flex  h-full flex-col gap-4 text-white">
              <div className="text-[22px]  relative text-white pb-6 font-medium">
                Quick Links
                <div className="absolute left-0 bottom-4 w-1/3 border-t-4"></div>
              </div>
              {footerData.quickLinks.map((item, index) => {
                return (
                  <Link key={index} href={item.href}>
                    <p className="text-[18px] group hover:text-primaryDark duration-300 cursor-pointer hover:gap-4 flex justify-start items-center gap-2 text-textPrimary font-medium">
                      <TiArrowRight /> {item.name}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex  flex-col-reverse lg:flex-row lg:justify-evenly  gap-6 grow">
            <div className="flex h-full  flex-col gap-4 text-white">
              <div className="text-[22px]  text-white pb-6 relative font-medium">
                Gallery
                <div className="absolute left-0 bottom-4 w-2/12 border-t-4"></div>
              </div>
              <Link href={"/aboutUs#gallery"} className="hover:cursor-pointer">
                <div className="max-w-[352px] lg:max-w-[280px]  justify-center items-center flex flex-wrap gap-2">
                  {footerData.footerGallery.map((item, index) => {
                    return (
                      <Image  width={80} height={100} key={index} alt="gallery image" src={item.img} className="rounded-[10px]" />
                    );
                  })}
                </div>
              </Link>
            </div>
            <div className="flex justify-start items-center flex-col gap-4">
              <div className="max-w-[280px] flex flex-wrap gap-2">
                {/* Dark mode logo */}
                <Image
                  alt="Logo"
                  src={footerData.logoWhite}
                  width={300}
                  height={80}
                  priority
                  
                />
              </div>
            </div>
          </div>
        </section>

        <div className="absolute z-0 top-0 left-0 h-full w-full">
          <Image
            alt="background image"
            src={bgFooterUrl}
            fill
            className="absolute"
            
          />
        </div>
      </article>
    </>
  );
}
