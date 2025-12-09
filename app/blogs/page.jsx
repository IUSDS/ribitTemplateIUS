import BlogCard from '@/components/blogs/BlogCard';
import { blogsDataEnglish } from '@/utils/data/blogs/blogsData';
import Link from 'next/link'
import React from 'react'
import { GoArrowRight } from "react-icons/go";

const metaData = {
    title: "RIB-IT Blog – Expert Tips, Stories & Boating Updates",
    description: "Stay updated with the latest news, tips, and expert insights about RIB boating from RIB-IT Boats.",
    canonical: "https://www.ribitboats.com/blog",
    openGraph: {
        title: "RIB-IT Blog – Expert Tips, Stories & Boating Updates",
        description: "Stay updated with the latest news, tips, and expert insights about RIB boating from RIB-IT Boats.",
        url: "https://www.ribitboats.com/blog",
        siteName: "RIB-IT Boats",
        images: [
            {
                url: "https://www.ribitboats.com/og-image.jpg", // replace with actual OG image
                width: 1200,
                height: 630,
                alt: "RIB-IT Blog"
            }
        ],
        type: "website"
    },
};

/**
 * BlogPage component.
 * Renders the main blog listing page with a grid of blog cards.
 */
const page = () => {
    return (
        <main className='flex flex-col mt-[100px] px-[2em] md:px-12'>
            <section className='flex flex-col gap-2 pt-20 md:pt-28 mb-12'>
                <h1 className='md:text-start text-center text-primary2 text-[32px] lg:text-[64px] font-medium'>RIB-IT Blog</h1>
                <h2 className='md:text-start text-primary dark:text-textPrimary text-[24px] lg:text-[32px] text-center'>Expert tips, stories & updates about RIB boating.</h2>
            </section>
            <div className='w-full h-[2px] bg-primary md:bg-[#A6A6A6CC]' />
            <section className='flex justify-center md:justify-between items-center text-primary2 my-9 md:my-4'>
                <h3 className='text-[28px] text-center font-medium'>Latest Posts</h3>
                <Link className='hidden md:flex text-[15px] justify-center items-center gap-1' href={"#"}>Load More <GoArrowRight className='text-base' /></Link>
            </section>

            <section className='mb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8'>
                {Object.keys(blogsDataEnglish).map((key, index) => {
                    return <BlogCard key={key} blog={blogsDataEnglish[key]} />
                })}
            </section>
        </main>
    )
}

export default page
