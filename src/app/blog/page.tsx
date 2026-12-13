import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { format } from "date-fns";
import { getAllPostsMeta } from "@/lib/blog";

export const metadata = { title: "Naseer's Blog" };

export default function BlogIndexPage() {
  return (
    <>
      <header className="journal-heading">
        <Link href="/"><ArrowLeft size={18} /> Home</Link>
        <h1>Naseer's <b>Blog<svg viewBox="0 0 250 24" aria-hidden="true">
          <path d="M2 17Q112 -8 248 7Q128 5 4 23Z" />
        </svg></b></h1>
        <p>If your eyes sparkle when you talk about the technical details of a problem, or if you spend five hours building a tool to save ten minutes, you’ll feel right at home here.</p>
      </header>
      {getAllPostsMeta().map(post => (
        <article key={post.slug} className="story">
          {post.cover && (
            <div className="story-cover">
              <Image src={post.cover} alt="" fill sizes="(max-width: 760px) 90vw, 550px" />
            </div>
          )}
          <div>
            <time dateTime={post.date} className="role">{format(new Date(post.date), "MMM dd, yyyy")}</time>
            <h2><Link href={`/blog/${post.slug}`}>{post.title}<ArrowUpRight aria-hidden="true" /></Link></h2>
            {post.description && <p>{post.description}</p>}
            {post.tags?.length ? <ul>{post.tags.map(tag => <li key={tag}>{tag}</li>)}</ul> : null}
          </div>
        </article>
      ))}
    </>
  );
}
