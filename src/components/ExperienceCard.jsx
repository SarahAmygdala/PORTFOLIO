import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, CalendarDays, ArrowRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const ExperienceCard = ({ role, company, type, period, summary, missions, technologies = [], projectId, logo }) => {
  const [logoError, setLogoError] = useState(false);
  const { t, pick } = useLanguage();
  const missionList = pick(missions) || [];

  return (
  <div className="group relative w-full">
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg border border-white/10 shadow-2xl transition-all duration-300 hover:shadow-purple-500/20 hover:border-purple-500/40">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300" />

      <div className="relative z-10 p-5 md:p-7 space-y-5">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div className="flex items-start gap-4">
            {logo && !logoError ? (
              <div className="shrink-0 w-16 h-16 md:w-20 md:h-20 p-2 rounded-xl bg-white border border-white/10 flex items-center justify-center">
                <img
                  src={logo}
                  alt={`${t("experience.logoAlt")} ${company}`}
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                  onError={() => setLogoError(true)}
                />
              </div>
            ) : (
              <div className="shrink-0 p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10">
                <Briefcase className="w-6 h-6 text-purple-300" />
              </div>
            )}
            <div>
              <h3 className="text-lg md:text-xl font-semibold bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
                {pick(role)}
              </h3>
              <p className="text-white/90 font-medium">
                {company}
                {type && <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20 align-middle">{pick(type)}</span>}
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 text-sm text-slate-400 md:whitespace-nowrap">
            <CalendarDays className="w-4 h-4" />
            <span>{pick(period)}</span>
          </div>
        </div>

        {summary && <p className="text-gray-300/90 text-sm md:text-base leading-relaxed">{pick(summary)}</p>}

        {/* Missions */}
        {missionList.length > 0 && (
          <ul className="space-y-2">
            {missionList.map((mission, index) => (
              <li key={index} className="flex items-start gap-3 text-sm md:text-base text-gray-300">
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400" />
                <span>{mission}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies + lien projet */}
        {(technologies.length > 0 || projectId) && (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs md:text-sm rounded-lg bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/10 text-blue-300/90"
              >
                {tech}
              </span>
            ))}
          </div>
          {projectId && (
            <Link
              to={`/project/${projectId}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95 shrink-0"
            >
              {t("experience.seeProject")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
        )}
      </div>
    </div>
  </div>
  );
};

export default ExperienceCard;
