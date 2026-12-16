import { ArrowLink } from "@/components/ui/ArrowLink";
import { ChipList } from "@/components/ui/Chip";
import { MetaList } from "@/components/ui/MetaList";
import type { ProjectCopy, ProjectSlug } from "@/content/types";

/** The text under each homepage scene: name, status, story, case-study link and facts. */
export function ProjectInfo({
  slug,
  name,
  copy,
  index,
  total,
}: {
  slug: ProjectSlug;
  name: string;
  copy: ProjectCopy;
  index: number;
  total: number;
}) {
  return (
    <div className="page-container grid gap-8 pt-8 md:pt-10 lg:grid-cols-12 lg:gap-x-6">
      <div className="reveal flex flex-col gap-4 lg:col-span-5">
        <p className="text-caption text-text-3 tabular-nums" aria-hidden="true">
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <h3 id={`project-${slug}-title`} className="text-h3 font-medium">
          {name}
        </h3>
        <ChipList chips={copy.chips} />
      </div>
      <div className="reveal flex flex-col gap-5 lg:col-span-4">
        <p className="text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-text">{copy.summary}</p>
        <ArrowLink href={`/work/${slug}`} aria-describedby={`project-${slug}-title`}>
          {copy.caseLinkLabel}
        </ArrowLink>
      </div>
      <MetaList items={copy.meta} className="reveal lg:col-span-3" />
    </div>
  );
}
