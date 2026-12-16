import { isPublished } from "./publication";
import type { MediaId, ProjectSlug } from "./types";
import { projectSlugs } from "./types";

/**
 * Locale-independent facts about each project: order, names, and which
 * images its compositions use. Everything a visitor reads is in the locale
 * files (`locales/en.ts`, `locales/fr.ts`).
 */
export interface ProjectDefinition {
  slug: ProjectSlug;
  name: string;
  /** Image used for the gallery tile, the work index and the shared-element transition. */
  cover: MediaId;
  /** Images of the homepage scene, in the order the scene component expects. */
  scene: MediaId[];
  /** Images of the case-study hero, in the order the hero component expects. */
  hero: MediaId[];
  /** Arabic screens are shown right to left; the composition needs to know which. */
  rtlMedia?: MediaId[];
}

export const projects: Record<ProjectSlug, ProjectDefinition> = {
  "maison-ondaine": {
    slug: "maison-ondaine",
    name: "Maison Ondaine",
    cover: "jw-home-dark",
    scene: ["jw-photo-celeste", "jw-turntable-dark", "jw-loupe-detail", "jw-mobile-product"],
    hero: ["jw-turntable-dark", "jw-mobile-dark"],
    rtlMedia: ["jw-home-ar-dark", "jw-home-ar-light", "jw-loupe-ar"],
  },
  "store-manager": {
    slug: "store-manager",
    name: "Store Manager",
    cover: "cms-dashboard-dark",
    // Exploded layers, from the bottom of the stack to the top.
    scene: ["cms-gold-rates", "cms-pricing", "cms-review-light", "jw-home-dark"],
    hero: ["cms-gold-rates", "cms-pricing", "cms-review-light", "jw-home-dark"],
  },
  beenajah: {
    slug: "beenajah",
    name: "Beenajah",
    cover: "bn-tile",
    scene: ["bn-cours", "bn-m-home", "bn-m-cours"],
    hero: ["bn-home", "bn-cours", "bn-xd-annonces", "bn-m-home", "bn-m-cours"],
  },
  "india-mahdavi-erp": {
    slug: "india-mahdavi-erp",
    name: "India Mahdavi ERP",
    cover: "im-filters",
    scene: ["im-products", "im-filters", "im-home"],
    hero: ["im-home", "im-filters", "im-products", "im-projects"],
  },
  "altrnativ-secure": {
    slug: "altrnativ-secure",
    name: "Altrnativ Secure",
    cover: "alt-tile",
    scene: ["alt-login", "alt-home", "alt-settings"],
    hero: ["alt-login", "alt-home", "alt-settings"],
  },
  santedom: {
    slug: "santedom",
    name: "SantéDom",
    cover: "sd-lp2-fr",
    scene: ["sd-lp2-fr", "sd-lp2-ar", "sd-lp2-fr-sticky", "sd-lp2-ar-mobile"],
    hero: ["sd-lp1-fr", "sd-lp1-ar"],
    rtlMedia: ["sd-lp2-ar", "sd-lp1-ar", "sd-lp2-ar-mobile", "sd-lp1-ar-mobile"],
  },
  "valerio-venturi": {
    slug: "valerio-venturi",
    name: "Valerio Venturi",
    cover: "vv-home",
    scene: ["vv-book", "vv-author", "vv-m-book"],
    hero: ["vv-home", "vv-shelf", "vv-m-book"],
  },
  veterp: {
    slug: "veterp",
    name: "VetERP",
    cover: "vet-today-fr",
    scene: ["vet-today-fr", "vet-agenda-ar-mobile"],
    hero: [
      "vet-today-fr",
      "vet-today-ar",
      "vet-consultation",
      "vet-login",
      "vet-today-mobile",
      "vet-agenda-ar-mobile",
    ],
    rtlMedia: ["vet-today-ar", "vet-agenda-ar-mobile"],
  },
};

/** The approved order, used on the homepage, in navigation and between case studies. */
export const projectOrder: readonly ProjectSlug[] = projectSlugs;

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}

/** The next case study in the approved order; the last one leads back to the first. */
export function nextProject(slug: ProjectSlug): ProjectDefinition {
  const index = projectOrder.indexOf(slug);
  const next = projectOrder[(index + 1) % projectOrder.length] ?? projectOrder[0];
  return projects[next as ProjectSlug];
}

/** Tiles of the hero's perspective gallery: every project at least once. */
export const heroGallery: { slug: ProjectSlug; media: MediaId }[] = [
  { slug: "store-manager", media: "cms-review-light" },
  { slug: "santedom", media: "sd-lp1-fr" },
  { slug: "beenajah", media: "bn-tile" },
  { slug: "veterp", media: "vet-today-fr" },
  { slug: "altrnativ-secure", media: "alt-tile" },
  { slug: "maison-ondaine", media: "jw-home-dark" },
  { slug: "india-mahdavi-erp", media: "im-filters" },
  { slug: "santedom", media: "sd-lp2-ar" },
  { slug: "valerio-venturi", media: "vv-book" },
  { slug: "store-manager", media: "cms-builder-dark" },
  { slug: "maison-ondaine", media: "jw-loupe" },
  { slug: "india-mahdavi-erp", media: "im-products" },
];

/**
 * Published screens that take a withheld tile's place, in order, so the
 * gallery keeps its full composition while some images await permission
 * (src/content/publication.ts). None of them is otherwise in the gallery.
 */
export const heroGalleryStandIns: { slug: ProjectSlug; media: MediaId }[] = [
  { slug: "maison-ondaine", media: "jw-selection-dark" },
  { slug: "santedom", media: "sd-lp1-ar" },
  { slug: "store-manager", media: "cms-pricing" },
];

/** The gallery as it is shown: each withheld tile replaced by the next stand-in. */
export function shownHeroGallery(): { slug: ProjectSlug; media: MediaId }[] {
  const standIns = [...heroGalleryStandIns];
  return heroGallery.map((tile) => (isPublished(tile.media) ? tile : (standIns.shift() ?? tile)));
}
