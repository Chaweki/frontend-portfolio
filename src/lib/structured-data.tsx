import { getCopy, projects } from "@/content";
import type { ProjectSlug } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { site, siteUrl } from "./site";

type Json = Record<string, unknown>;

/** Renders JSON-LD. Content is our own, and "<" is escaped so it cannot close the script. */
export function JsonLd({ data }: { data: Json }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function personAndWebsite(locale: Locale): Json {
  const base = siteUrl().origin;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${base}/#person`,
        name: site.name,
        jobTitle: locale === "fr" ? "Ingénieur frontend" : "Frontend Engineer",
        url: `${base}/${locale}`,
        sameAs: [site.github.href, site.linkedin.href],
        knowsLanguage: ["ar", "fr", "en"],
        address: { "@type": "PostalAddress", addressCountry: "DZ" },
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: site.name,
        url: `${base}/${locale}`,
        inLanguage: locale,
        author: { "@id": `${base}/#person` },
      },
    ],
  };
}

export function caseStudyData(locale: Locale, slug: ProjectSlug): Json {
  const base = siteUrl().origin;
  const copy = getCopy(locale).projects[slug];
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: projects[slug].name,
    headline: copy.caseStudy.seoTitle,
    description: copy.caseStudy.seoDescription,
    url: `${base}/${locale}/work/${slug}`,
    inLanguage: locale,
    author: { "@type": "Person", "@id": `${base}/#person`, name: site.name },
  };
}
