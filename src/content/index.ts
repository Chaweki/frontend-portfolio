import type { Locale } from "@/i18n/routing";
import { en } from "./locales/en";
import { fr } from "./locales/fr";
import type { SiteCopy } from "./types";

const copy: Record<Locale, SiteCopy> = { en, fr };

export function getCopy(locale: Locale): SiteCopy {
  return copy[locale];
}

export { media } from "./media.generated";
export * from "./projects";
export * from "./types";
