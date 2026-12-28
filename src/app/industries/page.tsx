import type { Metadata } from "next";
import { sectors } from "@/data/resolve";
export const metadata: Metadata = { title: "Industries & Projects", alternates: { canonical: "/industries" } };
export default function IndustriesPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Global Sectors</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Industries &amp; Projects</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        {sectors.map((s) => (
          <div key={s.num} className="border border-line p-8 bg-white grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-2 text-4xl font-black text-slate-200">{s.num}</div>
            <div className="md:col-span-6"><h2 className="text-2xl font-black text-charcoal">{s.name}</h2><p className="text-sm text-slate-600 mt-2">{s.items}</p></div>
            <div className="md:col-span-4 bg-darkbar text-white p-5 text-xs">{s.project}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
