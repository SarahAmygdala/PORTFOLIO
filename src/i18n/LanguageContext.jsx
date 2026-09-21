import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";

const STORAGE_KEY = "lang";
const SUPPORTED = ["fr", "en"];

const detectInitialLanguage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(stored)) return stored;
  } catch {
    // localStorage indisponible (navigation privée stricte…)
  }
  const browser = (navigator.language || "fr").slice(0, 2).toLowerCase();
  return browser === "fr" ? "fr" : "en";
};

// Lit une clé "a.b.c" dans un objet imbriqué.
const lookup = (dict, key) => key.split(".").reduce((node, part) => (node == null ? node : node[part]), dict);

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLang = useCallback(() => setLang((current) => (current === "fr" ? "en" : "fr")), []);

  // Traduction de l'interface : t("contact.title"). Repli sur le français.
  const t = useCallback(
    (key) => lookup(translations[lang], key) ?? lookup(translations.fr, key) ?? key,
    [lang]
  );

  // Contenu bilingue des données : pick({ fr: "…", en: "…" }) ; une chaîne simple est renvoyée telle quelle.
  const pick = useCallback(
    (value) => {
      if (value && typeof value === "object" && !Array.isArray(value) && ("fr" in value || "en" in value)) {
        return value[lang] ?? value.fr;
      }
      return value;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, toggleLang, t, pick }), [lang, toggleLang, t, pick]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage doit être utilisé dans un LanguageProvider");
  return context;
};
