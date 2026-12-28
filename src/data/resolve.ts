export const brandConfig = {
  name: "RESOLVE International",
  shortName: "RESOLVE",
  tagline: "We Digest. We Analyze. We Resolve.",
  subtitle: "Experts in Construction Claims & Disputes",
  description:
    "RESOLVE International is an independent consulting firm specializing in construction claims, quantum & delay expert witness services, and international arbitration across Dubai, Doha, Cairo, and London.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://resolve-intl.com",
  email: "Saad.hegazy@resolve-intl.com",
  phone: "+974 7020 4096",
  panels: ["LCIA", "DIAC", "QICCA", "CRCICA", "ICC", "SCCA", "RICS", "Ciarb", "MAE", "ICSID"],
  offices: [
    { country: "United Arab Emirates", city: "Dubai", address: "Unit 101, Building A2, IFZA, Dubai" },
    { country: "Qatar", city: "Doha", address: "2nd Floor, Regus Business Centre, D Ring, Doha" },
    { country: "Egypt", city: "Cairo", address: "Office B-515, Fifth floor, Block 4B, Hyde Park Business District, 5th Settlement, New Cairo" },
    { country: "United Kingdom", city: "London", address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ" },
  ],
};

export const sectors = [
  { num: "01", slug: "buildings", name: "Buildings", items: "Mixed Use · Commercial · Education · Government · Healthcare · Hotels · Residential", project: "Landmark Mixed-Use High-Rise Tower Claim (GCC Mock)" },
  { num: "02", slug: "infrastructure", name: "Infrastructure", items: "Airports · Roads · Rail · Bridges · Tunnels · Utilities · Maritime", project: "International Airport Terminal Expansion Dispute (Mock)" },
  { num: "03", slug: "industrial", name: "Industrial", items: "Factories · Manufacturing · Warehousing · Distribution · Pharmaceuticals · Laboratories", project: "Automated Manufacturing Plant Delay Assessment (Mock)" },
  { num: "04", slug: "power-energy", name: "Power & Energy", items: "Distribution · Coal · Gas · Nuclear · Renewables · Hydroelectric · IWPPs", project: "Utility-Scale Renewable Energy EPC Arbitration (Mock)" },
  { num: "05", slug: "oil-gas", name: "Oil & Gas", items: "Upstream · Midstream · Downstream · Refining · LNG · Petrochemicals · Pipelines", project: "Offshore Pipeline & LNG Terminal Quantum Claim (Mock)" },
];

export const services = [
  { num: "01", title: "Arbitration Services", desc: "Strategic representation support, submissions drafting, and panel appointments under LCIA, DIAC, QICCA, CRCICA, ICC, SCCA, RICS, Ciarb, MAE, and ICSID.", example: "Supported counsel in a $120M GCC metro infrastructure arbitration (Mock)." },
  { num: "02", title: "Expert Witness (Quantum & Delay)", desc: "Independent, testified delay, quantum, project management, and technical experts delivering forensic reports that withstand cross-examination.", example: "Joint statement & testimony on 18-month refinery delay claim (Mock)." },
  { num: "03", title: "Dispute Avoidance & Resolution", desc: "Negotiation, amicable settlement, mediation, adjudication, DAB representation, and expert determination tailored to project continuity.", example: "Mediated close-out saving 14 months of formal arbitration costs (Mock)." },
  { num: "04", title: "Claims Analysis", desc: "Forensic identification, entitlement mapping, critical path modeling, and substantiation of EOT, prolongation, and disruption claims.", example: "Prepared EOT & disruption claim dossier for international airport package (Mock)." },
  { num: "05", title: "Contract & Risk Advisory", desc: "Commercial and contractual strategy from tender and mobilization through variation administration, final account settlement, and payment recovery.", example: "Pre-dispute risk audit on multi-billion FIDIC Yellow Book portfolio (Mock)." },
];

export const teamMembers = [
  {
    name: "Saad Hegazy",
    role: "Partner",
    creds: "BSc, MSc, LLM, FCIArb, MRICS, MAE",
    initials: "SH",
    bio: "20+ years experience across airports, metros, utilities, oil & gas, and high-rise buildings. Arbitrator, CEDR accredited mediator, and testified delay & quantum expert. Teaches arbitration at Ciarb, QICCA, OAC & SCCA in English and Arabic.",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Quantum Lead (Placeholder)",
    role: "Senior Director",
    creds: "MRICS · Certified Cost Professional",
    initials: "02",
    bio: "Replace with your real Quantum Expert Director bio, recognitions, speaking engagements, and LinkedIn profile URL.",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Forensic Delay Lead (Placeholder)",
    role: "Technical Director",
    creds: "PMP · Planning & Delay Expert",
    initials: "03",
    bio: "Replace with your real Delay Specialist bio, project portfolio, and LinkedIn profile URL.",
    linkedin: "https://www.linkedin.com/",
  },
];

export const blogs = [
  {
    slug: "expert-evidence-gcc-construction-arbitration",
    cat: "gar",
    tag: "GAR / LexisNexis",
    publishedAt: "2026-01-20",
    title: "Expert Evidence in GCC Construction Arbitration",
    excerpt: "Aligning technical delay & quantum experts with tribunal expectations across MENA seats.",
    body: [
      "Complex construction disputes increasingly hinge on how clearly independent experts present critical path delays and quantum causation to arbitral tribunals.",
      "Replace this mock article in src/data/resolve.ts with your full white paper, GAR feature, or LexisNexis contribution.",
    ],
  },
  {
    slug: "concurrent-delay-common-law-vs-civil-code",
    cat: "delay",
    tag: "Delay & Quantum",
    publishedAt: "2026-02-05",
    title: "Concurrent Delay: Common Law vs. Civil Code Approaches",
    excerpt: "Comparative analysis of causation standards and contractual notice windows across Gulf jurisdictions.",
    body: [
      "Understanding how concurrent delay interacts with good-faith doctrines and liquidated damages provisions under GCC civil codes is essential for both employers and contractors.",
      "Replace this placeholder post with your full legal and technical analysis.",
    ],
  },
  {
    slug: "managing-variations-before-claims",
    cat: "contracts",
    tag: "FIDIC & Contracts",
    publishedAt: "2026-02-18",
    title: "Managing Variations Before They Escalate Into Claims",
    excerpt: "Documentation controls that protect entitlement while maintaining collaborative project delivery.",
    body: [
      "Early commercial discipline around variation instructions, baseline schedules, and contemporaneous records dramatically reduces end-of-project arbitration exposure.",
      "Replace this placeholder post with your full article.",
    ],
  },
];

export const events = [
  { id: "e1", date: "2026", isoDate: "2026-03-24", location: "Paris / Regional", title: "Paris Arbitration Week — Panel Recap (Mock)", desc: "Key takeaways on cross-border expert witness standards and mega-project disputes." },
  { id: "e2", date: "2025 / 2026", isoDate: "2025-03-04", location: "Riyadh, KSA", title: "Riyadh Arbitration Week — Speaking Engagement", desc: "Insights on delay, quantum, and institutional innovation across infrastructure projects." },
  { id: "e3", date: "2026", isoDate: "2026-11-10", location: "Dubai, UAE", title: "Dubai Arbitration Week — Expert Lens Session", desc: "Through the Expert Lens: Delay, Quantum and Technical Evidence in GCC Construction Arbitration." },
];

export const caseHighlights = [
  { code: "CASE 01 · INFRASTRUCTURE", title: "Mega Airport Terminal Extension (Mock)", challenge: "Complex multi-party interface delays exceeding 22 months across MEP & civil packages.", outcome: "Independent forensic schedule adopted; commercial settlement achieved prior to final award." },
  { code: "CASE 02 · OIL & GAS", title: "Offshore LNG & Pipeline Facility (Mock)", challenge: "Quantum dispute involving disruption, escalation, and variation valuation under tight timelines.", outcome: "Streamlined expert matrix reduced contested issues by 65% ahead of hearing." },
];
