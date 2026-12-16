import { confirmed, topOfClassWording } from "../confirmations";
import type { SiteCopy } from "../types";

/**
 * English copy, from the live portfolio. In this showcase, wording about
 * images describes them as stand-ins, facts awaiting confirmation sit behind
 * the switches in ../confirmations.ts, and the internal client apps are
 * described with fewer technical details. Every claim was checked against
 * its source before publication there; do not add one that is not.
 */
export const en: SiteCopy = {
  projects: {
    "maison-ondaine": {
      tagline: "Immersive jewelry storefront",
      chips: [{ label: "In development", tone: "accent" }, { label: "Personal project · fictional brand" }],
      summary:
        "My own creative engineering project: an immersive jewelry storefront where six pieces turn on a display and every product photo has a loupe. Built in French, English and Arabic, right to left included. The brand, its pieces, prices and AI photographs are fictional.",
      meta: [
        { label: "Engineering", value: "Creative frontend · multilingual routing · product visualisation" },
        { label: "Built with", value: "Next.js 16 · React 19 · TypeScript · Motion · PostgreSQL" },
        { label: "Tested with", value: "Playwright browser tests · axe accessibility checks" },
      ],
      caseLinkLabel: "Read the case study",
      sceneNote: "Personal project · fictional brand · stand-ins for its AI-generated photographs",
      caseStudy: {
        seoTitle: "Maison Ondaine, a jewelry storefront",
        seoDescription:
          "Case study: a personal creative engineering project, a trilingual jewelry storefront built around scenes, with a turning display and a loupe on every photograph. Fictional brand, in development.",
        lead: "An independent creative engineering project: a jewelry storefront built around scenes, where pieces turn on a display, every photograph has a loupe, and the site reads in French, English and Arabic.",
        chips: [
          { label: "In development", tone: "accent" },
          { label: "Personal project · fictional brand" },
          { label: "AI photographs" },
        ],
        facts: [
          { label: "My role", value: "Concept, design and frontend development" },
          { label: "Timeline", value: "2026 · private preview, no public demo" },
          { label: "Platform", value: "Web, desktop and phone" },
          { label: "Languages", value: "French · English · Arabic, right to left" },
        ],
        heroLabels: [],
        heroCaption:
          "The ring scene on desktop and phone. Demonstration data: the pieces, prices and photographs are fictional.",
        overview: [
          "Maison Ondaine is my own project, not client work: a storefront for a fictional jewelry brand, made to explore immersive e-commerce. It asks how a small jeweller could present a few pieces with care: one scene at a time, with the photograph as large as the screen allows.",
          "The brand, its pieces, prices and campaign are invented, and every photograph is AI-generated; the interface says so in each scene. I designed and built it on my own, with AI assistance.",
        ],
        contribution: [
          "Art direction and interface design, drawn in Pencil before any code",
          "Storefront frontend in Next.js and React: scenes, product pages, loupe and transitions",
          "Trilingual routing and right-to-left layout for Arabic",
          "Browser tests with Playwright and automated accessibility checks with axe",
        ],
        decisions: [
          {
            title: "Make a few pieces worth looking at",
            body: "Scenes instead of a product grid: one piece in front, the others turning behind it, and a plain list one step away for people who prefer to scan.",
            figures: [{ media: "jw-home-dark", caption: "Scene Aube: new pieces on the turning display." }],
          },
          {
            title: "Show detail on a small screen",
            body: "A loupe over each product photograph, so a stone can be inspected without leaving the page.",
            figures: [{ media: "jw-loupe", caption: "The loupe over Bague Étoile." }],
          },
          {
            title: "Move between views without losing place",
            body: "View transitions carry the visitor from a scene to its list and back. With reduced motion, the pages simply swap.",
            figures: [{ media: "jw-selection-dark", caption: "The list view of a scene." }],
          },
          {
            title: "Three languages, one set of components",
            body: "Arabic uses the same components, mirrored right to left, with its own typeface.",
            figures: [{ media: "jw-home-ar-dark", caption: "The same scene in Arabic." }],
          },
        ],
        demos: [
          { media: "jw-home-light", caption: "Light theme of the homepage scene." },
          { media: "jw-home-ar-light", caption: "Arabic, light theme." },
          { media: "jw-loupe-ar", caption: "The loupe in Arabic." },
          { media: "jw-mobile-dark", caption: "Scene on a phone, dark." },
          { media: "jw-mobile-light", caption: "Scene on a phone, light." },
          { media: "jw-mobile-product", caption: "Product page with loupe." },
        ],
        stack: {
          title: "Stack and quality",
          columns: [
            { title: "Built with", items: ["Next.js 16", "React 19", "TypeScript", "Motion", "PostgreSQL"] },
            {
              title: "Tested with",
              items: ["Playwright browser tests", "axe accessibility checks", "Reduced-motion styles"],
            },
            {
              title: "Data and security",
              items: [
                "Fictional inventory, labelled in the interface",
                "Trusted origins and CSRF checks",
                "HttpOnly session cookies for the back office",
              ],
            },
          ],
        },
        links: [
          { label: "Live demo", state: "Private preview only" },
          { label: "Repository", state: "Private" },
          { label: "Walkthrough", state: "Ask for a screen-shared tour", href: "#contact" },
        ],
      },
    },

    "store-manager": {
      tagline: "Back office for the storefront",
      chips: [{ label: "In development", tone: "accent" }, { label: "ERP modules planned" }],
      summary:
        "The back office behind Maison Ondaine: catalogue, collections, a media library, gold-based pricing and homepage scenes, with drafts, review and publishing. French and Arabic, light and dark.",
      meta: [
        { label: "Engineering", value: "Pricing rules · review workflow · drafts and publishing" },
        { label: "Built with", value: "Next.js · React · TypeScript · PostgreSQL" },
        { label: "Tested with", value: "Playwright end-to-end · keyboard checks in French and Arabic" },
      ],
      caseLinkLabel: "Read the case study",
      sceneLabels: [
        {
          title: "Gold rate",
          body: "One rate per karat and currency. Approving a price asks for the password again.",
        },
        {
          title: "Calculated price",
          body: "Built from the gold rate and making charges, converted and rounded where needed, in exact decimal arithmetic.",
        },
        {
          title: "Review and publish",
          body: "A new rate lists the approved prices it would make stale. Nothing on sale changes until a new price is approved, activated and published.",
        },
        {
          title: "Storefront",
          body: "Shows published content only. Drafts stay private until someone publishes them.",
        },
      ],
      caseStudy: {
        seoTitle: "Store Manager, a jewelry back office",
        seoDescription:
          "Case study: the back office behind Maison Ondaine, with prices built from the gold rate and nothing published without review. In development, test data.",
        lead: "The back office behind Maison Ondaine: prices built from the gold rate, and nothing reaches the boutique until it is reviewed and published.",
        chips: [{ label: "In development", tone: "accent" }, { label: "ERP modules planned" }],
        facts: [
          { label: "My role", value: "Design and full-stack development" },
          { label: "Timeline", value: "2026 · private preview" },
          { label: "Platform", value: "Web back office, light and dark" },
          { label: "Languages", value: "French · Arabic, right to left" },
        ],
        heroLabels: [],
        heroCaption: "The layers stand for screens of the local build, with test data. Choose a layer to see what it does.",
        overview: [
          "Store Manager, part of the same personal project, is where the boutique's catalogue, collections, photographs, prices and homepage are prepared. It is designed around one rule: the boutique changes only when someone publishes.",
          "Prices are the hardest part. A jeweller's prices move with the gold rate, so the system calculates them, flags them when the rate changes, and never lets a calculation reach the shop without approval.",
        ],
        contribution: [
          "Interface design for the back office, in French and Arabic",
          "Pricing model: gold rates, exchange rates, rounding and approvals",
          "Drafts, review and publishing for the catalogue and the homepage scenes",
          "Data layer on PostgreSQL, with end-to-end tests in Playwright",
        ],
        decisions: [
          {
            title: "Prices that follow the gold rate",
            body: "Each price is calculated from the gold rate, making charges, other charges and tax, converted when the gold rate is in another currency and, if the shop wants, rounded to its step. The arithmetic is exact decimal, never floating point.",
            figures: [
              {
                media: "cms-pricing",
                caption: "The Prices page: setup for calculated prices, and two test pieces still at fixed prices. Local build, test data.",
              },
            ],
          },
          {
            title: "A new rate must not change what is on sale",
            body: "Before a rate change is saved, the back office lists the approved prices it would make stale. The price on sale stays until a new one is approved, activated and published.",
            figures: [
              { media: "cms-review-light", caption: "Review and publish, here for a homepage draft: what changes, and the checks to clear first. Local build, test data." },
            ],
          },
          {
            title: "Protect the values everything depends on",
            body: "Approving or activating a price, or changing an exchange rate, a rate source or a rounding rule, asks for the password again.",
            figures: [{ media: "cms-gold-rates", caption: "Gold rates per karat and currency. Local build, test data." }],
          },
          {
            title: "Edit the homepage without breaking it",
            body: "Scenes are edited as drafts that save themselves, previewed, then reviewed and published.",
            figures: [
              { media: "cms-builder-dark", caption: "Homepage builder, dark theme. Local build, test data." },
            ],
          },
        ],
        demos: [
          { media: "cms-dashboard-dark", caption: "Dashboard, dark theme. Local build, test data." },
          { media: "cms-dashboard-light", caption: "Dashboard, light theme. Local build, test data." },
          {
            media: "cms-product-light",
            caption: "Product editor with a demonstration product. Local build, test data.",
          },
          { media: "cms-mobile-dashboard", caption: "Dashboard on a phone. Local build, test data." },
        ],
        stack: {
          title: "Stack and quality",
          columns: [
            {
              title: "Built with",
              items: ["Next.js", "React", "TypeScript", "PostgreSQL, native data layer"],
            },
            {
              title: "Tested with",
              items: [
                "Playwright end-to-end tests",
                "axe accessibility checks",
                "Keyboard checks in French and Arabic",
              ],
            },
            {
              title: "Data and security",
              items: [
                "Exact decimal arithmetic for money",
                "Password asked again for approvals and exchange rates",
                "Trusted origins, CSRF checks, HttpOnly cookies",
              ],
            },
          ],
        },
        links: [
          { label: "Live demo", state: "Private preview only" },
          { label: "Repository", state: "Private" },
          { label: "Walkthrough", state: "Ask for a screen-shared tour", href: "#contact" },
        ],
      },
    },

    beenajah: {
      tagline: "Private-tutoring marketplace",
      chips: [{ label: "Live", tone: "accent" }, { label: "In-house · 2024–25" }],
      summary:
        "A private-tutoring marketplace in Algeria. As its only frontend developer, I owned the whole Nuxt 3 frontend: server rendering, SEO, French and right-to-left Arabic, real-time features and Vitest tests.",
      meta: [
        { label: "My role", value: "Sole frontend developer · May 2024 – May 2025" },
        { label: "Engineering", value: "Server rendering · SEO · French and right-to-left Arabic · Vitest tests" },
        { label: "Built with", value: "Nuxt 3 · Vue 3 · TypeScript · Vuetify 3 · Pinia" },
      ],
      caseLinkLabel: "Read the case study",
      sceneNote: "Public site · stand-ins for captures from December 2026",
      caseStudy: {
        seoTitle: "Beenajah, a private-tutoring marketplace",
        seoDescription:
          "Case study: a tutoring marketplace in Algeria, where I was the only frontend developer for a year, on Nuxt 3, Vue 3 and TypeScript.",
        lead: "A marketplace for private tutoring in Algeria, where students find a teacher by subject, level, price and wilaya. I was its only frontend developer for a year, on Nuxt 3, Vue 3 and TypeScript.",
        chips: [{ label: "Live", tone: "accent" }, { label: "In-house · Beenajah" }],
        facts: [
          { label: "My role", value: "Sole frontend developer" },
          { label: "Context", value: "Beenajah, Algiers" },
          { label: "Timeline", value: "May 2024 – May 2025" },
          { label: "Platform", value: "Web, from phone to desktop" },
        ],
        heroLabels: [
          { title: "Accueil · 1440", body: "" },
          { title: "Annonces · recherche", body: "" },
          { title: "Design file · Mes annonces", body: "" },
          { title: "Accueil et annonces · 375", body: "" },
          {
            title: "Public site and design file",
            body: "Stand-ins for captures of the live site from December 2026, after I left (it may have changed since), and for a 2024 design file.",
          },
        ],
        overview: [
          "Beenajah connects students with private tutors in Algeria. Students search ads by subject, level, price and wilaya, then contact a teacher; teachers publish ads with their hourly rate and course type.",
          "From May 2024 to May 2025 I was the only frontend developer. I owned the Nuxt 3 application, its state in Pinia and its connection to a Laravel REST API, and maintained the codebase on my own, building features from Figma designs with the designers and backend engineers.",
        ],
        contribution: [
          "Responsive, reusable interfaces in Vue 3, Nuxt 3 and Vuetify 3",
          "State in Pinia; Laravel REST APIs through Axios",
          "Server rendering, authentication, SEO and performance; frontend tests with Vitest",
          "A French and Arabic interface, with right-to-left support for Arabic; real-time features with Laravel Echo and Pusher",
        ],
        decisions: [
          {
            title: "Public pages that search engines can read",
            body: "Subject pages have their own addresses, such as /cours/mathematiques. Server rendering with Nuxt 3, SEO and performance were part of my work on the application.",
            figures: [
              {
                media: "bn-cours",
                caption: "Ads for every subject on the public site, December 2026. Tutors' photos are pixelated.",
              },
            ],
          },
          {
            title: "One interface from phone to desktop",
            body: "I built the interface from reusable Vue components on Vuetify 3, laid out to work from a phone to a wide screen. On a phone, the search filters wrap and the ad cards stack into one column.",
            figures: [
              { media: "bn-m-home", caption: "Home on a phone, public site, December 2026." },
              { media: "bn-m-cours", caption: "Search filters on a phone, same capture." },
            ],
          },
          {
            title: "French and Arabic, right to left",
            body: "The platform was built for French and Arabic. While I worked there, I implemented its translations across the interface and its right-to-left support for Arabic. The public site today shows French only, left to right, with no language switch (checked December 2026), so no Arabic screen is shown here.",
            figures: [],
          },
          {
            title: "Updates pushed from the server",
            body: "Some screens have to change as soon as something happens on the server. I added real-time features with Laravel Echo and Pusher.",
            figures: [],
          },
        ],
        demos: [
          {
            media: "bn-xd-form",
            caption: "Design file for creating an ad, 2024. This is a design, not a capture of the live site.",
          },
          { media: "bn-home", caption: "Home page of the public site, December 2026. Tutors' photos are pixelated." },
        ],
        status: {
          title: "Project status",
          rows: [
            { label: "Release", chip: { label: "Live", tone: "accent" }, body: "The site is public at beenajah.com." },
            {
              label: "Images",
              chip: { label: "Stand-ins" },
              body: "Illustrations stand in for the live portfolio's captures, taken in December 2026, after I left in May 2025: the site may differ from the version I worked on.",
            },
            {
              label: "Designs",
              chip: { label: "Marked as designs" },
              body: "Two illustrations stand in for screens from the 2024 design files and are labelled as designs, not as the product.",
            },
          ],
        },
        stack: {
          title: "Stack and process",
          columns: [
            {
              title: "Built with",
              items: ["Vue 3 and Nuxt 3", "TypeScript", "Vuetify 3", "Pinia, VueUse and VeeValidate"],
            },
            {
              title: "Connected to",
              items: ["A Laravel REST API, through Axios", "Laravel Echo and Pusher", "French and Arabic, right to left"],
            },
            {
              title: "Worked on",
              items: ["Server rendering and SEO", "Authentication and Vitest tests", "Performance"],
            },
          ],
        },
        links: [
          { label: "Live site", state: "beenajah.com", href: "https://beenajah.com" },
          { label: "Repository", state: "Private · company code" },
          { label: "Walkthrough", state: "Ask me about the project", href: "#contact" },
        ],
      },
    },

    "india-mahdavi-erp": {
      tagline: "Internal ERP for a design studio",
      chips: [{ label: "Launched", tone: "accent" }, { label: "White Bay · 2023–24" }],
      summary:
        "An internal back-office ERP for a design studio, launched and used by its team: catalogue, stock, quotes, orders and invoices, in dense tables with advanced filters.",
      meta: [
        { label: "My role", value: "Frontend development at White Bay Limited · Apr 2023 – May 2024" },
        { label: "Engineering", value: "Commercial and stock modules · shared table component · advanced search" },
        { label: "Built with", value: "React · TypeScript · Redux Toolkit · React Table · Laravel REST API" },
      ],
      caseLinkLabel: "Read the case study",
      sceneNote: "Client screens · stand-ins with no client data",
      caseStudy: {
        seoTitle: "India Mahdavi ERP, an internal ERP for a design studio",
        seoDescription:
          "Case study: the internal React and TypeScript ERP of the India Mahdavi design studio, built at White Bay Limited and launched. Shown with stand-ins, without client data.",
        lead: "An internal back-office ERP for the India Mahdavi design studio: products, prices, stock, quotes, orders, invoices and projects in one React application. Built at White Bay Limited, where I worked on it from April 2023 to May 2024.",
        chips: [{ label: "Launched", tone: "accent" }, { label: "Client work · White Bay Limited" }],
        facts: [
          { label: "My role", value: "Frontend development" },
          { label: "Context", value: "White Bay Limited, for the studio" },
          { label: "Timeline", value: "Apr 2023 – May 2024" },
          { label: "Platform", value: "Web application for the studio's team" },
        ],
        heroLabels: [
          { title: "Accueil · modules", body: "" },
          { title: "Produits · recherche avancée", body: "" },
          { title: "Produits · liste", body: "" },
          { title: "Studio · projets", body: "" },
          {
            title: "Stand-ins for client screens",
            body: "The originals were captured during development, in 2023 and 2024, with client names, prices and product codes masked. These illustrations contain no client data.",
          },
        ],
        overview: [
          "India Mahdavi is a design studio. Its ERP gathers the studio's records in one web application: a product catalogue with prices and stock, quotes, orders and invoices, accounting, projects, a directory and statistics.",
          "I worked on it at White Bay Limited from April 2023 to May 2024, in a team of frontend and backend developers. The frontend is React and TypeScript, built from Figma designs against a Laravel REST API. The ERP was launched and used by the studio's team; it is an internal back office, not a public website.",
        ],
        contribution: [
          "Invoices and pricing, with contributions to quotes, orders and payments",
          "Stock screens and supplier orders; work on stock transfers and product variants",
          "The shared table component, with its search and filter sections",
          "French and English interface text; Redux Toolkit slices for the table, production, directories and users",
        ],
        decisions: [
          {
            title: "Ten modules, one entry point",
            body: "The home screen sets the studio's modules around its signature: products, prices, stock, quotes, orders, invoices, follow-up, studio, directory and statistics. Each opens its own lists and forms.",
            figures: [
              { media: "im-home", caption: "Home screen of the ERP, one entry per module. Captured during development." },
            ],
          },
          {
            title: "A catalogue that stays searchable",
            body: "Advanced search filters products by family, supplier, stock, colour, material, category, project and parent sheet, and collection shortcuts show how many products each one holds.",
            figures: [
              {
                media: "im-filters",
                caption: "Product list with advanced search open. Product codes and prices are masked.",
              },
            ],
          },
          {
            title: "Dense records in one table component",
            body: "Lists share one table component that I built on React Table from September 2023: sortable columns, page sizes, row selection with bulk actions. I also built screens on it, such as products, invoices and directories.",
            figures: [
              {
                media: "im-products",
                caption:
                  "Product list in the shared table, with collection counts and totals above it. Codes and prices are masked.",
              },
            ],
          },
        ],
        demos: [
          {
            media: "im-projects",
            caption:
              "Studio projects by type, start date, estimated delivery and status, a module built mostly by a teammate. Project names and clients are masked.",
          },
        ],
        status: {
          title: "Project status",
          rows: [
            {
              label: "Release",
              chip: { label: "Launched", tone: "accent" },
              body: "The ERP was launched and used by the studio. I worked on it until May 2024.",
            },
            {
              label: "Access",
              chip: { label: "Internal back office" },
              body: "An internal application for the studio's team, not a public website, so there is no address to link to.",
            },
            {
              label: "Screens",
              chip: { label: "Stand-ins" },
              body: "Illustrations with no client data. The live portfolio shows captures from development, in 2023 and 2024, with client names, prices and product codes masked.",
            },
          ],
        },
        stack: {
          title: "Stack and process",
          columns: [
            {
              title: "Built with",
              items: [
                "React and TypeScript",
                "Redux and Redux Toolkit",
                "React Table and React Router",
                "Styled Components, Bootstrap and Reactstrap",
              ],
            },
            {
              title: "Connected to",
              items: ["A Laravel REST API", "i18next, in French and English", "Figma designs as the source"],
            },
            {
              title: "Delivered",
              items: ["At White Bay Limited", "In Git, with a team of developers", "Until May 2024"],
            },
          ],
        },
        links: [
          { label: "Live site", state: "Internal back office · no public address" },
          { label: "Repository", state: "Private · client work" },
          { label: "Walkthrough", state: "Ask me about the project", href: "#contact" },
        ],
      },
    },

    "altrnativ-secure": {
      tagline: "React Native VPN app for DNS protection",
      chips: [{ label: "Internal app", tone: "accent" }, { label: "White Bay · 2024" }],
      summary:
        "An internal React Native app, for authorized personnel only, that protects a phone's DNS traffic through a native VPN tunnel. My part: the adapter between React Native and the native VPN module, native debugging, and a tunnel that follows the session.",
      meta: [
        { label: "My role", value: "Mobile development at White Bay Limited · Jan – Jun 2024" },
        { label: "Engineering", value: "React Native and native interop · native debugging · tunnel lifecycle" },
        {
          label: "Built with",
          value: confirmed.iosBridgeWork
            ? "React Native · TypeScript · native Kotlin and Swift code"
            : "React Native · TypeScript · native Kotlin code",
        },
      ],
      caseLinkLabel: "Read the case study",
      sceneNote: "Stand-ins for Android captures from 2024 testing",
      sceneLabels: [
        { title: "Sign-in", body: "For authorized personnel only" },
        { title: "Home", body: "Shield off, one button to activate" },
        { title: "Settings", body: "Native Android screen, until May 2024" },
      ],
      caseStudy: {
        seoTitle: "Altrnativ Secure, a React Native VPN app",
        seoDescription:
          "Case study: an internal React Native app that protects a phone's DNS traffic with DNS over HTTPS, through a native VPN module connected to React Native. Built at White Bay Limited.",
        lead: "An internal React Native app that protects a phone's DNS traffic with DNS over HTTPS, through a VPN tunnel that runs in native code. At White Bay Limited, for a client, I connected that native code to React Native.",
        chips: [{ label: "Internal app", tone: "accent" }, { label: "Client work · White Bay Limited" }],
        facts: [
          { label: "My role", value: "React Native and native integration" },
          { label: "Context", value: "White Bay Limited, for a client" },
          { label: "Timeline", value: "Jan – Jun 2024" },
          { label: "Platform", value: "Android · iOS bridge in early 2024" },
        ],
        heroLabels: [
          { title: "Sign-in", body: "For authorized personnel only" },
          { title: "Home", body: "Shield off, one button to activate" },
          { title: "Settings", body: "Native Android screen, until May 2024" },
        ],
        overview: [
          "Altrnativ Secure protects a phone's DNS traffic. With the shield on, a VPN tunnel running in native code sends the device's DNS queries to a DNS-over-HTTPS resolver, and the app lists each query as resolved or blocked. It is an internal app with restricted access, for authorized personnel only, and it was never distributed publicly.",
          "I worked on the React Native app at White Bay Limited from January to June 2024. The app and its architecture already existed, and another developer reviewed and merged my changes. The VPN itself runs in a native module I did not write, replaced in May 2024 by a new native library by another developer. My work was where the two meet: I debugged the native module, built the adapter that connects it to React Native and the app's flows around the tunnel, then upgraded React Native to 0.74.",
        ],
        contribution: [
          "The adapter that connects the native VPN module to React Native, and debugging of that module on Android",
          ...(confirmed.iosBridgeWork ? ["Integration of the existing Swift and Objective-C bridge on iOS"] : []),
          "Tunnel lifecycle: status read on opening, stop on logout, optional connection as soon as the app opens",
          "OpenID Connect sign-in for authorized personnel only, with a session kept between launches",
          "DNS query log in the app, filtered by resolved or blocked queries",
          "Upgrade from React Native 0.69 to 0.74 with the move to the new native library; Android release signing",
        ],
        decisions: [
          {
            title: "Connecting React Native to a native VPN",
            body: `The VPN runs in native code written by others, differently on each platform. On Android I debugged that module and wrote the adapter that exposes it to React Native, so the screens can start and stop the tunnel and read its status while the interface and its state stay shared${confirmed.iosBridgeWork ? "; on iOS, an existing Swift and Objective-C bridge was integrated the same way" : ""}. In May 2024 the app moved to a new native library: I upgraded React Native from 0.69 to 0.74 and removed the old native code.`,
            figures: [
              {
                media: "alt-settings",
                caption: "A native Android screen from the app's first native module, in early 2024. It left with that code in May 2024.",
              },
            ],
          },
          {
            title: "A tunnel that follows the session",
            body: "The tunnel runs outside the app, so what the app shows can drift from what the tunnel is doing. The app reads the tunnel's status again whenever it opens, stops the tunnel on logout, and can connect as soon as it opens, a choice kept between launches.",
            figures: [{ media: "alt-home", caption: "Home screen with the shield off, in the Android emulator." }],
          },
          {
            title: "Sign-in for authorized personnel",
            body: "The app is for authorized personnel only. It signs the user in with OpenID Connect and lets in only the accounts authorized for it. The session is kept between launches.",
            figures: [{ media: "alt-login", caption: "Sign-in screen, in the Android emulator." }],
          },
          {
            title: "Bugs traced with QA and the client",
            body: "Fixes were checked against an acceptance test plan with cases such as valid and invalid sign-in, reconnection after a network cut and logout. To help trace problems, the app shows the DNS queries the tunnel handled, filtered by resolved or blocked.",
            figures: [],
          },
        ],
        demos: [],
        stack: {
          title: "Stack and quality",
          columns: [
            {
              title: "Built with",
              items: ["React Native 0.74", "TypeScript", "Redux Toolkit store with redux-persist", "i18next and Axios"],
            },
            {
              title: "Native side",
              items: [
                "Adapter to the native Kotlin VPN module, Android",
                ...(confirmed.iosBridgeWork ? ["Swift and Objective-C bridge, iOS"] : []),
                "OpenID Connect sign-in",
              ],
            },
            {
              title: "Checked with",
              items: ["Jest and Testing Library", "An acceptance test plan", "QA and the client, on devices"],
            },
          ],
        },
        links: [
          { label: "Store listing", state: "Internal app · not distributed publicly" },
          { label: "Repository", state: "Private · client work" },
          { label: "Walkthrough", state: "Ask me about the project", href: "#contact" },
        ],
      },
    },

    santedom: {
      tagline: "Landing pages, French and Arabic",
      chips: [{ label: "Live", tone: "accent" }, { label: "Client work · 2026" }],
      summary:
        "Two landing pages for a home-healthcare service. French and Arabic share one markup, mirrored with logical CSS properties. On phones, the services page shows a call bar once the hero scrolls away and hides it again at the final call section.",
      meta: [
        {
          label: "Engineering",
          value: "Right to left without a second codebase · breakpoints from 360 px · call-focused layout",
        },
        { label: "Built with", value: "Next.js 15 · React 19 · TypeScript · CSS and CSS modules" },
        {
          label: "Search and measurement",
          value: "Services page kept out of search · Meta Pixel for ad measurement · fonts bundled at build time",
        },
      ],
      caseLinkLabel: "Read the case study",
      sceneLabels: [
        { title: "Français · left to right", body: "" },
        { title: "العربية · من اليمين إلى اليسار", body: "" },
      ],
      caseStudy: {
        seoTitle: "SantéDom, landing pages in French and Arabic",
        seoDescription:
          "Case study: two landing pages for a home-healthcare service, one markup for French and Arabic, and a call bar for phone visitors on the services page. Client work, 2026.",
        lead: "Two landing pages for a home-healthcare service, in French and Arabic. One markup reads both ways, and on phones the services page keeps a call bar within reach.",
        chips: [{ label: "Live", tone: "accent" }, { label: "Client work · 2026" }],
        facts: [
          { label: "My role", value: "Design and frontend development" },
          { label: "Timeline", value: "2026 · client work, live" },
          { label: "Pages", value: "Home page and services page" },
          { label: "Languages", value: "French · Arabic, right to left" },
        ],
        heroLabels: [
          { title: "Français", body: "Left to right" },
          { title: "العربية", body: "Right to left" },
          {
            title: "One set of components",
            body: "Logical CSS properties mirror the layout: same pages, same markup.",
          },
        ],
        overview: [
          "SantéDom sends doctors and nurses to patients' homes. Its site has two landing pages, and both lead to one action: a phone call. The home page presents the service; the services page, built for visitors arriving from Meta ads, leads with the kinds of care on offer.",
          "Both pages exist in French and in Arabic. Rather than a second Arabic build, each page is one set of components that renders either language, and its styles use logical properties, so the layout mirrors itself for right-to-left reading.",
        ],
        contribution: [
          "Design and frontend build of both landing pages, in French and Arabic, with AI assistance",
          "Services page components, organised as atoms, molecules and organisms",
          "Services page laid out at four breakpoints, from phones under 360 px to desktop",
          "Phone links, copy, language switch and routing, covered by tests",
        ],
        decisions: [
          {
            title: "Two languages, two reading directions",
            body: "Each page is one set of components for both languages, with the French and Arabic copy kept side by side. Spacing and placement use logical CSS properties, so the Arabic page mirrors itself without a second codebase.",
            figures: [
              {
                media: "sd-lp2-ar",
                caption:
                  "Services page in Arabic, same components as the French page. Brand and photographs belong to SantéDom.",
              },
            ],
          },
          {
            title: "Phone numbers in Arabic text",
            body: "Numbers are marked as left-to-right runs, so their digits keep their order inside a right-to-left sentence and on the call buttons.",
            figures: [
              {
                media: "sd-lp1-ar-mobile",
                caption: "Home page in Arabic: the numbers under the call button read left to right.",
              },
            ],
          },
          {
            title: "A call that stays within reach on phones",
            body: "On the services page, under 768 px, a call bar appears once the hero has scrolled away. It hides again when the visitor scrolls back to the hero or reaches the final call section, where the numbers are already on screen.",
            figures: [
              { media: "sd-lp2-fr-mobile", caption: "Services page on arrival: no call bar over the hero." },
              {
                media: "sd-lp2-fr-sticky",
                caption: "Further down: the call bar holds the number at the bottom of the screen.",
              },
            ],
          },
          {
            title: "An ad landing page that stays out of search",
            body: "The services page is marked noindex, in its metadata and in an X-Robots-Tag header, so it stays out of search. The Meta Pixel records visits and taps on the phone numbers, to measure the ads. The language switch keeps visitors on the page they arrived on.",
            figures: [
              {
                media: "sd-lp2-fr",
                caption: "Services page in French. Brand and photographs belong to SantéDom.",
              },
            ],
          },
        ],
        demos: [
          {
            media: "sd-lp1-ar",
            caption: "Home page in Arabic, at 1440 px. Brand and photographs belong to SantéDom.",
          },
          { media: "sd-lp1-fr-mobile", caption: "Home page in French on a phone." },
          { media: "sd-lp2-ar-mobile", caption: "Services page in Arabic on a phone." },
        ],
        stack: {
          title: "Stack and quality",
          columns: [
            {
              title: "Built with",
              items: ["Next.js 15", "React 19", "TypeScript", "CSS and CSS modules"],
            },
            {
              title: "Checked with",
              items: [
                "Node tests: contact, routing, services page",
                "Type checking and lint",
                "Production build before release",
              ],
            },
            {
              title: "Search and measurement",
              items: [
                "Services page kept out of search",
                "Meta Pixel: page views and taps on the phone numbers",
                "Fonts bundled at build time",
              ],
            },
          ],
        },
        links: [
          {
            label: "Live home page",
            state: "santedom-algerie.vercel.app/fr",
            href: "https://santedom-algerie.vercel.app/fr",
          },
          {
            label: "Live services page",
            state: "santedom-algerie.vercel.app/fr/services",
            href: "https://santedom-algerie.vercel.app/fr/services",
          },
          { label: "Repository", state: "Private · client work" },
          { label: "Walkthrough", state: "Ask for a screen-shared tour", href: "#contact" },
        ],
      },
    },

    "valerio-venturi": {
      tagline: "Author website on WordPress",
      chips: [{ label: "Live", tone: "accent" }, { label: "Client work · freelance" }],
      summary:
        "The official website of Valerio Venturi, an Italian author: his biography, his books and a way to write to him. Each book has its own page with readers' reviews, and its button sends readers to the retailers that sell it. The site itself has no checkout.",
      meta: [
        { label: "Scope", value: "Biography · book catalogue · book pages with reviews · contact" },
        { label: "Built with", value: "WordPress · WooCommerce · Auteur theme · WPBakery Page Builder" },
        { label: "Search and hosting", value: "Yoast SEO · Hostinger · domain migration" },
      ],
      caseLinkLabel: "Read the case study",
      sceneNote: "Live site, in Italian · stand-ins for captures from December 2026",
      sceneLabels: [
        { title: "I · The author", body: "Home page and biography" },
        { title: "II · The books", body: "A WooCommerce catalogue" },
        { title: "III · Where to buy", body: "Retailers, not a checkout" },
        { title: "IV · Readers", body: "Reviews and a contact form" },
      ],
      caseStudy: {
        seoTitle: "Valerio Venturi, an author's website on WordPress",
        seoDescription:
          "Case study: the official website of an Italian author, built on WordPress and WooCommerce, with book pages that send readers to retailers instead of a checkout. Freelance client work, live.",
        lead: "The official website of an Italian author, on WordPress. His books are WooCommerce products with their own pages and reviews, and every purchase happens at the retailers that sell them.",
        chips: [{ label: "Live", tone: "accent" }, { label: "Client work · freelance" }],
        facts: [
          { label: "My role", value: "WordPress development, search setup and deployment" },
          { label: "Client", value: "Valerio Venturi, author" },
          { label: "Site", value: "Italian · biography, books, contact" },
          { label: "Status", value: "Live on valerioventuri.com" },
        ],
        heroLabels: [
          { title: "The author first", body: "The home page opens on his name, his roles and his biography." },
          { title: "A shelf of books", body: "Each cover leads to the book's own page." },
          { title: "Bought elsewhere", body: "Book pages send readers to Amazon and other retailers." },
        ],
        heroCaption:
          "Stand-ins for captures of the live site from December 2026. The site's text, photographs and book covers belong to Valerio Venturi and are not reproduced here.",
        overview: [
          "Valerio Venturi is an Italian writer of poetry and fiction. His website presents him first, with his name, his roles as author, writer and poet, and his biography, then his books and a contact form.",
          "His books are sold by retailers, not by the site. Each one is a WooCommerce product with its cover, description and readers' reviews, and its main button opens the book on Amazon. There is no cart and no checkout to maintain.",
        ],
        contribution: [
          "Author website on WordPress: home page, biography, book catalogue and contact",
          "Book pages as WooCommerce products, linking to retailers instead of an on-site checkout",
          "Readers' reviews on book pages, and a contact form",
          "Auteur theme and WPBakery Page Builder, customised for the author's pages",
          "Search setup with Yoast SEO",
          "Deployment on Hostinger and migration of the domain",
        ],
        decisions: [
          {
            title: "Books as products, bought elsewhere",
            body: "Each book is a WooCommerce external product. It has what a product page offers, a cover, a description, a rating and reviews, but no cart: its button opens the book on Amazon. A page can list other retailers too; Un fiore nel vento names Kindle, Kobo, Feltrinelli, Libraccio and Youcanprint.",
            figures: [
              {
                media: "vv-book",
                caption:
                  "Book page for Un fiore nel vento: description, retailers and the Amazon button. Cover and text belong to Valerio Venturi.",
              },
              { media: "vv-m-book", caption: "The same page on a phone: the retailers, then the button." },
            ],
          },
          {
            title: "The author before the catalogue",
            body: "The home page opens on the author's name and roles over his portrait, with his biography right below; his books come next, as a shelf of covers. The Chi sono page carries his full biography and his literary awards.",
            figures: [{ media: "vv-author", caption: "Chi sono, the author's page: biography and literary awards." }],
          },
          {
            title: "Readers can write back",
            body: "Book pages collect readers' reviews. A contact form closes the home page and has a page of its own, so readers write to the author directly.",
            figures: [{ media: "vv-contact", caption: "The contact form at the end of the home page." }],
          },
          {
            title: "Set up for search",
            body: "Yoast SEO gives each page its title and description, a canonical address, Open Graph tags for shared links, structured data, and an XML sitemap.",
            figures: [],
          },
        ],
        demos: [
          { media: "vv-m-home", caption: "Home page on a phone: the author's name, roles and biography." },
          { media: "vv-m-shelf", caption: "His books on a phone, one cover after another." },
        ],
        stack: {
          title: "Stack and setup",
          columns: [
            {
              title: "Built with",
              items: ["WordPress", "WooCommerce, external products", "Auteur theme", "WPBakery Page Builder"],
            },
            {
              title: "Content and search",
              items: ["Yoast SEO: titles, descriptions, sitemap, structured data", "Product reviews", "Contact Form 7"],
            },
            { title: "Hosting", items: ["Hostinger", "Domain migration"] },
          ],
        },
        links: [
          { label: "Live site", state: "valerioventuri.com", href: "https://www.valerioventuri.com" },
          {
            label: "A book page",
            state: "Un fiore nel vento",
            href: "https://www.valerioventuri.com/product/un-fiore-nel-vento/",
          },
          { label: "Walkthrough", state: "Ask for a screen-shared tour", href: "#contact" },
        ],
      },
    },
    veterp: {
      tagline: "Clinic management SaaS",
      chips: [{ label: "In development", tone: "accent" }, { label: "Not yet released" }],
      summary:
        "My own SaaS project, inspired by a real client's request: practice management for small veterinary clinics, with the day's appointments, records, payments and reminders, in French and Arabic. The product screens exist only as design boards, shown here by stand-in illustrations; the frontend foundations and the API are in code.",
      meta: [
        {
          label: "Status",
          value: "In development, not yet released · frontend foundations and Laravel 12 API in code · product screens designed, not yet built",
        },
        { label: "Built with", value: "Next.js, React and TypeScript · Laravel 12 · designs in Pencil" },
        { label: "Languages", value: "French and Arabic in the designs · French in the code so far" },
      ],
      caseLinkLabel: "Read the case study",
      sceneNote: "Stand-ins for design boards under review · not released software · fictional clinic",
      caseStudy: {
        seoTitle: "VetERP, clinic software in development",
        seoDescription:
          "Case study: a personal SaaS project for small veterinary clinics, in French and Arabic. In development, not yet released: frontend foundations and API in code, product screens designed in Pencil.",
        lead: "My own SaaS for small veterinary clinics, in French and Arabic, inspired by a real client's request. In development and not yet released: the product screens exist only as design boards, shown here by stand-in illustrations, and the code so far covers the frontend foundations and the API.",
        chips: [{ label: "In development", tone: "accent" }, { label: "Not yet released" }, { label: "Personal SaaS" }],
        facts: [
          { label: "My role", value: "Product design, frontend and API development" },
          { label: "Timeline", value: "2026 · in progress, not released" },
          { label: "Platform", value: "Web app for clinic staff, desktop and phone" },
          { label: "Languages", value: "French and Arabic in the designs · French in the code so far" },
        ],
        heroLabels: [
          { title: "Aujourd'hui · 1440", body: "" },
          { title: "Aujourd'hui · Arabic · 1440", body: "" },
          { title: "Consultation · 1280", body: "" },
          { title: "Connexion · 1440", body: "" },
          { title: "Aujourd'hui · 390", body: "" },
          { title: "Agenda · Arabic · 390", body: "" },
          {
            title: "Design boards, not released software",
            body: "Stand-ins for Pencil boards under review: one fictional clinic day, drawn in French and in Arabic.",
          },
        ],
        overview: [
          "VetERP is my own SaaS project, practice management for small and medium veterinary clinics: the day's appointments, clients and their animals, consultations, cash payments and reminders, for vets, assistants and administrators. It grew out of a real client's request, but no one commissioned it.",
          "Built so far: the foundations of the Next.js frontend (reusable form and feedback components documented in Storybook, session sign-in and the protected app shell), and a Laravel 12 API in development that keeps each clinic's data apart from every other clinic's. Planned: the product screens themselves, from the day's list to consultations and payments. They exist as Pencil boards under review and are not built yet. Nothing on this page is released software.",
        ],
        contribution: [
          "Interface design in Pencil, in French and in Arabic",
          "A decision register that separates approved rules, current code and proposals",
          "One fictional clinic day, drawn consistently across every linked screen",
          "Frontend foundations in Next.js, React and TypeScript: reusable form components in Storybook, session sign-in and the app shell",
          "Laravel 12 API with per-clinic data isolation, covered by Pest tests",
        ],
        decisions: [
          {
            title: "Screens that agree",
            body: "Every linked screen draws the same fictional day at one clinic, so counts, amounts and names match from one screen to the next. Every person, animal and phone number in it is invented.",
            figures: [
              {
                media: "vet-today-fr",
                caption: "Aujourd'hui, the clinic's day, in French. Design board: fictional clinic and data.",
              },
            ],
          },
          {
            title: "Arabic drawn, not only translated",
            body: "Screens are drawn in French and in Arabic, right to left. A coverage matrix tracks which screens exist in each language, and a terminology list keeps the Arabic wording consistent.",
            figures: [
              {
                media: "vet-today-ar",
                caption: "The same day in Arabic, right to left. Design board: fictional clinic and data.",
              },
            ],
          },
          {
            title: "Designs that match what the API returns",
            body: "A decision register separates approved requirements, what the code does today, proposals waiting for approval and backend dependencies, so each screen can be checked against the API as it stands.",
            figures: [
              {
                media: "vet-consultation",
                caption:
                  "Consultation, with the invoice beside the clinical notes, at 1280 px. Design board: fictional clinic and data.",
              },
            ],
          },
          {
            title: "Clinical records that must not change by mistake",
            body: "Only vets start consultations, a completed consultation is read-only, and unsaved clinical notes stay in the open tab only. The screens show each of these rules where it applies.",
            figures: [
              {
                media: "vet-today-mobile",
                caption: "Aujourd'hui on a phone: consultations start from the day's list. Design board.",
              },
            ],
          },
        ],
        demos: [
          { media: "vet-login", caption: "Connexion, the sign-in screen, at 1440 px. Design board." },
          { media: "vet-agenda-ar-mobile", caption: "Agenda on a phone, in Arabic. Design board, fictional data." },
        ],
        status: {
          title: "Where it stands",
          rows: [
            {
              label: "Frontend",
              chip: { label: "Foundations built", tone: "accent" },
              body: "Next.js, React and TypeScript, with reusable form and feedback components documented in Storybook. Session sign-in and the protected app shell work in code.",
            },
            {
              label: "API",
              chip: { label: "In development" },
              body: "Laravel 12 with Sanctum sessions and MySQL: appointments, animals, charges, payments and reminders, each clinic's data kept apart, with Pest tests.",
            },
            {
              label: "Product screens",
              chip: { label: "Designed, not built" },
              body: "Pencil boards for the day, the agenda, consultations and payments, in French and in Arabic, under review. Every image on this page stands in for one of these designs; none is working software.",
            },
            {
              label: "Release",
              chip: { label: "Not yet released" },
              body: "No public version. The clinic, staff, clients, animals and numbers in every board are invented.",
            },
          ],
        },
        stack: {
          title: "Stack and quality",
          columns: [
            {
              title: "Built with",
              items: ["Laravel 12 and PHP", "MySQL", "Sanctum web sessions", "Next.js, React and TypeScript"],
            },
            {
              title: "Checked with",
              items: [
                "Pest feature and unit tests",
                "Request files for each API area",
                "A contrast script for the colour tokens",
              ],
            },
            {
              title: "Designed with",
              items: [
                "Pencil (pen.dev)",
                "A decision register and a coverage matrix",
                "Date and number formats checked with Intl",
              ],
            },
          ],
        },
        links: [
          { label: "Live demo", state: "Not yet released" },
          { label: "Repository", state: "Private" },
          { label: "Walkthrough", state: "Ask for a tour of the design boards", href: "#contact" },
        ],
      },
    },
  },

  alt: {
    "jw-home-dark": "Maison Ondaine homepage scene, dark theme: a ring in front of pieces on a turning display.",
    "jw-home-light": "Maison Ondaine homepage scene in the light theme.",
    "jw-home-ar-dark": "The Maison Ondaine scene in Arabic, laid out right to left, dark theme.",
    "jw-home-ar-light": "The Maison Ondaine scene in Arabic, light theme.",
    "jw-loupe": "A product photograph of Bague Étoile with the loupe magnifying the stone.",
    "jw-loupe-ar": "The loupe over a product photograph on the Arabic product page.",
    "jw-loupe-detail": "Close-up through the loupe: the stone and its setting, magnified.",
    "jw-selection-dark": "The list view of a scene: pieces in a plain grid with names and prices.",
    "jw-turntable-dark": "The turning display on a dark stage: Bague Étoile in front, with earrings, a cuff and two rings around it.",
    "jw-photo-celeste": "AI-generated photograph of the fictional Bague Céleste ring.",
    "jw-mobile-dark": "The ring scene on a phone, dark theme.",
    "jw-mobile-light": "The ring scene on a phone, light theme.",
    "jw-mobile-product": "A product page on a phone, with the photograph and the loupe control.",
    "cms-builder-dark": "Store Manager homepage builder, dark theme: a scene being edited as a draft.",
    "cms-dashboard-dark": "Store Manager dashboard, dark theme, with test data.",
    "cms-dashboard-light": "Store Manager dashboard, light theme, with test data.",
    "cms-gold-rates": "Gold rates per karat and currency in Store Manager, with test data.",
    "cms-mobile-dashboard": "Store Manager dashboard on a phone, with test data.",
    "cms-pricing": "The Prices page in Store Manager: setup for calculated prices and two test pieces at fixed prices.",
    "cms-product-light": "Store Manager product editor with a demonstration product.",
    "cms-review-light": "Store Manager review and publish step for a homepage draft, with the checks still to clear.",
    "bn-home": "Beenajah home page: search by subject, level and wilaya, above recent tutors' ads.",
    "bn-cours": "Beenajah ad listing with search filters and tutor cards.",
    "bn-tile": "Beenajah home page on the public site.",
    "bn-m-home": "Beenajah home page on a phone.",
    "bn-m-cours": "Beenajah search filters on a phone.",
    "bn-xd-annonces": "Beenajah design file: a teacher's list of their ads.",
    "bn-xd-form": "Beenajah design file: the form for creating an ad.",
    "im-home": "India Mahdavi ERP home screen: the studio's modules arranged in a circle.",
    "im-filters": "India Mahdavi ERP product list with the advanced search filters open; codes and prices masked.",
    "im-products": "India Mahdavi ERP product table with collection counts; codes and prices masked.",
    "im-projects": "India Mahdavi ERP list of studio projects by type, dates and status; names masked.",
    "alt-login": "Altrnativ Secure sign-in screen.",
    "alt-home": "Altrnativ Secure home screen with the shield off and an activate button.",
    "alt-settings": "A native Android settings screen in an early Altrnativ Secure build: start on boot and excluded apps.",
    "alt-tile": "Three Altrnativ Secure screens on phones: sign-in, home and settings.",
    "sd-lp1-fr": "SantéDom home page in French.",
    "sd-lp1-ar": "SantéDom home page in Arabic, laid out right to left.",
    "sd-lp2-fr": "SantéDom services page in French.",
    "sd-lp2-ar": "SantéDom services page in Arabic, laid out right to left.",
    "sd-lp1-fr-mobile": "SantéDom home page in French on a phone.",
    "sd-lp1-ar-mobile": "SantéDom home page in Arabic on a phone, with phone numbers under the call button.",
    "sd-lp2-fr-mobile": "SantéDom services page on a phone, on arrival, with no call bar.",
    "sd-lp2-fr-sticky": "SantéDom services page on a phone, further down, with the call bar at the bottom.",
    "vv-home": "Valerio Venturi's home page: his name and roles, Autore, Scrittore, Poeta, over his portrait, with his biography below.",
    "vv-shelf": "Bibliografia section of the home page: the covers of his two books.",
    "vv-book": "Book page for Un fiore nel vento: cover, description, list of retailers and the Acquistare su Amazon button.",
    "vv-author": "Chi sono page: the author's portrait, a quotation and his biography with literary awards.",
    "vv-contact": "Contact form at the end of the home page: name, email, subject and message.",
    "vv-m-home": "Home page on a phone: the author's name, roles and biography.",
    "vv-m-shelf": "Bibliografia on a phone: the cover of Un fiore nel vento.",
    "vv-m-book": "Book page on a phone: the list of retailers and the Amazon button.",
    "sd-lp2-ar-mobile": "SantéDom services page in Arabic on a phone.",
    "vet-today-fr": "VetERP design board: Aujourd'hui, the clinic's day, in French.",
    "vet-today-ar": "VetERP design board: the clinic's day in Arabic, right to left.",
    "vet-consultation": "VetERP design board: a consultation with the invoice beside the clinical notes.",
    "vet-login": "VetERP design board: the sign-in screen.",
    "vet-today-mobile": "VetERP design board: the day's list on a phone.",
    "vet-agenda-ar-mobile": "VetERP design board: the agenda on a phone, in Arabic.",
    portrait: "Abstract monogram in place of a portrait: the initials AC inside gold circles.",
  },

  experience: {
    intro: "4+ years of production work on the web and on mobile: in-house, at an agency and freelance.",
    roles: [
      {
        id: "freelance-current",
        where: "Algeria",
        company: "Freelance",
        role: "Frontend / Web Developer",
        did: [
          "Interface design and frontend development, from design boards to tested code",
          "Client work, and products of my own in development; each project below has a case study",
        ],
        projects: [
          {
            name: "Maison Ondaine",
            detail: "Personal project: immersive multilingual jewelry storefront, in development",
            stack: "Next.js · React · TypeScript · Motion",
            slug: "maison-ondaine",
          },
          {
            name: "Store Manager",
            detail: "Its back office: catalogue, gold-based pricing, review and publishing; in development",
            stack: "Next.js · TypeScript · PostgreSQL · Playwright",
            slug: "store-manager",
          },
          {
            name: "SantéDom",
            detail: "Two French and Arabic landing pages for a home-healthcare service, designed and built, live on Vercel, with Meta Pixel integration",
            stack: "Next.js · TypeScript · CSS",
            slug: "santedom",
          },
          {
            name: "Valerio Venturi",
            detail: "Author website with a WooCommerce book catalogue and links to retailers, live",
            stack: "WordPress · WooCommerce · WPBakery · Yoast SEO",
            slug: "valerio-venturi",
          },
          {
            name: "VetERP",
            detail: "Personal SaaS for veterinary clinics, in development, not yet released: frontend foundations and API in code, product screens designed",
            stack: "Next.js · React · TypeScript · Storybook · Laravel",
            slug: "veterp",
          },
        ],
        stack: "Next.js · React · TypeScript · Tailwind CSS · PostgreSQL · Storybook · Vitest · Playwright · WordPress · WooCommerce",
      },
      {
        id: "beenajah",
        where: "Algiers",
        company: "Beenajah",
        role: "Frontend Developer",
        did: [
          "Sole frontend developer of a production application, owning its development and maintenance",
          "Reusable responsive interfaces, SSR, authentication, SEO and performance",
          "French and Arabic interfaces with right-to-left support, and real-time features through Laravel Echo and Pusher",
          "Figma designs turned into production features with designers and backend engineers, tested with Vitest",
        ],
        stack: "Vue 3 · Nuxt 3 · TypeScript · Vuetify 3 · Pinia · Axios · Laravel REST APIs · Vitest",
      },
      {
        id: "white-bay",
        where: "Algiers",
        company: "White Bay Limited",
        role: "Web & Mobile Developer",
        did: [
          "Production applications for the agency's clients, on the web and on mobile",
          "React Native apps maintained with design, backend and QA teams: UI, API and performance fixes through to delivery",
        ],
        projects: [
          {
            name: "India Mahdavi",
            detail: "Internal back-office ERP, launched: dashboards with interactive tables and admin workflows on Laravel APIs, from Figma designs",
            stack: "React · TypeScript · Redux Toolkit · React Table",
            slug: "india-mahdavi-erp",
          },
          {
            name: "Altrnativ",
            detail: "Internal React Native VPN app: adapter to the native VPN module, native debugging",
            stack: "React Native · native modules",
            slug: "altrnativ-secure",
          },
          {
            name: "Henkel Algeria",
            detail: "Jabbabay app: React Native upgrade of the legacy code, and bug fixes",
            stack: "React Native · JavaScript · REST APIs",
          },
          {
            name: "Parcournum",
            detail: "Contribution to a platform for managing a football school",
            stack: "React Native · TypeScript",
          },
          { name: "Knauf Pro Program", detail: "Contribution to a landing page project", stack: "React · Vite" },
        ],
        stack: "React · React Native · TypeScript · Redux · REST APIs",
      },
      {
        id: "freelance-2021",
        where: "Ouargla",
        company: "Freelance",
        role: "Frontend / Web Developer",
        did: ["Web applications and websites for clients"],
        projects: [
          {
            name: "Algerian Football Federation",
            detail: "Player-subscription, transfer and administration web platform",
            stack: "HTML · CSS · PHP",
          },
          { name: "Other clients", detail: "Websites", stack: "React · JavaScript · Symfony" },
        ],
        stack: "HTML · CSS · PHP · React · JavaScript · Symfony",
      },
    ],
  },

  expertise: {
    intro:
      "Eight areas, each tied to the work that shows it: case studies you can open here, and roles from my experience.",
    groups: [
      {
        title: "Products",
        range: "01–04",
        areas: [
          {
            number: "01",
            title: "Frontend architecture",
            body: "Component structures and state that stay readable as a product grows, from atoms to whole pages.",
            builtWith: "React · TypeScript · Redux Toolkit · Pinia",
            seenIn: [
              { slug: "santedom", media: "sd-lp2-fr" },
              { slug: "beenajah", media: "bn-tile" },
              { slug: "india-mahdavi-erp", media: "im-filters" },
            ],
          },
          {
            number: "02",
            title: "Web applications and SaaS",
            body: "Complex business applications: ERPs and back offices with dense tables, forms, drafts and review steps.",
            builtWith: "React · Next.js · React Table · REST APIs",
            seenIn: [
              { slug: "store-manager", media: "cms-dashboard-dark" },
              { slug: "veterp", media: "vet-today-fr" },
              { slug: "india-mahdavi-erp", media: "im-filters" },
            ],
          },
          {
            number: "03",
            title: "E-commerce and CMS",
            body: "Catalogues, collections, calculated prices and publishing that never changes the live site by surprise.",
            builtWith: "Next.js · PostgreSQL · Laravel APIs · WordPress · WooCommerce",
            seenIn: [
              { slug: "maison-ondaine", media: "jw-home-dark" },
              { slug: "store-manager", media: "cms-gold-rates" },
              { slug: "valerio-venturi", media: "vv-book" },
            ],
          },
          {
            number: "04",
            title: "Mobile applications",
            body: "React Native apps and native interoperability: connecting and debugging native modules, up to signed release builds.",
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
        title: "Interaction and languages",
        range: "05–06",
        areas: [
          {
            number: "05",
            title: "Creative development",
            body: "Interactive web experiences: product presentation with motion, a turning display, a loupe, view transitions between scenes.",
            builtWith: "Motion · View Transitions · CSS",
            seenIn: [{ slug: "maison-ondaine", media: "jw-loupe-detail" }],
          },
          {
            number: "06",
            title: "Internationalisation and RTL",
            body: "Arabic, French and English in one codebase, mirrored with logical properties rather than a second layout.",
            builtWith: "i18n · CSS logical properties",
            seenIn: [
              { slug: "santedom", media: "sd-lp2-ar" },
              { slug: "maison-ondaine", media: "jw-home-ar-dark" },
              { slug: "beenajah", media: "bn-tile" },
            ],
          },
        ],
      },
      {
        title: "Quality",
        range: "07–08",
        areas: [
          {
            number: "07",
            title: "Performance and accessibility",
            body: "Server-side rendering, SEO and performance work; keyboard paths, reduced motion and automated accessibility checks.",
            builtWith: "SSR · Nuxt 3 · Next.js · Playwright · axe",
            seenIn: [
              { slug: "maison-ondaine", media: "jw-selection-dark" },
              { slug: "store-manager", media: "cms-review-light" },
              { slug: "beenajah", media: "bn-tile" },
            ],
          },
          {
            number: "08",
            title: "Testing",
            body: "Unit and integration tests on the frontend, and browser tests that walk the real flows.",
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
    intro: "Six principles from production work since 2021, each traced to the projects where it shows.",
    principles: [
      {
        number: "01",
        title: "Ownership & autonomy",
        body: "At Beenajah I was the only frontend developer, so the Nuxt 3 frontend was mine end to end: server rendering, French and Arabic, Vitest tests. My own work runs the same way: I designed and built both SantéDom pages through to their launch on Vercel, and Maison Ondaine and VetERP are products I carry end to end.",
        seenIn: ["beenajah", "santedom", "maison-ondaine"],
      },
      {
        number: "02",
        title: "Analytical problem-solving",
        body: "Trained as an automation engineer, I turn a problem into explicit rules before building. Store Manager calculates prices from the gold rate, and no new price reaches the shop until it is approved; VetERP's design states which clinical records must never change by mistake.",
        seenIn: ["store-manager", "veterp"],
      },
      {
        number: "03",
        title: "Cross-functional collaboration",
        body: "Most of my production work was shared: the India Mahdavi ERP with frontend and backend developers, React Native apps with design, backend and QA teams, and Beenajah's features with its designers and backend engineers.",
        seenIn: ["india-mahdavi-erp", "altrnativ-secure", "beenajah"],
      },
      {
        number: "04",
        title: "Communication & adaptability",
        body: "I work in Arabic, French and English, and I have changed stacks with each team: Vue and Nuxt at Beenajah, React and React Native at White Bay, Next.js today. Decisions go in writing, as in VetERP's decision register.",
        seenIn: ["beenajah", "altrnativ-secure", "veterp"],
      },
      {
        number: "05",
        title: "Product thinking",
        body: "I start from what the visitor has to do. SantéDom's pages lead to one action, a phone call, kept within reach on phones by the services page's call bar. In Store Manager, drafts and review keep the live store from changing by surprise.",
        seenIn: ["santedom", "store-manager"],
      },
      {
        number: "06",
        title: "Quality & attention to detail",
        body: "Tests on the flows that matter: Playwright and Vitest on the storefront and its back office, Pest on VetERP's API. And the small things, like phone numbers that keep their digit order inside Arabic text.",
        seenIn: ["maison-ondaine", "store-manager", "santedom"],
      },
    ],
  },

  about: {
    statement:
      "I trained as an automation engineer and have built production interfaces since 2021 on the web, and since 2022 on mobile.",
    facts: [
      {
        label: "Education",
        value:
          `Master's in Automation and Systems, Université Kasdi Merbah Ouargla, 2021.${confirmed.topOfClass ? ` ${topOfClassWording.en}.` : ""} Thesis on detecting abnormalities in chest radiographs.`,
      },
      {
        label: "Tools",
        value:
          "Design files in Pencil and Figma, Git and GitHub, and AI-assisted development with Claude, Codex, ChatGPT and Copilot.",
      },
      { label: "Languages and place", value: "Arabic, native. French and English, fluent. Based in Algeria, open to remote work and relocation." },
    ],
  },
};
