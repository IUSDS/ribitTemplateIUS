import DynamicBlogPage from '@/components/blogs/DynamicBlogPage'
import { blogsDataEnglish } from '@/utils/data/blogs/blogsData';
import React from 'react'


export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = blogsDataEnglish[slug];

    return {
        title: blog?.SeoTitle || "Blog",
        description: blog?.SeoDescription || "Read our latest blog",
    };
}

/**
 * BlogPostPage component.
 * Renders a dynamic blog post based on the slug.
 * Generates metadata for SEO.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.params - Route parameters.
 * @param {string} props.params.slug - The slug of the blog post.
 */
const page = async ({ params }) => {
    const { slug } = await params
    return (
        <DynamicBlogPage slug={slug} />
    )
}

export default page
