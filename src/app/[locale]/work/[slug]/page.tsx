import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopy, isProjectSlug, projectOrder } from "@/content";
import { CaseStudy } from "@/features/case-study/CaseStudy";
import { routing, type Locale } from "@/i18n/routing";
import { alternates, openGraphBase } from "@/lib/metadata";
import { JsonLd, caseStudyData } from "@/lib/structured-data";

/**
 * Every case study is prerendered from generateStaticParams, so links to them
 * are instant. Any other slug must answer with a real 404 status, which
 * needs the page to block on params rather than stream a fallback.
 */
export const instant = false;

export function generateStaticParams() {
  return projectOrder.map((slug) => ({ slug }));
}

async function resolve(params: PageProps<"/[locale]/work/[slug]">["params"]) {
  const { locale, slug } = await params;
  if (!isProjectSlug(slug) || !routing.locales.includes(locale as Locale)) notFound();
  return { locale: locale as Locale, slug };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { locale, slug } = await resolve(params);
  const cs = getCopy(locale).projects[slug].caseStudy;
  return {
    title: cs.seoTitle,
    description: cs.seoDescription,
    alternates: alternates(locale, `/work/${slug}`),
    openGraph: {
      ...openGraphBase(locale),
      type: "article",
      title: cs.seoTitle,
      description: cs.seoDescription,
      url: `/${locale}/work/${slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const { locale, slug } = await resolve(params);
  return (
    <>
      <JsonLd data={caseStudyData(locale, slug)} />
      <CaseStudy locale={locale} slug={slug} />
    </>
  );
}
