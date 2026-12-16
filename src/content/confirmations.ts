/**
 * Facts that stay unpublished until they are confirmed. Each switch stays
 * `false` until the fact is confirmed in writing; turning it on publishes the
 * approved wording in both languages.
 */
export interface PendingFacts {
  /** Master's degree, 2021: graduated top of class ("Major de promotion" in French). */
  topOfClass: boolean;
  /**
   * Altrnativ Secure, 2024: the owner's own work on the iOS side, integrating
   * the existing Swift and Objective-C bridge, and Swift among the mobile
   * languages. Flagged for confirmation by the publication audit of 16 Dec
   * 2026. The Kotlin debugging and the React Native adapter are confirmed and
   * do not depend on this switch.
   */
  iosBridgeWork: boolean;
}

export const confirmed: PendingFacts = {
  topOfClass: true,
  iosBridgeWork: false,
};

export const topOfClassWording = {
  en: "Graduated top of class",
  fr: "Major de promotion",
} as const;
