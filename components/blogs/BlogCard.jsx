import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

/**
 * BlogCard component.
 * Displays a summary of a blog post including image, heading, and date.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.blog - Blog data object.
 * @param {string} props.blog.slug - Blog slug for routing.
 * @param {string} props.blog.coverImage - URL of the cover image.
 * @param {string} props.blog.heading - Blog title.
 * @param {string} props.blog.date - Publication date.
 */
const BlogCard = ({ blog }) => {
    return (
        <Link href={`/blogs/${blog.slug}`} className="w-full">
            <div className='w-full'>
                <Image style={{ objectFit: "cover", objectPosition: "center" }} alt='h' src={blog.coverImage} width={500} height={230} className="mb-3 max-h-[225px] w-full rounded-[4px] border-[2px] border-[#A6A6A6CC]" />
                <h4 className='mb-2 text-center md:text-start text-primary2 text-[15px]'>{blog.heading}</h4>
                <p className='text-[15px] text-[#7474B166] text-center md:text-start'>{blog.date}</p>
            </div>
        </Link>

    )
}

export default BlogCard
