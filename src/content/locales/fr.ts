import { confirmed, topOfClassWording } from "../confirmations";
import type { SiteCopy } from "../types";

/**
 * French copy, translated from en.ts. Same structure, keys and order as the
 * English copy; media ids, slugs, tones and links are unchanged. Do not add a
 * claim that is not in the English copy or in its sources.
 */
export const fr: SiteCopy = {
  projects: {
    "maison-ondaine": {
      tagline: "Bijouterie en ligne immersive",
      chips: [{ label: "En développement", tone: "accent" }, { label: "Projet personnel · marque fictive" }],
      summary:
        "Mon propre projet d’ingénierie créative : une bijouterie en ligne immersive où six pièces tournent sur un présentoir et où chaque photo de produit a sa loupe. Pensée pour le français, l’anglais et l’arabe, mise en page de droite à gauche comprise. La marque, ses pièces, ses prix et ses photographies générées par IA sont fictifs.",
      meta: [
        { label: "Ingénierie", value: "Frontend créatif · routage multilingue · visualisation des produits" },
        { label: "Réalisé avec", value: "Next.js 16 · React 19 · TypeScript · Motion · PostgreSQL" },
        { label: "Testé avec", value: "Tests navigateur Playwright · contrôles d’accessibilité axe" },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneNote: "Projet personnel · marque fictive · illustrations à la place de ses photographies générées par IA",
      caseStudy: {
        seoTitle: "Maison Ondaine, une bijouterie en ligne",
        seoDescription:
          "Étude de cas : un projet personnel d’ingénierie créative, une bijouterie en ligne trilingue organisée en scènes, avec un présentoir tournant et une loupe sur chaque photographie. Marque fictive, en développement.",
        lead: "Un projet indépendant d’ingénierie créative : une bijouterie en ligne organisée en scènes, où les pièces tournent sur un présentoir, où chaque photographie a sa loupe, et qui se lit en français, en anglais et en arabe.",
        chips: [
          { label: "En développement", tone: "accent" },
          { label: "Projet personnel · marque fictive" },
          { label: "Photos générées par IA" },
        ],
        facts: [
          { label: "Mon rôle", value: "Concept, design et développement frontend" },
          { label: "Période", value: "2026 · aperçu privé, pas de démo publique" },
          { label: "Plateforme", value: "Web, ordinateur et téléphone" },
          { label: "Langues", value: "Français · anglais · arabe, de droite à gauche" },
        ],
        heroLabels: [],
        heroCaption:
          "La scène des bagues sur ordinateur et sur téléphone. Données de démonstration : les pièces, les prix et les photographies sont fictifs.",
        overview: [
          "Maison Ondaine est mon propre projet, pas une mission client : une boutique en ligne pour une marque de bijoux fictive, conçue pour explorer l’e-commerce immersif. Elle cherche comment un petit bijoutier pourrait présenter quelques pièces avec soin : une scène à la fois, la photographie aussi grande que l’écran le permet.",
          "La marque, ses pièces, ses prix et sa campagne sont inventés, et chaque photographie est générée par IA ; l’interface le signale dans chaque scène. Je l’ai conçue et développée seul, avec l’aide de l’IA.",
        ],
        contribution: [
          "Direction artistique et design d’interface, dessinés dans Pencil avant toute ligne de code",
          "Frontend de la boutique en Next.js et React : scènes, pages produit, loupe et transitions",
          "Routage trilingue et mise en page de droite à gauche pour l’arabe",
          "Tests navigateur avec Playwright et contrôles d’accessibilité automatisés avec axe",
        ],
        decisions: [
          {
            title: "Mettre en scène quelques pièces",
            body: "Des scènes plutôt qu’une grille de produits : une pièce au premier plan, les autres qui tournent derrière elle, et une simple liste à un clic, pour qui préfère parcourir d’un coup d’œil.",
            figures: [{ media: "jw-home-dark", caption: "Scène Aube : les nouveautés sur le présentoir tournant." }],
          },
          {
            title: "Montrer le détail sur un petit écran",
            body: "Une loupe sur chaque photographie de produit, pour examiner une pierre sans quitter la page.",
            figures: [{ media: "jw-loupe", caption: "La loupe sur la Bague Étoile." }],
          },
          {
            title: "Changer de vue sans perdre le fil",
            body: "Les transitions de vue mènent le visiteur d’une scène à sa liste, et inversement. Si les animations réduites sont activées, les pages se remplacent simplement.",
            figures: [{ media: "jw-selection-dark", caption: "La vue en liste d’une scène." }],
          },
          {
            title: "Trois langues, un seul jeu de composants",
            body: "L’arabe utilise les mêmes composants, mis en miroir de droite à gauche, avec sa propre police.",
            figures: [{ media: "jw-home-ar-dark", caption: "La même scène en arabe." }],
          },
        ],
        demos: [
          { media: "jw-home-light", caption: "La scène d’accueil en thème clair." },
          { media: "jw-home-ar-light", caption: "En arabe, thème clair." },
          { media: "jw-loupe-ar", caption: "La loupe en arabe." },
          { media: "jw-mobile-dark", caption: "La scène sur téléphone, thème sombre." },
          { media: "jw-mobile-light", caption: "La scène sur téléphone, thème clair." },
          { media: "jw-mobile-product", caption: "Page produit avec la loupe." },
        ],
        stack: {
          title: "Stack et qualité",
          columns: [
            { title: "Réalisé avec", items: ["Next.js 16", "React 19", "TypeScript", "Motion", "PostgreSQL"] },
            {
              title: "Testé avec",
              items: ["Tests navigateur Playwright", "Contrôles d’accessibilité axe", "Styles pour animations réduites"],
            },
            {
              title: "Données et sécurité",
              items: [
                "Inventaire fictif, signalé dans l’interface",
                "Origines autorisées et contrôles CSRF",
                "Cookies de session HttpOnly pour le back-office",
              ],
            },
          ],
        },
        links: [
          { label: "Démo en ligne", state: "Aperçu privé uniquement" },
          { label: "Dépôt", state: "Privé" },
          { label: "Présentation", state: "Demandez une démo en partage d’écran", href: "#contact" },
        ],
      },
    },

    "store-manager": {
      tagline: "Back-office de la boutique en ligne",
      chips: [{ label: "En développement", tone: "accent" }, { label: "Modules ERP prévus" }],
      summary:
        "Le back-office de Maison Ondaine : catalogue, collections, médiathèque, prix indexés sur le cours de l’or et scènes de la page d’accueil, avec brouillons, relecture et publication. En français et en arabe, en thèmes clair et sombre.",
      meta: [
        { label: "Ingénierie", value: "Règles de prix · circuit de relecture · brouillons et publication" },
        { label: "Réalisé avec", value: "Next.js · React · TypeScript · PostgreSQL" },
        { label: "Testé avec", value: "Tests de bout en bout Playwright · vérifications au clavier en français et en arabe" },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneLabels: [
        {
          title: "Cours de l’or",
          body: "Un cours par carat et par devise. Approuver un prix exige de ressaisir le mot de passe.",
        },
        {
          title: "Prix calculé",
          body: "Établi à partir du cours de l’or et de la façon, converti et arrondi si besoin, en arithmétique décimale exacte.",
        },
        {
          title: "Vérifier et publier",
          body: "Un nouveau cours affiche la liste des prix approuvés qu’il rendrait obsolètes. Rien de ce qui est en vente ne change tant qu’un nouveau prix n’est pas approuvé, activé et publié.",
        },
        {
          title: "Boutique en ligne",
          body: "N’affiche que le contenu publié. Les brouillons restent privés jusqu’à ce que quelqu’un les publie.",
        },
      ],
      caseStudy: {
        seoTitle: "Store Manager, un back-office de bijouterie",
        seoDescription:
          "Étude de cas : le back-office de Maison Ondaine, avec des prix établis à partir du cours de l’or et aucune publication sans relecture. En développement, données de test.",
        lead: "Le back-office de Maison Ondaine : des prix établis à partir du cours de l’or, et rien n’arrive dans la boutique tant qu’il n’a pas été relu et publié.",
        chips: [{ label: "En développement", tone: "accent" }, { label: "Modules ERP prévus" }],
        facts: [
          { label: "Mon rôle", value: "Design et développement full-stack" },
          { label: "Période", value: "2026 · aperçu privé" },
          { label: "Plateforme", value: "Back-office web, thèmes clair et sombre" },
          { label: "Langues", value: "Français · arabe, de droite à gauche" },
        ],
        heroLabels: [],
        heroCaption: "Les couches représentent des écrans de la version locale, avec des données de test. Choisissez une couche pour voir son rôle.",
        overview: [
          "C’est dans Store Manager, volet du même projet personnel, que se préparent le catalogue, les collections, les photographies, les prix et la page d’accueil de la boutique. Il repose sur une règle : rien ne change dans la boutique sans publication.",
          "Le plus difficile, ce sont les prix. Ceux d’un bijoutier suivent le cours de l’or : le système les calcule donc, les signale quand le cours change, et ne laisse jamais un calcul atteindre la boutique sans approbation.",
        ],
        contribution: [
          "Design de l’interface du back-office, en français et en arabe",
          "Modèle de tarification : cours de l’or, taux de change, arrondis et approbations",
          "Brouillons, relecture et publication pour le catalogue et les scènes de la page d’accueil",
          "Couche de données sur PostgreSQL, avec des tests de bout en bout sous Playwright",
        ],
        decisions: [
          {
            title: "Des prix qui suivent le cours de l’or",
            body: "Chaque prix est calculé à partir du cours de l’or, de la façon, des autres frais et des taxes, converti quand le cours est dans une autre devise et, si la boutique le souhaite, arrondi à son palier. Le calcul se fait en arithmétique décimale exacte, jamais en virgule flottante.",
            figures: [
              {
                media: "cms-pricing",
                caption: "La page Prix : préparation des prix calculés, et deux bijoux de test encore à prix fixe. Version locale, données de test.",
              },
            ],
          },
          {
            title: "Un nouveau cours ne doit pas changer ce qui est en vente",
            body: "Avant d’enregistrer un changement de cours, le back-office liste les prix approuvés qu’il rendrait obsolètes. Le prix en vente reste en place jusqu’à ce qu’un nouveau prix soit approuvé, activé et publié.",
            figures: [
              {
                media: "cms-review-light",
                caption: "L’étape « Vérifier et publier », ici pour un brouillon de la page d’accueil : ce qui change et les vérifications à régler d’abord. Version locale, données de test.",
              },
            ],
          },
          {
            title: "Protéger les valeurs dont tout dépend",
            body: "Approuver ou activer un prix, ou modifier un taux de change, une source de taux ou une règle d’arrondi, oblige à saisir à nouveau le mot de passe.",
            figures: [{ media: "cms-gold-rates", caption: "Cours de l’or par carat et par devise. Version locale, données de test." }],
          },
          {
            title: "Modifier la page d’accueil sans la casser",
            body: "Les scènes se modifient sous forme de brouillons enregistrés automatiquement, prévisualisés, puis relus et publiés.",
            figures: [
              {
                media: "cms-builder-dark",
                caption: "Éditeur de page d’accueil, thème sombre. Version locale, données de test.",
              },
            ],
          },
        ],
        demos: [
          { media: "cms-dashboard-dark", caption: "Tableau de bord, thème sombre. Version locale, données de test." },
          { media: "cms-dashboard-light", caption: "Tableau de bord, thème clair. Version locale, données de test." },
          {
            media: "cms-product-light",
            caption: "Éditeur de produit avec un produit de démonstration. Version locale, données de test.",
          },
          { media: "cms-mobile-dashboard", caption: "Tableau de bord sur téléphone. Version locale, données de test." },
        ],
        stack: {
          title: "Stack et qualité",
          columns: [
            {
              title: "Réalisé avec",
              items: ["Next.js", "React", "TypeScript", "PostgreSQL, couche de données native"],
            },
            {
              title: "Testé avec",
              items: [
                "Tests de bout en bout Playwright",
                "Contrôles d’accessibilité axe",
                "Vérifications au clavier en français et en arabe",
              ],
            },
            {
              title: "Données et sécurité",
              items: [
                "Arithmétique décimale exacte pour les montants",
                "Mot de passe redemandé pour les validations et les taux de change",
                "Origines autorisées, contrôles CSRF, cookies HttpOnly",
              ],
            },
          ],
        },
        links: [
          { label: "Démo en ligne", state: "Aperçu privé uniquement" },
          { label: "Dépôt", state: "Privé" },
          { label: "Présentation", state: "Demandez une démo en partage d’écran", href: "#contact" },
        ],
      },
    },

    beenajah: {
      tagline: "Marketplace de cours particuliers",
      chips: [{ label: "En ligne", tone: "accent" }, { label: "En interne · 2024–25" }],
      summary:
        "Une marketplace de cours particuliers en Algérie. Seul développeur frontend, j’en portais tout le frontend Nuxt 3 : rendu côté serveur, SEO, français et arabe de droite à gauche, temps réel et tests Vitest.",
      meta: [
        { label: "Mon rôle", value: "Seul développeur frontend · mai 2024 – mai 2025" },
        { label: "Ingénierie", value: "Rendu serveur · SEO · français et arabe de droite à gauche · tests Vitest" },
        { label: "Réalisé avec", value: "Nuxt 3 · Vue 3 · TypeScript · Vuetify 3 · Pinia" },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneNote: "Site public · illustrations à la place des captures de décembre 2026",
      caseStudy: {
        seoTitle: "Beenajah, une marketplace de cours particuliers",
        seoDescription:
          "Étude de cas : une marketplace de cours particuliers en Algérie, dont j’ai été le seul développeur frontend pendant un an, avec Nuxt 3, Vue 3 et TypeScript.",
        lead: "Une marketplace de cours particuliers en Algérie, où les élèves trouvent un professeur par matière, niveau, prix et wilaya. J’en ai été le seul développeur frontend pendant un an, avec Nuxt 3, Vue 3 et TypeScript.",
        chips: [{ label: "En ligne", tone: "accent" }, { label: "En interne · Beenajah" }],
        facts: [
          { label: "Mon rôle", value: "Seul développeur frontend" },
          { label: "Contexte", value: "Beenajah, Alger" },
          { label: "Période", value: "Mai 2024 – mai 2025" },
          { label: "Plateforme", value: "Web, du téléphone à l’ordinateur" },
        ],
        heroLabels: [
          { title: "Accueil · 1440", body: "" },
          { title: "Annonces · recherche", body: "" },
          { title: "Maquette · Mes annonces", body: "" },
          { title: "Accueil et annonces · 375", body: "" },
          {
            title: "Site public et maquettes",
            body: "Illustrations à la place des captures du site en ligne de décembre 2026, après mon départ (il a pu changer depuis), et d’une maquette de 2024.",
          },
        ],
        overview: [
          "Beenajah met en relation des élèves et des professeurs particuliers en Algérie. Les élèves cherchent des annonces par matière, niveau, prix et wilaya, puis contactent un professeur ; les professeurs publient des annonces avec leur tarif horaire et leur type de cours.",
          "De mai 2024 à mai 2025, j’ai été le seul développeur frontend. J’étais responsable de l’application Nuxt 3, de sa gestion d’état avec Pinia et de sa connexion à une API REST Laravel, et j’ai assuré seul la maintenance du code, en développant les fonctionnalités à partir des maquettes Figma avec les designers et les développeurs backend.",
        ],
        contribution: [
          "Interfaces responsives et réutilisables en Vue 3, Nuxt 3 et Vuetify 3",
          "État géré avec Pinia ; API REST Laravel via Axios",
          "Rendu côté serveur, authentification, SEO et performance ; tests frontend avec Vitest",
          "Une interface en français et en arabe, avec la prise en charge de l’arabe de droite à gauche ; fonctionnalités temps réel avec Laravel Echo et Pusher",
        ],
        decisions: [
          {
            title: "Des pages publiques lisibles par les moteurs de recherche",
            body: "Les pages de matières ont leur propre adresse, comme /cours/mathematiques. Le rendu serveur avec Nuxt 3, le SEO et la performance faisaient partie de mon travail sur l’application.",
            figures: [
              {
                media: "bn-cours",
                caption:
                  "Annonces de toutes les matières sur le site public, décembre 2026. Les photos des professeurs sont pixellisées.",
              },
            ],
          },
          {
            title: "Une seule interface, du téléphone à l’ordinateur",
            body: "J’ai développé l’interface à partir de composants Vue réutilisables, sur Vuetify 3, avec une mise en page qui fonctionne du téléphone au grand écran. Sur téléphone, les filtres de recherche passent à la ligne et les cartes d’annonces s’empilent sur une seule colonne.",
            figures: [
              { media: "bn-m-home", caption: "Accueil sur téléphone, site public, décembre 2026." },
              { media: "bn-m-cours", caption: "Filtres de recherche sur téléphone, même capture." },
            ],
          },
          {
            title: "Le français et l’arabe, de droite à gauche",
            body: "La plateforme a été conçue pour le français et l’arabe. Pendant mon passage, j’ai mis en place ses traductions dans toute l’interface et la prise en charge de l’arabe de droite à gauche. Le site public s’affiche aujourd’hui seulement en français, de gauche à droite, sans sélecteur de langue (vérifié en décembre 2026) : aucun écran en arabe n’est donc présenté ici.",
            figures: [],
          },
          {
            title: "Des mises à jour poussées par le serveur",
            body: "Certains écrans doivent changer dès qu’un événement se produit sur le serveur. J’ai ajouté des fonctionnalités temps réel avec Laravel Echo et Pusher.",
            figures: [],
          },
        ],
        demos: [
          {
            media: "bn-xd-form",
            caption:
              "Maquette de 2024 pour la création d’une annonce, et non une capture du site en ligne.",
          },
          {
            media: "bn-home",
            caption: "Page d’accueil du site public, décembre 2026. Les photos des professeurs sont pixellisées.",
          },
        ],
        status: {
          title: "État du projet",
          rows: [
            {
              label: "Publication",
              chip: { label: "En ligne", tone: "accent" },
              body: "Le site est accessible publiquement à l’adresse beenajah.com.",
            },
            {
              label: "Images",
              chip: { label: "Illustrations" },
              body: "Des illustrations remplacent les captures du portfolio en ligne, réalisées en décembre 2026, après mon départ en mai 2025 : le site peut différer de la version sur laquelle j’ai travaillé.",
            },
            {
              label: "Maquettes",
              chip: { label: "Signalées comme maquettes" },
              body: "Deux illustrations remplacent des écrans des maquettes de 2024 et sont présentées comme telles, pas comme le produit.",
            },
          ],
        },
        stack: {
          title: "Stack et méthode",
          columns: [
            {
              title: "Réalisé avec",
              items: ["Vue 3 et Nuxt 3", "TypeScript", "Vuetify 3", "Pinia, VueUse et VeeValidate"],
            },
            {
              title: "Connecté à",
              items: ["Une API REST Laravel, via Axios", "Laravel Echo et Pusher", "Français et arabe, de droite à gauche"],
            },
            {
              title: "Chantiers",
              items: ["Rendu côté serveur et SEO", "Authentification et tests Vitest", "Performance"],
            },
          ],
        },
        links: [
          { label: "Site en ligne", state: "beenajah.com", href: "https://beenajah.com" },
          { label: "Dépôt", state: "Privé · code de l’entreprise" },
          { label: "Présentation", state: "Posez-moi vos questions sur le projet", href: "#contact" },
        ],
      },
    },

    "india-mahdavi-erp": {
      tagline: "ERP interne pour un studio de design",
      chips: [{ label: "Lancé", tone: "accent" }, { label: "White Bay · 2023–24" }],
      summary:
        "Un ERP de back-office interne pour un studio de design, lancé et utilisé par son équipe : catalogue, stock, devis, commandes et factures, dans des tableaux denses avec filtres avancés.",
      meta: [
        { label: "Mon rôle", value: "Développement frontend chez White Bay Limited · avr. 2023 – mai 2024" },
        { label: "Ingénierie", value: "Modules commerciaux et stock · composant de tableau partagé · recherche avancée" },
        { label: "Réalisé avec", value: "React · TypeScript · Redux Toolkit · React Table · API REST Laravel" },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneNote: "Écrans client · illustrations sans aucune donnée client",
      caseStudy: {
        seoTitle: "India Mahdavi ERP, un ERP interne pour un studio de design",
        seoDescription:
          "Étude de cas : l’ERP interne en React et TypeScript du studio de design India Mahdavi, développé chez White Bay Limited et lancé. Présenté avec des illustrations de substitution, sans données client.",
        lead: "Un ERP de back-office interne pour le studio de design India Mahdavi : produits, prix, stock, devis, commandes, factures et projets dans une seule application React. Développé chez White Bay Limited ; j’y ai travaillé d’avril 2023 à mai 2024.",
        chips: [{ label: "Lancé", tone: "accent" }, { label: "Projet client · White Bay Limited" }],
        facts: [
          { label: "Mon rôle", value: "Développement frontend" },
          { label: "Contexte", value: "White Bay Limited, pour le studio" },
          { label: "Période", value: "Avr. 2023 – mai 2024" },
          { label: "Plateforme", value: "Application web pour l’équipe du studio" },
        ],
        heroLabels: [
          { title: "Accueil · modules", body: "" },
          { title: "Produits · recherche avancée", body: "" },
          { title: "Produits · liste", body: "" },
          { title: "Studio · projets", body: "" },
          {
            title: "Illustrations à la place des écrans client",
            body: "Les originaux ont été capturés pendant le développement, en 2023 et 2024, avec les noms des clients, les prix et les codes produit masqués. Ces illustrations ne contiennent aucune donnée client.",
          },
        ],
        overview: [
          "India Mahdavi est un studio de design. Son ERP rassemble les données du studio dans une seule application web : un catalogue de produits avec prix et stock, les devis, commandes et factures, la comptabilité, les projets, un annuaire et des statistiques.",
          "J’y ai travaillé chez White Bay Limited d’avril 2023 à mai 2024, au sein d’une équipe de développeurs frontend et backend. Le frontend est en React et TypeScript, réalisé à partir de maquettes Figma et branché sur une API REST Laravel. L’ERP a été lancé et utilisé par l’équipe du studio ; c’est un back-office interne, pas un site public.",
        ],
        contribution: [
          "Factures et prix, avec des contributions aux devis, commandes et paiements",
          "Écrans de stock et commandes fournisseurs ; participation aux transferts de stock et aux variantes de produits",
          "Le composant de tableau partagé, avec ses sections de recherche et de filtres",
          "Textes de l’interface en français et en anglais ; slices Redux Toolkit pour le tableau, la production, les annuaires et les utilisateurs",
        ],
        decisions: [
          {
            title: "Dix modules, un seul point d’entrée",
            body: "L’écran d’accueil dispose les modules du studio autour de sa signature : produits, prix, stock, devis, commandes, factures, suivi, studio, annuaire et statistiques. Chacun ouvre ses propres listes et formulaires.",
            figures: [
              {
                media: "im-home",
                caption: "Écran d’accueil de l’ERP, une entrée par module. Capturé pendant le développement.",
              },
            ],
          },
          {
            title: "Un catalogue où l’on trouve ce qu’on cherche",
            body: "La recherche avancée filtre les produits par famille, fournisseur, stock, couleur, matière, catégorie, projet et fiche parente, et des raccourcis de collection indiquent combien de produits chacune contient.",
            figures: [
              {
                media: "im-filters",
                caption: "Liste des produits, recherche avancée ouverte. Les codes produit et les prix sont masqués.",
              },
            ],
          },
          {
            title: "Des données denses dans un seul composant de tableau",
            body: "Les listes partagent un même composant de tableau, que j’ai construit sur React Table à partir de septembre 2023 : colonnes triables, nombre de lignes par page, sélection de lignes avec actions groupées. J’ai aussi développé des écrans qui l’utilisent, comme les produits, les factures et les annuaires.",
            figures: [
              {
                media: "im-products",
                caption:
                  "Liste des produits dans le tableau partagé, surmontée des compteurs de collections et des totaux. Les codes et les prix sont masqués.",
              },
            ],
          },
        ],
        demos: [
          {
            media: "im-projects",
            caption:
              "Projets du studio par type, date de début, livraison estimée et statut, un module développé surtout par un collègue. Les noms des projets et des clients sont masqués.",
          },
        ],
        status: {
          title: "État du projet",
          rows: [
            {
              label: "Publication",
              chip: { label: "Lancé", tone: "accent" },
              body: "L’ERP a été lancé et utilisé par le studio. J’y ai travaillé jusqu’en mai 2024.",
            },
            {
              label: "Accès",
              chip: { label: "Back-office interne" },
              body: "Une application interne pour l’équipe du studio, pas un site public : il n’existe donc aucune adresse vers laquelle renvoyer.",
            },
            {
              label: "Écrans",
              chip: { label: "Illustrations" },
              body: "Des illustrations, sans aucune donnée client. Le portfolio en ligne montre des captures du développement, en 2023 et 2024, avec les noms des clients, les prix et les codes produit masqués.",
            },
          ],
        },
        stack: {
          title: "Stack et méthode",
          columns: [
            {
              title: "Réalisé avec",
              items: [
                "React et TypeScript",
                "Redux et Redux Toolkit",
                "React Table et React Router",
                "Styled Components, Bootstrap et Reactstrap",
              ],
            },
            {
              title: "Connecté à",
              items: ["Une API REST Laravel", "i18next, en français et en anglais", "Les maquettes Figma comme référence"],
            },
            {
              title: "Livré",
              items: ["Chez White Bay Limited", "Avec Git, au sein d’une équipe de développeurs", "Jusqu’en mai 2024"],
            },
          ],
        },
        links: [
          { label: "Site en ligne", state: "Back-office interne · pas d’adresse publique" },
          { label: "Dépôt", state: "Privé · projet client" },
          { label: "Présentation", state: "Posez-moi vos questions sur le projet", href: "#contact" },
        ],
      },
    },

    "altrnativ-secure": {
      tagline: "Application VPN React Native de protection DNS",
      chips: [{ label: "Application interne", tone: "accent" }, { label: "White Bay · 2024" }],
      summary:
        "Une application React Native interne, réservée au personnel autorisé, qui protège le trafic DNS d’un téléphone grâce à un tunnel VPN natif. Ma part : l’adaptateur entre React Native et le module VPN natif, le débogage natif, et un tunnel qui suit la session.",
      meta: [
        { label: "Mon rôle", value: "Développement mobile chez White Bay Limited · janv. – juin 2024" },
        { label: "Ingénierie", value: "Interopérabilité React Native et natif · débogage natif · cycle de vie du tunnel" },
        {
          label: "Réalisé avec",
          value: confirmed.iosBridgeWork
            ? "React Native · TypeScript · code natif Kotlin et Swift"
            : "React Native · TypeScript · code natif Kotlin",
        },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneNote: "Illustrations à la place des captures Android des tests de 2024",
      sceneLabels: [
        { title: "Connexion", body: "Réservée au personnel autorisé" },
        { title: "Accueil", body: "Bouclier désactivé, un bouton pour l’activer" },
        { title: "Réglages", body: "Écran Android natif, jusqu’en mai 2024" },
      ],
      caseStudy: {
        seoTitle: "Altrnativ Secure, une application VPN en React Native",
        seoDescription:
          "Étude de cas : une application React Native interne qui protège le trafic DNS d’un téléphone en DNS over HTTPS, via un module VPN natif relié à React Native. Développée chez White Bay Limited.",
        lead: "Une application React Native interne qui protège le trafic DNS d’un téléphone en DNS over HTTPS, via un tunnel VPN qui tourne en code natif. Chez White Bay Limited, pour un client, j’ai relié ce code natif à React Native.",
        chips: [{ label: "Application interne", tone: "accent" }, { label: "Projet client · White Bay Limited" }],
        facts: [
          { label: "Mon rôle", value: "React Native et intégration native" },
          { label: "Contexte", value: "White Bay Limited, pour un client" },
          { label: "Période", value: "Janv. – juin 2024" },
          { label: "Plateforme", value: "Android · pont iOS début 2024" },
        ],
        heroLabels: [
          { title: "Connexion", body: "Réservée au personnel autorisé" },
          { title: "Accueil", body: "Bouclier désactivé, un bouton pour l’activer" },
          { title: "Réglages", body: "Écran Android natif, jusqu’en mai 2024" },
        ],
        overview: [
          "Altrnativ Secure protège le trafic DNS d’un téléphone. Bouclier activé, un tunnel VPN en code natif envoie les requêtes DNS de l’appareil vers un résolveur DNS over HTTPS, et l’application liste chaque requête, résolue ou bloquée. C’est une application interne à accès restreint, réservée au personnel autorisé, qui n’a jamais été distribuée publiquement.",
          "J’ai travaillé sur l’application React Native chez White Bay Limited de janvier à juin 2024. L’application et son architecture existaient déjà, et un autre développeur relisait et fusionnait mes modifications. Le VPN lui-même tourne dans un module natif que je n’ai pas écrit, remplacé en mai 2024 par une nouvelle bibliothèque native écrite par un autre développeur. Mon travail se situait à la jonction des deux : j’ai débogué le module natif, développé l’adaptateur qui le relie à React Native et les parcours de l’application autour du tunnel, puis migré React Native vers 0.74.",
        ],
        contribution: [
          "L’adaptateur qui relie le module VPN natif à React Native, et le débogage de ce module sur Android",
          ...(confirmed.iosBridgeWork ? ["Intégration du pont Swift et Objective-C existant sur iOS"] : []),
          "Cycle de vie du tunnel : état relu à l’ouverture, arrêt à la déconnexion, connexion dès l’ouverture de l’application, en option",
          "Connexion OpenID Connect réservée au personnel autorisé, avec une session conservée d’un lancement à l’autre",
          "Journal des requêtes DNS dans l’application, filtré entre requêtes résolues et bloquées",
          "Migration de React Native 0.69 vers 0.74 avec le passage à la nouvelle bibliothèque native ; signature des versions Android",
        ],
        decisions: [
          {
            title: "Relier React Native à un VPN natif",
            body: `Le VPN tourne dans du code natif écrit par d’autres, différent sur chaque plateforme. Sur Android, j’ai débogué ce module et écrit l’adaptateur qui l’expose à React Native : les écrans peuvent démarrer et arrêter le tunnel et lire son état, tandis que l’interface et son état restent partagés${confirmed.iosBridgeWork ? " ; sur iOS, un pont Swift et Objective-C existant a été intégré de la même façon" : ""}. En mai 2024, l’application est passée à une nouvelle bibliothèque native : j’ai migré React Native de 0.69 à 0.74 et supprimé l’ancien code natif.`,
            figures: [
              {
                media: "alt-settings",
                caption: "Un écran Android natif du premier module natif de l’application, début 2024. Il a disparu avec ce code en mai 2024.",
              },
            ],
          },
          {
            title: "Un tunnel qui suit la session",
            body: "Le tunnel tourne en dehors de l’application : ce qu’elle affiche peut donc s’écarter de ce que fait le tunnel. L’application relit l’état du tunnel à chaque ouverture, l’arrête à la déconnexion et peut le connecter dès son ouverture, un choix conservé d’un lancement à l’autre.",
            figures: [{ media: "alt-home", caption: "Écran d’accueil, bouclier désactivé, dans l’émulateur Android." }],
          },
          {
            title: "Une connexion réservée au personnel autorisé",
            body: "L’application est réservée au personnel autorisé. Elle connecte l’utilisateur en OpenID Connect et n’ouvre l’accès qu’aux comptes autorisés pour elle. La session est conservée d’un lancement à l’autre.",
            figures: [{ media: "alt-login", caption: "Écran de connexion, dans l’émulateur Android." }],
          },
          {
            title: "Des bugs traqués avec la QA et le client",
            body: "Les corrections étaient vérifiées selon un cahier de recette, avec des cas comme une connexion valide ou invalide, la reconnexion après une coupure réseau et la déconnexion. Pour remonter à l’origine des problèmes, l’application affiche les requêtes DNS traitées par le tunnel, filtrées entre résolues et bloquées.",
            figures: [],
          },
        ],
        demos: [],
        stack: {
          title: "Stack et qualité",
          columns: [
            {
              title: "Réalisé avec",
              items: ["React Native 0.74", "TypeScript", "Store Redux Toolkit avec redux-persist", "i18next et Axios"],
            },
            {
              title: "Côté natif",
              items: [
                "Adaptateur vers le module VPN natif Kotlin, Android",
                ...(confirmed.iosBridgeWork ? ["Pont Swift et Objective-C, iOS"] : []),
                "Connexion OpenID Connect",
              ],
            },
            {
              title: "Vérifié avec",
              items: ["Jest et Testing Library", "Un cahier de recette", "La QA et le client, sur appareils"],
            },
          ],
        },
        links: [
          { label: "Fiche sur les stores", state: "Application interne · non distribuée publiquement" },
          { label: "Dépôt", state: "Privé · projet client" },
          { label: "Présentation", state: "Posez-moi vos questions sur le projet", href: "#contact" },
        ],
      },
    },

    santedom: {
      tagline: "Landing pages en français et en arabe",
      chips: [{ label: "En ligne", tone: "accent" }, { label: "Projet client · 2026" }],
      summary:
        "Deux landing pages pour un service de soins à domicile. Le français et l’arabe partagent un même balisage, mis en miroir grâce aux propriétés CSS logiques. Sur téléphone, la page services affiche une barre d’appel une fois le hero sorti de l’écran et la masque de nouveau à la dernière section d’appel.",
      meta: [
        {
          label: "Ingénierie",
          value: "De droite à gauche sans seconde base de code · breakpoints dès 360 px · mise en page centrée sur l’appel",
        },
        { label: "Réalisé avec", value: "Next.js 15 · React 19 · TypeScript · CSS et modules CSS" },
        {
          label: "Référencement et mesure",
          value: "Page services exclue des moteurs de recherche · Meta Pixel pour la mesure publicitaire · polices intégrées au build",
        },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneLabels: [
        { title: "Français · de gauche à droite", body: "" },
        { title: "العربية · من اليمين إلى اليسار", body: "" },
      ],
      caseStudy: {
        seoTitle: "SantéDom, des landing pages en français et en arabe",
        seoDescription:
          "Étude de cas : deux landing pages pour un service de soins à domicile, un seul balisage pour le français et l’arabe, et une barre d’appel pour les visiteurs de la page services sur téléphone. Projet client, 2026.",
        lead: "Deux landing pages pour un service de soins à domicile, en français et en arabe. Un seul balisage se lit dans les deux sens, et sur téléphone la page services garde une barre d’appel à portée de main.",
        chips: [{ label: "En ligne", tone: "accent" }, { label: "Projet client · 2026" }],
        facts: [
          { label: "Mon rôle", value: "Design et développement frontend" },
          { label: "Période", value: "2026 · projet client, en ligne" },
          { label: "Pages", value: "Page d’accueil et page services" },
          { label: "Langues", value: "Français · arabe, de droite à gauche" },
        ],
        heroLabels: [
          { title: "Français", body: "De gauche à droite" },
          { title: "العربية", body: "De droite à gauche" },
          {
            title: "Un seul jeu de composants",
            body: "Les propriétés CSS logiques inversent la mise en page : mêmes pages, même balisage.",
          },
        ],
        overview: [
          "SantéDom envoie des médecins et des infirmiers au domicile des patients. Son site compte deux landing pages, qui mènent toutes deux à une seule action : un appel téléphonique. La page d’accueil présente le service ; la page services, conçue pour les visiteurs venus des publicités Meta, met d’abord en avant les soins proposés.",
          "Les deux pages existent en français et en arabe. Plutôt qu’une seconde version arabe, chaque page est un seul jeu de composants qui affiche l’une ou l’autre langue, et ses styles utilisent des propriétés logiques : la mise en page s’inverse d’elle-même pour la lecture de droite à gauche.",
        ],
        contribution: [
          "Design et développement frontend des deux landing pages, en français et en arabe, avec l’aide de l’IA",
          "Composants de la page services, organisés en atomes, molécules et organismes",
          "Mises en page sur quatre breakpoints, des téléphones de moins de 360 px à l’ordinateur",
          "Liens d’appel, textes, sélecteur de langue et routage, couverts par des tests",
        ],
        decisions: [
          {
            title: "Deux langues, deux sens de lecture",
            body: "Chaque page est un seul jeu de composants pour les deux langues, avec les textes français et arabes rangés côte à côte. Les espacements et le placement reposent sur les propriétés CSS logiques : la page arabe s’inverse d’elle-même, sans seconde base de code.",
            figures: [
              {
                media: "sd-lp2-ar",
                caption:
                  "Page services en arabe, avec les mêmes composants que la page française. La marque et les photographies appartiennent à SantéDom.",
              },
            ],
          },
          {
            title: "Des numéros de téléphone dans un texte arabe",
            body: "Les numéros sont balisés comme des segments de gauche à droite : leurs chiffres gardent leur ordre dans une phrase de droite à gauche et sur les boutons d’appel.",
            figures: [
              {
                media: "sd-lp1-ar-mobile",
                caption: "Page d’accueil en arabe : les numéros sous le bouton d’appel se lisent de gauche à droite.",
              },
            ],
          },
          {
            title: "Un appel toujours à portée de main sur téléphone",
            body: "Sur la page services, sous 768 px, une barre d’appel apparaît une fois le hero sorti de l’écran. Elle disparaît de nouveau quand le visiteur remonte jusqu’au hero ou atteint la dernière section d’appel, où les numéros sont déjà affichés.",
            figures: [
              { media: "sd-lp2-fr-mobile", caption: "Page services à l’arrivée : pas de barre d’appel sur le hero." },
              {
                media: "sd-lp2-fr-sticky",
                caption: "Plus bas : la barre d’appel garde le numéro en bas de l’écran.",
              },
            ],
          },
          {
            title: "Une landing page publicitaire tenue à l’écart des moteurs de recherche",
            body: "La page services est marquée noindex, dans ses métadonnées et dans un en-tête X-Robots-Tag, et reste ainsi hors des moteurs de recherche. Le Meta Pixel enregistre les visites et les clics sur les numéros de téléphone, pour mesurer les publicités. Le sélecteur de langue garde les visiteurs sur la page par laquelle ils sont arrivés.",
            figures: [
              {
                media: "sd-lp2-fr",
                caption: "Page services en français. La marque et les photographies appartiennent à SantéDom.",
              },
            ],
          },
        ],
        demos: [
          {
            media: "sd-lp1-ar",
            caption: "Page d’accueil en arabe, à 1440 px. La marque et les photographies appartiennent à SantéDom.",
          },
          { media: "sd-lp1-fr-mobile", caption: "Page d’accueil en français sur téléphone." },
          { media: "sd-lp2-ar-mobile", caption: "Page services en arabe sur téléphone." },
        ],
        stack: {
          title: "Stack et qualité",
          columns: [
            {
              title: "Réalisé avec",
              items: ["Next.js 15", "React 19", "TypeScript", "CSS et modules CSS"],
            },
            {
              title: "Vérifié avec",
              items: [
                "Tests Node : contact, routage, page services",
                "Vérification des types et lint",
                "Build de production avant la mise en ligne",
              ],
            },
            {
              title: "Référencement et mesure",
              items: [
                "Page services exclue des moteurs de recherche",
                "Meta Pixel : pages vues et clics sur les numéros de téléphone",
                "Polices intégrées au build",
              ],
            },
          ],
        },
        links: [
          {
            label: "Page d’accueil en ligne",
            state: "santedom-algerie.vercel.app/fr",
            href: "https://santedom-algerie.vercel.app/fr",
          },
          {
            label: "Page services en ligne",
            state: "santedom-algerie.vercel.app/fr/services",
            href: "https://santedom-algerie.vercel.app/fr/services",
          },
          { label: "Dépôt", state: "Privé · projet client" },
          { label: "Présentation", state: "Demandez une démo en partage d’écran", href: "#contact" },
        ],
      },
    },

    "valerio-venturi": {
      tagline: "Site d’auteur sous WordPress",
      chips: [{ label: "En ligne", tone: "accent" }, { label: "Projet client · freelance" }],
      summary:
        "Le site officiel de Valerio Venturi, auteur italien : sa biographie, ses livres et un moyen de lui écrire. Chaque livre a sa page, avec les avis des lecteurs, et son bouton renvoie vers les libraires qui le vendent. Le site lui-même n’a pas de paiement en ligne.",
      meta: [
        { label: "Périmètre", value: "Biographie · catalogue de livres · pages livre avec avis · contact" },
        { label: "Réalisé avec", value: "WordPress · WooCommerce · thème Auteur · WPBakery Page Builder" },
        { label: "Référencement et hébergement", value: "Yoast SEO · Hostinger · migration du domaine" },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneNote: "Site en ligne, en italien · illustrations à la place des captures de décembre 2026",
      sceneLabels: [
        { title: "I · L’auteur", body: "Page d’accueil et biographie" },
        { title: "II · Les livres", body: "Un catalogue WooCommerce" },
        { title: "III · Où acheter", body: "Des libraires, pas de paiement en ligne" },
        { title: "IV · Les lecteurs", body: "Avis et formulaire de contact" },
      ],
      caseStudy: {
        seoTitle: "Valerio Venturi, un site d’auteur sous WordPress",
        seoDescription:
          "Étude de cas : le site officiel d’un auteur italien, réalisé avec WordPress et WooCommerce, dont les pages livre renvoient vers les libraires plutôt que vers un paiement en ligne. Projet client en freelance, en ligne.",
        lead: "Le site officiel d’un auteur italien, sous WordPress. Ses livres sont des produits WooCommerce, avec leur page et leurs avis, et chaque achat se fait chez les libraires qui les vendent.",
        chips: [{ label: "En ligne", tone: "accent" }, { label: "Projet client · freelance" }],
        facts: [
          { label: "Mon rôle", value: "Développement WordPress, référencement et mise en ligne" },
          { label: "Client", value: "Valerio Venturi, auteur" },
          { label: "Site", value: "En italien · biographie, livres, contact" },
          { label: "Statut", value: "En ligne sur valerioventuri.com" },
        ],
        heroLabels: [
          { title: "L’auteur d’abord", body: "La page d’accueil s’ouvre sur son nom, ses métiers et sa biographie." },
          { title: "Une étagère de livres", body: "Chaque couverture mène à la page du livre." },
          { title: "Vendus ailleurs", body: "Les pages livre renvoient vers Amazon et d’autres libraires." },
        ],
        heroCaption:
          "Illustrations à la place des captures du site en ligne de décembre 2026. Les textes, photographies et couvertures du site appartiennent à Valerio Venturi et ne sont pas reproduits ici.",
        overview: [
          "Valerio Venturi est un écrivain italien, poète et romancier. Son site le présente d’abord, avec son nom, ses métiers d’auteur, d’écrivain et de poète, et sa biographie, puis ses livres et un formulaire de contact.",
          "Ses livres sont vendus par des libraires, pas par le site. Chacun est un produit WooCommerce, avec sa couverture, sa description et les avis des lecteurs, et son bouton principal mène à sa page Amazon. Il n’y a ni panier ni paiement à maintenir.",
        ],
        contribution: [
          "Site d’auteur sous WordPress : page d’accueil, biographie, catalogue de livres et contact",
          "Pages livre en produits WooCommerce, avec des liens vers les libraires plutôt qu’un paiement sur le site",
          "Avis des lecteurs sur les pages livre, et formulaire de contact",
          "Thème Auteur et WPBakery Page Builder, personnalisés pour les pages de l’auteur",
          "Configuration du référencement avec Yoast SEO",
          "Mise en ligne chez Hostinger et migration du domaine",
        ],
        decisions: [
          {
            title: "Des livres en produits, achetés ailleurs",
            body: "Chaque livre est un produit externe WooCommerce. Il a tout d’une page produit (couverture, description, note et avis), mais pas de panier : son bouton mène à sa page Amazon. Une page peut aussi citer d’autres libraires ; celle d’Un fiore nel vento nomme Kindle, Kobo, Feltrinelli, Libraccio et Youcanprint.",
            figures: [
              {
                media: "vv-book",
                caption:
                  "Page du livre Un fiore nel vento : description, libraires et bouton Amazon. Couverture et textes appartiennent à Valerio Venturi.",
              },
              { media: "vv-m-book", caption: "La même page sur téléphone : les libraires, puis le bouton." },
            ],
          },
          {
            title: "L’auteur avant le catalogue",
            body: "La page d’accueil s’ouvre sur le nom et les métiers de l’auteur, posés sur son portrait, avec sa biographie juste en dessous ; ses livres viennent ensuite, en étagère de couvertures. La page Chi sono reprend sa biographie complète et ses prix littéraires.",
            figures: [{ media: "vv-author", caption: "Chi sono, la page de l’auteur : biographie et prix littéraires." }],
          },
          {
            title: "Les lecteurs peuvent lui écrire",
            body: "Les pages livre recueillent les avis des lecteurs. Un formulaire de contact clôt la page d’accueil et a sa propre page : les lecteurs écrivent directement à l’auteur.",
            figures: [{ media: "vv-contact", caption: "Le formulaire de contact, en fin de page d’accueil." }],
          },
          {
            title: "Préparé pour les moteurs de recherche",
            body: "Yoast SEO donne à chaque page son titre et sa description, une URL canonique, des balises Open Graph pour les liens partagés, des données structurées et un plan du site XML.",
            figures: [],
          },
        ],
        demos: [
          { media: "vv-m-home", caption: "La page d’accueil sur téléphone : le nom de l’auteur, ses métiers et sa biographie." },
          { media: "vv-m-shelf", caption: "Ses livres sur téléphone, une couverture après l’autre." },
        ],
        stack: {
          title: "Stack et mise en place",
          columns: [
            {
              title: "Réalisé avec",
              items: ["WordPress", "WooCommerce, produits externes", "Thème Auteur", "WPBakery Page Builder"],
            },
            {
              title: "Contenu et référencement",
              items: ["Yoast SEO : titres, descriptions, plan du site, données structurées", "Avis sur les produits", "Contact Form 7"],
            },
            { title: "Hébergement", items: ["Hostinger", "Migration du domaine"] },
          ],
        },
        links: [
          { label: "Site en ligne", state: "valerioventuri.com", href: "https://www.valerioventuri.com" },
          {
            label: "Page d’un livre",
            state: "Un fiore nel vento",
            href: "https://www.valerioventuri.com/product/un-fiore-nel-vento/",
          },
          { label: "Présentation", state: "Demandez une démo en partage d’écran", href: "#contact" },
        ],
      },
    },
    veterp: {
      tagline: "SaaS de gestion de clinique",
      chips: [{ label: "En développement", tone: "accent" }, { label: "Pas encore publié" }],
      summary:
        "Mon propre projet SaaS, inspiré d’une vraie demande client : un logiciel de gestion pour petites cliniques vétérinaires, avec rendez-vous du jour, dossiers, paiements et rappels, en français et en arabe. Les écrans du produit n’existent qu’en maquettes, présentées ici par des illustrations de substitution ; le socle frontend et l’API sont déjà codés.",
      meta: [
        {
          label: "Statut",
          value: "En développement, pas encore publié · socle frontend et API Laravel 12 codés · écrans du produit conçus, pas encore développés",
        },
        { label: "Réalisé avec", value: "Next.js, React et TypeScript · Laravel 12 · maquettes Pencil" },
        { label: "Langues", value: "Français et arabe dans les maquettes · français dans le code pour l’instant" },
      ],
      caseLinkLabel: "Lire l’étude de cas",
      sceneNote: "Illustrations à la place des maquettes en cours de validation · pas un logiciel publié · clinique fictive",
      caseStudy: {
        seoTitle: "VetERP, un logiciel de clinique en développement",
        seoDescription:
          "Étude de cas : un projet SaaS personnel pour petites cliniques vétérinaires, en français et en arabe. En développement, pas encore publié : socle frontend et API codés, écrans du produit conçus dans Pencil.",
        lead: "Mon propre SaaS pour petites cliniques vétérinaires, en français et en arabe, inspiré d’une vraie demande client. En développement et pas encore publié : les écrans du produit n’existent qu’en maquettes, présentées ici par des illustrations de substitution, et le code couvre pour l’instant le socle frontend et l’API.",
        chips: [{ label: "En développement", tone: "accent" }, { label: "Pas encore publié" }, { label: "SaaS personnel" }],
        facts: [
          { label: "Mon rôle", value: "Design produit, développement du frontend et de l’API" },
          { label: "Période", value: "2026 · en cours, non publié" },
          { label: "Plateforme", value: "Application web pour le personnel de la clinique, ordinateur et téléphone" },
          { label: "Langues", value: "Français et arabe dans les maquettes · français dans le code pour l’instant" },
        ],
        heroLabels: [
          { title: "Aujourd’hui · 1440", body: "" },
          { title: "Aujourd’hui · arabe · 1440", body: "" },
          { title: "Consultation · 1280", body: "" },
          { title: "Connexion · 1440", body: "" },
          { title: "Aujourd’hui · 390", body: "" },
          { title: "Agenda · arabe · 390", body: "" },
          {
            title: "Des maquettes, pas un logiciel publié",
            body: "Illustrations à la place des maquettes Pencil en cours de validation : une journée fictive dans une clinique, dessinée en français et en arabe.",
          },
        ],
        overview: [
          "VetERP est mon propre projet SaaS, un logiciel de gestion pour les petites et moyennes cliniques vétérinaires : rendez-vous du jour, clients et leurs animaux, consultations, encaissements et rappels, pour les vétérinaires, les assistants et les administrateurs. Il est né d’une vraie demande client, mais personne ne me l’a commandé.",
          "Déjà réalisé : le socle frontend Next.js (composants réutilisables de formulaire et de retour utilisateur, documentés dans Storybook, connexion par session et ossature protégée de l’application) et une API Laravel 12 en développement, qui isole les données de chaque clinique de celles des autres. Prévu : les écrans du produit eux-mêmes, de la liste du jour aux consultations et aux paiements. Ils existent sous forme de maquettes Pencil en cours de validation et ne sont pas encore développés. Rien sur cette page n’est un logiciel publié.",
        ],
        contribution: [
          "Design de l’interface dans Pencil, en français et en arabe",
          "Un registre des décisions qui distingue règles approuvées, code actuel et propositions",
          "Une journée fictive de clinique, dessinée de façon cohérente sur tous les écrans liés",
          "Socle frontend en Next.js, React et TypeScript : composants de formulaire réutilisables dans Storybook, connexion par session et ossature de l’application",
          "API Laravel 12 avec isolation des données par clinique, couverte par des tests Pest",
        ],
        decisions: [
          {
            title: "Des écrans qui concordent",
            body: "Chaque écran lié représente la même journée fictive dans une même clinique : les compteurs, les montants et les noms concordent d’un écran à l’autre. Chaque personne, chaque animal et chaque numéro de téléphone est inventé.",
            figures: [
              {
                media: "vet-today-fr",
                caption: "« Aujourd’hui », la journée de la clinique, en français. Maquette : clinique et données fictives.",
              },
            ],
          },
          {
            title: "L’arabe dessiné, pas seulement traduit",
            body: "Les écrans sont dessinés en français et en arabe, de droite à gauche. Une matrice de couverture suit les écrans disponibles dans chaque langue, et un glossaire assure la cohérence des termes arabes.",
            figures: [
              {
                media: "vet-today-ar",
                caption: "La même journée en arabe, de droite à gauche. Maquette : clinique et données fictives.",
              },
            ],
          },
          {
            title: "Des maquettes fidèles à ce que renvoie l’API",
            body: "Un registre des décisions distingue les exigences approuvées, ce que fait le code aujourd’hui, les propositions en attente d’approbation et les dépendances backend, pour que chaque écran puisse être confronté à l’API dans son état actuel.",
            figures: [
              {
                media: "vet-consultation",
                caption:
                  "La consultation, avec la facture à côté des notes cliniques, à 1280 px. Maquette : clinique et données fictives.",
              },
            ],
          },
          {
            title: "Des dossiers cliniques qui ne doivent pas changer par erreur",
            body: "Seuls les vétérinaires peuvent démarrer une consultation, une consultation terminée passe en lecture seule, et les notes cliniques non enregistrées ne restent que dans l’onglet ouvert. Les écrans montrent chacune de ces règles là où elle s’applique.",
            figures: [
              {
                media: "vet-today-mobile",
                caption: "« Aujourd’hui » sur téléphone : les consultations démarrent depuis la liste du jour. Maquette.",
              },
            ],
          },
        ],
        demos: [
          { media: "vet-login", caption: "Écran « Connexion », à 1440 px. Maquette." },
          { media: "vet-agenda-ar-mobile", caption: "L’agenda sur téléphone, en arabe. Maquette, données fictives." },
        ],
        status: {
          title: "Où en est le projet",
          rows: [
            {
              label: "Frontend",
              chip: { label: "Socle réalisé", tone: "accent" },
              body: "Next.js, React et TypeScript, avec des composants réutilisables de formulaire et de retour utilisateur, documentés dans Storybook. La connexion par session et l’ossature protégée de l’application fonctionnent déjà.",
            },
            {
              label: "API",
              chip: { label: "En développement" },
              body: "Laravel 12 avec sessions Sanctum et MySQL : rendez-vous, animaux, actes facturés, paiements et rappels, les données de chaque clinique isolées, avec des tests Pest.",
            },
            {
              label: "Écrans du produit",
              chip: { label: "Conçus, pas encore développés" },
              body: "Maquettes Pencil de la journée, de l’agenda, des consultations et des paiements, en français et en arabe, en cours de validation. Chaque image de cette page remplace l’une de ces maquettes ; aucune n’est un logiciel en fonctionnement.",
            },
            {
              label: "Publication",
              chip: { label: "Pas encore publié" },
              body: "Aucune version publique. La clinique, le personnel, les clients, les animaux et les chiffres de chaque maquette sont inventés.",
            },
          ],
        },
        stack: {
          title: "Stack et qualité",
          columns: [
            {
              title: "Réalisé avec",
              items: ["Laravel 12 et PHP", "MySQL", "Sessions web Sanctum", "Next.js, React et TypeScript"],
            },
            {
              title: "Vérifié avec",
              items: [
                "Tests Pest fonctionnels et unitaires",
                "Fichiers de requêtes pour chaque domaine de l’API",
                "Un script de contraste pour les tokens de couleur",
              ],
            },
            {
              title: "Conçu avec",
              items: [
                "Pencil (pen.dev)",
                "Un registre des décisions et une matrice de couverture",
                "Formats de date et de nombre vérifiés avec Intl",
              ],
            },
          ],
        },
        links: [
          { label: "Démo en ligne", state: "Pas encore publiée" },
          { label: "Dépôt", state: "Privé" },
          { label: "Présentation", state: "Demandez à voir les maquettes", href: "#contact" },
        ],
      },
    },
  },

  alt: {
    "jw-home-dark": "Scène d’accueil de Maison Ondaine, thème sombre : une bague devant des pièces sur un présentoir tournant.",
    "jw-home-light": "Scène d’accueil de Maison Ondaine en thème clair.",
    "jw-home-ar-dark": "La scène de Maison Ondaine en arabe, mise en page de droite à gauche, thème sombre.",
    "jw-home-ar-light": "La scène de Maison Ondaine en arabe, thème clair.",
    "jw-loupe": "Photographie produit de la Bague Étoile, avec la loupe qui grossit la pierre.",
    "jw-loupe-ar": "La loupe sur une photographie produit, sur la page produit en arabe.",
    "jw-loupe-detail": "Gros plan à travers la loupe : la pierre et sa monture, agrandies.",
    "jw-selection-dark": "La vue en liste d’une scène : les pièces dans une grille simple, avec noms et prix.",
    "jw-turntable-dark": "Le présentoir tournant sur une scène sombre : la Bague Étoile au premier plan, entourée de boucles d’oreilles, d’une manchette et de deux bagues.",
    "jw-photo-celeste": "Photographie générée par IA de la Bague Céleste, une bague fictive.",
    "jw-mobile-dark": "La scène des bagues sur téléphone, thème sombre.",
    "jw-mobile-light": "La scène des bagues sur téléphone, thème clair.",
    "jw-mobile-product": "Une page produit sur téléphone, avec la photographie et le bouton de la loupe.",
    "cms-builder-dark": "Éditeur de page d’accueil de Store Manager, thème sombre : une scène modifiée sous forme de brouillon.",
    "cms-dashboard-dark": "Tableau de bord de Store Manager, thème sombre, avec des données de test.",
    "cms-dashboard-light": "Tableau de bord de Store Manager, thème clair, avec des données de test.",
    "cms-gold-rates": "Cours de l’or par carat et par devise dans Store Manager, avec des données de test.",
    "cms-mobile-dashboard": "Tableau de bord de Store Manager sur téléphone, avec des données de test.",
    "cms-pricing": "La page Prix de Store Manager : préparation des prix calculés et deux bijoux de test à prix fixe.",
    "cms-product-light": "Éditeur de produit de Store Manager avec un produit de démonstration.",
    "cms-review-light": "Store Manager : l’étape de relecture et de publication d’un brouillon de la page d’accueil, avec les vérifications restantes.",
    "bn-home": "Page d’accueil de Beenajah : recherche par matière, niveau et wilaya, au-dessus des annonces récentes de professeurs.",
    "bn-cours": "Liste d’annonces Beenajah avec filtres de recherche et cartes de professeurs.",
    "bn-tile": "Page d’accueil de Beenajah sur le site public.",
    "bn-m-home": "Page d’accueil de Beenajah sur téléphone.",
    "bn-m-cours": "Filtres de recherche de Beenajah sur téléphone.",
    "bn-xd-annonces": "Maquette Beenajah : la liste des annonces d’un professeur.",
    "bn-xd-form": "Maquette Beenajah : le formulaire de création d’une annonce.",
    "im-home": "Écran d’accueil de l’ERP India Mahdavi : les modules du studio disposés en cercle.",
    "im-filters": "Liste des produits de l’ERP India Mahdavi, filtres de recherche avancée ouverts ; codes et prix masqués.",
    "im-products": "Tableau des produits de l’ERP India Mahdavi avec les compteurs de collections ; codes et prix masqués.",
    "im-projects": "Liste des projets du studio dans l’ERP India Mahdavi, par type, dates et statut ; noms masqués.",
    "alt-login": "Écran de connexion d’Altrnativ Secure.",
    "alt-home": "Écran d’accueil d’Altrnativ Secure, bouclier désactivé, avec un bouton d’activation.",
    "alt-settings": "Un écran de réglages Android natif, dans une première version d’Altrnativ Secure : lancement au démarrage et applications exclues.",
    "alt-tile": "Trois écrans d’Altrnativ Secure sur téléphone : connexion, accueil et réglages.",
    "sd-lp1-fr": "Page d’accueil de SantéDom en français.",
    "sd-lp1-ar": "Page d’accueil de SantéDom en arabe, mise en page de droite à gauche.",
    "sd-lp2-fr": "Page services de SantéDom en français.",
    "sd-lp2-ar": "Page services de SantéDom en arabe, mise en page de droite à gauche.",
    "sd-lp1-fr-mobile": "Page d’accueil de SantéDom en français sur téléphone.",
    "sd-lp1-ar-mobile": "Page d’accueil de SantéDom en arabe sur téléphone, avec les numéros de téléphone sous le bouton d’appel.",
    "sd-lp2-fr-mobile": "Page services de SantéDom sur téléphone, à l’arrivée, sans barre d’appel.",
    "sd-lp2-fr-sticky": "Page services de SantéDom sur téléphone, plus bas, avec la barre d’appel en bas de l’écran.",
    "vv-home": "Page d’accueil de Valerio Venturi : son nom et ses métiers, Autore, Scrittore, Poeta, superposés à son portrait, et sa biographie en dessous.",
    "vv-shelf": "Section Bibliografia de la page d’accueil : les couvertures de ses deux livres.",
    "vv-book": "Page du livre Un fiore nel vento : couverture, description, liste des libraires et bouton Acquistare su Amazon.",
    "vv-author": "Page Chi sono : portrait de l’auteur, une citation et sa biographie avec ses prix littéraires.",
    "vv-contact": "Formulaire de contact en fin de page d’accueil : nom, e-mail, objet et message.",
    "vv-m-home": "Page d’accueil sur téléphone : le nom de l’auteur, ses métiers et sa biographie.",
    "vv-m-shelf": "Bibliografia sur téléphone : la couverture d’Un fiore nel vento.",
    "vv-m-book": "Page livre sur téléphone : la liste des libraires et le bouton Amazon.",
    "sd-lp2-ar-mobile": "Page services de SantéDom en arabe sur téléphone.",
    "vet-today-fr": "Maquette VetERP : « Aujourd’hui », la journée de la clinique, en français.",
    "vet-today-ar": "Maquette VetERP : la journée de la clinique en arabe, de droite à gauche.",
    "vet-consultation": "Maquette VetERP : une consultation, avec la facture à côté des notes cliniques.",
    "vet-login": "Maquette VetERP : l’écran de connexion.",
    "vet-today-mobile": "Maquette VetERP : la liste du jour sur téléphone.",
    "vet-agenda-ar-mobile": "Maquette VetERP : l’agenda sur téléphone, en arabe.",
    portrait: "Monogramme abstrait à la place d’un portrait : les initiales AC dans des cercles dorés.",
  },

  experience: {
    intro: "Plus de 4 ans en production, sur le web et sur mobile : en entreprise, en agence et en freelance.",
    roles: [
      {
        id: "freelance-current",
        where: "Algérie",
        company: "Freelance",
        role: "Développeur frontend / web",
        did: [
          "Design d’interface et développement frontend, des maquettes au code testé",
          "Projets clients, et produits personnels en développement ; chaque projet ci-dessous a son étude de cas",
        ],
        projects: [
          {
            name: "Maison Ondaine",
            detail: "Projet personnel : bijouterie en ligne immersive et multilingue, en développement",
            stack: "Next.js · React · TypeScript · Motion",
            slug: "maison-ondaine",
          },
          {
            name: "Store Manager",
            detail: "Son back-office : catalogue, prix indexés sur l’or, relecture et publication ; en développement",
            stack: "Next.js · TypeScript · PostgreSQL · Playwright",
            slug: "store-manager",
          },
          {
            name: "SantéDom",
            detail: "Deux landing pages en français et en arabe pour un service de soins à domicile, conçues et développées, en ligne sur Vercel, avec intégration du Meta Pixel",
            stack: "Next.js · TypeScript · CSS",
            slug: "santedom",
          },
          {
            name: "Valerio Venturi",
            detail: "Site d’auteur avec catalogue de livres WooCommerce et liens vers les libraires, en ligne",
            stack: "WordPress · WooCommerce · WPBakery · Yoast SEO",
            slug: "valerio-venturi",
          },
          {
            name: "VetERP",
            detail: "SaaS personnel pour cliniques vétérinaires, en développement, pas encore publié : socle frontend et API codés, écrans du produit conçus",
            stack: "Next.js · React · TypeScript · Storybook · Laravel",
            slug: "veterp",
          },
        ],
        stack: "Next.js · React · TypeScript · Tailwind CSS · PostgreSQL · Storybook · Vitest · Playwright · WordPress · WooCommerce",
      },
      {
        id: "beenajah",
        where: "Alger",
        company: "Beenajah",
        role: "Développeur frontend",
        did: [
          "Seul développeur frontend d’une application en production, responsable de son développement et de sa maintenance",
          "Interfaces responsives réutilisables, SSR, authentification, SEO et performance",
          "Interfaces en français et en arabe, avec la prise en charge de l’arabe de droite à gauche et des fonctionnalités temps réel via Laravel Echo et Pusher",
          "Fonctionnalités conçues sur Figma et mises en production avec les designers et les développeurs backend, testées avec Vitest",
        ],
        stack: "Vue 3 · Nuxt 3 · TypeScript · Vuetify 3 · Pinia · Axios · API REST Laravel · Vitest",
      },
      {
        id: "white-bay",
        where: "Alger",
        company: "White Bay Limited",
        role: "Développeur web et mobile",
        did: [
          "Applications en production pour les clients de l’agence, sur le web et sur mobile",
          "Maintenance d’applications React Native avec les équipes design, backend et QA : corrections d’interface, d’API et de performance jusqu’à la livraison",
        ],
        projects: [
          {
            name: "India Mahdavi",
            detail: "ERP de back-office interne, lancé : tableaux de bord avec tableaux interactifs et workflows d’administration sur des API Laravel, à partir de maquettes Figma",
            stack: "React · TypeScript · Redux Toolkit · React Table",
            slug: "india-mahdavi-erp",
          },
          {
            name: "Altrnativ",
            detail: "Application VPN React Native interne : adaptateur vers le module VPN natif, débogage natif",
            stack: "React Native · modules natifs",
            slug: "altrnativ-secure",
          },
          {
            name: "Henkel Algeria",
            detail: "Application Jabbabay : mise à niveau React Native du code legacy, et corrections de bugs",
            stack: "React Native · JavaScript · API REST",
          },
          {
            name: "Parcournum",
            detail: "Participation à une plateforme de gestion d’école de football",
            stack: "React Native · TypeScript",
          },
          {
            name: "Knauf Pro Program",
            detail: "Participation à un projet de landing page",
            stack: "React · Vite",
          },
        ],
        stack: "React · React Native · TypeScript · Redux · API REST",
      },
      {
        id: "freelance-2021",
        where: "Ouargla",
        company: "Freelance",
        role: "Développeur frontend / web",
        did: ["Applications web et sites internet pour des clients"],
        projects: [
          {
            name: "Fédération algérienne de football",
            detail: "Plateforme web d’inscription, de transfert et d’administration des joueurs",
            stack: "HTML · CSS · PHP",
          },
          { name: "Autres clients", detail: "Sites internet", stack: "React · JavaScript · Symfony" },
        ],
        stack: "HTML · CSS · PHP · React · JavaScript · Symfony",
      },
    ],
  },

  expertise: {
    intro:
      "Huit domaines, chacun relié au travail qui l’illustre : des études de cas à ouvrir ici, et des postes tirés de mon expérience.",
    groups: [
      {
        title: "Produits",
        range: "01–04",
        areas: [
          {
            number: "01",
            title: "Architecture frontend",
            body: "Des structures de composants et d’état qui restent lisibles à mesure que le produit grandit, des atomes jusqu’aux pages entières.",
            builtWith: "React · TypeScript · Redux Toolkit · Pinia",
            seenIn: [
              { slug: "santedom", media: "sd-lp2-fr" },
              { slug: "beenajah", media: "bn-tile" },
              { slug: "india-mahdavi-erp", media: "im-filters" },
            ],
          },
          {
            number: "02",
            title: "Applications web et SaaS",
            body: "Applications métier complexes : ERP et back-offices avec tableaux denses, formulaires, brouillons et étapes de relecture.",
            builtWith: "React · Next.js · React Table · API REST",
            seenIn: [
              { slug: "store-manager", media: "cms-dashboard-dark" },
              { slug: "veterp", media: "vet-today-fr" },
              { slug: "india-mahdavi-erp", media: "im-filters" },
            ],
          },
          {
            number: "03",
            title: "E-commerce et CMS",
            body: "Catalogues, collections, prix calculés et une publication qui ne modifie jamais le site en ligne sans prévenir.",
            builtWith: "Next.js · PostgreSQL · API Laravel · WordPress · WooCommerce",
            seenIn: [
              { slug: "maison-ondaine", media: "jw-home-dark" },
              { slug: "store-manager", media: "cms-gold-rates" },
              { slug: "valerio-venturi", media: "vv-book" },
            ],
          },
          {
            number: "04",
            title: "Applications mobiles",
            body: "Des applications React Native et l’interopérabilité avec le natif : relier et déboguer des modules natifs, jusqu’aux versions signées pour la publication.",
            builtWith: confirmed.iosBridgeWork ? "React Native · Java · Kotlin · Swift" : "React Native · Java · Kotlin",
            seenIn: [
              { slug: "altrnativ-secure", media: "alt-tile" },
              { experience: "Henkel Jabbabay" },
              { experience: "Parcournum" },
            ],
          },
        ],
      },
      {
        title: "Interaction et langues",
        range: "05–06",
        areas: [
          {
            number: "05",
            title: "Développement créatif",
            body: "Des expériences web interactives : mettre les produits en valeur par le mouvement, avec un présentoir tournant, une loupe, des transitions de vue entre les scènes.",
            builtWith: "Motion · View Transitions · CSS",
            seenIn: [{ slug: "maison-ondaine", media: "jw-loupe-detail" }],
          },
          {
            number: "06",
            title: "Internationalisation et RTL",
            body: "L’arabe, le français et l’anglais dans une seule base de code, mis en miroir grâce aux propriétés logiques plutôt qu’avec une seconde mise en page.",
            builtWith: "i18n · propriétés logiques CSS",
            seenIn: [
              { slug: "santedom", media: "sd-lp2-ar" },
              { slug: "maison-ondaine", media: "jw-home-ar-dark" },
              { slug: "beenajah", media: "bn-tile" },
            ],
          },
        ],
      },
      {
        title: "Qualité",
        range: "07–08",
        areas: [
          {
            number: "07",
            title: "Performance et accessibilité",
            body: "Rendu côté serveur, SEO et optimisation des performances ; parcours au clavier, animations réduites et contrôles d’accessibilité automatisés.",
            builtWith: "SSR · Nuxt 3 · Next.js · Playwright · axe",
            seenIn: [
              { slug: "maison-ondaine", media: "jw-selection-dark" },
              { slug: "store-manager", media: "cms-review-light" },
              { slug: "beenajah", media: "bn-tile" },
            ],
          },
          {
            number: "08",
            title: "Tests",
            body: "Tests unitaires et d’intégration côté frontend, et tests navigateur qui suivent les parcours réels.",
            builtWith: "Jest · Vitest · Playwright",
            seenIn: [
              { slug: "store-manager", media: "cms-pricing" },
              { slug: "maison-ondaine", media: "jw-loupe" },
              { slug: "beenajah", media: "bn-tile" },
            ],
          },
        ],
      },
    ],
  },

  howIWork: {
    intro: "Six principes tirés de mon travail en production depuis 2021, chacun rattaché aux projets qui l’illustrent.",
    principles: [
      {
        number: "01",
        title: "Responsabilité et autonomie",
        body: "Chez Beenajah, j’étais le seul développeur frontend : l’application Nuxt 3 reposait entièrement sur moi, du rendu serveur au français et à l’arabe, jusqu’aux tests Vitest. Mon travail suit la même logique : j’ai conçu et développé les deux pages de SantéDom jusqu’à leur mise en ligne sur Vercel, et Maison Ondaine et VetERP sont des produits que je porte de bout en bout.",
        seenIn: ["beenajah", "santedom", "maison-ondaine"],
      },
      {
        number: "02",
        title: "Analyse et résolution de problèmes",
        body: "Ingénieur en automatique de formation, je traduis un problème en règles explicites avant de développer. Store Manager calcule les prix à partir du cours de l’or, et aucun nouveau prix n’arrive en boutique sans avoir été approuvé ; la conception de VetERP précise quels dossiers cliniques ne doivent jamais changer par erreur.",
        seenIn: ["store-manager", "veterp"],
      },
      {
        number: "03",
        title: "Collaboration transverse",
        body: "L’essentiel de mon travail en production s’est fait en équipe : l’ERP India Mahdavi avec des développeurs frontend et backend, des applications React Native avec les équipes design, backend et QA, et les fonctionnalités de Beenajah avec ses designers et ses développeurs backend.",
        seenIn: ["india-mahdavi-erp", "altrnativ-secure", "beenajah"],
      },
      {
        number: "04",
        title: "Communication et adaptabilité",
        body: "Je travaille en arabe, en français et en anglais, et j’ai changé de stack avec chaque équipe : Vue et Nuxt chez Beenajah, React et React Native chez White Bay, Next.js aujourd’hui. Je mets les décisions par écrit, comme dans le registre des décisions de VetERP.",
        seenIn: ["beenajah", "altrnativ-secure", "veterp"],
      },
      {
        number: "05",
        title: "Vision produit",
        body: "Je pars de ce que le visiteur doit faire. Les pages de SantéDom mènent à une seule action, un appel, que la barre d’appel de la page services garde à portée de main sur téléphone. Dans Store Manager, brouillons et relecture empêchent la boutique en ligne de changer sans prévenir.",
        seenIn: ["santedom", "store-manager"],
      },
      {
        number: "06",
        title: "Qualité et souci du détail",
        body: "Des tests sur les parcours qui comptent : Playwright et Vitest sur la boutique et son back-office, Pest sur l’API de VetERP. Et les détails, comme des numéros de téléphone dont les chiffres restent dans l’ordre au sein d’un texte arabe.",
        seenIn: ["maison-ondaine", "store-manager", "santedom"],
      },
    ],
  },

  about: {
    statement:
      "Ingénieur en automatique de formation, je développe des interfaces mises en production depuis 2021 pour le web, et depuis 2022 pour le mobile.",
    facts: [
      {
        label: "Formation",
        value:
          `Master en Automatique et Systèmes, Université Kasdi Merbah Ouargla, 2021.${confirmed.topOfClass ? ` ${topOfClassWording.fr}.` : ""} Mémoire sur la détection d’anomalies dans les radiographies thoraciques.`,
      },
      {
        label: "Outils",
        value:
          "Maquettes dans Pencil et Figma, Git et GitHub, et développement assisté par IA avec Claude, Codex, ChatGPT et Copilot.",
      },
      { label: "Langues et lieu", value: "Arabe, langue maternelle. Français et anglais, courants. Basé en Algérie, ouvert au télétravail et à une mobilité internationale." },
    ],
  },
};
