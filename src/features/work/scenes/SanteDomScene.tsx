import { Morph, PhoneShot, Place, SceneCanvas, Shot } from "./kit";
import { takeMedia, type SceneProps } from "./types";

/** The same page twice, mirrored: French left to right, Arabic right to left. */
export function SanteDomScene({ project, copy, alt }: SceneProps) {
  const [pageFr, pageAr, phoneFr, phoneAr] = takeMedia(project.scene, 4, project.slug);
  const [labelFr, labelAr] = copy.sceneLabels ?? [];
  return (
    <SceneCanvas height={760}>
      <div aria-hidden="true" className="absolute top-[8%] bottom-[14%] left-1/2 w-px bg-line-strong max-md:hidden" />
      <div className="grid grid-cols-2 gap-3 md:contents">
        <Place x={-30} y={96} w={760} className="scene-depth-1">
          <Morph name={`media-${project.slug}`}>
            <div className="md:[transform:perspective(2000px)_rotateY(24deg)_scale(0.92)]">
              <Shot id={pageFr} alt={alt[pageFr]} sizes="(min-width: 768px) 50vw, 50vw" rounded="rounded-[10px]" />
            </div>
          </Morph>
        </Place>
        <Place x={710} y={96} w={760} className="scene-depth-1">
          <div className="md:[transform:perspective(2000px)_rotateY(-24deg)_scale(0.92)]">
            <Shot id={pageAr} alt={alt[pageAr]} sizes="(min-width: 768px) 50vw, 50vw" rounded="rounded-[10px]" rtl />
          </div>
        </Place>
      </div>
      <div className="flex justify-center gap-4 md:contents">
        <Place x={522} y={260} w={190} z={2} className="scene-depth-2 max-md:w-[42%]">
          <PhoneShot id={phoneFr} alt={alt[phoneFr]} sizes="(min-width: 768px) 14vw, 42vw" />
        </Place>
        <Place x={728} y={260} w={190} z={2} className="scene-depth-2 max-md:w-[42%]">
          <PhoneShot id={phoneAr} alt={alt[phoneAr]} sizes="(min-width: 768px) 14vw, 42vw" rtl />
        </Place>
      </div>
      {labelFr ? (
        <Place x={120} y={640} w={300} className="max-md:hidden">
          <p className="text-small text-text-3">{labelFr.title}</p>
        </Place>
      ) : null}
      {labelAr ? (
        <Place x={1080} y={640} w={300} className="max-md:hidden">
          <p className="text-small text-text-3" lang="ar" dir="rtl">
            {labelAr.title}
          </p>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
