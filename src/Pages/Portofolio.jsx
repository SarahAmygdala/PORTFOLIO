import React, { useEffect, useState, useCallback } from "react";

import { supabase } from "../supabase";

import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import ExperienceCard from "../components/ExperienceCard";
import { localProjects } from "../data/localProjects";
import { experiences } from "../data/experiences";
import { localCertificates } from "../data/localCertificates";
import { useLanguage } from "../i18n/LanguageContext";
import { Code, Award, Boxes } from "lucide-react";

const ToggleButton = ({ onClick, isShowingMore }) => {
  const { t } = useLanguage();
  const label = isShowingMore ? t("portfolio.showLess") : t("portfolio.showMore");
  return (
  <button
    onClick={onClick}
    className="
      px-3 py-1.5
      text-slate-300 
      hover:text-white 
      text-sm 
      font-medium 
      transition-all 
      duration-300 
      ease-in-out
      flex 
      items-center 
      gap-2
      bg-white/5 
      hover:bg-white/10
      rounded-md
      border 
      border-white/10
      hover:border-white/20
      backdrop-blur-sm
      group
      relative
      overflow-hidden
    "
    aria-label={label}
    title={label}
  >
    <span className="relative z-10 flex items-center gap-2">
      {label}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`
          transition-transform 
          duration-300 
          ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}
        `}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500/50 transition-all duration-300 group-hover:w-full"></span>
  </button>
  );
};

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

// techStacks (noms propres conservés)
const techStacks = [
  // Front-end
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "typescript.svg", language: "TypeScript" },
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "vue.svg", language: "Vue.js" },
  { icon: "alpinejs.svg", language: "Alpine.js" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "vite.svg", language: "Vite" },
  // Back-end & bases de données
  { icon: "php.svg", language: "PHP" },
  { icon: "laravel.svg", language: "Laravel" },
  { icon: "mysql.svg", language: "MySQL" },
  { icon: "postgresql.svg", language: "PostgreSQL" },
  // DevOps & outils
  { icon: "git.svg", language: "Git" },
  { icon: "github.svg", language: "GitHub" },
  { icon: "githubactions.svg", language: "GitHub Actions" },
  { icon: "docker.svg", language: "Docker" },
  { icon: "jenkins.svg", language: "Jenkins" },
  { icon: "linux.svg", language: "Linux" },
  { icon: "vercel.svg", language: "Vercel" },
];

export default function FullWidthTabs() {
  const theme = useTheme();
  const { t, pick } = useLanguage();
  const [value, setValue] = useState(0);
  const [projects, setProjects] = useState(localProjects);
  const [certificates, setCertificates] = useState(localCertificates);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  const fetchData = useCallback(async () => {
    try {
      // Récupération des données Supabase en parallèle
      const [projectsResponse, certificatesResponse] = await Promise.all([
        supabase.from("projects").select("*").order("id", { ascending: true }),
        supabase.from("certificates").select("*").order("id", { ascending: true }),
      ]);

      if (projectsResponse.error) throw projectsResponse.error;
      if (certificatesResponse.error) throw certificatesResponse.error;

      const projectData = projectsResponse.data || [];
      const certificateData = certificatesResponse.data || [];

      // Projets locaux toujours en tête ; on filtre les placeholders Supabase
      const filteredSupabaseProjects = projectData.filter(p => 
        p.Title !== "Projet de démonstration" && p.id !== 1
      );

      const combinedProjects = [...localProjects, ...filteredSupabaseProjects];

      setProjects(combinedProjects);
      setCertificates([...localCertificates, ...certificateData]);

      // Cache local
      localStorage.setItem("projects", JSON.stringify(combinedProjects));
      localStorage.setItem("certificates", JSON.stringify([...localCertificates, ...certificateData]));
    } catch (error) {
      console.error("Erreur lors du chargement des données Supabase :", error.message);
    }
  }, []);

  useEffect(() => {
    // Essaye d'abord le cache local pour un affichage rapide
    const cachedProjects = localStorage.getItem("projects");
    const cachedCertificates = localStorage.getItem("certificates");

    if (cachedProjects) {
      const parsedProjects = JSON.parse(cachedProjects);
      // On s'assure que tous les projets locaux sont présents (et à jour) dans le cache
      const hasLocalProjects = localProjects.every(local =>
        parsedProjects.some(p => p.id === local.id && JSON.stringify(p) === JSON.stringify(local))
      );
      
      if (!hasLocalProjects) {
        // Ancien cache : on garde l'état initial qui contient les projets locaux
        localStorage.removeItem("projects"); 
      } else {
        setProjects(parsedProjects);
      }
    }

    if (cachedCertificates) {
      const parsedCertificates = JSON.parse(cachedCertificates);
      const hasLocalCertificates = localCertificates.every(local =>
        parsedCertificates.some(c => c.id === local.id && c.Img === local.Img)
      );
      if (hasLocalCertificates) {
        setCertificates(parsedCertificates);
      } else {
        localStorage.removeItem("certificates");
      }
    }

    fetchData(); // Synchronise ensuite avec les données les plus récentes
  }, [fetchData]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback((type) => {
    if (type === "projects") {
      setShowAllProjects((prev) => !prev);
    } else {
      setShowAllCertificates((prev) => !prev);
    }
  }, []);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);
  const displayedCertificates = showAllCertificates ? certificates : certificates.slice(0, initialItems);

  return (
    <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-[#030014] overflow-hidden" id="Portofolio">
      {/* En-tête */}
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          <span
            style={{
              color: "#6366f1",
              backgroundImage: "linear-gradient(45deg, #6366f1 10%, #a855f7 93%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {t("portfolio.title")}
          </span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          {t("portfolio.introBefore")}<strong>{t("portfolio.projects")}</strong>{t("portfolio.introMiddle")}<strong>{t("portfolio.experiences")}</strong>{t("portfolio.introAnd")}
          <strong>{t("portfolio.technologies")}</strong>{t("portfolio.introAfter")}
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        {/* Onglets */}
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "20px",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "linear-gradient(180deg, rgba(139, 92, 246, 0.03) 0%, rgba(59, 130, 246, 0.03) 100%)",
              backdropFilter: "blur(10px)",
              zIndex: 0,
            },
          }}
          className="md:px-4"
        >
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="secondary"
            indicatorColor="secondary"
            variant="fullWidth"
            sx={{
              minHeight: "70px",
              "& .MuiTab-root": {
                fontSize: { xs: "0.9rem", md: "1rem" },
                fontWeight: "600",
                color: "#94a3b8",
                textTransform: "none",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: "20px 0",
                zIndex: 1,
                margin: "8px",
                borderRadius: "12px",
                "&:hover": {
                  color: "#ffffff",
                  backgroundColor: "rgba(139, 92, 246, 0.1)",
                  transform: "translateY(-2px)",
                  "& .lucide": {
                    transform: "scale(1.1) rotate(5deg)",
                  },
                },
                "&.Mui-selected": {
                  color: "#fff",
                  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2))",
                  boxShadow: "0 4px 15px -3px rgba(139, 92, 246, 0.2)",
                  "& .lucide": {
                    color: "#a78bfa",
                  },
                },
              },
              "& .MuiTabs-indicator": {
                height: 0,
              },
              "& .MuiTabs-flexContainer": {
                gap: "8px",
              },
            }}
          >
            <Tab
              icon={<Code className="mb-2 w-5 h-5 transition-all duration-300" />}
              label={t("portfolio.tabProjects")}
              aria-label={`${t("portfolio.tabAria")} ${t("portfolio.tabProjects")}`}
              {...a11yProps(0)}
            />
            <Tab
              icon={<Award className="mb-2 w-5 h-5 transition-all duration-300" />}
              label={t("portfolio.tabExperiences")}
              aria-label={`${t("portfolio.tabAria")} ${t("portfolio.tabExperiences")}`}
              {...a11yProps(1)}
            />
            <Tab
              icon={<Boxes className="mb-2 w-5 h-5 transition-all duration-300" />}
              label={t("portfolio.tabTechnologies")}
              aria-label={`${t("portfolio.tabAria")} ${t("portfolio.tabTechnologies")}`}
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        <SwipeableViews axis={theme.direction === "rtl" ? "x-reverse" : "x"} index={value} onChangeIndex={setValue}>
          {/* Projets */}
          <TabPanel value={value} index={0} dir={theme.direction}>
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
                {displayedProjects.map((project, index) => (
                  <div
                    key={project.id || index}
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <CardProject
                      Img={project.Img}
                      Imgs={project.Imgs}
                      Title={pick(project.Title)}
                      Description={pick(project.Description)}
                      Github={project.Github}
                      id={project.id}
                    />
                  </div>
                ))}
              </div>
            </div>
            {projects.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton onClick={() => toggleShowMore("projects")} isShowingMore={showAllProjects} />
              </div>
            )}
          </TabPanel>

          {/* Expériences (+ certificats éventuels) */}
          <TabPanel value={value} index={1} dir={theme.direction}>
            <div className="container mx-auto max-w-4xl space-y-5">
              {experiences.map((experience, index) => (
                <div key={experience.id} data-aos="fade-up" data-aos-duration={1000 + index * 200}>
                  <ExperienceCard {...experience} />
                </div>
              ))}
            </div>

            {certificates.length > 0 && (
              <>
                <h3 className="mt-12 mb-6 text-xl font-semibold text-white/90 text-center">{t("portfolio.certificates")}</h3>
                <div className="container mx-auto flex justify-center items-center overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5 gap-4">
                    {displayedCertificates.map((certificate, index) => (
                      <div
                        key={certificate.id || index}
                        data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                        data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                      >
                        <Certificate ImgSertif={certificate.Img} Title={pick(certificate.Title)} />
                      </div>
                    ))}
                  </div>
                </div>
                {certificates.length > initialItems && (
                  <div className="mt-6 w-full flex justify-start">
                    <ToggleButton onClick={() => toggleShowMore("certificates")} isShowingMore={showAllCertificates} />
                  </div>
                )}
              </>
            )}
          </TabPanel>

          {/* Technologies */}
          <TabPanel value={value} index={2} dir={theme.direction}>
            <div className="container mx-auto flex justify-center items-center overflow-hidden pb-[5%]">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-8 gap-5">
                {techStacks.map((stack, index) => (
                  <div
                    key={index}
                    className="h-full"
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <TechStackIcon TechStackIcon={stack.icon} Language={stack.language} />
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </div>
  );
}
