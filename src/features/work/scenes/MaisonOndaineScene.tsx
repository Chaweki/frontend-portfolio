import { MediaImage } from "@/components/ui/MediaImage";
import { takeMedia, type SceneProps } from "./types";
import { Morph, PhoneShot, Place, SceneCanvas, SceneNote, Shot } from "./kit";

/** A photograph-led scene: the AI ring photograph, the turning display, the loupe and a phone. */
export function MaisonOndaineScene({ project, copy, alt }: SceneProps) {
  const [photo, turntable, loupe, phone] = takeMedia(project.scene, 4, project.slug);
  return (
    <SceneCanvas height={760}>
      <Place x={0} y={0} w={820} className="max-md:hidden">
        <div className="relative aspect-[820/760]">
          <MediaImage id={photo} alt={alt[photo]} sizes="57vw" fill quality={75} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#11111300_0%,#11111366_60%,#111113_100%)]" />
          <div className="absolute inset-0 bg-bg/40" />
        </div>
      </Place>
      <Place x={560} y={96} w={840} className="scene-depth-1">
        <Morph name={`media-${project.slug}`}>
          <div className="transition-transform duration-(--dur-slow) ease-out md:[transform:perspective(2200px)_rotateY(-16deg)_rotateX(6deg)_scale(0.94)] md:group-hover/scene:[transform:perspective(2200px)_rotateY(-10deg)_rotateX(4deg)_scale(0.96)]">
            <Shot id={turntable} alt={alt[turntable]} sizes="(min-width: 768px) 60vw, 100vw" />
          </div>
        </Morph>
      </Place>
      <div className="flex items-end gap-4 md:contents">
        <Place x={396} y={430} w={260} z={2} className="scene-depth-2 max-md:w-[46%]">
          <div className="stage-shadow overflow-hidden rounded-full">
            <MediaImage id={loupe} alt={alt[loupe]} sizes="(min-width: 768px) 20vw, 46vw" className="aspect-square object-cover" />
          </div>
        </Place>
        <Place x={1150} y={300} w={200} z={2} className="scene-depth-2 max-md:ms-auto max-md:w-[40%]">
          <PhoneShot id={phone} alt={alt[phone]} />
        </Place>
      </div>
      {copy.sceneNote ? (
        <Place x={64} y={704} w={700}>
          <SceneNote>{copy.sceneNote}</SceneNote>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
