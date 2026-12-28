"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "./LangProvider";
import { SectorAccordion } from "./SectorAccordion";

export function HomeClient() {
  const { lang } = useLang();

  return (
    <div className="relative bg-pagebg text-heading">
      {/* Full-Viewport Cinematic Hero */}
      <section className="sticky top-16 md:top-20 z-0 min-h-[calc(100vh-80px)] flex flex-col justify-between overflow-hidden bg-darkbar">
        <Image
          src="/images/hero-skyline.jpg"
          alt="Modern Skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-darkbar/70 via-darkbar/45 to-darkbar/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-darkbar/70 via-transparent to-darkbar/35" />

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-12 my-auto">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-white/5 border border-brand/40 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                {lang === "ar"
                  ? "مطالبات ومنازعات التشييد والتحكيم الدولي"
                  : "Global Construction Claims & Arbitration"}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[74px] font-extrabold tracking-tight leading-[1.02] text-white">
              {lang === "ar" ? (
                <>
                  ندرس.<br />نحلّل.<br /><span className="text-brand">ونحسم النزاع.</span>
                </>
              ) : (
                <>
                  We Digest.<br />We Analyze.<br /><span className="text-brand">We Resolve.</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-light">
              {lang === "ar"
                ? "استشارات هندسية متخصصة تدعم المقاولين وأصحاب العمل ومكاتب المحاماة في أعقد منازعات التشييد عبر دبي والدوحة والقاهرة ولندن."
                : "Engineering-led consultancy advising contractors, employers, and counsel on complex construction disputes across Dubai, Doha, Cairo, and London."}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/services"
                className="px-8 py-4 bg-brand hover:bg-brandDark text-darkbar text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition shadow-xl"
              >
                <span>{lang === "ar" ? "استكشف خدماتنا" : "Explore Services"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border border-white/35 hover:border-brand hover:text-brand text-white text-xs font-bold uppercase tracking-[0.16em] transition"
              >
                {lang === "ar" ? "تواصل معنا" : "Contact Us"}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Anchor Strip */}
        <div className="relative border-t border-white/10 bg-darkbar/60 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <a href="#story-section" className="py-5 px-4 flex items-center justify-between hover:bg-white/5 transition group">
              <div>
                <div className="text-[10px] font-bold text-brand tracking-widest">01</div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mt-0.5">Global Mandate</div>
              </div>
              <ArrowDownRight className="w-4 h-4 text-slate-500 group-hover:text-brand transition" />
            </a>
            <a href="#bento-services" className="py-5 px-4 flex items-center justify-between hover:bg-white/5 transition group">
              <div>
                <div className="text-[10px] font-bold text-brand tracking-widest">02</div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mt-0.5">Core Expertise</div>
              </div>
              <ArrowDownRight className="w-4 h-4 text-slate-500 group-hover:text-brand transition" />
            </a>
            <a href="#sectors-accordion" className="py-5 px-4 flex items-center justify-between hover:bg-white/5 transition group">
              <div>
                <div className="text-[10px] font-bold text-brand tracking-widest">03</div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mt-0.5">5 Mega Sectors</div>
              </div>
              <ArrowDownRight className="w-4 h-4 text-slate-500 group-hover:text-brand transition" />
            </a>
            <Link href="/case-highlights" className="py-5 px-4 flex items-center justify-between hover:bg-white/5 transition group text-start">
              <div>
                <div className="text-[10px] font-bold text-brand tracking-widest">04</div>
                <div className="text-xs font-semibold text-white uppercase tracking-wider mt-0.5">Case Highlights</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-brand transition" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sliding Content Sheet Scrolling Over Sticky Hero */}
      <div className="relative z-10 bg-pagebg shadow-[0_-24px_60px_rgba(0,0,0,0.4)]">

      {/* Story Section */}
      <section id="story-section" className="relative z-10 py-20 md:py-24 bg-white text-heading border-b border-line"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-brand">Global Construction Advisory</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-heading leading-tight">
              Built on Engineering Depth. <span className="text-brand">Proven in Arbitration.</span>
            </h2>
            <p className="text-bodytxt leading-relaxed text-base">
              Like every landmark tower, a winning dispute strategy depends on structural integrity at every floor. We translate dense construction records, critical path schedules, and quantum ledgers into clear, tribunal-ready findings.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="bg-pagebg border border-line p-5">
                <div className="text-3xl font-black text-brand">4</div>
                <div className="text-[10px] uppercase tracking-widest text-muted mt-1">Global Hubs</div>
              </div>
              <div className="bg-pagebg border border-line p-5">
                <div className="text-3xl font-black text-heading">5</div>
                <div className="text-[10px] uppercase tracking-widest text-muted mt-1">Sectors</div>
              </div>
              <div className="bg-pagebg border border-line p-5">
                <div className="text-3xl font-black text-heading">20+</div>
                <div className="text-[10px] uppercase tracking-widest text-muted mt-1">Years Lead</div>
              </div>
              <div className="bg-pagebg border border-line p-5">
                <div className="text-3xl font-black text-brand">10</div>
                <div className="text-[10px] uppercase tracking-widest text-muted mt-1">Panels</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-footerbg/70 backdrop-blur-md border border-white/15 p-3 shadow-2xl">
              <div className="relative w-full h-80 overflow-hidden">
                <Image src="/images/energy-complex.jpg" alt="Mega Energy & Infrastructure Complex" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand">Cross-Border Coverage</div>
                  <div className="text-sm font-bold text-white mt-0.5">Dubai · Doha · Cairo · London</div>
                </div>
                <Link href="/about" className="px-4 py-2 bg-brand text-darkbar text-xs font-extrabold uppercase tracking-wider hover:bg-brandDark transition">About Us</Link>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Modern Asymmetric Bento Grid Services */}
      <section id="bento-services" className="relative z-10 py-24 bg-pagebg text-heading border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-brandDark">Capabilities</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-heading mt-2">Core Services Matrix</h2>
            </div>
            <Link href="/services" className="text-xs font-bold uppercase tracking-widest text-heading hover:text-brandDark inline-flex items-center gap-1.5">
              <span>Full Breakdown</span><ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-12 gap-5">
            <div className="md:col-span-7 bg-darkbar text-white p-9 border border-white/10 hover:border-brand transition flex flex-col justify-between gap-8">
              <div>
                <div className="text-xs font-bold text-brand tracking-widest mb-3">01 / FLAGSHIP PRACTICE</div>
                <h3 className="text-2xl sm:text-3xl font-extrabold">Arbitration Services</h3>
                <p className="text-slate-300 mt-3 text-sm leading-relaxed max-w-xl">
                  Strategic case framing, submissions support, and panel appointments under LCIA, DIAC, QICCA, CRCICA, ICC, SCCA, RICS, Ciarb, MAE, and ICSID rules.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs text-brand font-semibold">Mock Case: $120M Metro Infrastructure Arbitration</span>
                <Link href="/services" className="text-xs font-bold uppercase text-white hover:text-brand">Explore →</Link>
              </div>
            </div>

            <div className="md:col-span-5 bg-brand text-darkbar p-9 border border-brand flex flex-col justify-between gap-8">
              <div>
                <div className="text-xs font-extrabold tracking-widest mb-3 opacity-80">02 / TESTIFIED</div>
                <h3 className="text-2xl sm:text-3xl font-extrabold">Expert Witness (Quantum &amp; Delay)</h3>
                <p className="mt-3 text-sm leading-relaxed font-medium">
                  Independent delay, quantum, project management, and technical experts delivering tribunal-ready forensic reports.
                </p>
              </div>
              <Link href="/services" className="self-start px-5 py-2.5 bg-darkbar text-white text-xs font-bold uppercase tracking-wider hover:opacity-90 transition">
                Read More
              </Link>
            </div>

            <div className="md:col-span-4 bg-white border border-line hover:border-brand transition p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="text-xs font-bold text-brand tracking-widest mb-2">03</div>
                <h3 className="text-xl font-bold text-heading">Dispute Avoidance &amp; Resolution</h3>
                <p className="text-sm text-bodytxt mt-2 leading-relaxed">Mediation, adjudication, DAB support, and amicable settlement before escalation.</p>
              </div>
              <Link href="/services" className="self-start text-xs font-bold uppercase text-brandDark hover:text-darkbar">Details →</Link>
            </div>

            <div className="md:col-span-4 bg-white border border-line hover:border-brand transition p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="text-xs font-bold text-brand tracking-widest mb-2">04</div>
                <h3 className="text-xl font-bold text-heading">Claims Analysis</h3>
                <p className="text-sm text-bodytxt mt-2 leading-relaxed">Forensic critical path, EOT, disruption, and prolongation substantiation.</p>
              </div>
              <Link href="/services" className="self-start text-xs font-bold uppercase text-brandDark hover:text-darkbar">Details →</Link>
            </div>

            <div className="md:col-span-4 bg-white border border-line hover:border-brand transition p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="text-xs font-bold text-brand tracking-widest mb-2">05</div>
                <h3 className="text-xl font-bold text-heading">Contract &amp; Risk Advisory</h3>
                <p className="text-sm text-bodytxt mt-2 leading-relaxed">Lifecycle commercial strategy from tender through final account settlement.</p>
              </div>
              <Link href="/services" className="self-start text-xs font-bold uppercase text-brandDark hover:text-darkbar">Details →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Expanding Horizontal Accordion Sectors */}
      <section id="sectors-accordion" className="relative z-10 py-20 bg-pagebg text-heading border-t border-line"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-brand">Global Footprint</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-heading mt-2">Industries We Serve</h2>
          </div>
          <span className="text-xs text-slate-400">Click a sector to expand</span>
        </div>
        <SectorAccordion />
        </div>
      </section>

      {/* Leadership & Clients Band */}
      <section className="relative z-10 bg-white text-heading py-24 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center bg-pagebg border border-line p-8 md:p-12">
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-48 h-48 bg-darkbar border-b-4 border-brand flex flex-col items-center justify-center text-white shadow-xl">
                <span className="text-5xl font-black text-brand">SH</span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-slate-400 mt-2">Portrait Slot</span>
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brandDark">Partner Spotlight · Who’s Who Legal Recognized</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-heading">Saad Hegazy</h2>
              <div className="text-xs font-bold uppercase tracking-widest text-muted">BSc, MSc, LLM, FCIArb, MRICS, MAE</div>
              <p className="text-sm sm:text-base text-bodytxt leading-relaxed">
                Over 20 years advising on airports, metros, utilities, oil &amp; gas, and high-rise developments. Arbitrator, CEDR accredited mediator, testified delay &amp; quantum expert teaching arbitration at Ciarb, QICCA, OAC, and SCCA in English and Arabic.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/team" className="px-6 py-3 bg-darkbar hover:bg-brand hover:text-darkbar text-white text-xs font-bold uppercase tracking-widest transition">Meet Full Team</Link>
                <Link href="/case-highlights" className="px-6 py-3 border border-heading text-heading hover:border-brand hover:text-brandDark text-xs font-bold uppercase tracking-widest transition">View Case Highlights</Link>
              </div>
            </div>
          </div>

          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brandDark">Market Trust</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-heading mt-2">Clients &amp; Testimonials</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-pagebg p-8 border-t-4 border-brand">
                <p className="text-sm text-bodytxt italic leading-relaxed">“Saad is a great expert who takes initiative. He is very active and has a solid reputation in the market.”</p>
                <div className="mt-5 text-xs font-bold uppercase tracking-widest text-heading">Who’s Who Legal (resolve-intl.com)</div>
              </div>
              <div className="bg-pagebg p-8 border-t-4 border-darkbar">
                <p className="text-sm text-bodytxt italic leading-relaxed">“[Mock Testimonial] Resolve delivered crystal-clear forensic delay schedules that withstood rigorous cross-examination.”</p>
                <div className="mt-5 text-xs font-bold uppercase tracking-widest text-heading">International Law Firm Partner</div>
              </div>
              <div className="bg-pagebg p-8 border-t-4 border-darkbar">
                <p className="text-sm text-bodytxt italic leading-relaxed">“[Mock Testimonial] Practical, commercially grounded claims advice that closed a major infrastructure final account.”</p>
                <div className="mt-5 text-xs font-bold uppercase tracking-widest text-heading">Tier-1 Regional Contractor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Dark CTA */}
      <section className="relative z-10 py-20 bg-darkbar text-white border-t border-brand/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Start a Conversation</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">Need Independent Clarity on Your Next Dispute?</h2>
          </div>
          <Link href="/contact" className="shrink-0 px-8 py-4 bg-brand hover:bg-brandDark text-darkbar text-xs font-extrabold uppercase tracking-[0.16em] transition">
            Contact Our Partners
          </Link>
        </div>
      </section>
      </div>
    </div>
  );
}
