import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { site } from "@/lib/site";

/** Canonical and hreflang alternates for a path (without the locale prefix). */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  return {
    canonical: `/${locale}${suffix}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${suffix}`])),
      "x-default": `/${routing.defaultLocale}${suffix}`,
    },
  };
}

/**
 * Open Graph fields every page shares. A page's `openGraph` replaces the
 * layout's whole object, so each page spreads this and adds its own URL.
 */
export function openGraphBase(locale: Locale): NonNullable<Metadata["openGraph"]> {
  return {
    siteName: site.name,
    locale: locale === "fr" ? "fr_FR" : "en_US",
    alternateLocale: locale === "fr" ? ["en_US"] : ["fr_FR"],
  };
}
