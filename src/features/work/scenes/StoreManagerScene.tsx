import { ExplodedLayers } from "../ExplodedLayers";
import { Morph } from "./kit";
import type { SceneProps } from "./types";

export function StoreManagerScene({ project, copy, alt, idPrefix = "home" }: SceneProps & { idPrefix?: string }) {
  const labels = copy.sceneLabels ?? [];
  const layers = project.scene.map((media, index) => ({
    media,
    alt: alt[media],
    label: labels[index] ?? { title: "", body: "" },
  }));
  return (
    <div className="page-container max-w-[110rem]! py-10 md:px-0 md:py-0">
      <Morph name={`media-${project.slug}`}>
        <div>
          <ExplodedLayers layers={layers} idPrefix={`${idPrefix}-${project.slug}`} />
        </div>
      </Morph>
    </div>
  );
}
