import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs } from "@/data/resolve";

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) return { title: "Not Found" };
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blogs/${post.slug}` } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) notFound();
  return (
    <article className="bg-white">
      <section className="bg-charcoal text-white py-16 border-b-4 border-accent">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/blogs" className="text-xs font-bold text-accent uppercase">← Back to Blogs</Link>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-5">{post.tag} · {post.publishedAt}</div>
          <h1 className="text-3xl sm:text-4xl font-black mt-2">{post.title}</h1>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-5">
        {post.body.map((p, i) => <p key={i} className="text-slate-700 leading-relaxed text-base">{p}</p>)}
      </section>
    </article>
  );
}
