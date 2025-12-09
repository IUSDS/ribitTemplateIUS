import React from "react";

import Image from "next/image";


/**
 * ContactDetails component.
 * Renders a list of contact information items (address, phone, email, etc.) with icons.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.contactData - Data object containing contact details.
 * @param {Array} props.contactData.detailsContactPage - Array of contact detail items.
 */
export default function ContactDetails({ contactData }) {
  return (
    <div className="flex p-[1em] justify-start flex-col sm:flex-row sm:justify-evenly flex-wrap gap-8 w-full py-12">
      {contactData.detailsContactPage.map((item, index) => {
        return (
          <div key={index} className="flex gap-4 ">
            <div>
              <Image alt="icon" src={item.icon} />
            </div>
            <div className="flex flex-col justify-start">
              <p className="text-[14px] font-medium dark:text-primaryDark">
                {item.text1}
              </p>
              {item.text && (
                <p className="md:text-[18px] font-medium text-[#1c1c1c] dark:text-textPrimary">
                  {item.text}
                </p>
              )}
              <p className="md:text-[18px] font-medium text-[#1c1c1c] dark:text-textPrimary">
                {item.text2}
              </p>
              {item.text3 && (
                <p className="text-[14px] md:text-[18px] font-medium text-[#1c1c1c] dark:text-textPrimary">
                  {item.text3}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
