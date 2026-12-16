import Image from "next/image";
import { useTranslations } from "next-intl";
import { media, type MediaId } from "@/content/media.generated";
import { isPublished } from "@/content/publication";
import { cn } from "@/lib/cn";

export interface MediaImageProps {
  id: MediaId;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Fill the parent box (which must be positioned) instead of using the image's own ratio. */
  fill?: boolean;
  quality?: 75 | 85;
  /** Load without waiting for the image to scroll near the viewport (above-the-fold art). */
  eager?: boolean;
  /** Right-to-left images keep their layout; this only sets the language hint for assistive tech. */
  lang?: string;
}

/**
 * A project image from the generated manifest, served through next/image.
 * A stand-in illustration says so in its alternative text, before the
 * description of the screen it stands for.
 */
export function MediaImage({ id, alt: description, sizes, className, priority, fill, quality = 85, lang, eager }: MediaImageProps) {
  const t = useTranslations("media");
  const item = media[id];
  if (!isPublished(id)) return <WithheldMedia id={id} fill={fill} className={className} />;
  const alt = item.standIn && description ? t("standIn", { alt: description }) : description;
  if (fill) {
    return (
      <Image
        src={item.src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        preload={priority}
        loading={eager && !priority ? "eager" : undefined}
        className={cn("object-cover", className)}
        lang={lang}
      />
    );
  }
  return (
    <Image
      src={item.src}
      alt={alt}
      width={item.width}
      height={item.height}
      sizes={sizes}
      quality={quality}
      preload={priority}
      className={cn("h-auto w-full", className)}
      lang={lang}
    />
  );
}

/**
 * Stands in for an image that awaits a third party's permission
 * (src/content/publication.ts). It keeps the image's place and proportions,
 * so layouts hold, and says plainly why the image is missing; the sentence
 * hides when the box is too small to read it.
 */
function WithheldMedia({ id, fill, className }: { id: MediaId; fill?: boolean; className?: string }) {
  const t = useTranslations("media");
  const item = media[id];
  return (
    <span
      role="img"
      aria-label={t("withheld")}
      data-withheld={id}
      style={fill ? undefined : { aspectRatio: `${item.width} / ${item.height}` }}
      className={cn(
        "@container flex items-center justify-center border border-line bg-bg-raised p-4 text-center",
        fill ? "absolute inset-0" : "block w-full",
        className,
      )}
    >
      <span aria-hidden="true" className="hidden max-w-[22rem] text-caption text-text-3 @[9rem]:block">
        {t("withheld")}
      </span>
    </span>
  );
}

export function mediaRatio(id: MediaId): string {
  const item = media[id];
  return `${item.width} / ${item.height}`;
}

export function isPhoneShot(id: MediaId): boolean {
  const item = media[id];
  return item.height > item.width * 1.4;
}
