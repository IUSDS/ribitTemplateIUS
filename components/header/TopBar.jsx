import { headerData } from "@/utils/data/headerData/data";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaClock } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

/**
 * TopBar component.
 * Displays a top bar with scrolling text announcements or contact info.
 */
export default function TopBar() {
  return (
    <div className="h-[40px]  flex justify- gap-12 items-center border-b-2 dark:border-textPrimary">
      <div className="grow relative overflow-hidden h-full flex justify-center items-center gap-12 ">
        {/* <div className="flex gap-2 justify-center items-center">
          <MdEmail size={20} color="#7e7b86" />
          <p className="text-textPrimary text-[14px]">{headerData.email}</p>
        </div> */}
        {/* <div className="gap-2 hidden xl:flex justify-center items-center">
          <FaClock size={18} color="#7e7b86" />
          <p className="text-textPrimary text-[14px]">{headerData.openingTimes}</p>
        </div> */}
        <p className="text-center text-white lg:text-black dark:lg:text-textPrimary whitespace-nowrap absolute text-[14px] 2xl:text-base sliding-text">11Ft Classic (330) RIB with 30HP Suzuki ($17,950) 13Ft Classic (390) with 40 HP $20,550, 25FT 760 RIB with 300 HP in Stock!! at our Ft Lauderdale and NY Warehouses. Call us (833) 742-2628</p>
      </div>
      {/* <div className="grow h-full flex justify-start items-center gap-8 ">
        <p className="text-textPrimary text-[14px]"></p>
        <div className="flex gap-4">
          {headerData.sponsers.map((item, index) => {
            return (
              <div
                className="flex gap-2 justify-center items-center"
                key={index}
                href={item.url || "/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {(item.icon || item.img) && (
                  <Image alt="icon" src={item.icon} />
                )}
                <p className="text-textPrimary text-[14px]">{item.text}</p>
              </div>
            );
          })}
          <Image src={fbIcon} />
          <Image src={instaIcon} />
          <Image src={xIcon} />
          <Image src={pinterestIcon} />
        </div>
      </div> */}
    </div>
  );
}
