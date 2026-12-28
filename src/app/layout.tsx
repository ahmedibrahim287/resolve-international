import type { Metadata, Viewport } from "next";
import { Exo, Cairo } from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/data/resolve";
import { LangProvider } from "@/components/LangProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Exo({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

export const viewport: Viewport = { themeColor: "#111111", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.url),
  title: { default: `${brandConfig.name} | ${brandConfig.subtitle}`, template: `%s | ${brandConfig.name}` },
  description: brandConfig.description,
  openGraph: {
    type: "website",
    url: brandConfig.url,
    siteName: brandConfig.name,
    title: `${brandConfig.name} | ${brandConfig.tagline}`,
    description: brandConfig.description,
  },
  twitter: { card: "summary_large_image", title: brandConfig.name, description: brandConfig.description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brandConfig.name,
    url: brandConfig.url,
    email: brandConfig.email,
    telephone: brandConfig.phone,
    slogan: brandConfig.tagline,
    description: brandConfig.description,
    address: brandConfig.offices.map((o) => ({
      "@type": "PostalAddress",
      addressLocality: o.city,
      addressCountry: o.country,
      streetAddress: o.address,
    })),
  };

  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${cairo.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <LangProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
