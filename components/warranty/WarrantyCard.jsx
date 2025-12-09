import { warrantyData } from '@/utils/data/warranty/data';
import React from 'react'
import { IoBoat } from "react-icons/io5";

/**
 * WarrantyCard component.
 * Displays a card with an icon, heading, and text, typically for warranty timeframes.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.icon - Icon to display.
 * @param {string} props.heading - Heading text.
 * @param {string} props.text - Description text.
 */
export default function WarrantyCard(props) {
  return (
    <div className='flex  gap-4 w-full  md:max-w-[28vw] p-[1em] shadow-lg px-[1em] rounded-[10px] '>
      <div className=' rounded-full flex justify-center items-center'>{props.icon}</div>
      <div className='flex flex-col'>
        <p className='text-[20px] md:text-[18px]  text-textPrimary'>{props.heading}</p>
        <p className='text-textPrimary text-[14px]'>{props.text}</p>
      </div>
    </div>
  )
}
