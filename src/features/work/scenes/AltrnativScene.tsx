import { Morph, PhoneShot, Place, SceneCanvas, SceneNote } from "./kit";
import { takeMedia, type SceneProps } from "./types";

/** Three phones fanned on a dark field: sign-in, home and settings. */
export function AltrnativScene({ project, copy, alt }: SceneProps) {
  const [signIn, home, settings] = takeMedia(project.scene, 3, project.slug);
  const labels = copy.sceneLabels ?? [];
  const phones = [
    { id: signIn, x: 380, y: 150, w: 230, z: 1, tilt: "md:[transform:perspective(1800px)_rotateY(18deg)_rotateZ(-2deg)]", label: labels[0] },
    { id: home, x: 605, y: 90, w: 270, z: 2, tilt: "", label: labels[1], morph: true },
    { id: settings, x: 870, y: 150, w: 230, z: 1, tilt: "md:[transform:perspective(1800px)_rotateY(-18deg)_rotateZ(2deg)]", label: labels[2] },
  ];
  return (
    <SceneCanvas
      height={800}
      className="bg-[radial-gradient(45%_55%_at_50%_45%,#20222c_0%,#111113_75%)]"
    >
      <div className="grid grid-cols-3 items-end gap-3 md:contents">
        {phones.map((phone) => {
          const shot = <PhoneShot id={phone.id} alt={alt[phone.id]} sizes="(min-width: 768px) 19vw, 31vw" />;
          return (
            <Place key={phone.id} x={phone.x} y={phone.y} w={phone.w} z={phone.z} className="scene-depth-2">
              <figure className="flex flex-col gap-4">
                <div className={`transition-transform duration-(--dur-slow) ease-out ${phone.tilt}`}>
                  {phone.morph ? <Morph name={`media-${project.slug}`}>{shot}</Morph> : shot}
                </div>
                {phone.label ? (
                  <figcaption className="flex flex-col gap-0.5 text-center max-md:hidden">
                    <span className="text-small font-medium text-text">{phone.label.title}</span>
                    <span className="text-caption text-text-3">{phone.label.body}</span>
                  </figcaption>
                ) : null}
              </figure>
            </Place>
          );
        })}
      </div>
      {copy.sceneNote ? (
        <Place x={64} y={744} w={700}>
          <SceneNote>{copy.sceneNote}</SceneNote>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
