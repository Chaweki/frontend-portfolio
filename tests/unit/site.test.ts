import { afterEach, describe, expect, it, vi } from "vitest";
import { cvHref, cvLink, indexingAllowed, liveContactHref, liveContactLink, livePortfolioUrl, site, siteUrl } from "@/lib/site";

const vars = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_ALLOW_INDEXING",
  "VERCEL_ENV",
  "VERCEL_PROJECT_PRODUCTION_URL",
  "VERCEL_BRANCH_URL",
  "VERCEL_URL",
];

function env(values: Record<string, string>) {
  for (const name of vars) vi.stubEnv(name, values[name] ?? "");
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("site address, for any deployment", () => {
  it("uses NEXT_PUBLIC_SITE_URL first", () => {
    env({ NEXT_PUBLIC_SITE_URL: "https://example.com", VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "p.vercel.app" });
    expect(siteUrl().origin).toBe("https://example.com");
  });

  it("uses the project's own address on a Vercel production build, never the live portfolio's", () => {
    env({ VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "showcase.vercel.app", VERCEL_URL: "showcase-abc123.vercel.app" });
    expect(siteUrl().origin).toBe("https://showcase.vercel.app");
    expect(siteUrl().origin).not.toBe(livePortfolioUrl);
  });

  it("uses the branch address on a Vercel preview, then the deployment address", () => {
    env({ VERCEL_ENV: "preview", VERCEL_PROJECT_PRODUCTION_URL: "p.vercel.app", VERCEL_BRANCH_URL: "p-git-x.vercel.app", VERCEL_URL: "p-abc.vercel.app" });
    expect(siteUrl().origin).toBe("https://p-git-x.vercel.app");
    env({ VERCEL_ENV: "preview", VERCEL_URL: "p-abc.vercel.app" });
    expect(siteUrl().origin).toBe("https://p-abc.vercel.app");
  });

  it("falls back to the local server", () => {
    env({});
    expect(siteUrl().origin).toBe("http://localhost:3000");
  });
});

describe("indexing", () => {
  it("stays off by default, even on a Vercel production build", () => {
    env({ VERCEL_ENV: "production", VERCEL_PROJECT_PRODUCTION_URL: "showcase.vercel.app" });
    expect(indexingAllowed()).toBe(false);
    env({});
    expect(indexingAllowed()).toBe(false);
  });

  it("needs both the opt-in and a public address", () => {
    env({ NEXT_PUBLIC_ALLOW_INDEXING: "true" });
    expect(indexingAllowed()).toBe(false);
    env({ NEXT_PUBLIC_SITE_URL: "https://example.com" });
    expect(indexingAllowed()).toBe(false);
    env({ NEXT_PUBLIC_ALLOW_INDEXING: "true", NEXT_PUBLIC_SITE_URL: "https://example.com" });
    expect(indexingAllowed()).toBe(true);
  });

  it("stays off on a Vercel preview, whatever the variables say", () => {
    env({ VERCEL_ENV: "preview", NEXT_PUBLIC_ALLOW_INDEXING: "true", NEXT_PUBLIC_SITE_URL: "https://example.com" });
    expect(indexingAllowed()).toBe(false);
  });
});

describe("contact and CV", () => {
  it("publishes no email address: contact opens the live portfolio's contact section, in a new tab", () => {
    expect(site).not.toHaveProperty("email");
    expect(liveContactHref("en")).toBe(`${livePortfolioUrl}/en#contact`);
    expect(liveContactHref("fr")).toBe(`${livePortfolioUrl}/fr#contact`);
    expect(liveContactHref("de")).toBe(liveContactHref("en"));
    expect(liveContactLink("fr")).toEqual({ href: liveContactHref("fr"), target: "_blank", rel: "noopener noreferrer" });
  });

  it("opens the CV from the live portfolio, in the page's language, in a new tab", () => {
    expect(cvHref("fr")).toBe(`${livePortfolioUrl}/cv/ahmed-chaouki-maamri-cv-fr.pdf`);
    expect(cvHref("en")).toBe(`${livePortfolioUrl}/cv/ahmed-chaouki-maamri-cv-en.pdf`);
    expect(cvHref("de")).toBe(cvHref("en"));
    expect(cvLink("en")).toEqual({ href: cvHref("en"), target: "_blank", rel: "noopener noreferrer" });
  });
});
