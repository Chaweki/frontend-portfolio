import type { MediaId } from "@/content/media.generated";
import type { ProjectDefinition } from "@/content/projects";
import type { ProjectCopy } from "@/content/types";

export interface SceneProps {
  project: ProjectDefinition;
  copy: ProjectCopy;
  alt: Record<MediaId, string>;
}

type Six = readonly [MediaId, MediaId, MediaId, MediaId, MediaId, MediaId];

/**
 * A composition's images, in order, typed for destructuring. Fails the build
 * when a definition in content/projects.ts has fewer images than the
 * composition draws.
 */
export function takeMedia(list: readonly MediaId[], count: number, owner: string): Six {
  const first = list[0];
  if (list.length < count || first === undefined) {
    throw new Error(`${owner}: needs ${count} images, found ${list.length}`);
  }
  return [0, 1, 2, 3, 4, 5].map((i) => list[i] ?? first) as unknown as Six;
}
