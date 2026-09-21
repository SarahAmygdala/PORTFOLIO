import { useEffect } from "react";
import { Linkedin, Github, Instagram, ExternalLink } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useLanguage } from "../i18n/LanguageContext";

const socialLinks = [
  {
    name: "LinkedIn",
    displayName: "Restons connectés",
    subText: "sur LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/sah-ra-266000439/",
    color: "#0A66C2",
    gradient: "from-[#0A66C2] to-[#0077B5]",
    isPrimary: true,
  },
  {
    name: "Instagram",
    displayName: "Instagram",
    subText: "@SARAH",
    icon: Instagram,
    url: "https://www.instagram.com/ravelosonsarah.a?igsh=MTd0eGRvamk1cjNjMA%3D%3D&utm_source=qr",
    color: "#E4405F",
    gradient: "from-[#833AB4] via-[#E4405F] to-[#FCAF45]",
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: "@SarahAmygdala",
    icon: Github,
    url: "https://github.com/SarahAmygdala",
    color: "#ffffff",
    gradient: "from-[#333] to-[#24292e]",
  },
  // 
  // {
  //   name: "TikTok",
  //   displayName: "TikTok",
  //   subText: "@SARAH",
  //   icon: ({ className, ...props }) => (
  //     <svg viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
  //       <!-- ... ton SVG ici ... -->
  //     </svg>
  //   ),
  //   url: "https://tiktok.com/@ton_handle",
  //   color: "#000000",
  //   gradient: "from-[#000000] via-[#25F4EE] to-[#FE2C55]",
  // },
];

// Petit util pour couper en lignes de 2 éléments (évite les undefined)
const chunkBy2 = (arr) => {
  const res = [];
  for (let i = 0; i < arr.length; i += 2) res.push(arr.slice(i, i + 2));
  return res;
};

const SocialLinks = () => {
  const { t } = useLanguage();
  const primary = socialLinks.find((l) => l.isPrimary);
  const others = socialLinks.filter((l) => !l.isPrimary);
  const rows = chunkBy2(others); // [[insta, github], [tiktok], ...]

  useEffect(() => {
    AOS.init({ offset: 10 });
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 py-8 backdrop-blur-xl">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2" data-aos="fade-down">
        <span className="inline-block w-8 h-1 bg-indigo-500 rounded-full"></span>
        {t("social.title")}
      </h3>

      {/* Ligne principale LinkedIn */}
      {primary && (
        <a
          href={primary.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between p-4 rounded-lg 
                     bg-white/5 border border-white/10 overflow-hidden
                     hover:border-white/20 transition-all duration-500"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${primary.gradient}`} />
          <div className="relative flex items-center gap-4">
            <div className="relative flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-20 rounded-md transition-all duration-500 group-hover:scale-110 group-hover:opacity-30"
                style={{ backgroundColor: primary.color }}
              />
              <div className="relative p-2 rounded-md">
                <primary.icon className="w-6 h-6 transition-all duration-500 group-hover:scale-105" style={{ color: primary.color }} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold pt-[0.2rem] text-gray-200 tracking-tight leading-none group-hover:text-white transition-colors duration-300">
                {t("social.linkedinTitle")}
              </span>
              <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {t("social.linkedinSub")}
              </span>
            </div>
          </div>
          <ExternalLink
            className="relative w-5 h-5 text-gray-500 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-1"
          />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </div>
        </a>
      )}

      {/* Autres lignes (2 colonnes adaptatives) */}
      {rows.map((row, rIdx) => (
        <div key={rIdx} className={`grid grid-cols-1 md:grid-cols-${row.length === 1 ? "1" : "2"} gap-4 mt-4`}>
          {row.map((link, i) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 p-4 rounded-xl 
                         bg-white/5 border border-white/10 overflow-hidden
                         hover:border-white/20 transition-all duration-500"
              data-aos="fade-up"
              data-aos-delay={200 + i * 100}
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${link.gradient}`} />
              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-30"
                  style={{ backgroundColor: link.color }}
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon className="w-5 h-5 transition-all duration-500 group-hover:scale-110" style={{ color: link.color }} />
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-gray-200 group-hover:text-white transition-colors duration-300">
                  {link.displayName}
                </span>
                <span className="text-xs text-gray-400 truncate group-hover:text-gray-300 transition-colors duration-300">
                  {link.subText}
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default SocialLinks;
