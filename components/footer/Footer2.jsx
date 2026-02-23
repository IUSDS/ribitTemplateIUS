import React from "react";
import Image from "next/image";
import Link from "next/link";
import Map from "../map/Map";
import PartnersSection from "./ParternsSection";

/**
 * Footer2 component.
 * Alternative footer layout with contact details, logo, social links, quick links, and a map.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.footerData - Data for the footer section.
 */
export default function Footer2({ footerData }) {
    return (
        <>
        <PartnersSection />
            <article className="pt-12 z-20 flex flex-col justify-start bg-primary items-center relative ">
                <section className="flex w-full sm:w-auto flex-wrap flex-col sm:flex-row z-10 justify-evenly  md:border-b-[1px] border-primary2 items-start sm:items-center ">
                    {footerData.contactDetails.map((info, index) => {
                        return (
                            <div
                                key={index}
                                className={`flex flex-col md:flex-row w-full md:w-auto justify-center items-center gap-4 py-8 ${index < footerData.contactDetails.length - 1
                                    ? "lg:border-r-[1px] lg:border-primary2 "
                                    : ""
                                    } px-[1em] xl:px-[2em] 2xl:px-[5em]`}
                            >
                                <div className="h-[70px] w-[70px] rounded-full bg-primary2 hover:bg-primary hover:cursor-pointer flex justify-center items-center">
                                    <Image  width={24} height={24} alt="icon" src={info.icon} />
                                </div>
                                <div className="flex flex-col justify-start md:min-h-[100px] items-center md:items-start">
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


                <section className="flex w-full max-w-[850px]  flex-col z-10 justify-start  px-[1em] gap-7  items-center py-6 md:py-10">
                    <div className="flex flex-col  items-center justify-start w-full gap-6">
                        <div className="flex flex-col justify-center items-center gap-2">
                            <Image
                                alt="Logo (Dark)"
                                src={footerData.logoWhite}
                                width={300}
                                height={80}
                                priority
                                
                            />

                            <p className=" text-center max-w-[668px] text-[16px] text-white  ">
                                {footerData.welcomeNote}
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center w-full items-center gap-3 md:mb-2">

                        {footerData.socialMediaLinks.map((social) => {
                            return <Link key={social.url} href={social.url} className="rounded-full hover:cursor-pointer hover:bg-primary duration-300 p-2 bg-primary2">
                                {social.icon}
                            </Link>
                        })}
                    </div>
                    <div className="flex  flex-col w-full  md:flex-row justify-center gap-20">
                        <div className="flex w-full gap-12 justify-center md:justify-end items-start md:items-center">
                            <div className="flex  h-full flex-col gap-4 justify-center items-start text-white">
                                {footerData.quickLinks2.slice(0, 5).map((item, index) => {
                                    return (
                                        <Link key={index} href={item.href}>
                                            <p className="text-[16px]  group hover:text-primaryDark duration-300 cursor-pointer hover:gap-4 flex justify-start items-center gap-2 text-white  font-medium">
                                                {item.name}
                                            </p>
                                        </Link>
                                    );
                                })}
                            </div>
                            <div className="flex  h-full flex-col gap-4 justify-start items-start text-white ">
                                {footerData.quickLinks2.slice(5, 9).map((item, index) => {
                                    return (
                                        <Link key={index} href={item.href}>
                                            <p className="text-[16px] group hover:text-primaryDark duration-300 cursor-pointer hover:gap-4 flex justify-start items-center gap-2 text-white  font-medium">
                                                {item.name}
                                            </p>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="h-[186px] w-[3px] bg-primary2 hidden md:inline-block"></div>

                        <div className="min-w-[298x] w-full mt-4 md:mt-0 max-h-[170px]">
                            <Map />
                        </div>
                    </div>
                </section>
            </article>
        </>
    );
}
