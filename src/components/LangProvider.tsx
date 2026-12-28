"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "ar";
const Ctx = createContext<{ lang: Lang; toggle: () => void }>({ lang: "en", toggle: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  return <Ctx.Provider value={{ lang, toggle: () => setLang((p) => (p === "en" ? "ar" : "en")) }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
