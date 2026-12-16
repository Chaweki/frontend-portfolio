import { StandInOverlay, isStandIn } from "@/components/ui/StandInTag";
import { getCopy, projectOrder, projects } from "@/content";
import type { Locale } from "@/i18n/routing";
import { ProjectInfo } from "./ProjectInfo";
import { scenes } from "./ProjectScene";
import { WorkIntro } from "./WorkIntro";

/** "Selected work": the index, then every project in the approved order, each with its own scene. */
export async function Work({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <section id="work" aria-labelledby="work-title">
      <WorkIntro locale={locale} />
      <div className="flex flex-col gap-(--section-gap)">
        {projectOrder.map((slug, index) => {
          const Scene = scenes[slug];
          const project = projects[slug];
          return (
            <article key={slug} id={`project-${slug}`} aria-labelledby={`project-${slug}-title`} className="group/scene">
              <div className="scene" data-stand-in-scope="">
                <Scene project={project} copy={copy.projects[slug]} alt={copy.alt} />
                {project.scene.some(isStandIn) ? <StandInOverlay many className="top-4 start-(--page-margin)" /> : null}
              </div>
              <ProjectInfo
                slug={slug}
                name={project.name}
                copy={copy.projects[slug]}
                index={index + 1}
                total={projectOrder.length}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}
