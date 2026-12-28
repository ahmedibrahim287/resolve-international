"use client";
import { useState } from "react";

export function ContactForm() {
  const [category, setCategory] = useState("General Inquiry");
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category,
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        company: fd.get("company"),
        message: fd.get("message"),
      }),
    });
    if (res.ok) {
      form.reset();
      setStatus("Request received! Our team will respond shortly.");
    } else {
      setStatus("Could not send request. Please try again.");
    }
  }

  return (
    <div className="border border-line p-8 bg-white">
      <div className="flex flex-wrap gap-2 mb-6">
        {["General Inquiry", "Speaking Request", "Collaboration"].map((tab) => (
          <button
            type="button"
            key={tab}
            onClick={() => setCategory(tab)}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider ${
              category === tab ? "bg-charcoal text-white" : "border border-line text-charcoal hover:border-charcoal"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input name="name" required type="text" placeholder="Full Name" className="px-4 py-3 border border-line text-sm focus:outline-none focus:border-accent" />
          <input name="email" required type="email" placeholder="Work Email" className="px-4 py-3 border border-line text-sm focus:outline-none focus:border-accent" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <input name="phone" type="tel" placeholder="Phone Number" className="px-4 py-3 border border-line text-sm focus:outline-none focus:border-accent" />
          <input name="company" type="text" placeholder="Company / Law Firm" className="px-4 py-3 border border-line text-sm focus:outline-none focus:border-accent" />
        </div>
        <textarea name="message" required rows={4} placeholder="Project sector, jurisdiction, or request details..." className="w-full px-4 py-3 border border-line text-sm focus:outline-none focus:border-accent" />
        <button type="submit" className="px-8 py-3.5 bg-accent hover:bg-accentDark text-white text-xs font-bold uppercase tracking-[0.16em]">Submit {category}</button>
        {status && <p className="text-xs font-semibold text-charcoal pt-1">{status}</p>}
      </form>
    </div>
  );
}
