import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import en from "../i18n/en.js";
import fr from "../i18n/fr.js";

gsap.registerPlugin(ScrollTrigger);

const KEY = "lang";
const SUPPORTED = ["en", "fr"];
const UI = { en: en.ui, fr: fr.ui };

/* Saved choice first, then the browser's language list in order, then English */
function detect() {
  try {
    const saved = localStorage.getItem(KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* ignore */
  }
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const p of prefs) {
    const code = p?.slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(code)) return code;
  }
  return "en";
}

const get = (obj, path) => path.reduce((o, k) => (o == null ? o : o[k]), obj);
const fill = (s, vars) =>
  typeof s === "string" && vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`) : s;

const Ctx = createContext({ lang: "en", setLang: () => {}, t: (k) => k, tr: (p, f) => f });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(detect);

  // Only an explicit choice gets saved. A detected language is not stored.
  const setLang = useCallback((l) => {
    if (!SUPPORTED.includes(l)) return;
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh()); // text lengths changed
    return () => cancelAnimationFrame(id);
  }, [lang]);

  // t("hero.cta1") for interface text, with {name} placeholders
  const t = useCallback(
    (key, vars) => {
      const path = key.split(".");
      return fill(get(UI[lang], path) ?? get(UI.en, path) ?? key, vars);
    },
    [lang],
  );

  // tr(["projects", 4, "description"], english) for content: French if it exists, else the English value
  const tr = useCallback(
    (path, fallback) => (lang === "fr" ? (get(fr.data, path) ?? fallback) : fallback),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, tr }), [lang, setLang, t, tr]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);