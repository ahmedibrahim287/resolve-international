import type { Metadata } from "next";
import { teamMembers } from "@/data/resolve";
export const metadata: Metadata = { title: "Our Team", alternates: { canonical: "/team" } };
export default function TeamPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Leadership</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">Our Team</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-8">
        {teamMembers.map((m) => (
          <div key={m.name} className="border border-line bg-white flex flex-col">
            <div className="h-56 bg-darkbar flex items-center justify-center text-white">
              <div className="w-24 h-24 rounded-full border-2 border-brand flex items-center justify-center text-3xl font-black">{m.initials}</div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-brand">{m.role}</div>
                <h2 className="text-2xl font-black text-charcoal mt-1">{m.name}</h2>
                <div className="text-xs font-semibold text-slate-500 mt-1">{m.creds}</div>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{m.bio}</p>
              </div>
              <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-brand hover:text-charcoal">LinkedIn →</a>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
