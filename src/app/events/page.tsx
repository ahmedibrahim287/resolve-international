import type { Metadata } from "next";
import { events } from "@/data/resolve";
export const metadata: Metadata = { title: "News & Events", alternates: { canonical: "/events" } };
export default function EventsPage() {
  return (
    <div className="bg-pagebg text-heading min-h-[70vh]">
      <section className="bg-darkbar text-white py-16 border-b-4 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Speaking &amp; Media</div>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">News &amp; Events</h1>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-5">
        {events.map((ev) => (
          <div key={ev.id} className="border border-line p-7 bg-white">
            <div className="text-xs font-bold uppercase tracking-widest text-brand">{ev.date} · {ev.location}</div>
            <h2 className="text-xl font-black text-charcoal mt-1">{ev.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{ev.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
