import { useTranslations } from "next-intl";
import { media, type MediaId } from "@/content/media.generated";
import { cn } from "@/lib/cn";

/** True when the image is an original stand-in illustration rather than a project screen. */
export function isStandIn(id: MediaId): boolean {
  return media[id].standIn;
}

/**
 * A small visible tag that marks a caption's image as a stand-in illustration.
 * It wraps inside narrow captions (a phone column at 320 px) instead of
 * overflowing them.
 */
export function StandInTag() {
  const t = useTranslations("media");
  // The space keeps the tag and the caption apart for screen readers too.
  return (
    <>
      <span
        data-stand-in-label=""
        className="me-1 inline-flex max-w-full items-center rounded-full border border-line px-2 py-0.5 align-[0.1em] text-caption font-medium [overflow-wrap:anywhere] text-text-2"
      >
        {t("standInTag")}
      </span>{" "}
    </>
  );
}

/**
 * A visible label laid over stand-in images that have no caption of their
 * own: a homepage scene, the hero gallery, a board screen, the portrait. It
 * is absolutely positioned, so the layout does not move; place it inside a
 * positioned element. Screen readers already hear "Stand-in illustration of:
 * …" in each image's alt text (decorative images have none), so it is hidden
 * from them.
 */
export function StandInOverlay({ className, many = false }: { className?: string; many?: boolean }) {
  const t = useTranslations("media");
  return (
    <span
      aria-hidden="true"
      data-stand-in-label=""
      className={cn(
        "pointer-events-none absolute z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0c0c0e]/75 px-2.5 py-1 text-caption font-medium whitespace-nowrap text-[#f4f4f2] backdrop-blur-sm",
        className,
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-accent" />
      {t(many ? "standInGroup" : "standInTag")}
    </span>
  );
}

/** A caption for a stand-in: the tag, then what the original screen shows. */
export function StandInCaption({ id, caption }: { id: MediaId; caption: string }) {
  const t = useTranslations("media");
  if (!isStandIn(id)) return <>{caption}</>;
  return (
    <>
      <StandInTag />
      {t("standInCaption", { caption })}
    </>
  );
}
