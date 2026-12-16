import { Morph, Place, SceneCanvas, SceneNote, Shot } from "./kit";
import { takeMedia, type SceneProps } from "./types";

/**
 * A dense, flat composition so the tables stay legible: the product table
 * close to full size, the advanced search over it, the module home behind.
 */
export function IndiaMahdaviScene({ project, copy, alt }: SceneProps) {
  const [table, filters, home] = takeMedia(project.scene, 3, project.slug);
  return (
    <SceneCanvas height={800} className="bg-[linear-gradient(180deg,#141417_0%,#111113_100%)]">
      <Place x={980} y={70} w={400} className="scene-depth-1 max-md:hidden">
        <Shot id={home} alt={alt[home]} sizes="28vw" className="opacity-80" />
      </Place>
      <Place x={64} y={80} w={920} z={2} className="scene-depth-1">
        <Morph name={`media-${project.slug}`}>
          <Shot id={table} alt={alt[table]} sizes="(min-width: 768px) 68vw, 100vw" />
        </Morph>
      </Place>
      <Place x={780} y={290} w={600} z={3} className="scene-depth-2">
        <Shot id={filters} alt={alt[filters]} sizes="(min-width: 768px) 44vw, 100vw" />
      </Place>
      {copy.sceneNote ? (
        <Place x={64} y={744} w={900}>
          <SceneNote>{copy.sceneNote}</SceneNote>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
