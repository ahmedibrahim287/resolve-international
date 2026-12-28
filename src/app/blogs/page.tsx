import type { Metadata } from "next";
import Link from "next/link";
import { blogs } from "@/data/resolve";
export const metadata: Metadata = { title: "Blogs & White Papers", alternates: { canonical: "/blogs" } };
export default function BlogsPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Publications</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Insights &amp; White Papers</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-6">
        {blogs.map((b) => (
          <article key={b.slug} className="border border-line bg-white p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-brand">{b.tag}</div>
              <h2 className="text-lg font-black text-charcoal mt-2">{b.title}</h2>
              <p className="text-sm text-slate-600 mt-2">{b.excerpt}</p>
            </div>
            <Link href={`/blogs/${b.slug}`} className="text-xs font-bold uppercase text-charcoal hover:text-brand">Read Article →</Link>
          </article>
        ))}
      </section>
    </div>
  );
}
