import type { MediaId } from "@/content/media.generated";
import { cn } from "@/lib/cn";
import { ExpandableImage } from "./ExpandableImage";
import { isPhoneShot } from "./MediaImage";
import { StandInCaption } from "./StandInTag";

interface FigureProps {
  id: MediaId;
  alt: string;
  caption: string;
  sizes?: string;
  className?: string;
  rtl?: boolean;
}

/** A captioned image that can be opened larger. Phone screens get a device frame; stand-ins are tagged. */
export function Figure({ id, alt, caption, sizes, className, rtl }: FigureProps) {
  const phone = isPhoneShot(id);
  return (
    <figure className={cn("flex flex-col gap-3", phone && "w-full max-w-65", className)}>
      <ExpandableImage
        id={id}
        alt={alt}
        caption={caption}
        lang={rtl ? "ar" : undefined}
        sizes={sizes ?? (phone ? "260px" : "(min-width: 1440px) 1312px, (min-width: 768px) 92vw, 100vw")}
        className={cn(phone ? "phone-frame rounded-[2rem]" : "media-outline rounded-(--radius-control) bg-bg-raised")}
        imageClassName={phone ? "rounded-[1.75rem]" : undefined}
      />
      <figcaption className="text-small text-text-3">
        <StandInCaption id={id} caption={caption} />
      </figcaption>
    </figure>
  );
}
