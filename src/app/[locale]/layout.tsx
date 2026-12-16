import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing, type Locale } from "@/i18n/routing";
import { SiteFooter } from "@/features/site/SiteFooter";
import { SiteHeader } from "@/features/site/SiteHeader";
import { openGraphBase } from "@/lib/metadata";
import { indexingAllowed, siteUrl } from "@/lib/site";
import "../globals.css";

const onest = Onest({
  subsets: ["latin", "latin-ext"],
  variable: "--font-onest",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0c0c0e",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await rootLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: siteUrl(),
    title: { default: t("title"), template: `%s · ${t("siteName")}` },
    description: t("description"),
    applicationName: t("siteName"),
    authors: [{ name: t("siteName") }],
    creator: t("siteName"),
    robots: indexingAllowed() ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { ...openGraphBase(locale), type: "website" },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false },
  };
}

/** Client components only need these namespaces; the rest stays on the server. */
const clientNamespaces = ["nav", "hero", "work", "caseStudy", "media"] as const;

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  const clientMessages = Object.fromEntries(clientNamespaces.map((key) => [key, messages[key]]));
  const t = await getTranslations("nav");

  return (
    <html lang={locale} dir="ltr" className={`${onest.variable} antialiased`}>
      <body id="top" className="min-h-dvh bg-bg text-text">
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <a
            href="#content"
            className="fixed start-4 top-3 z-50 -translate-y-24 rounded-full bg-text px-5 py-3 text-small font-medium text-on-light transition-transform duration-(--dur-fast) focus-visible:translate-y-0"
          >
            {t("skip")}
          </a>
          <SiteHeader />
          <main id="content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
