import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { brandConfig } from "@/data/resolve";

export const metadata: Metadata = {
  title: `${brandConfig.name} | ${brandConfig.subtitle}`,
  description: brandConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
