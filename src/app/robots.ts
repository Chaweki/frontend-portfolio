import type { MetadataRoute } from "next";
import { indexingAllowed, siteUrl } from "@/lib/site";

/** Crawlers are let in only when indexing is opted into (`indexingAllowed` in src/lib/site.ts). */
export default function robots(): MetadataRoute.Robots {
  if (!indexingAllowed()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl().origin}/sitemap.xml`,
  };
}
