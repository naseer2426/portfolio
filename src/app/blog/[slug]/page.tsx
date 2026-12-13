import { notFound } from 'next/navigation';
import { getAllPostSlugs, getPostBySlug } from '@/lib/blog';
import { format } from 'date-fns';
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Contents } from "./contents";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    return getAllPostSlugs().map((slug) => ({ slug }));
}


export async function generateMetadata({ params }: Props) {
    const { slug } = await params
    const post = await getPostBySlug(slug);
    if (!post) return {};
    return {
        title: post.frontmatter.title,
        description: post.frontmatter.description,
        openGraph: {
            title: post.frontmatter.title,
            description: post.frontmatter.description,
            images: post.frontmatter.cover ? [post.frontmatter.cover] : undefined,
        },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params
    const post = await getPostBySlug(slug);
    if (!post) {
        notFound();
    }

    const { content, frontmatter } = post;

    return (
        <article className="post">
            <header>
                <Link href="/blog"><ArrowLeft size={18} /> Blog</Link>
                <h1>{frontmatter.title}</h1>
                <div className="byline">
                    <Link href="/">Naseer Ahmed Khan</Link>
                    <time dateTime={frontmatter.date}>{format(new Date(frontmatter.date), "do MMM yyyy")}</time>
                </div>
            </header>
            <div className="reading-layout">
                <Contents />
                <div className="post-body">{content}</div>
            </div>
        </article>
    );
}
