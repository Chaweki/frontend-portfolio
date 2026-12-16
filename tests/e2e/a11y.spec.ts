import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { slugs, visit } from "./helpers";

const pages = ["/en", "/fr", ...slugs.map((slug) => `/en/work/${slug}`), "/fr/work/santedom"];

for (const path of pages) {
  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await visit(page, path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(
      serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 5).join(" | ")}`),
    ).toEqual([]);
  });
}

test("the page can be used from the keyboard: skip link first", async ({ page }) => {
  await visit(page, "/en");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});
