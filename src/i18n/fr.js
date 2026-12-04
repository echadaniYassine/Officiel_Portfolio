export default {
  ui: {
    nav: {
      work: "Projets",
      skills: "Compétences",
      experience: "Expérience",
      about: "À propos",
      contact: "Contact",
      talk: "Parlons-en",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
    },
    theme: { dark: "Mode sombre" },
    hero: {
      eyebrow: "Étudiant en génie logiciel @ HighTech",
      role: "Développeur PHP @ ASIC",
      text: "Je conçois, développe et maintiens des systèmes d’information avec une approche full-stack : du code propre, des back-ends solides et des interfaces agréables à utiliser.",
      cta1: "Voir mes projets",
      cta2: "Me contacter",
      galaxy: "Galaxie",
      sun: "Soleil",
      hint: "3D · bougez la souris",
    },
    cv: {
      download: "Télécharger le CV",
      or: "ou",
      also: "Aussi en {label}",
      aria: "Télécharger la version {label}",
    },
    work: {
      eyebrow: "01 — Projets sélectionnés",
      title: ["Projets", "phares"],
      live: "Voir le site",
      code: "Code source",
      featured: "À la une",
      filterLabel: "Filtrer les projets",
      imgAlt: "Capture d’écran de {title}",
    },
    skills: {
      eyebrow: "02 — Boîte à outils",
      title: "Compétences",
      count: "{n} compétences · moyenne {a}%",
      scroll: "Défilez pour changer",
      tablist: "Catégories de compétences",
    },
    exp: {
      eyebrow: "03 — Parcours",
      title: "Expérience",
      current: "Actuel",
      scroll: "Défilez pour changer",
      tablist: "Expérience",
    },
    about: {
      eyebrow: "04 — À propos",
      title: "Qui je suis",
      inProgress: "En cours",
    },
    contact: {
      eyebrow: "05 — Contact",
      words: ["Travaillons", "ensemble."],
      badge:
        "En poste chez ASIC · ouvert aux projets freelance et aux nouvelles opportunités",
      hello: "Écrivez-moi",
      copy: "Copier l’e-mail",
      copied: "Copié !",
      email: "E-mail",
      phone: "Téléphone",
      location: "Localisation",
      time: "Heure locale",
      footer: "© 2026 {name}. Conçu et développé par moi.",
      top: "Retour en haut",
    },
    notFound: {
      eyebrow: "Erreur 404",
      title: "Perdu dans l’espace",
      text: "Cette page a dérivé hors de son orbite. Le lien est peut-être cassé, ou la page a été déplacée.",
      back: "Retour à l’accueil",
    },
    loader: { dark: "Entrée dans la galaxie", light: "Le soleil se lève" },
    a11y: { skip: "Aller au contenu" },
  },

  // French versions of the content. Anything missing here falls back to English.
  data: {
    bio: "Je suis développeur PHP chez Africa System Information Consulting (ASIC), titulaire d’une licence en génie informatique, et j’étudie actuellement pour un diplôme d’ingénieur en génie logiciel à HighTech Rabat. Je conçois, développe et maintiens des systèmes d’information avec une approche full-stack, de la logique back-end jusqu’à l’interface. J’accorde de l’importance au code propre, à la performance et aux solutions fiables qui répondent aux besoins des utilisateurs.",
    location: "Témara, Maroc",
    stats: ["Années d’expérience", "Projets réalisés", "Entreprises"],
    chips: { Databases: "Bases de données" },

    languages: {
      Arabic: "Arabe · Langue maternelle",
      French: "Français · Intermédiaire",
      English: "Anglais · Courant",
    },
    certifications: {
      "Advanced JavaScript": "JavaScript avancé · Orange Digital Center",
    },

    education: [
      {
        degree: "Cycle ingénieur en génie logiciel",
        location: "Rabat, Maroc",
        period: "Oct. 2026 — Juil. 2028",
      },
      {
        degree: "Licence en génie informatique",
        location: "Rabat, Maroc",
        period: "Oct. 2025 — Juil. 2026",
      },
      {
        degree:
          "Technicien spécialisé en développement digital, option web full stack",
        location: "Rabat, Maroc",
        period: "Sept. 2022 — Juil. 2024",
      },
      {
        degree: "Baccalauréat scientifique (SVT)",
        location: "Témara, Maroc",
        period: "2022",
      },
    ],

    experience: [
      {
        role: "Développeur PHP",
        type: "Temps plein",
        period: "Nov. 2025 — Aujourd’hui",
        location: "Témara, Maroc",
        tasks: [
          "Développement et maintenance de systèmes d’information basés sur une architecture HMVC, axés sur la modularité, la maintenabilité et une organisation du code claire.",
          "Développement de fonctionnalités back-end et front-end.",
          "Conception et amélioration de modules métier et des interactions avec la base de données.",
          "Structuration des fonctionnalités et séparation des responsabilités pour faciliter les évolutions futures.",
        ],
      },
      {
        role: "Développeur WordPress",
        type: "Stage",
        period: "Mars 2025 — Juil. 2025",
        location: "Agdal, Rabat, Maroc",
        tasks: [
          "Création et personnalisation de sites vitrines et e-commerce avec WordPress selon les besoins des clients.",
          "Développement d’applications web avec Laravel, incluant la logique back-end et l’intégration front-end.",
          "Accent mis sur la performance, la maintenabilité et la qualité du code.",
        ],
      },
      {
        role: "Développeur web full-stack",
        type: "Stage",
        period: "Avr. 2024 — Juil. 2024",
        location: "Agdal, Rabat, Maroc",
        tasks: [
          "Développement d’une application web avec la stack MERN (MongoDB, Express.js, React, Node.js).",
          "Participation à la gestion et à la personnalisation de boutiques e-commerce Shopify.",
          "Développement d’un projet de jeu avec Phaser dans le cadre d’un apprentissage.",
        ],
      },
    ],

    filters: {
      all: { long: "🎯 Tous les projets", short: "🎯 Tous" },
      fullstack: { long: "🧩 Applications full-stack", short: "🧩 Full-stack" },
      landingPage: { long: "🎨 Landing pages", short: "🎨 Landing" },
      wordpress: { long: "📝 Sites WordPress", short: "📝 WordPress" },
      mobile: { long: "📱 Applications mobiles", short: "📱 Mobile" },
    },
    status: {
      completed: "Terminé",
      "in-progress": "En cours",
      planning: "Planification",
    },

    projects: {
      1: {
        title: "OKY WebCraft — Vitrine d’agence digitale",
        description:
          "Un site web moderne en React pour l’agence Oky WebCraft, conçu pour présenter ses services, avec une interface conviviale, des animations fluides et un design responsive pour une expérience client engageante.",
      },
      // TODO: Shopping Store and Trone Game still use template text in projects.js. Fix both languages.
      2: {
        title: "Shopping Store",
        description:
          "Un outil intuitif de gestion de projets avec glisser-déposer, fonctions de collaboration d’équipe, suivi du temps et analyses détaillées pour mesurer la productivité.",
      },
      3: {
        title: "Trone Game — Plateforme de jeu multijoueur",
        description:
          "Une application de chat complète avec appels vidéo, partage de fichiers, discussions de groupe et notifications en temps réel. Développée avec Socket.io pour une communication fluide.",
      },
      4: {
        title: "School Management — Plateforme éducative",
        description:
          "Une plateforme complète pour les établissements scolaires : inscription des élèves, gestion des cours, suivi des performances, suivi des présences et communication fluide entre enseignants, élèves et parents.",
      },
      5: {
        title: "Interstellar Tours",
        description:
          "Un site WordPress proposant des services de transport sur mesure à Tanger, dont le transport VIP, le tourisme d’affaires et une flotte de véhicules variée pour tous les besoins.",
      },
      6: {
        title: "Asian Taste — Landing page de présentation de plats",
        description:
          "Une landing page responsive et visuellement attrayante, réalisée avec React et inspirée de l’esthétique asiatique, optimisée pour la performance et la conversion.",
      },
      7: {
        title: "Twareg eSports — Site d’une organisation d’esport",
        description:
          "Une plateforme élégante et informative développée pour Twareg eSports, une équipe d’esport marocaine de premier plan. Le site présente son histoire, ses succès et ses divisions (League of Legends, FIFA, PUBG), avec un accent sur la performance, le design moderne et l’engagement des utilisateurs.",
      },
      8: {
        title: "Twiza Pack1 — Plateforme e-commerce artisanale",
        description:
          "Une solution de boutique en ligne pour les artisans et petites entreprises marocaines. Elle permet de présenter et vendre des produits faits main via une interface simple, localisée et adaptée au mobile.",
      },
      9: {
        title: "Trendify — Plateforme e-commerce",
        description:
          "Une application e-commerce moderne développée avec React et Node.js, avec une interface élégante, une gestion des produits en temps réel et un paiement sécurisé et évolutif.",
      },
      10: {
        title: "Mirriah.pro — Site portfolio personnel",
        description:
          "Un site portfolio professionnel et soigné pour présenter les projets, compétences et l’image de marque de Mirriah. Mise en page claire, navigation intuitive et design responsive pour valoriser ses réalisations avec élégance.",
      },
    },

    skillCats: {
      Languages: "Langages",
      "Back-End": "Back-End",
      "Front-End": "Front-End",
      "CSS Frameworks": "Frameworks CSS",
      Databases: "Bases de données",
      "Version Control": "Gestion de versions",
    },
    skillDesc: {
      PHP: "Applications côté serveur et systèmes d’information",
      Java: "Programmation orientée objet",
      JavaScript: "ES6+, DOM, programmation asynchrone",
      TypeScript: "JavaScript typé",
      SQL: "Requêtes, jointures et conception de bases de données",
      Laravel: "Framework PHP : MVC et API",
      "Spring Boot": "Applications back-end Java",
      J2EE: "Applications Java d’entreprise",
      "Express.js": "Framework web pour Node.js",
      "React.js": "Bibliothèque UI : hooks, Context, performance",
      "Next.js": "Framework React : SSR, SSG, App Router",
      jQuery: "Manipulation du DOM et AJAX",
      HTML5: "Balisage sémantique et accessibilité",
      CSS3: "Design responsive, Flexbox, Grid",
      Bootstrap: "Mises en page responsives par composants",
      "Tailwind CSS": "Framework CSS utility-first",
      MySQL: "Base de données relationnelle",
      PostgreSQL: "Base de données relationnelle",
      Oracle: "Bases de données Oracle et PL/SQL",
      NoSQL: "Bases de données documentaires avec MongoDB",
      Git: "Branches, fusions, historique",
      GitHub: "Collaboration, pull requests, CI",
    },
  },
};
