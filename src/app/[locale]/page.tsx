import { Suspense } from "react";
import { locale as rootLocale } from "next/root-params";
import type { Locale } from "@/i18n/routing";
import { About } from "@/features/about/About";
import { Contact } from "@/features/contact/Contact";
import { Experience } from "@/features/experience/Experience";
import { Expertise } from "@/features/expertise/Expertise";
import { Hero } from "@/features/hero/Hero";
import { HowIWork } from "@/features/how-i-work/HowIWork";
import { Work } from "@/features/work/Work";
import { JsonLd, personAndWebsite } from "@/lib/structured-data";
import { alternates, openGraphBase } from "@/lib/metadata";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await rootLocale()) as Locale;
  return {
    alternates: alternates(locale, "/"),
    openGraph: { ...openGraphBase(locale), type: "website", url: `/${locale}` },
  };
}

export default async function HomePage() {
  const locale = (await rootLocale()) as Locale;
  return (
    <>
      <JsonLd data={personAndWebsite(locale)} />
      <Hero locale={locale} />
      {/*
        Every section is prerendered in full; the Suspense boundaries only split
        hydration, so React hydrates the hero first and yields between sections
        instead of blocking the main thread for the whole page at once.
      */}
      <Suspense>
        <Work locale={locale} />
      </Suspense>
      <Suspense>
        <Experience locale={locale} />
      </Suspense>
      <Suspense>
        <Expertise locale={locale} />
      </Suspense>
      <Suspense>
        <HowIWork locale={locale} />
      </Suspense>
      <Suspense>
        <About locale={locale} />
      </Suspense>
      <Suspense>
        <Contact />
      </Suspense>
    </>
  );
}
