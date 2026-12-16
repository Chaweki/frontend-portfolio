import { Morph, PhoneShot, Place, SceneCanvas, SceneNote, Shot } from "./kit";
import { takeMedia, type SceneProps } from "./types";

/**
 * A design canvas rather than a product shot: a dotted board, board names
 * above each frame, warm light, and the design-stage notice in the accent.
 */
export function VetErpScene({ project, copy, alt }: SceneProps) {
  const [desktop, phone] = takeMedia(project.scene, 2, project.slug);
  return (
    <SceneCanvas
      height={760}
      className="bg-[#141311] bg-[radial-gradient(circle,#ffffff14_1px,transparent_1.2px)] [background-size:24px_24px]"
    >
      <div
        aria-hidden="true"
        className="absolute top-[10%] left-[14%] h-[84%] w-[76%] bg-[radial-gradient(closest-side,#2b2417_0%,#2b241700_100%)] max-md:hidden"
      />
      <Place x={150} y={90} w={920} className="scene-depth-1">
        <p className="mb-2 text-caption text-text-3" aria-hidden="true">
          Aujourd&apos;hui · 1440
        </p>
        <Morph name={`media-${project.slug}`}>
          <Shot id={desktop} alt={alt[desktop]} sizes="(min-width: 768px) 64vw, 100vw" />
        </Morph>
      </Place>
      <Place x={1000} y={170} w={210} z={2} className="scene-depth-2 max-md:w-1/2 max-md:self-end">
        <p className="mb-2 text-caption text-text-3" aria-hidden="true">
          Agenda · 390
        </p>
        <PhoneShot id={phone} alt={alt[phone]} rtl />
      </Place>
      {copy.sceneNote ? (
        <Place x={150} y={690} w={900}>
          <SceneNote tone="accent">{copy.sceneNote}</SceneNote>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
