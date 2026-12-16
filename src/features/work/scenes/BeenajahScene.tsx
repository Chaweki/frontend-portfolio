import { Morph, PhoneShot, Place, SceneCanvas, SceneNote, Shot } from "./kit";
import { takeMedia, type SceneProps } from "./types";

/** The public site in a browser window, with the same pages on two phones. */
export function BeenajahScene({ project, copy, alt }: SceneProps) {
  const [desktop, phoneHome, phoneSearch] = takeMedia(project.scene, 3, project.slug);
  return (
    <SceneCanvas height={780} className="bg-[radial-gradient(60%_70%_at_40%_45%,#1d2027_0%,#111113_70%)]">
      <Place x={96} y={72} w={980} className="scene-depth-1">
        <Morph name={`media-${project.slug}`}>
          <div className="stage-shadow overflow-hidden rounded-[14px] bg-bg-raised">
            <div className="flex h-9 items-center gap-3 border-b border-line px-4" aria-hidden="true">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-line-strong" />
                <span className="size-2.5 rounded-full bg-line-strong" />
                <span className="size-2.5 rounded-full bg-line-strong" />
              </span>
              <span className="mx-auto rounded-full bg-bg-elevated px-4 py-0.5 text-caption text-text-3">
                beenajah.com/cours
              </span>
            </div>
            <Shot id={desktop} alt={alt[desktop]} sizes="(min-width: 768px) 68vw, 100vw" rounded="rounded-none" className="shadow-none" aspect="16 / 10" />
          </div>
        </Morph>
      </Place>
      <div className="flex gap-4 md:contents">
        <Place x={1000} y={210} w={210} z={2} className="scene-depth-2 max-md:w-1/2">
          <PhoneShot id={phoneHome} alt={alt[phoneHome]} />
        </Place>
        <Place x={1180} y={130} w={210} z={3} className="scene-depth-2 max-md:w-1/2">
          <PhoneShot id={phoneSearch} alt={alt[phoneSearch]} />
        </Place>
      </div>
      {copy.sceneNote ? (
        <Place x={96} y={724} w={900}>
          <SceneNote>{copy.sceneNote}</SceneNote>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
