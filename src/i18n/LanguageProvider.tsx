"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { LANGUAGES, names, ui, translateDuration, type Lang, type UiKey } from "./translations";

const STORAGE_KEY = "lang";

interface LangContext {
  lang: Lang;
  locale: string;
  setLang: (l: Lang) => void;
  /** Translate a UI key, replacing {placeholders}. */
  t: (key: UiKey, vars?: Record<string, string | number>) => string;
  /** Translated name of a pooja/category (by slug) or festival (by English name); falls back to the given English text. */
  tn: (id: string, fallback: string) => string;
  /** Translated pooja duration, e.g. "1.5 – 2 hours". */
  td: (duration: string) => string;
}

const Ctx = createContext<LangContext | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && LANGUAGES.some((l) => l.code === saved)) setLangState(saved);
    } catch {
      /* storage unavailable — stay on English */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: UiKey, vars?: Record<string, string | number>) => {
      let s: string = ui[key][lang] ?? ui[key].en;
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
      return s;
    },
    [lang]
  );

  const tn = useCallback((id: string, fallback: string) => (lang === "en" ? fallback : names[id]?.[lang] ?? fallback), [lang]);

  const td = useCallback((duration: string) => translateDuration(duration, lang), [lang]);

  const locale = LANGUAGES.find((l) => l.code === lang)!.locale;

  return <Ctx.Provider value={{ lang, locale, setLang, t, tn, td }}>{children}</Ctx.Provider>;
}

export function useLang(): LangContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/** Translated UI text — usable inside server components. */
export function T({ k, vars }: { k: UiKey; vars?: Record<string, string | number> }) {
  return <>{useLang().t(k, vars)}</>;
}

/** Translated pooja duration — usable inside server components. */
export function TDuration({ value }: { value: string }) {
  return <>{useLang().td(value)}</>;
}

/** Translated pooja / category / festival name — usable inside server components. */
export function TName({ id, fallback }: { id: string; fallback: string }) {
  return <>{useLang().tn(id, fallback)}</>;
}
