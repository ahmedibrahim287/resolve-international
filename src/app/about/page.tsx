import type { Metadata } from "next";
export const metadata: Metadata = { title: "About Us", alternates: { canonical: "/about" } };
export default function AboutPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Company Overview</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">About Resolve International</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-3 gap-6">
        <div className="bg-white border border-line border-t-4 border-t-brand p-8 shadow-sm">
          <div className="text-xs font-extrabold text-brand uppercase tracking-widest mb-3">Mission</div>
          <p className="text-sm text-bodytxt leading-relaxed">Gaining an in-depth understanding of each commission and resolving complex construction issues swiftly and rigorously.</p>
        </div>
        <div className="bg-white border border-line border-t-4 border-t-darkbar p-8 shadow-sm">
          <div className="text-xs font-extrabold text-heading uppercase tracking-widest mb-3">Vision</div>
          <p className="text-sm text-bodytxt leading-relaxed">To stand as the premier recognized international consultancy for construction claims and dispute resolution.</p>
        </div>
        <div className="bg-white border border-line border-t-4 border-t-brand p-8 shadow-sm">
          <div className="text-xs font-extrabold text-brand uppercase tracking-widest mb-3">Values</div>
          <p className="text-sm text-bodytxt leading-relaxed">Independence, mutual trust, technical mastery, commercial clarity, and uncompromising integrity.</p>
        </div>
      </section>
    </div>
  );
}
