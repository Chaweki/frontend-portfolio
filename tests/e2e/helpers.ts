import { expect, type Page } from "@playwright/test";

export const slugs = [
  "maison-ondaine",
  "store-manager",
  "beenajah",
  "india-mahdavi-erp",
  "altrnativ-secure",
  "santedom",
  "valerio-venturi",
  "veterp",
] as const;

export const names = [
  "Maison Ondaine",
  "Store Manager",
  "Beenajah",
  "India Mahdavi ERP",
  "Altrnativ Secure",
  "SantéDom",
  "Valerio Venturi",
  "VetERP",
];

/**
 * Opens a path and waits until the page is complete as a visitor sees it, with
 * every section shown. The load event fires once the whole document has
 * arrived, but React reveals the homepage's streamed sections in batches up to
 * about 2 s later: reading the page earlier misses sections. No section is
 * hidden by design, at any width.
 */
export async function visit(page: Page, path: string) {
  const response = await page.goto(path);
  await expect(page.locator("section").filter({ visible: false })).toHaveCount(0);
  return response;
}

/**
 * Repeats an interaction until its outcome shows. Use it for the first
 * interaction with a streamed homepage section: React hydrates a section just
 * after revealing it, and a click or key press in between can be lost (seen
 * once in CI). The action must be safe to repeat; give the outcome a short
 * timeout so that a lost interaction is tried again.
 */
export async function retryUntil(action: () => Promise<void>, outcome: () => Promise<void>) {
  await expect(async () => {
    await action();
    await outcome();
  }).toPass({ timeout: 15_000 });
}

/** Scrolls through the page so lazy images load, then returns to the top. */
export async function loadAllImages(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(400, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    await Promise.all(
      Array.from(document.images)
        .filter((img) => !img.complete)
        .map(
          (img) =>
            new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
              setTimeout(resolve, 3000);
            }),
        ),
    );
    window.scrollTo({ top: 0, behavior: "instant" });
  });
}

/** Width of content wider than the viewport, in pixels (0 when nothing overflows). */
export function horizontalOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}
