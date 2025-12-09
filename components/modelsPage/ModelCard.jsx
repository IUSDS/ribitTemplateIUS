
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";


/**
 * ModelCard component.
 * Displays a single boat model with image, type, and customization option.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.data - Data for the model card.
 * @param {string} props.data.type - Type of the boat.
 * @param {string} props.data.img - Image source URL.
 * @param {string} props.data.model - Model name.
 * @param {string} props.data.length - Length of the boat.
 */
export default function ModelCard({ data }) {
    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            transition={{ delay: 0.15, duration: 0.75 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="flex w-full  sm:w-[450px] border-textPrimary rounded-[20px] p-2 pb-4 border-2 flex-col gap-4"
        >
            <h3 className="text-[14px] lg:text-[20px] text-secondary dark:text-textPrimary font-semibold text-center">{data.type}</h3>
            <div className=" w-full group rounded-[20px]  duration-500  relative min-h-[300px] overflow-hidden">

                <Image
                    alt="model gallery image"
                    width={430}
                    className="hover:scale-110 duration-1000 "
                    src={data?.img}
                />
            </div>
            <div className="flex flex-col justify-center items-center gap-4">
                <div className="flex justify-center gap-6 items-center p-4">
                    {/* <p className="text-[12px] lg:text-base text-textPrimary font-bold text-center">{data?.price}</p>
                    <span className="h-8 w-[1px] bg-textPrimary"></span> */}
                    <p className="text-[14px] lg:text-[20px] text-secondary dark:text-textPrimary font-semibold text-center">{data?.model}</p>
                    <span className="h-8 w-[1px] bg-textPrimary"></span>
                    <p className="text-[12px] lg:text-base text-textPrimary font-bold text-center">{data?.length}</p>
                </div>
                <Link href={"/customizer"}>
                    <button className="w-[160px] 2xl:flex justify-center items-center hidden  h-[45px] bg-primary dark:bg-primaryDark rounded-[10px] text-[#FFFFFF] duration-300 font-semibold hover:bg-[#1c1c1c]  hover:dark:bg-[#1c1c1c] -skew-x-12">Customize</button>
                </Link>
            </div>
        </motion.div>
    );
}
