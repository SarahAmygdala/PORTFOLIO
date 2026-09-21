// Expériences professionnelles, de la plus récente à la plus ancienne.
// Les textes affichés sont bilingues : { fr: "…", en: "…" }.
export const experiences = [
  {
    id: "dna-webhosting",
    role: {
      fr: "Stagiaire Développeuse Full-Stack",
      en: "Full-Stack Developer Intern",
    },
    company: "DNA Webhosting",
    logo: "/experiences/dna-webhosting.webp",
    type: { fr: "Stage", en: "Internship" },
    period: { fr: "Septembre 2025 – Décembre 2025", en: "September 2025 – December 2025" },
    summary: {
      fr: "Développement de Ranovao 1.0, une plateforme de gestion industrielle pour une usine d'eau, au sein d'une équipe de 5 développeurs.",
      en: "Development of Ranovao 1.0, an industrial management platform for a water bottling plant, within a team of 5 developers.",
    },
    missions: {
      fr: [
        "Développement du module Maintenance : ordres de travail, affectation des techniciens, suivi et clôture des interventions.",
        "Mise en place de la maintenance préventive avec génération automatique des ordres.",
        "Conception du centre de notifications (panne machine, missions, maintenances à venir).",
        "Intégration du module dans l'application : menus, rôles et permissions, page d'accueil.",
        "Travail en équipe avec Git et sous-modules (branches, fusions, résolution de conflits).",
      ],
      en: [
        "Built the Maintenance module: work orders, technician assignment, job tracking and closure.",
        "Set up preventive maintenance with automatic work order generation.",
        "Designed the notification center (machine breakdowns, assignments, upcoming maintenance).",
        "Integrated the module into the application: menus, roles and permissions, home page.",
        "Teamwork with Git and submodules (branches, merges, conflict resolution).",
      ],
    },
    technologies: ["Laravel 12", "Vue 3", "TypeScript", "Inertia.js", "Tailwind CSS", "MySQL", "Git"],
    projectId: "ranovao",
  },
  {
    id: "innov-t-devops",
    role: {
      fr: "Stagiaire DevOps — Automatiser, livrer, superviser",
      en: "DevOps Intern — Automate, ship, monitor",
    },
    company: "INNOV-T Madagascar",
    logo: "/experiences/innov-t.webp",
    type: { fr: "Formation & stage", en: "Training & internship" },
    period: { fr: "Mars 2025 – Mai 2025", en: "March 2025 – May 2025" },
    summary: {
      fr: "Formation et stage DevOps au sein du département Talents IT d'INNOV-T, à Fianarantsoa : de l'automatisation des tâches jusqu'au déploiement et à la supervision des applications.",
      en: "DevOps training and internship in INNOV-T's Talents IT department in Fianarantsoa: from task automation to application deployment and monitoring.",
    },
    missions: {
      fr: [
        "Conteneurisation d'applications avec Docker.",
        "Orchestration d'environnements multi-conteneurs avec Docker Compose.",
        "Mise en place de pipelines d'intégration et de déploiement continus (CI/CD) avec Jenkins et GitHub Actions.",
        "Administration de serveurs Linux et automatisation de tâches.",
        "Surveillance des systèmes et gestion d'infrastructures cloud.",
        "Participation aux projets internes de l'équipe Talents IT.",
      ],
      en: [
        "Containerized applications with Docker.",
        "Orchestrated multi-container environments with Docker Compose.",
        "Set up continuous integration and deployment (CI/CD) pipelines with Jenkins and GitHub Actions.",
        "Administered Linux servers and automated tasks.",
        "Monitored systems and managed cloud infrastructure.",
        "Contributed to the Talents IT team's internal projects.",
      ],
    },
    technologies: ["Docker", "Docker Compose", "Jenkins", "GitHub Actions", "Linux", "Git", "CI/CD"],
  },
  {
    id: "dren-atsinanana",
    role: {
      fr: "Stagiaire Développeuse Web — Du papier au numérique",
      en: "Web Developer Intern — From paper to digital",
    },
    company: "DREN Atsinanana",
    logo: "/experiences/dren-atsinanana.webp",
    type: { fr: "Stage", en: "Internship" },
    period: { fr: "Septembre 2024 – Novembre 2024", en: "September 2024 – November 2024" },
    summary: {
      fr: "À la Direction Régionale de l'Éducation Nationale (DREN) Atsinanana, j'ai conçu une application web de gestion des congés pour remplacer le suivi manuel des demandes, tout en assurant la saisie des données administratives.",
      en: "At the Atsinanana Regional Directorate of National Education (DREN), I built a leave management web application to replace the manual tracking of requests, while also handling administrative data entry.",
    },
    missions: {
      fr: [
        "Développement d'une application de gestion des congés en PHP et MySQL.",
        "Saisie et mise à jour des données administratives.",
      ],
      en: [
        "Developed a leave management application with PHP and MySQL.",
        "Entered and updated administrative data.",
      ],
    },
    technologies: ["PHP", "MySQL"],
  },
];
