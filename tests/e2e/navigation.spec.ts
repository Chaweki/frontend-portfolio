import { expect, test } from "@playwright/test";
import { names, retryUntil, slugs, visit } from "./helpers";

test("the root address opens the English homepage", async ({ page }) => {
  await visit(page, "/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ahmed Chaouki Maamri");
});

test("the homepage lists all eight projects in the approved order", async ({ page }) => {
  await visit(page, "/en");
  const index = page.getByRole("navigation", { name: "All eight projects" });
  const links = index.getByRole("link");
  await expect(links).toHaveCount(8);
  for (const [i, name] of names.entries()) {
    await expect(links.nth(i)).toContainText(name);
    await expect(links.nth(i)).toHaveAttribute("href", `/en/work/${slugs[i]}`);
  }
  const titles = page.locator("article[id^=project-] h3");
  await expect(titles).toHaveText(names);
});

test("each case study opens from the homepage and leads to the next", async ({ page }) => {
  // Eight full page loads in one test: WebKit needs more than the default 30 s.
  test.slow();
  await visit(page, "/en");
  const first = page.getByRole("navigation", { name: "All eight projects" }).getByRole("link", { name: /Maison Ondaine/ });
  await retryUntil(
    () => first.click({ timeout: 2_000 }),
    () => expect(page).toHaveURL(/\/en\/work\/maison-ondaine$/, { timeout: 5_000 }),
  );
  for (const [i, name] of names.entries()) {
    await expect(page).toHaveURL(new RegExp(`/en/work/${slugs[i]}$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    const next = names[(i + 1) % names.length] ?? "";
    await page.getByRole("navigation", { name: "Next case study" }).getByRole("link").click();
    if (i === names.length - 1) await expect(page.getByRole("heading", { level: 1 })).toHaveText(next);
  }
});

test("VetERP is labelled in development, not yet released, with its screens as designs", async ({ page }) => {
  await visit(page, "/en/work/veterp");
  await expect(page.getByText("In development").first()).toBeVisible();
  await expect(page.getByText("Not yet released").first()).toBeVisible();
  await expect(page.getByText(/Design boards, not released software/).first()).toBeVisible();
});

test("SantéDom links both live landing pages in a new tab", async ({ page }) => {
  await visit(page, "/en/work/santedom");
  for (const [name, href] of [
    ["Live home page", "https://santedom-algerie.vercel.app/fr"],
    ["Live services page", "https://santedom-algerie.vercel.app/fr/services"],
  ] as const) {
    const link = page.getByRole("link", { name: new RegExp(name) });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

for (const [locale, title, about] of [
  ["en", "How I work", "About"],
  ["fr", "Ma façon de travailler", "À propos"],
] as const) {
  test(`"${title}" sits between Expertise and About on /${locale}, each principle linking to its case studies`, async ({ page }) => {
    await visit(page, `/${locale}`);
    // Each homepage section is its own Suspense boundary, revealed just after load: wait for both before reading the order.
    await expect(page.getByRole("heading", { level: 2, name: title, exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: about, exact: true })).toBeVisible();
    const headings = await page.getByRole("heading", { level: 2 }).allTextContents();
    const at = headings.indexOf(title);
    expect(at).toBeGreaterThan(0);
    expect(headings[at + 1]).toBe(about);
    const section = page.locator("#how-i-work");
    await expect(section.getByRole("heading", { level: 3 })).toHaveCount(6);
    const links = section.locator("ol > li a[href*='/work/']");
    expect(await links.count()).toBeGreaterThanOrEqual(12);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href")))) {
      expect(href).toMatch(new RegExp(`^/${locale}/work/[a-z-]+$`));
    }
  });
}

test("the How I work index jumps to its principle on wide screens and hides on phones", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await visit(page, "/en");
  const index = page.getByRole("navigation", { name: "Principles" });
  await expect(index).toBeVisible();
  await index.getByRole("link", { name: /Product thinking/ }).click();
  await expect(page).toHaveURL(/#principle-05$/);
  await expect(page.locator("#principle-05").getByRole("heading")).toBeInViewport();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(index).toBeHidden();
});

test("the language switch keeps the page and changes the language", async ({ page }) => {
  await visit(page, "/en/work/santedom");
  await page.getByRole("contentinfo").getByRole("link", { name: "Lire en français" }).click();
  await expect(page).toHaveURL(/\/fr\/work\/santedom$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("SantéDom");
  await expect(page.getByRole("link", { name: "Read in English" }).first()).toBeAttached();
});

test("unknown pages answer 404 in the visitor's language", async ({ page }) => {
  const response = await visit(page, "/fr/work/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cette page n’existe pas.");
  await expect(page.getByRole("link", { name: "Retour à l’accueil" })).toBeVisible();
});

for (const locale of ["en", "fr"] as const) {
  test(`every CV link on /${locale} opens the ${locale} PDF on the live portfolio, in a new tab`, async ({ page }) => {
    // The showcase serves no CV: the links point to the live portfolio (not fetched here).
    await visit(page, `/${locale}`);
    const links = page.locator('a[href*="/cv/"]');
    // Header, mobile menu, hero, experience and contact; the last two are revealed just after load.
    await expect.poll(() => links.count()).toBeGreaterThanOrEqual(5);
    const attributes = await links.evaluateAll((anchors) =>
      anchors.map((a) => ({ href: a.getAttribute("href"), target: a.getAttribute("target"), rel: a.getAttribute("rel") })),
    );
    for (const link of attributes) {
      expect(link).toEqual({
        href: `https://ahmed-chaouki-maamri.vercel.app/cv/ahmed-chaouki-maamri-cv-${locale}.pdf`,
        target: "_blank",
        rel: "noopener noreferrer",
      });
    }
    const local = await page.request.get(`/cv/ahmed-chaouki-maamri-cv-${locale}.pdf`);
    expect(local.status()).toBe(404);
  });
}

for (const locale of ["en", "fr"] as const) {
  test(`the contact links on /${locale} open the live portfolio's contact section, and no email is shown`, async ({ page }) => {
    // The showcase publishes no email address: both contact links lead to the live portfolio (not fetched here).
    await visit(page, `/${locale}`);
    const contact = page.locator("#contact");
    const links = contact.locator('a[href*="#contact"]');
    await expect(links).toHaveCount(2);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("href", `https://ahmed-chaouki-maamri.vercel.app/${locale}#contact`);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toBeVisible();
    }
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    expect(await page.locator("body").innerText()).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  });
}
