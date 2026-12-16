import { getTranslations } from "next-intl/server";
import { MediaImage } from "@/components/ui/MediaImage";
import { StandInOverlay, isStandIn } from "@/components/ui/StandInTag";
import { getCopy } from "@/content";
import { isPublished } from "@/content/publication";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/routing";

export async function About({ locale }: { locale: Locale }) {
  const t = await getTranslations("about");
  const { about, alt } = getCopy(locale);
  // The portrait is published (src/content/publication.ts); without it, the text takes the row.
  const portrait = isPublished("portrait");

  return (
    <section id="about" aria-labelledby="about-title" className="page-container py-(--section-gap)">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-6">
        {portrait ? (
          <div
            className="reveal-media relative aspect-[520/700] max-w-[28rem] overflow-hidden rounded-(--radius-media) bg-bg-raised lg:col-span-5 lg:max-w-none"
            data-stand-in-scope=""
          >
            <MediaImage id="portrait" alt={alt.portrait} sizes="(min-width: 1024px) 36vw, 90vw" fill quality={75} className="object-[50%_20%]" />
            {isStandIn("portrait") ? <StandInOverlay className="bottom-4 start-4" /> : null}
          </div>
        ) : null}
        <div className={cn("flex flex-col gap-10", portrait ? "lg:col-span-7 lg:pt-4" : "lg:col-span-9")}>
          <h2 id="about-title" className="reveal text-display font-medium">
            {t("title")}
          </h2>
          <p className="reveal max-w-[40rem] text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.25] tracking-[-0.015em] text-text">
            {about.statement}
          </p>
          <dl className="reveal grid gap-8 sm:grid-cols-3 sm:gap-6">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2 border-t border-line pt-4">
                <dt className="text-small font-medium text-text-3">{fact.label}</dt>
                <dd className="text-body text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
