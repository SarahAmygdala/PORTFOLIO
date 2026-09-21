// Expériences professionnelles, de la plus récente à la plus ancienne.
export const experiences = [
  {
    id: "dna-webhosting",
    role: "Stagiaire Développeuse Full-Stack",
    company: "DNA Webhosting",
    logo: "/experiences/dna-webhosting.webp",
    type: "Stage",
    period: "Septembre 2025 – Décembre 2025",
    summary:
      "Développement de Ranovao 1.0, une plateforme de gestion industrielle pour une usine d'eau, au sein d'une équipe de 5 développeurs.",
    missions: [
      "Développement du module Maintenance : ordres de travail, affectation des techniciens, suivi et clôture des interventions.",
      "Mise en place de la maintenance préventive avec génération automatique des ordres.",
      "Conception du centre de notifications (panne machine, missions, maintenances à venir).",
      "Intégration du module dans l'application : menus, rôles et permissions, page d'accueil.",
      "Travail en équipe avec Git et sous-modules (branches, fusions, résolution de conflits).",
    ],
    technologies: ["Laravel 12", "Vue 3", "TypeScript", "Inertia.js", "Tailwind CSS", "MySQL", "Git"],
    projectId: "ranovao",
  },
  {
    id: "innov-t-devops",
    role: "Stagiaire DevOps — Automatiser, livrer, superviser",
    company: "INNOV-T Madagascar",
    logo: "/experiences/innov-t.webp",
    type: "Formation & stage",
    period: "Mars 2025 – Mai 2025",
    summary:
      "Formation et stage DevOps au sein du département Talents IT d'INNOV-T, à Fianarantsoa : de l'automatisation des tâches jusqu'au déploiement et à la supervision des applications.",
    missions: [
      "Conteneurisation d'applications avec Docker.",
      "Orchestration d'environnements multi-conteneurs avec Docker Compose.",
      "Mise en place de pipelines d'intégration et de déploiement continus (CI/CD) avec Jenkins et GitHub Actions.",
      "Administration de serveurs Linux et automatisation de tâches.",
      "Surveillance des systèmes et gestion d'infrastructures cloud.",
      "Participation aux projets internes de l'équipe Talents IT.",
    ],
    technologies: ["Docker", "Docker Compose", "Jenkins", "GitHub Actions", "Linux", "Git", "CI/CD"],
  },
  {
    id: "dren-atsinanana",
    role: "Stagiaire Développeuse Web — Du papier au numérique",
    company: "DREN Atsinanana",
    logo: "/experiences/dren-atsinanana.webp",
    type: "Stage",
    period: "Septembre 2024 – Novembre 2024",
    summary:
      "À la Direction Régionale de l'Éducation Nationale (DREN) Atsinanana, j'ai conçu une application web de gestion des congés pour remplacer le suivi manuel des demandes, tout en assurant la saisie des données administratives.",
    missions: [
      "Développement d'une application de gestion des congés en PHP et MySQL.",
      "Saisie et mise à jour des données administratives.",
    ],
    technologies: ["PHP", "MySQL"],
  },
];
