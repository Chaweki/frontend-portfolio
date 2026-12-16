import type { MediaId } from "./media.generated";

/**
 * Images can be held back, per group, until their publication is cleared.
 * While a group is off, its images keep their place and size on the page: a
 * quiet panel says the image is withheld, and the hero gallery skips them.
 *
 * In this showcase every image is an original stand-in illustration
 * (scripts/demo-media), so every group is on.
 */
export const permitted = {
  /** The ERP case study's screens. */
  indiaMahdaviErp: true,
  /** The mobile app case study's screens. */
  altrnativSecure: true,
  /** The marketplace case study's design files. */
  beenajahDesignFiles: true,
  /** The About section's image (an abstract illustration here, not a portrait). */
  portrait: true,
} as const;

export type PermissionGroup = keyof typeof permitted;

const groups: Record<PermissionGroup, readonly MediaId[]> = {
  indiaMahdaviErp: ["im-home", "im-filters", "im-products", "im-projects"],
  altrnativSecure: ["alt-login", "alt-home", "alt-settings", "alt-tile"],
  beenajahDesignFiles: ["bn-xd-annonces", "bn-xd-form"],
  portrait: ["portrait"],
};

/** Every image waiting for permission, with the group that holds it. */
export const withheldMedia: ReadonlyMap<MediaId, PermissionGroup> = new Map(
  (Object.keys(groups) as PermissionGroup[])
    .filter((group) => !permitted[group])
    .flatMap((group) => groups[group].map((id) => [id, group] as const)),
);

export function isPublished(id: MediaId): boolean {
  return !withheldMedia.has(id);
}
