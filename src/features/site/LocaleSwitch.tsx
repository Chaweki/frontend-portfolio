"use client";

import { Fragment } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** Language names are written in their own language, so each reader recognises theirs. */
const names: Record<Locale, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  fr: { short: "FR", long: "Français" },
};

/**
 * Both languages side by side (V6: "EN · FR"). The current one is plain text;
 * the other links to the same page in that language.
 */
export function LocaleSwitch({
  className,
  onNavigate,
  size = "short",
}: {
  className?: string;
  onNavigate?: () => void;
  size?: "short" | "long";
}) {
  const t = useTranslations("nav");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <p className={cn("inline-flex items-center gap-1 text-small font-medium", className)}>
      <span className="sr-only">{t("language")}: </span>
      {routing.locales.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 ? (
            <span aria-hidden="true" className="text-text-3">
              ·
            </span>
          ) : null}
          {locale === current ? (
            <span aria-current="true" lang={locale} className="inline-flex min-h-11 items-center px-1.5 text-text">
              {names[locale][size]}
            </span>
          ) : (
            <Link
              href={pathname}
              locale={locale}
              hrefLang={locale}
              lang={locale}
              onClick={onNavigate}
              className="inline-flex min-h-11 items-center px-1.5 text-text-3 underline-offset-[0.3em] transition-colors duration-(--dur-fast) hover:text-text hover:underline"
            >
              {names[locale][size]}
              {/* The name read aloud starts with the visible text (WCAG 2.5.3). */}
              <span className="sr-only">, {t("switchTo")}</span>
            </Link>
          )}
        </Fragment>
      ))}
    </p>
  );
}
