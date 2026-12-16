import { expect, test } from "@playwright/test";
import { horizontalOverflow, loadAllImages, slugs, visit } from "./helpers";

const widths = [320, 390, 768, 1024, 1440, 1920];
const pages = ["/en", "/fr", ...slugs.map((slug) => `/en/work/${slug}`), "/fr/work/veterp"];

for (const width of widths) {
  test.describe(`${width} px`, () => {
    test.use({ viewport: { width, height: width < 768 ? 844 : 900 } });

    for (const path of pages) {
      test(`${path} has no horizontal overflow`, async ({ page }) => {
        await visit(page, path);
        await loadAllImages(page);
        expect(await horizontalOverflow(page)).toBe(0);
      });
    }

    test("full-page captures", async ({ page }, info) => {
      test.slow();
      // Scroll reveals only run inside the viewport; reduced motion shows every section in its final state.
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const path of ["/en", "/en/work/store-manager", "/en/work/veterp"]) {
        await visit(page, path);
        await loadAllImages(page);
        const name = `${path.replace(/\//g, "_").replace(/^_/, "")}-${width}.png`;
        await page.screenshot({ path: info.outputPath(name), fullPage: true });
      }
    });
  });
}
