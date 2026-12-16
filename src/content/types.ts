import type { RoleId } from "./experience";
import type { MediaId } from "./media.generated";

export type { MediaId };

export const projectSlugs = [
  "maison-ondaine",
  "store-manager",
  "beenajah",
  "india-mahdavi-erp",
  "altrnativ-secure",
  "santedom",
  "valerio-venturi",
  "veterp",
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

/** A chip's tone: `accent` marks the live or current state, never decoration. */
export type ChipTone = "accent" | "neutral";

export interface Chip {
  label: string;
  tone?: ChipTone;
}

export interface LabelValue {
  label: string;
  value: string;
}

export interface Figure {
  media: MediaId;
  caption: string;
}

export interface Decision {
  title: string;
  body: string;
  /** Figures that show the decision. Some decisions have none, on purpose. */
  figures: Figure[];
}

export interface CaseLink {
  label: string;
  state: string;
  href?: string;
}

export interface StatusRow {
  label: string;
  chip: Chip;
  body: string;
}

export interface HeroLabel {
  title: string;
  body: string;
}

export interface CaseStudyCopy {
  /** The page's <title> and the share description. */
  seoTitle: string;
  seoDescription: string;
  lead: string;
  chips: Chip[];
  facts: LabelValue[];
  /** Captions and labels drawn over the hero composition. */
  heroLabels: HeroLabel[];
  heroCaption?: string;
  overview: string[];
  contribution: string[];
  decisions: Decision[];
  demos: Figure[];
  status?: { title: string; rows: StatusRow[] };
  stack: { title: string; columns: { title: string; items: string[] }[]; note?: string };
  links: CaseLink[];
}

export interface ProjectCopy {
  /** One line, used in the work index and the hero's "Now showing" pill. */
  tagline: string;
  chips: Chip[];
  summary: string;
  meta: LabelValue[];
  caseLinkLabel: string;
  /** A short note drawn over the homepage scene, such as a data or design-stage notice. */
  sceneNote?: string;
  /** Labels the homepage scene draws next to its screens. */
  sceneLabels?: HeroLabel[];
  caseStudy: CaseStudyCopy;
}

export interface ExperienceRole {
  /** The role's dates, in content/experience.ts. */
  id: RoleId;
  where: string;
  company: string;
  role: string;
  did: string[];
  projects?: { name: string; detail: string; stack: string; slug?: ProjectSlug }[];
  stack: string;
}

export interface ExpertiseArea {
  number: string;
  title: string;
  body: string;
  builtWith: string;
  /** Case studies, by slug, or roles from experience shown as text. */
  seenIn: ({ slug: ProjectSlug; media: MediaId } | { experience: string })[];
}

/** One principle of "How I work", traced to the case studies where it shows. */
export interface WorkPrinciple {
  number: string;
  title: string;
  body: string;
  /** Case studies, by slug, in the order they are listed. */
  seenIn: ProjectSlug[];
}

export interface SiteCopy {
  projects: Record<ProjectSlug, ProjectCopy>;
  /** Alternative text for every image, in this language. */
  alt: Record<MediaId, string>;
  experience: {
    intro: string;
    roles: ExperienceRole[];
  };
  expertise: {
    intro: string;
    groups: { title: string; range: string; areas: ExpertiseArea[] }[];
  };
  howIWork: {
    intro: string;
    principles: WorkPrinciple[];
  };
  about: {
    statement: string;
    facts: LabelValue[];
  };
}
