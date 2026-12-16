import type { CSSProperties } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import { StandInOverlay, StandInTag, isStandIn } from "@/components/ui/StandInTag";
import type { MediaId } from "@/content/media.generated";
import type { ProjectDefinition } from "@/content/projects";
import type { HeroLabel, ProjectCopy } from "@/content/types";
import { cn } from "@/lib/cn";
import { Morph, PhoneShot, Shot } from "../work/scenes/kit";
import { StoreManagerScene } from "../work/scenes/StoreManagerScene";
import { takeMedia } from "../work/scenes/types";

interface CaseHeroProps {
  project: ProjectDefinition;
  copy: ProjectCopy;
  alt: Record<MediaId, string>;
}

function Caption({ label, standIn = false }: { label?: HeroLabel; standIn?: boolean }) {
  if (!label) return null;
  return (
    <div className="flex max-w-[22.5rem] flex-col gap-1">
      <p className="text-body font-medium text-text">
        {standIn ? <StandInTag /> : null}
        {label.title}
      </p>
      {label.body ? <p className="text-small text-text-2">{label.body}</p> : null}
    </div>
  );
}

/** A tilted board of labelled screens: Beenajah, India Mahdavi ERP and VetERP. */
function BoardHero({
  project,
  alt,
  labels,
  items,
  dotted,
}: {
  project: ProjectDefinition;
  alt: Record<MediaId, string>;
  labels: HeroLabel[];
  items: { media: MediaId; span: string; rtl?: boolean; morph?: boolean }[];
  dotted?: boolean;
}) {
  const note = labels[labels.length - 1];
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-stage",
        dotted && "bg-[#141311] bg-[radial-gradient(circle,#ffffff14_1px,transparent_1.2px)] [background-size:24px_24px]",
      )}
    >
      <div className="page-container relative z-10 pt-10 md:absolute md:inset-x-0 md:top-0">
        <Caption label={note} />
      </div>
      <div className="case-board-stage">
        <div className="case-board">
          {items.map((item, index) => {
            const label = labels[index];
            const shot = (
              <figure className={cn("flex flex-col gap-2", item.span)} style={{ "--i": index } as CSSProperties}>
                {label ? <figcaption className="text-caption text-text-3">{label.title}</figcaption> : null}
                {/* The stand-in label sits on the screen: a line in the caption would push this screen below its row. */}
                <div className="relative">
                  <Shot
                    id={item.media}
                    alt={alt[item.media]}
                    sizes="(min-width: 768px) 40vw, 90vw"
                    rtl={item.rtl}
                    rounded="rounded-[10px]"
                  />
                  {isStandIn(item.media) ? <StandInOverlay className="top-2 start-2" /> : null}
                </div>
              </figure>
            );
            return item.morph ? (
              <Morph key={item.media} name={`media-${project.slug}`}>
                {shot}
              </Morph>
            ) : (
              <div key={item.media} className={item.span}>
                {shot}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CaseHero({ project, copy, alt }: CaseHeroProps) {
  const labels = copy.caseStudy.heroLabels;
  const isRtl = (id: MediaId) => project.rtlMedia?.includes(id) ?? false;

  switch (project.slug) {
    case "maison-ondaine": {
      const [turntable, phone] = takeMedia(project.hero, 2, project.slug);
      return (
        <figure className="page-container flex flex-col gap-5">
          <div className="relative">
            <Morph name={`media-${project.slug}`}>
              <Shot id={turntable} alt={alt[turntable]} sizes="(min-width: 1440px) 1312px, 92vw" rounded="rounded-(--radius-media)" eager />
            </Morph>
            <PhoneShot
              id={phone}
              alt={alt[phone]}
              sizes="(min-width: 768px) 220px, 30vw"
              className="absolute -bottom-6 w-[28%] max-w-[13.75rem] end-[4%] md:-bottom-10"
            />
          </div>
          {copy.caseStudy.heroCaption ? (
            <figcaption className="mt-6 max-w-[40rem] text-small text-text-3 md:mt-10">
              {isStandIn(turntable) ? <StandInTag /> : null}
              {copy.caseStudy.heroCaption}
            </figcaption>
          ) : null}
        </figure>
      );
    }
    case "store-manager":
      return (
        <figure className="flex flex-col gap-2 bg-stage">
          <StoreManagerScene project={{ ...project, scene: project.hero }} copy={copy} alt={alt} idPrefix="case" />
          {copy.caseStudy.heroCaption ? (
            <figcaption className="page-container pb-8 text-small text-text-3">
              {project.hero[0] && isStandIn(project.hero[0]) ? <StandInTag /> : null}
              {copy.caseStudy.heroCaption}
            </figcaption>
          ) : null}
        </figure>
      );
    case "beenajah": {
      const [home, search, design, phoneHome, phoneSearch] = takeMedia(project.hero, 5, project.slug);
      return (
        <BoardHero
          project={project}
          alt={alt}
          labels={labels}
          items={[
            { media: home, span: "col-span-3" },
            { media: search, span: "col-span-3", morph: true },
            { media: design, span: "col-span-4" },
            { media: phoneHome, span: "col-span-1" },
            { media: phoneSearch, span: "col-span-1" },
          ]}
        />
      );
    }
    case "india-mahdavi-erp": {
      const [home, filters, products, studio] = takeMedia(project.hero, 4, project.slug);
      return (
        <BoardHero
          project={project}
          alt={alt}
          labels={labels}
          items={[
            { media: home, span: "col-span-3" },
            { media: filters, span: "col-span-3" },
            { media: products, span: "col-span-3", morph: true },
            { media: studio, span: "col-span-3" },
          ]}
        />
      );
    }
    case "veterp": {
      const [today, todayAr, consultation, login, mobile, agendaAr] = takeMedia(project.hero, 6, project.slug);
      return (
        <BoardHero
          project={project}
          alt={alt}
          labels={labels}
          dotted
          items={[
            { media: today, span: "col-span-3", morph: true },
            { media: todayAr, span: "col-span-3", rtl: isRtl(todayAr) },
            { media: consultation, span: "col-span-3" },
            { media: login, span: "col-span-1" },
            { media: mobile, span: "col-span-1" },
            { media: agendaAr, span: "col-span-1", rtl: isRtl(agendaAr) },
          ]}
        />
      );
    }
    case "altrnativ-secure": {
      const [signIn, home, settings] = takeMedia(project.hero, 3, project.slug);
      const phones = [
        { id: signIn, label: labels[0], cls: "md:mt-16" },
        { id: home, label: labels[1], cls: "", morph: true },
        { id: settings, label: labels[2], cls: "md:mt-16" },
      ];
      return (
        <div
          className="relative bg-[radial-gradient(45%_60%_at_50%_45%,#20222c_0%,#111113_75%)] py-14 md:py-20"
          data-stand-in-scope=""
        >
          {/* Below 640 px a phone column is too narrow for the tag: one label covers the three phones. */}
          {phones.some((phone) => isStandIn(phone.id)) ? (
            <StandInOverlay many className="top-4 start-(--page-margin) sm:hidden" />
          ) : null}
          <div className="page-container grid grid-cols-3 items-start gap-3 md:gap-10 lg:px-[12%]">
            {phones.map((phone) => {
              const shot = <PhoneShot id={phone.id} alt={alt[phone.id]} sizes="(min-width: 768px) 300px, 31vw" />;
              return (
                <figure key={phone.id} className={cn("flex flex-col gap-4", phone.cls)}>
                  {phone.morph ? <Morph name={`media-${project.slug}`}>{shot}</Morph> : shot}
                  {phone.label ? (
                    <figcaption className="flex flex-col gap-0.5 text-center">
                      {isStandIn(phone.id) ? (
                        <span className="mb-1 max-sm:hidden">
                          <StandInTag />
                        </span>
                      ) : null}
                      <span className="text-small font-medium text-text">{phone.label.title}</span>
                      <span className="text-caption text-text-3 max-sm:hidden">{phone.label.body}</span>
                    </figcaption>
                  ) : null}
                </figure>
              );
            })}
          </div>
        </div>
      );
    }
    case "valerio-venturi": {
      const [home, shelf, phoneBook] = takeMedia(project.hero, 3, project.slug);
      const [author, books, elsewhere] = labels;
      return (
        <div className="bg-[radial-gradient(55%_65%_at_40%_40%,#231d17_0%,#111113_72%)] py-14 md:py-20">
          <div className="page-container grid gap-10 md:grid-cols-12 md:gap-x-6">
            <figure className="flex flex-col gap-4 md:col-span-7">
              <Morph name={`media-${project.slug}`}>
                <Shot id={home} alt={alt[home]} sizes="(min-width: 768px) 56vw, 92vw" rounded="rounded-[6px]" eager />
              </Morph>
              <figcaption>
                <Caption label={author} standIn={isStandIn(home)} />
              </figcaption>
            </figure>
            <div className="flex flex-col gap-10 md:col-span-5">
              <figure className="flex flex-col gap-4">
                <Shot id={shelf} alt={alt[shelf]} sizes="(min-width: 768px) 40vw, 92vw" rounded="rounded-[6px]" eager />
                <figcaption>
                  <Caption label={books} standIn={isStandIn(shelf)} />
                </figcaption>
              </figure>
              <figure className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-end gap-5">
                <PhoneShot id={phoneBook} alt={alt[phoneBook]} sizes="(min-width: 768px) 144px, 36vw" />
                <figcaption>
                  <Caption label={elsewhere} standIn={isStandIn(phoneBook)} />
                </figcaption>
              </figure>
            </div>
          </div>
          {copy.caseStudy.heroCaption ? (
            <div className="page-container mt-10">
              <p className="max-w-[40rem] text-small text-text-3">{copy.caseStudy.heroCaption}</p>
            </div>
          ) : null}
        </div>
      );
    }
    case "santedom": {
      const [pageFr, pageAr] = takeMedia(project.hero, 2, project.slug);
      const [labelFr, labelAr, shared] = labels;
      return (
        <div className="bg-stage py-14 md:py-20">
          <div className="page-container grid gap-10">
            <div className="relative grid gap-6 md:grid-cols-2 md:gap-16">
              <span aria-hidden="true" className="absolute inset-y-[-2rem] left-1/2 hidden w-px bg-line-strong md:block" />
              <figure className="flex flex-col gap-3">
                <Morph name={`media-${project.slug}`}>
                  <Shot id={pageFr} alt={alt[pageFr]} sizes="(min-width: 768px) 46vw, 92vw" eager />
                </Morph>
                {labelFr ? (
                  <figcaption className="flex flex-col">
                    <span className="text-body font-medium text-text">{labelFr.title}</span>
                    <span className="text-small text-text-3">
                      {isStandIn(pageFr) ? <StandInTag /> : null}
                      {labelFr.body}
                    </span>
                  </figcaption>
                ) : null}
              </figure>
              <figure className="flex flex-col gap-3">
                <Shot id={pageAr} alt={alt[pageAr]} sizes="(min-width: 768px) 46vw, 92vw" rtl eager />
                {labelAr ? (
                  <figcaption className="flex flex-col items-end">
                    <span className="text-body font-medium text-text" lang="ar" dir="rtl">
                      {labelAr.title}
                    </span>
                    <span className="text-small text-text-3">
                      {isStandIn(pageAr) ? <StandInTag /> : null}
                      {labelAr.body}
                    </span>
                  </figcaption>
                ) : null}
              </figure>
            </div>
            {shared ? (
              <div className="mx-auto text-center">
                <Caption label={shared} />
              </div>
            ) : null}
          </div>
        </div>
      );
    }
  }
}

export { MediaImage };
