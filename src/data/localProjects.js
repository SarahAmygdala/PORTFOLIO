// Projets définis localement (toujours affichés en tête, avant ceux de Supabase).
// Chaque id est une chaîne pour éviter les conflits avec les id numériques de Supabase.
export const localProjects = [
  {
    id: "ranovao",
    Title: "Ranovao 1.0 – Gestion industrielle d'une usine d'eau",
    Description:
      "Plateforme de gestion intégrée pour une usine d'embouteillage d'eau : production, stocks, achats et maintenance industrielle réunis dans un seul outil. Projet d'équipe réalisé pendant mon stage chez DNA Webhosting, où j'ai principalement développé le module Maintenance.",
    Img: "/projects/ranovao/maintenance-menu.webp",
    Link: "",
    Github: "private",
    TechStack: [
      { category: "Backend", technologies: ["Laravel 12", "PHP 8.3", "MySQL", "Laravel Modules", "Spatie Permission", "Laravel Scheduler"] },
      { category: "Frontend", technologies: ["Vue 3", "TypeScript", "Inertia.js", "Pinia", "Tailwind CSS", "AG Grid", "Chart.js", "FullCalendar"] },
      { category: "Documents & Outils", technologies: ["DomPDF", "Laravel Excel", "Vite", "Git (sous-modules)"] },
    ],
    Imgs: [
      "/projects/ranovao/maintenance-menu.webp",
      "/projects/ranovao/ordres-travail.webp",
      "/projects/ranovao/plans-preventifs.webp",
      "/projects/ranovao/pilotage.webp",
      "/projects/ranovao/equipements.webp",
      "/projects/ranovao/accueil-modules.webp",
      "/projects/ranovao/produits-finis.webp",
      "/projects/ranovao/statistiques.webp",
    ],
    Features: [
      "Architecture modulaire : chaque domaine métier (Production, Maintenance, Consommables, Distribution) est un module indépendant, versionné dans son propre dépôt et activable à la demande.",
      "Ordres de travail préventifs et correctifs : affectation aux techniciens, priorités, pièces consommées, coûts, temps d'arrêt et historique complet des statuts.",
      "Maintenance préventive automatisée : plans basés sur le calendrier ou sur un compteur d'heures, gammes réutilisables et génération planifiée des ordres arrivés à échéance.",
      "Pilotage : indicateurs de fiabilité MTBF / MTTR, stocks critiques, équipements à pannes récurrentes et rapports PDF.",
      "Notifications en base et par e-mail : panne machine, mission affectée, maintenance à venir.",
      "Chaîne de production traçable : bon de commande → réception → sortie matières → production → contrôle qualité → entrepôt, avec inventaires et exports PDF / Excel.",
      "Sécurité : validation des comptes et plus de 180 permissions réparties par module et par action.",
    ],
  },
  {
    id: "mivarotra",
    Title: "Mi Varotra – Application de Caisse POS",
    Description:
      "Application POS moderne pour digitaliser les commerces : caisse interactive, gestion intelligente du stock et facturation automatisée.",
    Img: "/projects/mivarotra/dashboard.png",
    Link: "https://mi-varotra.onrender.com",
    Github: "https://github.com/SarahAmygdala/GESTION_VENTES",
    TechStack: [
      { category: "Backend", technologies: ["Laravel 12", "PHP 8.2+", "PostgreSQL", "Laravel Breeze", "DomPDF", "Laravel Excel"] },
      { category: "Frontend", technologies: ["Blade", "Alpine.js", "Tailwind CSS", "Chart.js", "Vite"] },
      { category: "Déploiement & Environnement", technologies: ["Docker", "Render.com", "Laravel Sail"] },
    ],
    Imgs: [
      "/projects/mivarotra/login.png",
      "/projects/mivarotra/dashboard.png",
      "/projects/mivarotra/caisse.png",
      "/projects/mivarotra/produit.png",
    ],
    Features: [
      "Point de Vente (POS) : Une interface de caisse interactive avec panier dynamique, gestion des remises, recherche de produits par catégorie et calcul automatique de la monnaie.",
      "Tableau de Bord Analytics : Un centre de pilotage affichant les KPIs financiers (CA, transactions) et des graphiques d'évolution des ventes sur 7 jours.",
      "Gestion des Stocks : Un système complet pour tracker les produits, suivre l'historique des mouvements de stock et recevoir des alertes en cas de stock faible.",
      "Facturation & Exports : Génération automatisée de factures au format PDF après chaque vente et possibilité d'exporter l'historique complet vers Excel.",
      "Administration & Sécurité : Gestion des utilisateurs avec des rôles distincts (Admin et Caissier) et base de données clients pour le suivi de la fidélité.",
      "Mobilité & Design : Une interface moderne, rapide et \"responsive\", conçue pour être utilisée aussi bien sur tablette que sur ordinateur.",
    ],
  },
];
