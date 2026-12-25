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
          "Participation au développement de trois systèmes d’information métiers pour l’ONAPE (Tchad), couvrant les ressources humaines, les achats, les finances, le patrimoine et les programmes d’auto-emploi.",
          "Développement de modules métiers basés sur une architecture HMVC, axés sur la modularité et la maintenabilité.",
          "Structuration des fonctionnalités et séparation des responsabilités pour faciliter les évolutions futures.",
        ],
      },
      {
        role: "Développeur WordPress",
        type: "Stage",
        period: "Mars 2025 — Juil. 2025",
        location: "Rabat, Maroc",
        tasks: [
          "Développement et personnalisation de plusieurs sites web sous WordPress.",
          "Participation au développement et à l’intégration de nouvelles pages sur le site officiel de l’entreprise avec Laravel, en utilisant PHP, HTML, CSS et JavaScript.",
        ],
      },
      {
        role: "Développeur web",
        type: "Stage PFE",
        period: "Avr. 2024 — Juil. 2024",
        location: "Rabat, Maroc",
        tasks: [
          "Stage PFE : conception et développement d’une application e-commerce full-stack basée sur la stack MERN (MongoDB, Express.js, React.js, Node.js).",
          "Collaboration complémentaire : développement de landing pages avec React.js pour différents projets de l’agence.",
        ],
      },
    ],

    filters: {
      all: { long: "🎯 Tous les projets", short: "🎯 Tous" },
      fullstack: { long: "🧩 Applications full-stack", short: "🧩 Full-stack" },
      webApp: { long: "🛠️ Applications web", short: "🛠️ Web app" },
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
        title: "Asian Taste — Landing page de restaurant avec un sushi roll en 3D",
        description:
          "Landing page d’un restaurant japonais à Casablanca, reconstruite à partir de mon projet de stage de 2024. Un sushi roll en 3D se prépare au fil du défilement, des ingrédients jusqu’à l’assiette, avec des animations fluides, un thème clair et sombre, en anglais et en français.",
        highlights: [
          "Sushi roll en 3D roulé, coupé et dressé au défilement (Three.js)",
          "Thème clair et sombre, anglais et français",
          "Lighthouse mobile (build local) : performance 92–95, accessibilité 100",
        ],
      },
      2: {
        title: "Trendify — Boutique de vêtements (démo)",
        description:
          "Une boutique e-commerce de démonstration, créée pendant mes études puis entièrement reconstruite : une vitrine React 19 avec thèmes clair et sombre en français, anglais et arabe, et une API Express et MongoDB sécurisée. Les produits et commandes sont fictifs et le paiement n’encaisse rien.",
        highlights: [
          "Fusion de deux anciens dépôts et suppression des secrets de l’historique git",
          "Correction des routes admin ouvertes, de l’assignation de masse et d’une réinitialisation de mot de passe dangereuse, avec des tests de rôles sur chaque route admin",
          "Filtres du catalogue, panier latéral, paiement de démo avec prix et stock vérifiés côté serveur, tableau de bord admin",
          "24 produits avec descriptions réalistes et photos, servies en WebP légers",
          "Français, anglais et arabe (de droite à gauche), thèmes clair et sombre",
        ],
      },
      3: {
        title: "Kridi — Carnet de crédit pour épiceries de quartier",
        description:
          "Les petites épiceries notent encore le crédit des clients dans un cahier. Kridi permet d’enregistrer crédits et paiements, de voir chaque solde instantanément, d’envoyer un rappel WhatsApp et d’exporter un relevé PDF, en français ou en arabe.",
        highlights: [
          "Chaque requête limitée à la boutique connectée, avec des Policies",
          "Arabe RTL, y compris le relevé PDF",
          "Soldes calculés en SQL, montants stockés en décimal",
        ],
      },
      4: {
        title: "Dossier — Préparer ses fichiers pour les formulaires en ligne",
        description:
          "Les formulaires en ligne demandent souvent un seul PDF de moins de 1 Mo. Les six outils de Dossier transforment des photos (même HEIC d’iPhone) en PDF, fusionnent, organisent et réduisent des PDF à la taille demandée, et convertissent des images ou des pages de PDF. Tout se passe dans le navigateur : passeports et diplômes ne quittent jamais l’appareil. Fonctionne hors ligne, en français, en anglais et en arabe (de droite à gauche), en thème clair ou sombre.",
        highlights: [
          "Fichiers traités dans des Web Workers, jamais envoyés, et utilisable hors ligne",
          "Trois langues, dont l’arabe avec une mise en page de droite à gauche",
          "Accessible au clavier, aucune erreur axe, Lighthouse 98–100",
        ],
      },
      5: {
        title: "Clipped — Détourage d’images dans le navigateur",
        description:
          "Retirez le fond d’une photo sans l’envoyer. Clipped fait tourner le modèle BiRefNet_lite sur votre carte graphique (WebGPU), avec un repli sur le processeur, puis nettoie les bords des cheveux et des poils. Vous pouvez comparer avant et après, corriger au pinceau, mettre un nouveau fond derrière le sujet et exporter en pleine résolution. Fonctionne hors ligne après la première image, en français et en anglais, en thème clair ou sombre.",
        highlights: [
          "Les photos ne quittent jamais l’appareil, vérifié requête par requête",
          "L’affinage des bords fait passer mon jeu de 35 photos de 3,0 à 4,0 sur 4",
          "Accessible au clavier, aucune erreur axe, Lighthouse 97–100",
        ],
      },
      6: {
        title: "Bonacord — Demandes d’achat et validations",
        description:
          "Les employés rédigent des demandes d’achat, leur responsable les valide (le directeur aussi au-delà de 50 000 MAD), puis la finance vérifie le budget et émet un bon de commande numéroté en PDF. Chaque modification est enregistrée dans un journal d’audit, et la finance dispose de rapports avec graphiques et exports CSV. Une démo avec une entreprise fictive et un compte en un clic pour chaque rôle, en français et en anglais.",
        highlights: [
          "Circuit de validation en fonction pure testée, appliqué dans une transaction verrouillée",
          "Journal d’audit en ajout seul, écrit par des triggers ; rôle base de données à privilèges minimaux",
          "Testé avec 60 000 demandes : requêtes lentes ramenées de 109 ms maximum à 10 ms ou moins",
        ],
      },
      7: {
        title: "Pilote — Gestion d’auto-école",
        description:
          "Une application d’auto-école avec une API REST Laravel et un front React, en français, anglais et arabe (de droite à gauche). Elle couvre les dossiers des élèves, les paiements vérifiés à partir des reçus bancaires déposés, les demandes de leçons avec un planning hebdomadaire, les résultats d’examen, les rappels, une attestation de fin de formation et des tickets de support, pour quatre rôles avec des permissions modifiables. Une démo : l’école, les élèves et les données sont fictifs.",
        highlights: [
          "Contrôleurs légers, classes d’action, Form Requests et API Resources ; permissions modifiables (spatie) séparées des règles de propriété dans des Policies",
          "Double réservation empêchée dans la base avec des transactions et des verrous de ligne ; montants stockés en centimes entiers",
          "277 tests Pest avec chaque endpoint vérifié pour chaque rôle, 103 tests Vitest et 9 parcours Playwright, tous lancés par GitHub Actions",
          "Conçu d’abord dans Figma ; une seule mise en page pour les deux sens de lecture, avec l’arabe prévu dès le premier composant",
        ],
      },
      8: {
        title: "OKY WebCraft — Vitrine d’agence digitale",
        description:
          "Un site web moderne en React pour l’agence Oky WebCraft, conçu pour présenter ses services, avec une interface conviviale, des animations fluides et un design responsive pour une expérience client engageante.",
        highlights: [
          "Animations fluides avec Framer Motion",
          "Entièrement responsive, du téléphone au bureau",
          "Interface multilingue (i18n)",
        ],
      },
      9: {
        title: "Candidature — Suivi de candidatures",
        description:
          "Mon premier projet Symfony : une application multi-utilisateur pour suivre une recherche d’emploi. Elle garde chaque candidature avec son statut, son historique et le CV envoyé, rappelle les relances et importe un fichier Excel ou CSV après un aperçu. En français, anglais et arabe (de droite à gauche), en thème clair ou sombre. Le compte de démonstration utilise des données fictives.",
        highlights: [
          "Chaque utilisateur n’accède qu’à ses propres données : chaque route est testée en tant que visiteur, propriétaire et autre utilisateur",
          "Les e-mails de rappel passent par Scheduler et Messenger, avec de nouvelles tentatives et un échec visible",
          "169 tests PHPUnit et PHPStan niveau 8",
        ],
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
