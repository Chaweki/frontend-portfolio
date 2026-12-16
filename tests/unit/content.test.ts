import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { getCopy, heroGallery, heroGalleryStandIns, isProjectSlug, media, nextProject, projectOrder, projects, shownHeroGallery } from "@/content";
import { confirmed } from "@/content/confirmations";
import { isPublished, withheldMedia } from "@/content/publication";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

describe("project order", () => {
  it("follows the approved order", () => {
    expect(projectOrder).toEqual([
      "maison-ondaine",
      "store-manager",
      "beenajah",
      "india-mahdavi-erp",
      "altrnativ-secure",
      "santedom",
      "valerio-venturi",
      "veterp",
    ]);
  });

  it("links each case study to the next one and loops back", () => {
    const chain = projectOrder.map((slug) => nextProject(slug).slug);
    expect(chain).toEqual([...projectOrder.slice(1), projectOrder[0]]);
  });

  it("recognises only real slugs", () => {
    expect(isProjectSlug("veterp")).toBe(true);
    expect(isProjectSlug("jewelry-store")).toBe(false);
  });

  it("shows every project in the hero gallery", () => {
    const shown = new Set(heroGallery.map((tile) => tile.slug));
    expect([...shown].sort()).toEqual([...projectOrder].sort());
  });

  it("fills every withheld gallery tile with a published stand-in", () => {
    const shown = shownHeroGallery();
    expect(shown).toHaveLength(heroGallery.length);
    for (const tile of shown) expect(isPublished(tile.media), tile.media).toBe(true);
    const ids = heroGallery.map((tile) => tile.media);
    for (const standIn of heroGalleryStandIns) expect(ids).not.toContain(standIn.media);
  });

  it("uses only images that exist in the manifest", () => {
    for (const slug of projectOrder) {
      const project = projects[slug];
      for (const id of [project.cover, ...project.scene, ...project.hero, ...(project.rtlMedia ?? [])]) {
        expect(media, `${slug}: ${id}`).toHaveProperty(id);
      }
    }
  });
});

/** Same keys, same array lengths, at every level. */
function shape(value: unknown, path = "$"): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((item, i) => shape(item, `${path}[${i}]`))];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => [`${path}.${key}`, ...shape(child, `${path}.${key}`)]);
  }
  return [];
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("translations", () => {
  it("give French the same structure as English", () => {
    expect(shape(getCopy("fr"))).toEqual(shape(getCopy("en")));
    expect(shape(fr)).toEqual(shape(en));
  });

  it("describe every image in both languages", () => {
    for (const locale of ["en", "fr"] as const) {
      const alt = getCopy(locale).alt;
      for (const id of Object.keys(media)) {
        expect(alt[id as keyof typeof alt], `${locale}: ${id}`).toMatch(/\S/);
      }
    }
  });

  it("keep the same placeholders in UI strings", () => {
    const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    const enStrings = strings(en);
    const frStrings = strings(fr);
    enStrings.forEach((text, i) => expect(placeholders(frStrings[i] ?? "")).toEqual(placeholders(text)));
  });
});

describe("status labels", () => {
  const en = getCopy("en").projects;
  const fr = getCopy("fr").projects;

  it("mark VetERP as in development and not yet released, its screens as designs", () => {
    expect(en.veterp.chips.map((chip) => chip.label)).toEqual(["In development", "Not yet released"]);
    expect(fr.veterp.chips.map((chip) => chip.label)).toEqual(["En développement", "Pas encore publié"]);
    expect(en.veterp.sceneNote).toMatch(/not released software/);
    // Built, in progress and planned are told apart.
    expect(en.veterp.caseStudy.status?.rows.map((row) => row.chip.label)).toEqual([
      "Foundations built",
      "In development",
      "Designed, not built",
      "Not yet released",
    ]);
    expect(en.veterp.caseStudy.overview.join(" ")).toMatch(/Built so far:.*Planned:/);
    expect(fr.veterp.caseStudy.overview.join(" ")).toMatch(/Déjà réalisé.*Prévu/);
  });

  it("mark Maison Ondaine as a fictional personal project, in development, with AI photographs", () => {
    const labels = en["maison-ondaine"].chips.map((chip) => chip.label).join(" ");
    expect(labels).toMatch(/In development/);
    expect(labels).toMatch(/Personal project/);
    expect(labels).toMatch(/Fictional/i);
    expect(en["maison-ondaine"].sceneNote).toMatch(/AI-generated/);
  });

  it("keep the confirmed wording in both languages", () => {
    const text = (copy: object) => JSON.stringify(copy);
    for (const copy of [en, fr]) {
      // Altrnativ: an internal app; the owner wrote the adapter, not the Kotlin VPN module,
      // and the copy names no identity provider product.
      expect(copy["altrnativ-secure"].chips[0]?.tone).toBe("accent");
      expect(text(copy["altrnativ-secure"])).not.toMatch(/Release builds|Versions de production|Kotlin module on Android|module Kotlin sur Android/);
      expect(text(copy["altrnativ-secure"])).not.toMatch(/Auth0|Azure AD|Cognito|Entra ID|Keycloak|Okta|Ping Identity/);
      // India Mahdavi: launched.
      expect(copy["india-mahdavi-erp"].chips[0]?.tone).toBe("accent");
      // Beenajah: French and Arabic, no English.
      expect(text(copy.beenajah)).not.toMatch(/English|anglais|three languages|trois langues/i);
    }
    // Beenajah: right to left for Arabic was implemented during the role. The
    // case study keeps that apart from the live site, which shows French only.
    const decision = (copy: typeof en) => copy.beenajah.caseStudy.decisions.map((d) => `${d.title} ${d.body}`).join(" ");
    expect(decision(en)).toMatch(/While I worked there, I implemented .*right-to-left support for Arabic\. The public site today shows French only/);
    expect(decision(fr)).toMatch(/Pendant mon passage, j’ai mis en place .*l’arabe de droite à gauche\. Le site public s’affiche aujourd’hui seulement en français/);
    for (const locale of ["en", "fr"] as const) {
      const site = getCopy(locale);
      const i18n = site.expertise.groups.flatMap((group) => group.areas).find((area) => area.number === "06");
      expect(i18n?.seenIn.map((item) => ("slug" in item ? item.slug : item.experience))).toContain("beenajah");
      const job = site.experience.roles.find((entry) => entry.id === "beenajah");
      expect(job?.did.join(" ")).toMatch(/right-to-left|droite à gauche/);
    }
    expect(en["altrnativ-secure"].chips[0]?.label).toBe("Internal app");
    expect(fr["altrnativ-secure"].chips[0]?.label).toBe("Application interne");
    expect(en["india-mahdavi-erp"].chips[0]?.label).toBe("Launched");
    expect(en.veterp.caseStudy.chips.map((chip) => chip.label)).toEqual(["In development", "Not yet released", "Personal SaaS"]);
  });

  it("mark Store Manager as in development", () => {
    expect(en["store-manager"].chips[0]?.label).toBe("In development");
  });

  it("mark SantéDom as live client work, linking both live pages", () => {
    expect(en.santedom.chips.map((chip) => chip.label)).toEqual(["Live", "Client work · 2026"]);
    for (const copy of [en, fr]) {
      const hrefs = copy.santedom.caseStudy.links.map((link) => link.href).filter(Boolean);
      expect(hrefs).toEqual([
        "https://santedom-algerie.vercel.app/fr",
        "https://santedom-algerie.vercel.app/fr/services",
        "#contact",
      ]);
    }
    // The live services page loads the Meta Pixel; the copy must not say otherwise.
    expect(JSON.stringify(en.santedom)).not.toMatch(/No Meta Pixel|not loaded|without ad tracking/);
    expect(JSON.stringify(fr.santedom)).not.toMatch(/Pas de Meta Pixel|n’y est pas chargé|sans suivi publicitaire/);
  });
});

describe("claims that need verifying", () => {
  it("say nothing about SantéDom's Arabic or assistive-technology reviews", () => {
    // Their status could not be verified (the client's README, 1 Dec 2026, says pending).
    for (const locale of ["en", "fr"] as const) {
      const text = JSON.stringify(getCopy(locale).projects.santedom);
      expect(text).not.toMatch(/assistive|native-speaker|technologies d’assistance|locuteur natif|WCAG/i);
    }
  });
});

describe("How I work", () => {
  const en = getCopy("en").howIWork;
  const fr = getCopy("fr").howIWork;

  it("has the six principles the owner set, in both languages", () => {
    expect(en.principles.map((p) => p.title)).toEqual([
      "Ownership & autonomy",
      "Analytical problem-solving",
      "Cross-functional collaboration",
      "Communication & adaptability",
      "Product thinking",
      "Quality & attention to detail",
    ]);
    expect(fr.principles.map((p) => p.title)).toEqual([
      "Responsabilité et autonomie",
      "Analyse et résolution de problèmes",
      "Collaboration transverse",
      "Communication et adaptabilité",
      "Vision produit",
      "Qualité et souci du détail",
    ]);
  });

  it("traces every principle to the same case studies in both languages", () => {
    expect(fr.principles.map((p) => [p.number, p.seenIn])).toEqual(en.principles.map((p) => [p.number, p.seenIn]));
    for (const principle of en.principles) {
      expect(principle.seenIn.length).toBeGreaterThan(0);
      principle.seenIn.forEach((slug) => expect(isProjectSlug(slug)).toBe(true));
    }
  });

  it("makes no scored or leadership claims", () => {
    const text = JSON.stringify([en, fr]);
    expect(text).not.toMatch(/\d+\s?%|\/10|led a team|team lead|dirigé|chef d’équipe/i);
  });
});

describe("publication and portability", () => {
  it("ships every published image, and no withheld one, in public/media", () => {
    // A clean clone builds from these committed files alone.
    for (const [id, item] of Object.entries(media)) {
      expect(existsSync(`public${item.src}`), id).toBe(!withheldMedia.has(id as keyof typeof media));
    }
  });

  it("publishes every image: each is an original stand-in", () => {
    expect([...withheldMedia.keys()]).toEqual([]);
    for (const [id, item] of Object.entries(media)) {
      expect(isPublished(id as keyof typeof media), id).toBe(true);
      expect(item.standIn, id).toBe(true);
    }
  });

  it("serves only the images the generator drew, byte for byte", () => {
    // scripts/demo-media/checksums.json is written by `npm run media:demo`.
    const checksums: Record<string, { sha256: string; bytes: number }> = JSON.parse(
      readFileSync("scripts/demo-media/checksums.json", "utf8"),
    );
    expect(Object.keys(checksums).sort()).toEqual(Object.keys(media).sort());
    expect(readdirSync("public/media").sort()).toEqual(Object.keys(media).map((id) => `${id}.webp`).sort());
    for (const [id, item] of Object.entries(media)) {
      const bytes = readFileSync(`public${item.src}`);
      expect(createHash("sha256").update(bytes).digest("hex"), id).toBe(checksums[id]?.sha256);
    }
  });
});

describe("public copy", () => {
  it("carries no internal confirmation note", () => {
    // Open questions are never published on the page.
    for (const locale of ["en", "fr"] as const) {
      const text = JSON.stringify(getCopy(locale));
      expect(text).not.toMatch(/to be confirmed|before publication|à confirmer|avant publication/i);
    }
  });

  /** Every string in the copy, with its path, such as `projects.beenajah.sceneNote`. */
  function strings(node: unknown, path = ""): [string, string][] {
    if (typeof node === "string") return [[path, node]];
    if (Array.isArray(node)) return node.flatMap((value, index) => strings(value, `${path}[${index}]`));
    if (node && typeof node === "object") {
      return Object.entries(node).flatMap(([key, value]) => strings(value, path ? `${path}.${key}` : key));
    }
    return [];
  }

  it("never presents a stand-in as a capture", () => {
    // Figure and demo captions follow "The original shows:", and alt text
    // follows "Stand-in illustration of:", so they may describe the original
    // screen. Any other text that mentions a capture says that the image
    // stands in for it.
    const prefixed = /^alt\.|\.(figures|demos)\[\d+\]\.caption$/;
    for (const locale of ["en", "fr"] as const) {
      for (const [path, text] of strings(getCopy(locale))) {
        if (prefixed.test(path) || !/captur|screenshot|pixel(at|lis)/i.test(text)) continue;
        expect(text, `${locale} ${path}`).toMatch(/stand-?ins?\b|stands in|illustration/i);
      }
    }
    expect(JSON.stringify([en, fr])).not.toMatch(/screenshot|capture d’écran/i);
  });

  it("publishes the owner's Swift and Objective-C work only once it is confirmed", () => {
    for (const locale of ["en", "fr"] as const) {
      const text = JSON.stringify(getCopy(locale));
      expect(text.includes("Swift"), locale).toBe(confirmed.iosBridgeWork);
      expect(text.includes("Objective-C"), locale).toBe(confirmed.iosBridgeWork);
      // Confirmed by the owner: the Kotlin debugging and the React Native adapter.
      expect(text).toMatch(locale === "en" ? /debugging of that module on Android/ : /débogage de ce module sur Android/);
      expect(text).toMatch(locale === "en" ? /adapter that connects the native VPN module to React Native/ : /adaptateur qui relie le module VPN natif à React Native/);
    }
  });
});

describe("privacy", () => {
  /** Every text file the site is built from. */
  function files(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? files(path) : /\.(tsx?|json|css|mjs)$/.test(name) ? [path] : [];
    });
  }

  const sources = () => [...files("src"), ...files("scripts"), ...files("tests")];

  it("never contains a phone number", () => {
    // International or Algerian phone formats: +213…, 0[5-7]… with 8 more digits, or any run of 9+ digits.
    const phone = /(\+\d{1,3}[\s.-]?)?\(?0?[5-7]\d\)?([\s.-]?\d{2}){4}|\d{9,}/;
    for (const file of sources()) {
      const text = readFileSync(file, "utf8")
        // Image dimensions in the manifest and image checksums are not phone numbers.
        .replace(/width: \d+, height: \d+/g, "")
        .replace(/"sha256": "[0-9a-f]{64}"/g, "");
      expect(phone.test(text), file).toBe(false);
    }
  });

  it("publishes no email address but reserved example ones", () => {
    const email = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
    for (const file of sources()) {
      const found = (readFileSync(file, "utf8").match(email) ?? []).filter(
        // Reserved example domains, and package names such as @types/node.
        (address) => !/@example\.(com|org|net)$/.test(address) && !/^@/.test(address),
      );
      expect(found, file).toEqual([]);
    }
  });

  it("carries no site-verification token, local path or credential", () => {
    const forbidden = [
      // Built from parts so this file does not match itself.
      new RegExp(`${["google", "site", "verification"].join("-")}|verification:\\s*\\{`, "i"),
      /[A-Z]:[\\/]{1,2}(Users|portfolio|frontend-portfolio)\b|\/Users\/\w|\/home\/\w+\//,
      /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
      /\b(gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|sk_live_[0-9a-zA-Z]{16,}|xox[baprs]-[0-9A-Za-z-]{10,})\b/,
    ];
    for (const file of sources()) {
      const text = readFileSync(file, "utf8");
      for (const pattern of forbidden) expect(pattern.test(text), `${file}: ${pattern}`).toBe(false);
    }
  });
});

describe("experience dates", () => {
  it("come from one source, for the site and the timeline", async () => {
    const { formatPeriod, rolePeriods } = await import("@/content/experience");
    for (const locale of ["en", "fr"] as const) {
      const roles = getCopy(locale).experience.roles;
      expect(roles.map((role) => role.id)).toEqual(["freelance-current", "beenajah", "white-bay", "freelance-2021"]);
      if (locale === "en") roles.forEach((role) => expect(role.company).toBe(rolePeriods[role.id].company));
    }
    expect(formatPeriod("beenajah", "en")).toBe("May 2024 – May 2025");
    expect(formatPeriod("white-bay", "fr")).toBe("Juillet 2022 – juin 2024");
    expect(formatPeriod("freelance-2021", "en")).toBe("April 2021 – July 2022");
  });

  it("start the current freelance role in July 2024 and keep it ongoing", async () => {
    const { formatPeriod, isOngoing, rolePeriods } = await import("@/content/experience");
    expect(rolePeriods["freelance-current"]).toEqual({ company: "Freelance", start: "2024-07" });
    expect(isOngoing("freelance-current")).toBe(true);
    expect(formatPeriod("freelance-current", "en")).toBe("July 2024 – Present");
    expect(formatPeriod("freelance-current", "fr")).toBe("Juillet 2024 – Aujourd’hui");
  });

  it("allow freelance work and employment to overlap", async () => {
    const { monthIndex, rolePeriods } = await import("@/content/experience");
    const at = (id: keyof typeof rolePeriods, edge: "start" | "end") => monthIndex(rolePeriods[id][edge]!, 2021);
    expect(at("white-bay", "start")).toBeLessThanOrEqual(at("freelance-2021", "end"));
    expect(at("beenajah", "start")).toBeLessThanOrEqual(at("white-bay", "end"));
    // The current freelance work overlaps Beenajah from July 2024 to May 2025.
    expect(at("freelance-current", "start")).toBe(at("white-bay", "end") + 1);
    expect(at("freelance-current", "start")).toBeLessThan(at("beenajah", "end"));
  });
});

describe("Valerio Venturi", () => {
  it("is live client work, listed under the current freelance role", () => {
    for (const locale of ["en", "fr"] as const) {
      const copy = getCopy(locale);
      expect(copy.projects["valerio-venturi"].chips[0]?.tone).toBe("accent");
      const freelance = copy.experience.roles.find((role) => role.id === "freelance-current");
      expect(freelance?.projects?.map((project) => project.slug)).toContain("valerio-venturi");
      expect(freelance?.stack).toMatch(/WordPress · WooCommerce/);
    }
  });

  it("links only to the live site and makes no claim without a source", () => {
    const study = getCopy("en").projects["valerio-venturi"].caseStudy;
    const hrefs = study.links.flatMap((link) => (link.href ? [link.href] : []));
    expect(hrefs.filter((href) => href.startsWith("http")).every((href) => href.startsWith("https://www.valerioventuri.com"))).toBe(true);
    const text = JSON.stringify(getCopy("en").projects["valerio-venturi"]);
    // No date, metric or result the owner has not given.
    expect(text).not.toMatch(/20(1\d|2[0-5])|%|visitors|sales|traffic|ranking/i);
  });
});
