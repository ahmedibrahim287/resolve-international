import type { Metadata } from "next";
import { caseHighlights } from "@/data/resolve";
export const metadata: Metadata = { title: "Case Highlights", alternates: { canonical: "/case-highlights" } };
export default function CasesPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Track Record (Sample)</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Case Highlights &amp; Success Stories</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-8">
        {caseHighlights.map((c) => (
          <div key={c.code} className="border border-line bg-white p-8 space-y-4">
            <div className="text-xs font-black uppercase tracking-widest text-brand">{c.code}</div>
            <h2 className="text-2xl font-black text-charcoal">{c.title}</h2>
            <p className="text-sm text-slate-600"><strong>Complexity:</strong> {c.challenge}</p>
            <p className="text-sm text-charcoal bg-mist p-4 border-s-2 border-brand"><strong>Outcome:</strong> {c.outcome}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
