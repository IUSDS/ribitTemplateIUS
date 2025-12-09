"use client"
import { blogsDataEnglish, blogsDataSpanish } from "@/utils/data/blogs/blogsData";
import Image from "next/image";
import { use, useEffect, useState } from "react";
import BlogCardSuggestion from "./BlogCardSuggestion";

/**
 * DynamicBlogPage component.
 * Renders a full blog post page with language toggling (English/Spanish).
 * Displays banner, author info, content, and related blog suggestions.
 *
 * @param {Object} props - Component props.
 * @param {string} props.slug - The slug of the blog post to display.
 */
export default function DynamicBlogPage({ slug }) {
    const [language, setLanguage] = useState("en")
    const [blogData, setBlogData] = useState(language === "en" ? blogsDataEnglish : blogsDataSpanish)

    useEffect(() => {
        setBlogData(language === "en" ? blogsDataEnglish : blogsDataSpanish)
    }, [language])



    return (

        <main className="flex flex-col mt-36 mb-16 py-12 px-5 md:px-12 w-full">
            <section className="relative">
                <Image
                    height={360}
                    width={1000}
                    src={blogData[slug].bannerImage}
                    className="w-full max-h-[370px] rounded-[16px]"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                    alt="h"
                />
                <div className="absolute mx-auto inset-x-0 bottom-1 sm:bottom-10 z-10 flex flex-col gap-4 justify-center items-center">
                    <h1 className="text-[24px] glow-effect max-w-[1440px] px-[1em] md:text-[48px] font-medium tracking-wide text-center leading-[99%] text-white">
                        {blogData[slug].heading}
                    </h1>
                    <p className="text-[18px] px-[1em] md:text-[20px] text-center font-normal text-white">
                        {blogData[slug].subHeading}
                    </p>
                </div>
                <div className="absolute w-full h-full top-0 left-0 z-[5] bg-black/40" />
            </section>
            <section className="py-12 flex flex-col justify-center items-center">
                <div className="flex items-start gap-12">
                    <Image
                        alt="H"
                        width={36}
                        height={36}
                        className="rounded-full w-9 h-9"
                        src={blogData[slug].bannerImage}
                    />
                    <div className="flex flex-col justify-center items-center">
                        <p className="text-[13px] dark:text-white font-medium tracking-wide">{blogData[slug].author}</p>
                        <p className="text-[13px] tracking-wide text-[#14212E9E] dark:text-textPrimary">
                            {blogData[slug].authorDescription}
                        </p>
                        <p className="text-[15px] text-primary tracking-wide mt-5 dark:text-textPrimary">{blogData[slug].date}</p>
                    </div>
                </div>
            </section>
            <section>
                <div className="flex justify-center items-center mt-12 gap-8">
                    <button onClick={() => setLanguage("en")} className={`${language === "en" ? "bg-primary hover:opacity-70 duration-300 dark:bg-primary2 text-white" : "border-2 text-textPrimary border-primary dark:border-textPrimary"}  px-4 py-2  skew-x-6`}>English</button>
                    <button onClick={() => setLanguage("es")} className={`${language === "es" ? "bg-primary hover:opacity-70 duration-300 dark:bg-primary2 text-white" : "border-2 text-textPrimary border-primary dark:border-textPrimary"}  px-4 py-2   -skew-x-6`}>Spanish</button>
                </div>
            </section>
            <section className="flex flex-col justify-center items-center py-12 gap-32">
                {blogData[slug]?.content || "No Blog Found"}
            </section>
            <section className="flex flex-col justify-start items-start gap-5 w-full">
                <h3 className="text-secondary text-[28px] tracking-wide font-medium">Related Experiences</h3>
                <div className='mb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-8 w-full'>
                    {Object.keys(blogData).map((key, index) => {
                        if (key === slug) return null
                        return <BlogCardSuggestion key={key} blog={blogData[key]} />
                    })}
                </div>
            </section>
        </main>

    );
}
