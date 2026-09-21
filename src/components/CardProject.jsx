import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Github, Lock, ArrowRight, ImageOff, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";

const CardProject = ({ Img, Title, Description, Github: GithubLink, id, Imgs = [] }) => {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Utilise Imgs s'il est fourni, sinon utilise Img
  const projectImages = Imgs.length > 0 ? Imgs : (Img ? [Img] : []);
  const hasMultipleImages = projectImages.length > 1;

  useEffect(() => {
    if (!isAutoPlaying || !hasMultipleImages) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % projectImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, hasMultipleImages, projectImages.length]);

  const handleNext = (e) => {
    e.preventDefault();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % projectImages.length);
    setIsAutoPlaying(false);
  };

  const handlePrev = (e) => {
    e.preventDefault();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
    setIsAutoPlaying(false);
  };

  const variants = {
    enter: {
      scale: 1.1,
      opacity: 0,
      filter: "blur(10px)",
    },
    center: {
      zIndex: 1,
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
    },
    exit: {
      zIndex: 0,
      scale: 0.95,
      opacity: 0,
      filter: "blur(10px)",
    }
  };

  const isPrivate = String(GithubLink).toLowerCase() === "private";
  const hasGithub = Boolean(GithubLink) && !isPrivate;
  const hasDetails = Boolean(id);

  return (
    <motion.div 
      layout
      className="group relative w-full"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg border border-white/10 shadow-2xl transition-all duration-300 hover:shadow-purple-500/20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300" />

        <div className="relative p-5 z-10">
          {/* Image / Slider */}
          <div className="relative overflow-hidden rounded-lg aspect-video bg-white/5 border border-white/10">
            <AnimatePresence initial={false} custom={direction}>
              {projectImages.length > 0 && !imgError ? (
                <motion.img
                  key={currentIndex}
                  src={projectImages[currentIndex]}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    scale: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.5 },
                    filter: { duration: 0.5 }
                  }}
                  alt={`${Title} - ${t("project.imageAlt")} ${currentIndex + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center gap-3 text-gray-400">
                  <ImageOff className="w-5 h-5" />
                  <span className="text-sm">{t("project.previewUnavailable")}</span>
                </div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            {hasMultipleImages && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70 z-20"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70 z-20"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                
                {/* Dots */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                  {projectImages.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentIndex ? "bg-white w-3" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="mt-4 space-y-3">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
              {Title || t("project.untitled")}
            </h3>

            <p className="text-gray-300/80 text-sm leading-relaxed line-clamp-2">
              {Description || t("project.noDescription")}
            </p>

            <div className="pt-4 flex items-center justify-between">
              {/* Lien GitHub */}
              {hasGithub ? (
                <a
                  href={GithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
                  title={t("project.githubTitle")}
                >
                  <Github className="w-4 h-4" />
                  <span className="text-sm font-medium">{t("project.github")}</span>
                </a>
              ) : (
                <span
                  className="inline-flex items-center space-x-2 text-gray-500 text-sm select-none"
                  aria-disabled="true"
                  title={isPrivate ? t("project.privateSourceTitle") : t("project.githubUnavailableTitle")}
                >
                  <Lock className="w-4 h-4" />
                  <span>{isPrivate ? t("project.privateSource") : t("project.githubUnavailable")}</span>
                </span>
              )}

              {/* Bouton Détails */}
              {hasDetails ? (
                <Link
                  to={`/project/${id}`}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  title={t("project.detailsTitle")}
                >
                  <span className="text-sm font-medium">{t("project.details")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <span
                  className="text-gray-500 text-sm select-none"
                  aria-disabled="true"
                  title={t("project.detailsUnavailable")}
                >
                  {t("project.detailsUnavailable")}
                </span>
              )}
            </div>
          </div>

          <div className="absolute inset-0 border border-white/0 group-hover:border-purple-500/50 rounded-xl transition-colors duration-300 -z-50" />
        </div>
      </div>
    </motion.div>
  );
};

export default CardProject;
