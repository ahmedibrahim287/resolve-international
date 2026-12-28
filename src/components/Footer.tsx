import Link from "next/link";
import { brandConfig } from "@/data/resolve";

export function Footer() {
  return (
    <footer className="relative z-20 bg-footerbg text-muted border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <img src="https://resolve-intl.com/wp-content/uploads/2022/02/Color-logo-no-background.svg" alt="RESOLVE International" className="h-8 w-auto object-contain" />
        <div className="flex flex-wrap justify-center gap-5 text-xs">
          <Link href="/about" className="hover:text-white transition">About</Link>
          <Link href="/team" className="hover:text-white transition">Team</Link>
          <Link href="/services" className="hover:text-white transition">Services</Link>
          <Link href="/industries" className="hover:text-white transition">Industries</Link>
          <Link href="/case-highlights" className="hover:text-white transition">Cases</Link>
          <Link href="/blogs" className="hover:text-white transition">Insights</Link>
          <Link href="/events" className="hover:text-white transition">Events</Link>
          <Link href="/contact" className="hover:text-white transition">Contact</Link>
        </div>
        <div className="text-xs">© {new Date().getFullYear()} {brandConfig.name}</div>
      </div>
    </footer>
  );
}
