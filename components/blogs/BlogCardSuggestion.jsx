import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

/**
 * BlogCardSuggestion component.
 * Displays a blog suggestion with image, heading, subheading, and date.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.blog - Blog data object.
 * @param {string} props.blog.slug - Blog slug.
 * @param {string} props.blog.coverImage - Cover image URL.
 * @param {string} props.blog.heading - Blog title.
 * @param {string} props.blog.subHeading - Blog subtitle.
 * @param {string} props.blog.date - Publication date.
 */
const BlogCardSuggestion = ({ blog }) => {
    return (
        <Link className='w-full' href={`/blogs/${blog.slug}`}>
            <div className='w-full'>
                <Image style={{ objectFit: "cover", objectPosition: "center" }} alt='h' src={blog.coverImage} width={500} height={230} className="mb-3 w-full max-h-[250px] rounded-[8px]" />
                <h4 className='mb-2 text-center md:text-start text-secondary dark:text-textPrimary text-[17px] font-medium tracking-wide'>{blog.heading}</h4>
                <p className='text-[13px] mb-2 text-secondary dark:text-textPrimary tracking-wide font-light text-center md:text-start'>{blog.subHeading}</p>
                <p className='text-[13px] text-[#14212E9E] tracking-wide font-light text-center md:text-start'>{blog.date}</p>
            </div>
        </Link>

    )
}

export default BlogCardSuggestion
