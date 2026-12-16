import { hasLocale } from "next-intl";
import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { projectSlugs } from "./content/types";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

/** Every page the site has, per language. */
const pages = new Set(
  routing.locales.flatMap((locale) => [`/${locale}`, ...projectSlugs.map((slug) => `/${locale}/work/${slug}`)]),
);

/**
 * Sends "/" and any unprefixed path to the visitor's language. Unknown paths
 * under a language are answered here with a real 404: with Cache Components
 * a page's own notFound() runs after the shell is sent, when the status is
 * already 200 (Next.js docs, loading.js, "Status codes").
 */
export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const locale = path.split("/")[1] ?? "";
  if (hasLocale(routing.locales, locale) && !pages.has(path) && path !== `/${locale}/opengraph-image`) {
    // The catch-all route renders this language's not-found page.
    return NextResponse.rewrite(new URL(`/${locale}/page-not-found`, request.url), { status: 404 });
  }
  return intl(request);
}

export const config = {
  // Skip Next.js internals, the media and CV files, and anything with a file extension.
  matcher: ["/((?!api|_next|_vercel|media|cv|.*\\..*).*)"],
};
