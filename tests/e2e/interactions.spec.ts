import { expect, test, type Page } from "@playwright/test";
import { retryUntil, slugs, visit } from "./helpers";

test("an image opens larger and closes with Escape, returning focus", async ({ page }) => {
  await visit(page, "/en/work/store-manager");
  const trigger = page.getByRole("button", { name: /^View larger:/ }).first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Enlarged image" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the enlarged image closes with its button", async ({ page }) => {
  await visit(page, "/en/work/santedom");
  const trigger = page.getByRole("button", { name: /^View larger:/ }).first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Enlarged image" });
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
});

test("every image is shown and labelled as a stand-in illustration", async ({ page }) => {
  const requested: string[] = [];
  page.on("request", (request) => requested.push(decodeURIComponent(request.url())));
  for (const slug of ["india-mahdavi-erp", "altrnativ-secure", "beenajah"]) {
    await visit(page, `/en/work/${slug}`);
    await expect(page.getByRole("img", { name: "Image withheld until its publication is approved" })).toHaveCount(0);
    expect(await page.getByRole("button", { name: /^View larger:/ }).count(), slug).toBeGreaterThan(0);
    // Each figure's caption carries the tag, and each image says so in its alternative text.
    const figures = page.locator("figure:has(figcaption)").filter({ has: page.locator("button") });
    const captions = await figures.locator("figcaption").allTextContents();
    expect(captions.length, slug).toBeGreaterThan(0);
    for (const caption of captions) expect(caption).toMatch(/^Stand-in illustration The original shows: /);
    const alts = await page.locator("main img").evaluateAll((images) => images.map((img) => img.getAttribute("alt") ?? ""));
    for (const alt of alts.filter(Boolean)) expect(alt).toMatch(/^Stand-in illustration of: /);
  }
  for (const prefix of ["im-", "alt-", "bn-xd-"]) {
    expect(requested.some((url) => url.includes(`/media/${prefix}`)), prefix).toBe(true);
  }
  await visit(page, "/fr");
  const about = page.locator("#about img");
  await expect(about).toHaveCount(1);
  await expect(about).toHaveAttribute("alt", /^Illustration de substitution : Monogramme abstrait/);
  await about.scrollIntoViewIfNeeded();
  await expect.poll(() => about.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  expect(requested.some((url) => url.includes("/media/portrait"))).toBe(true);
});

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test.describe(`${viewport.width} px`, () => {
    test.use({ viewport });

    test("every visible image has a visible stand-in label beside it", async ({ page }) => {
      const pages = ["/en", "/fr", ...slugs.map((slug) => `/en/work/${slug}`), "/fr/work/santedom"];
      // Reduced motion shows every section in its final state, without waiting for scroll reveals.
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const path of pages) {
        await visit(page, path);
        const unlabelled = await page.locator("main img").evaluateAll((images) =>
          images.flatMap((img) => {
            const box = img.getBoundingClientRect();
            if (!img.checkVisibility() || box.width === 0 || box.height === 0) return [];
            // Expertise thumbnails: 56 × 38 px decorative links to case studies, too small to carry a label.
            if (img.closest('section[aria-labelledby="expertise-title"]')) return [];
            // A labelled composition (scene, gallery, portrait, cover), or else the image's own figure.
            const scope = img.closest("[data-stand-in-scope]") ?? img.closest("figure");
            const labels = scope ? Array.from(scope.querySelectorAll("[data-stand-in-label]")) : [];
            const shown = labels.some((label) => label.checkVisibility() && label.getBoundingClientRect().width > 0);
            return shown ? [] : [img.getAttribute("src") ?? "(no src)"];
          }),
        );
        expect(unlabelled, path).toEqual([]);
      }
    });
  });
}

test("the footer says this is a showcase and links to the live portfolio", async ({ page }) => {
  await visit(page, "/en");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("Project images are original stand-in illustrations");
  const live = footer.getByRole("link", { name: "Open the live portfolio" });
  await expect(live).toHaveAttribute("href", "https://ahmed-chaouki-maamri.vercel.app");
  await expect(live).toHaveAttribute("target", "_blank");
});

test("Store Manager layers can be chosen with the keyboard", async ({ page }) => {
  await visit(page, "/en");
  const group = page.locator("#project-store-manager").getByRole("radiogroup");
  const radios = group.getByRole("radio");
  await radios.first().scrollIntoViewIfNeeded();
  await retryUntil(
    async () => {
      await radios.first().focus();
      await page.keyboard.press("ArrowDown");
    },
    () => expect(radios.nth(1)).toHaveAttribute("aria-checked", "true", { timeout: 2_000 }),
  );
  await expect(radios.nth(1)).toBeFocused();
  await page.keyboard.press("End");
  await expect(radios.nth(3)).toHaveAttribute("aria-checked", "true");
});

test("the hero gallery can be paused", async ({ page }) => {
  await visit(page, "/en");
  const pause = page.getByRole("button", { name: "Pause the gallery" });
  await pause.click();
  const play = page.getByRole("button", { name: "Play the gallery" });
  await expect(play).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".hero-grid")).toHaveCSS("animation-play-state", "paused");
});

test("the hero links to the project it is showing", async ({ page }) => {
  await visit(page, "/en");
  const showing = page.locator(".hero-controls a");
  await expect(showing).toHaveAttribute("href", /\/en\/work\//);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the menu opens, navigates and closes", async ({ page }) => {
    await visit(page, "/en");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const menu = page.getByRole("dialog");
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Experience" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeFocused();
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await menu.getByRole("link", { name: "Contact" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
  });
});

type MotionPreference = "no-preference" | "reduce";

/**
 * Waits for what a visitor sees once React has hydrated the hero gallery. The
 * server renders its pause control: with reduced motion the client removes it,
 * otherwise the control answers a click.
 */
async function expectGalleryHydrated(page: Page, motion: MotionPreference) {
  // The pause control, whatever the page's language.
  const pause = page.locator(".hero-controls button[aria-pressed]");
  if (motion === "reduce") {
    await expect(pause).toHaveCount(0);
    return;
  }
  await pause.click();
  await expect(pause).toHaveAttribute("aria-pressed", "true");
}

/**
 * Waits for what a visitor sees once React has hydrated the Store Manager
 * layers: spread with reduced motion, otherwise answering the keyboard.
 */
async function expectLayersHydrated(page: Page, motion: MotionPreference) {
  const layers = page.locator(".layers").first();
  if (motion === "reduce") {
    await expect
      .poll(() => layers.locator(".layers-stack").evaluate((element) => (element as HTMLElement).style.getPropertyValue("--spread")))
      .toBe("9.72cqw");
    return;
  }
  const radios = layers.getByRole("radio");
  await retryUntil(
    async () => {
      await radios.first().focus();
      await page.keyboard.press("End");
    },
    () => expect(radios.last()).toHaveAttribute("aria-checked", "true", { timeout: 2_000 }),
  );
}

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test.describe(`with the motion preference "${reducedMotion}"`, () => {
    // Set on the context, so the very first script on the page already sees it.
    test.use({ reducedMotion });

    test("pages hydrate without errors", async ({ page }) => {
      // A server render that differs from the client's first render throws React error #418 here.
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      // The homepage holds the hero gallery and the Store Manager layers; the case study opens on the layers.
      for (const [path, gallery] of [
        ["/en", true],
        ["/fr", true],
        ["/en/work/store-manager", false],
      ] as const) {
        await visit(page, path);
        if (gallery) await expectGalleryHydrated(page, reducedMotion);
        await expectLayersHydrated(page, reducedMotion);
        expect(errors, path).toEqual([]);
      }
    });
  });
}

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the Store Manager layers are shown already spread", async ({ page }) => {
    await visit(page, "/en/work/store-manager");
    const stack = page.locator(".layers-stack").first();
    await expect
      .poll(() => stack.evaluate((element) => (element as HTMLElement).style.getPropertyValue("--spread")))
      .toBe("9.72cqw");
  });

  test("the gallery stays still and offers no pause control", async ({ page }) => {
    await visit(page, "/en");
    await expect(page.locator(".hero-grid")).toHaveCSS("animation-name", "none");
    await expect(page.getByRole("button", { name: "Pause the gallery" })).toHaveCount(0);
  });

  test("content is visible without scroll animations", async ({ page }) => {
    await visit(page, "/en");
    const reveal = page.locator(".reveal").first();
    await expect(reveal).toHaveCSS("opacity", "1");
    await expect(reveal).toHaveCSS("animation-name", "none");
  });
});
