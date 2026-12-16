import { expect, test } from "@playwright/test";
import { slugs, visit } from "./helpers";

test("the homepage has title, description, canonical and language alternates", async ({ page }) => {
  await visit(page, "/fr");
  await expect(page).toHaveTitle(/Ahmed Chaouki Maamri/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{60,}/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/fr$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en$/);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", /\/en$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", /\/fr$/);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "fr_FR");
  const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  const person = JSON.parse(jsonLd ?? "{}")["@graph"][0];
  expect(person["@type"]).toBe("Person");
  expect(person).not.toHaveProperty("email");
  // No search-engine verification tag belongs to the showcase.
  await expect(page.locator('meta[name$="site-verification"]')).toHaveCount(0);
});

test("each case study has its own title and description", async ({ page }) => {
  const titles = new Set<string>();
  for (const slug of slugs) {
    await visit(page, `/en/work/${slug}`);
    titles.add(await page.title());
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/en/work/${slug}$`));
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", new RegExp(`/en/work/${slug}$`));
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "Ahmed Chaouki Maamri");
  }
  expect(titles.size).toBe(slugs.length);
});

test("the showcase stays out of search engines unless indexing is opted into", async ({ page, request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toMatch(/Disallow: \//);
  await visit(page, "/en");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("the sitemap lists every page in both languages", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  // The homepage and every case study, in English and French.
  expect(sitemap.match(/<loc>/g)).toHaveLength((1 + slugs.length) * 2);
  for (const slug of slugs) expect(sitemap).toContain(`/fr/work/${slug}</loc>`);
});

test("the share image renders", async ({ request }) => {
  const response = await request.get("/en/opengraph-image");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/png");
});
