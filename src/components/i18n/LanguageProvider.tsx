"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "ar" | "en";

interface LanguageContextValue {
  lang: Language;
  isRTL: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = "silverstar_lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  isRTL: true,
  setLang: () => {},
  toggleLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ar") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  return (
    <LanguageContext.Provider
      value={{ lang, isRTL: lang === "ar", setLang, toggleLang }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
