"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { dict, type DictKey, type Lang } from "@/lib/i18n";
import {
  getLang,
  getServerLang,
  setLang,
  subscribeLang,
} from "@/lib/lang-store";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: (key: DictKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** French-first; EN toggled via the Kokonut pill and persisted. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getLang, getServerLang);

  const set = useCallback((next: Lang) => setLang(next), []);
  const toggle = useCallback(() => setLang(lang === "fr" ? "en" : "fr"), [lang]);
  const t = useCallback((key: DictKey) => dict[lang][key], [lang]);

  const value = useMemo(
    () => ({ lang, setLang: set, toggle, t }),
    [lang, set, toggle, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
