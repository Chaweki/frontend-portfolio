/**
 * Facts used across the site.
 *
 * This is the showcase build of the portfolio: it carries no email address.
 * Contact and the CV both link to the live portfolio, which publishes them.
 */
export const site = {
  name: "Ahmed Chaouki Maamri",
  github: { label: "github.com/Chaweki", href: "https://github.com/Chaweki" },
  linkedin: { label: "linkedin.com/in/ac-maamri", href: "https://www.linkedin.com/in/ac-maamri" },
} as const;

/** The live portfolio, where the real project screens, the contact address and the CV are published. */
export const livePortfolioUrl = "https://ahmed-chaouki-maamri.vercel.app";

/** The contact section of the live portfolio, in the page's language (English for any other). */
export function liveContactHref(locale: string): string {
  return `${livePortfolioUrl}/${locale === "fr" ? "fr" : "en"}#contact`;
}

/** Attributes of every contact link: the live portfolio's contact section, in a new tab. */
export function liveContactLink(locale: string) {
  return { href: liveContactHref(locale), target: "_blank", rel: "noopener noreferrer" } as const;
}

/** The CV's languages: one PDF for each language of the site. */
export type CvLocale = "en" | "fr";

/** File name of the CV in one language, as the live portfolio serves it. */
export function cvFile(locale: CvLocale): string {
  return `ahmed-chaouki-maamri-cv-${locale}.pdf`;
}

/** The CV in the page's language (English for any other), on the live portfolio. */
export function cvHref(locale: string): string {
  return `${livePortfolioUrl}/cv/${cvFile(locale === "fr" ? "fr" : "en")}`;
}

/** Attributes of every CV link: the PDF opens from the live portfolio, in a new tab. */
export function cvLink(locale: string) {
  return { href: cvHref(locale), target: "_blank", rel: "noopener noreferrer" } as const;
}

/**
 * The address the site is served from, for canonical URLs, language
 * alternates, Open Graph, the sitemap, robots.txt and structured data:
 *
 * 1. NEXT_PUBLIC_SITE_URL, when set;
 * 2. on Vercel, the project's production address, then the branch or
 *    deployment address;
 * 3. elsewhere, the local server.
 *
 * A showcase deployment never claims the live portfolio's address.
 */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
      : // `||`, not `??`: an empty variable counts as unset.
        process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL;
  return new URL(vercel ? `https://${vercel}` : "http://localhost:3000");
}

/**
 * Whether search engines may index this build. The showcase stays out of
 * search results unless its owner opts in, so it never competes with the
 * live portfolio:
 *
 * - a Vercel preview: never;
 * - NEXT_PUBLIC_ALLOW_INDEXING "true", with NEXT_PUBLIC_SITE_URL set: yes;
 * - anything else: no.
 */
export function indexingAllowed(): boolean {
  if (process.env.VERCEL_ENV === "preview") return false;
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" && Boolean(process.env.NEXT_PUBLIC_SITE_URL);
}
