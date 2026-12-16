import { Morph, PhoneShot, Place, SceneCanvas, SceneNote, Shot } from "./kit";
import { takeMedia, type SceneProps } from "./types";

/**
 * An author's site set like a book's contents page: the site's parts listed
 * in roman numerals, the book page at the centre, the same page on a phone
 * and the author's page laid over its corner, on a warm, paper-toned stage.
 */
export function ValerioScene({ project, copy, alt }: SceneProps) {
  const [book, author, phoneBook] = takeMedia(project.scene, 3, project.slug);
  const contents = copy.sceneLabels ?? [];
  return (
    <SceneCanvas height={760} className="bg-[radial-gradient(55%_65%_at_58%_42%,#231d17_0%,#111113_72%)]">
      <Place x={440} y={64} w={640} className="scene-depth-1">
        <Morph name={`media-${project.slug}`}>
          <Shot id={book} alt={alt[book]} sizes="(min-width: 768px) 45vw, 100vw" rounded="rounded-[6px]" />
        </Morph>
      </Place>
      <div className="flex items-center gap-4 md:contents">
        <Place x={1130} y={96} w={200} z={3} className="scene-depth-2 max-md:w-[40%] max-md:shrink-0">
          <PhoneShot id={phoneBook} alt={alt[phoneBook]} sizes="(min-width: 768px) 14vw, 40vw" />
        </Place>
        <Place x={930} y={516} w={460} z={2} className="scene-depth-2 max-md:flex-1">
          <Shot id={author} alt={alt[author]} sizes="(min-width: 768px) 32vw, 56vw" rounded="rounded-[6px]" />
        </Place>
      </div>
      {contents.length ? (
        <Place x={96} y={112} w={290}>
          <ol role="list" className="grid grid-cols-2 gap-x-6 border-b border-line md:grid-cols-1">
            {contents.map((item) => (
              <li key={item.title} className="flex flex-col gap-1 border-t border-line py-4">
                <p className="text-body font-medium text-text">{item.title}</p>
                <p className="text-small text-text-3">{item.body}</p>
              </li>
            ))}
          </ol>
        </Place>
      ) : null}
      {copy.sceneNote ? (
        <Place x={96} y={716} w={760}>
          <SceneNote>{copy.sceneNote}</SceneNote>
        </Place>
      ) : null}
    </SceneCanvas>
  );
}
