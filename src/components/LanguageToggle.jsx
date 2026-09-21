import React from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

// Bouton FR | EN : la langue active est mise en évidence.
const LanguageToggle = ({ className = "" }) => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t("nav.switchLanguage")}
      title={t("nav.switchLanguage")}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-xs font-semibold tracking-wide transition-all duration-300 ${className}`}
    >
      <Languages className="w-3.5 h-3.5 text-[#a855f7]" aria-hidden="true" />
      <span className={lang === "fr" ? "text-white" : "text-slate-500"}>FR</span>
      <span className="text-slate-600">|</span>
      <span className={lang === "en" ? "text-white" : "text-slate-500"}>EN</span>
    </button>
  );
};

export default LanguageToggle;
