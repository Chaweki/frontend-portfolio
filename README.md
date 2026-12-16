# Frontend portfolio: sanitized technical showcase

This repository is a **sanitized copy of my portfolio's frontend**, published
so the code can be read, built and tested. It is not the production
portfolio. It is a bilingual (English and French) Next.js site with animated
project scenes, eight case studies, and unit, browser and accessibility tests.

**Production portfolio:** [ahmed-chaouki-maamri.vercel.app](https://ahmed-chaouki-maamri.vercel.app/en).
Visit it to see the real project screens, the CV and the contact details.

## Production portfolio and this showcase

| | Production portfolio | This repository |
| --- | --- | --- |
| What it is | The portfolio I send to recruiters and clients | A code sample, exported from the production source in December 2026 |
| Where it runs | [ahmed-chaouki-maamri.vercel.app](https://ahmed-chaouki-maamri.vercel.app/en) | Locally (`npm run dev`); not deployed |
| Source code | Private repository | This repository, copied through an explicit file allowlist, without the private repository's history |
| Project images | Real screens and photographs from client, employer and personal projects | Original stand-in illustrations (see below), labelled on every page |
| CV | Served as PDF, in English and French | Not included: CV links open the production PDFs |
| Contact | Email address on the site | No email address: contact links open the production portfolio's contact section |
| Search engines | Open to indexing | `noindex` unless indexing is opted into; no search-engine verification tag |
| Text | The source of the text | The text as it stood at export, with three changes: wording about images describes the stand-ins, facts awaiting confirmation are switched off in [`src/content/confirmations.ts`](src/content/confirmations.ts), and the internal client apps are described with fewer technical details |
| Internal notes, research, design files | Kept in the private repository | Not included |

### About the images

The screens on the production portfolio belong to clients, employers and
private projects, and are not mine to republish. Every image here is an
original stand-in drawn by [`scripts/demo-media`](scripts/demo-media), with
the same name and size as the image it replaces. Each one is labelled three
ways:

- a "Demo · stand-in" badge drawn in the image;
- a visible "Stand-in illustration" label beside it on the page, or on the
  composition it belongs to;
- alt text that starts "Stand-in illustration of:" and says what the
  original shows.

Captions follow the tag with "The original shows:". Any other text that
mentions a capture says that an illustration stands in for it, and a unit
test checks this in both languages.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, partial prefetching), React 19, React Compiler |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS 4, design tokens as CSS custom properties in `src/app/globals.css` |
| Internationalisation | next-intl 4, English and French, locale prefix on every URL |
| Animation | Motion 15, React `<ViewTransition>`, CSS transitions behind `prefers-reduced-motion` |
| Unit tests | Vitest 5, Testing Library, jsdom |
| Browser tests | Playwright (Chromium and WebKit), axe-core |
| Images | sharp, `next/image` (AVIF and WebP) |

## Getting started

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev          # http://localhost:3000
```

No environment variable is required. The two optional ones, the public
address and the indexing opt-in, are listed in [`.env.example`](.env.example).
Put any real values in `.env.local`, which Git ignores.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint with zero warnings allowed |
| `npm run typecheck` | Generates the route types (`next typegen`), then runs `tsc --noEmit` |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright tests against the production build (run `npm run build` first) |
| `npm run check:assets` | Checks that every file in the repository is allowed and every image is a generated, metadata-free stand-in |
| `npm run check` | Lint, typecheck, asset check, unit tests and build, in that order |
| `npm run media:demo [ids…]` | Redraws the stand-in images (all of them, or the ids given) |

## Architecture

```
src/
  app/[locale]/        Routes: home, case studies, 404, Open Graph image
  app/robots.ts        robots.txt and sitemap.xml
  app/sitemap.ts
  proxy.ts             Locale redirects and real 404 responses
  i18n/                next-intl routing, request config, typed navigation
  content/             Typed content: projects, experience, per-locale copy, image manifest
  messages/            Interface strings (en.json, fr.json)
  components/ui/       Shared primitives: Button, Chip, Figure, MediaImage, ExpandableImage…
  features/            One folder per page section (hero, work, case-study, about…)
  features/work/scenes One animated scene per project, built from a shared kit
  lib/                 Site settings, metadata helpers, structured data
scripts/
  demo-media/          Stand-in image generator (HTML/SVG templates rendered in Chromium)
  check-assets.mjs     Repository asset check
tests/
  unit/                Content, translation, privacy and component tests
  e2e/                 Navigation, interaction, layout, SEO and accessibility tests
```

### Content kept apart from components

Everything a visitor reads is typed data in `src/content`.

- **Shared definitions.** Project order, status, links and images are in
  `projects.ts`. They are written once for both languages.
- **Per-language copy.** The prose for each language is in
  `locales/en.ts` and `locales/fr.ts`.
- **Interface strings.** Short labels go through next-intl's message files.

The unit tests enforce three things:

- French has the same structure as English;
- every image is described in both languages;
- placeholders match between the message files.

A missing translation fails CI, so it never reaches a visitor.

### Routing and rendering

- **Locale prefix.** Every URL carries its locale (`/en`, `/fr`), and `/`
  redirects to the visitor's language.
- **Prerendering.** Pages are prerendered at build time with Cache
  Components.
- **Real 404s.** With streaming, a page's own `notFound()` runs after the
  response has started, which is too late to change the status code.
  `src/proxy.ts` therefore answers unknown paths with a real 404, in the
  visitor's language.

### Motion

- **Hero gallery.** It tilts towards a fine pointer with Motion springs, never
  on touch. It has a pause control.
- **Store Manager scene.** Its layers separate as the page scrolls. The
  layers can also be chosen with the keyboard (arrow keys, Home, End).
- **Case-study transition.** Opening a case study morphs the project's image
  into the page's hero with a React `<ViewTransition>`.
- **Reduced motion.** Every effect checks `prefers-reduced-motion`. With
  reduced motion, the gallery stands still, the pause control is hidden, the
  Store Manager layers are shown already spread, and all content is visible
  without scrolling animations. CSS applies the preference from the first
  paint. Components read it through `usePrefersReducedMotion`
  ([`src/lib/reduced-motion.ts`](src/lib/reduced-motion.ts)): the server
  cannot know it, so the first client render matches the server HTML, and
  the components update as soon as React has hydrated them. Browser tests
  check this, and that pages hydrate without errors whatever the preference.

### Accessibility

- **Keyboard.** A skip link comes first, and focus is shown with
  `:focus-visible` styles.
- **Native dialogs.** The mobile menu and enlarged images are native
  `<dialog>` elements. They are opened with invoker commands
  (`commandfor` / `command`), so they work before React hydrates. Browsers
  without invoker commands fall back to a click handler.
- **Focus on close.** Escape closes an enlarged image, and focus returns
  to the image that opened it.
- **Automated checks.** axe runs on every page in Playwright against WCAG
  2.2 AA rules. Any serious or critical violation fails the run.

### SEO and metadata

- **Per-page metadata.** Each page has its own title and description, a
  canonical URL, and `hreflang` alternates including `x-default`.
- **Open Graph image.** It is generated for each locale
  (`opengraph-image.tsx`).
- **Structured data.** JSON-LD describes the person, the website and each
  case study.
- **Sitemap and robots.** The sitemap lists every page in both languages.
  `robots.txt` follows the indexing setting below.
- **Indexing is opt-in.** It needs `NEXT_PUBLIC_ALLOW_INDEXING=true` and
  `NEXT_PUBLIC_SITE_URL`. Without them, every page is `noindex` and crawling
  is disallowed. Vercel previews are never indexed. This keeps a deployment
  of the showcase from competing with the production portfolio in search results.

### Stand-in images

`scripts/demo-media` draws each image from an HTML and SVG template in
headless Chromium. sharp then encodes it as WebP with no metadata. The
generator writes three things:

- the images, in `public/media`;
- `src/content/media.generated.ts`, the typed manifest the site reads;
- `scripts/demo-media/checksums.json`, a SHA-256 hash for each image.

The asset check, `npm run check:assets`, fails on:

- any image that differs from its checksum;
- any image that carries metadata;
- any binary file outside `public/media`;
- any environment file other than `.env.example`;
- any key or certificate file.

The images are drawn with the fonts installed on the machine. Regenerating
them on another system can change their bytes; when it does, commit the new
checksums together with the images.

## Tests

```bash
npm test               # unit tests
npm run build
npm run test:e2e       # browser tests (install browsers once: npx playwright install chromium webkit)
```

**Unit tests (Vitest).**

- **Content.** The content model, translation parity and status labels.
- **Privacy.** The source must contain no phone number, no email address
  other than reserved example ones, no verification token, no local path and
  no credential.
- **Site settings.** How the site address and the indexing setting are
  chosen, and where the CV and contact links point.
- **Components.** The keyboard behaviour of the Store Manager layer picker.

**Browser tests (Playwright).** They run against the production build, in
Chromium. Navigation and interaction tests also run in WebKit. They wait
for what a visitor can see, never for React internals:

- each test opens a page with `visit()`
  ([`tests/e2e/helpers.ts`](tests/e2e/helpers.ts)), which waits until every
  section is visible, since React reveals the homepage's streamed sections up
  to about 2 s after the load event;
- the first interaction with a streamed section goes through `retryUntil()`,
  which repeats it until its effect shows: a click between a section's reveal
  and its hydration was once lost in CI;
- the hydration test waits for the visible result of hydration before
  checking for errors.

They cover:

- navigation and the language switch;
- CV and contact links that open the production portfolio, and no email
  address on any page;
- a visible stand-in label beside every image, on desktop and on a phone;
- localised 404s;
- dialogs and keyboard use;
- reduced motion, and hydration without errors whatever the preference;
- no horizontal overflow at six widths, from 320 to 1920 px;
- metadata, sitemap and robots;
- accessibility (axe).

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every push and
pull request:

1. lint;
2. typecheck;
3. asset check;
4. unit tests;
5. production build;
6. Playwright tests in Chromium and WebKit.

If the browser tests fail, the Playwright report is uploaded as an artifact.

## License

Copyright © 2026 Ahmed Chaouki Maamri. All rights reserved.

No license is granted. The code and content are published for review only,
and may not be copied, modified or redistributed without written permission.
