import type { Metadata } from "next";
import { brandConfig } from "@/data/resolve";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact Us", alternates: { canonical: "/contact" } };
export default function ContactPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Global Offices</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Contact Resolve International</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7"><ContactForm /></div>
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-darkbar text-white p-7 space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-brand">Key Contact</div>
            <div className="text-sm font-semibold">{brandConfig.email}</div>
            <div className="text-sm text-slate-300">{brandConfig.phone}</div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            {brandConfig.offices.map((o) => (
              <div key={o.country} className="border border-line p-4">
                <div className="font-black uppercase text-charcoal mb-1">{o.country}</div>
                <p className="text-slate-600">{o.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
