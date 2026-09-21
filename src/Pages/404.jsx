import React from "react";
import { Home, ArrowLeft } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function NotFoundPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#030014] relative flex items-center justify-center px-4">
      {/* Fond décoratif */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 -left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 right-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-[size:24px_24px] opacity-[0.03]" />
      </div>

      <div className="relative text-center">
        {/* 404 */}
        <h1 className="text-[6rem] md:text-[8rem] font-extrabold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-none mb-2">
          404
        </h1>
        <div className="w-28 h-1.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] mx-auto rounded-full mb-8" />

        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
          {t("notFound.title")}
        </h2>
        <p className="text-gray-300/80 max-w-md mx-auto mb-10">
          {t("notFound.text")}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"
          >
            <ArrowLeft size={18} />
            <span>{t("notFound.back")}</span>
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white hover:scale-[1.02] transition-transform"
          >
            <Home size={18} />
            <span>{t("notFound.home")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
