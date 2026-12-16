import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { getCopy, projectOrder, projects, shownHeroGallery } from "@/content";
import type { Locale } from "@/i18n/routing";
import { cvLink } from "@/lib/site";
import { HeroGallery } from "./HeroGallery";

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("hero");
  const copy = getCopy(locale);
  const tiles = shownHeroGallery().map((tile) => ({ ...tile, alt: copy.alt[tile.media] }));
  // "Now showing" names only projects with a screen in the gallery.
  const showcase = projectOrder.filter((slug) => tiles.some((tile) => tile.slug === slug)).map((slug) => ({
    slug,
    name: projects[slug].name,
    tagline: copy.projects[slug].tagline,
  }));

  return (
    <section aria-labelledby="hero-title" className="hero relative isolate overflow-hidden" data-stand-in-scope="">
      <div className="hero-fade" aria-hidden="true" />
      <div className="page-container relative grid gap-8 pt-6 pb-[calc(var(--band,0px)+1rem)] md:pt-10 md:pb-[min(40vw,22rem)] lg:grid-cols-12 lg:gap-x-6 lg:pb-[24rem]">
        <h1
          id="hero-title"
          className="text-display-xl font-medium lg:col-span-12"
        >
          <span className="block">{t("nameFirst")}</span> <span className="block">{t("nameLast")}</span>
        </h1>
        <div className="hero-intro flex max-w-[33rem] flex-col gap-3.5 lg:col-span-6 lg:col-start-7 lg:-mt-[clamp(6rem,10.5vw,9.5rem)]">
          <p className="text-[clamp(1.25rem,1.8vw,1.625rem)] leading-tight font-medium tracking-[-0.015em] text-text">
            {t("title")}
          </p>
          <p className="text-[clamp(1rem,1.25vw,1.125rem)] leading-normal text-text-2">{t("intro")}</p>
        </div>
        <div className="hero-actions flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-12">
          <ButtonLink href="#work" icon="arrowRight" className="justify-center [&_svg]:rotate-90">
            {t("viewWork")}
          </ButtonLink>
          <ButtonLink {...cvLink(locale)} variant="secondary" icon="download" className="justify-center">
            {t("downloadCv")}
          </ButtonLink>
        </div>
      </div>
      {/* After the text in reading order; the field itself is drawn behind everything. */}
      <HeroGallery tiles={tiles} showcase={showcase} />
    </section>
  );
}
