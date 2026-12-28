"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { useLang } from "./LangProvider";

const links = [
  { href: "/", en: "Home", ar: "الرئيسية" },
  { href: "/about", en: "About", ar: "عن الشركة" },
  { href: "/team", en: "Team", ar: "فريق العمل" },
  { href: "/services", en: "Services", ar: "الخدمات" },
  { href: "/industries", en: "Industries", ar: "القطاعات" },
  { href: "/case-highlights", en: "Cases", ar: "قصص النجاح" },
  { href: "/blogs", en: "Insights", ar: "المقالات" },
  { href: "/events", en: "Events", ar: "الفعاليات" },
];

export function Header() {
  const pathname = usePathname();
  const { lang, toggle } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#111111] border-b border-[#3FBAC2]/25 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="https://resolve-intl.com/wp-content/uploads/2022/02/Color-logo-no-background.svg"
            alt="RESOLVE International"
            className="h-9 md:h-11 w-auto object-contain"
          />
        </Link>

        <nav className="hidden xl:flex items-center gap-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-200">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`hover:text-brand transition ${active ? "text-brand" : ""}`}
              >
                {lang === "ar" ? l.ar : l.en}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggle}
            className="px-3 py-1.5 border border-white/25 hover:border-brand hover:text-brand text-[11px] font-bold text-white flex items-center gap-1.5 transition"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === "ar" ? "English" : "العربية"}</span>
          </button>
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brandDark text-darkbar text-xs font-extrabold uppercase tracking-[0.12em] transition"
          >
            <span>{lang === "ar" ? "تواصل معنا" : "Contact"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => setOpen((p) => !p)}
            className="xl:hidden p-2 text-white hover:bg-white/10"
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-footerbg border-t border-white/10 px-4 py-4 space-y-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:text-brand"
            >
              {lang === "ar" ? l.ar : l.en}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="block text-center mt-2 py-2.5 bg-brand text-darkbar text-xs font-extrabold uppercase tracking-wider"
          >
            {lang === "ar" ? "تواصل معنا" : "Contact"}
          </Link>
        </div>
      )}
    </header>
  );
}
