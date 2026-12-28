import type { Metadata } from "next";
import { services } from "@/data/resolve";
export const metadata: Metadata = { title: "Services", alternates: { canonical: "/services" } };
export default function ServicesPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Advisory &amp; Testimony</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Our Services</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        {services.map((s) => (
          <div key={s.num} className="border border-line p-8 bg-white grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-1 text-2xl font-black text-brand">{s.num}</div>
            <div className="lg:col-span-7 space-y-2"><h2 className="text-2xl font-black text-charcoal">{s.title}</h2><p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p></div>
            <div className="lg:col-span-4 bg-mist p-5 border-s-2 border-brand text-xs text-slate-700 leading-relaxed">{s.example}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
