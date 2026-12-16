import type { CSSProperties, ReactNode } from "react";
import { ViewTransition } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import type { MediaId } from "@/content/media.generated";
import { cn } from "@/lib/cn";

/**
 * Scene compositions are drawn on the 1440-wide boards of the V6 file. On
 * tablet and desktop, items keep their board position in percentages of the
 * canvas; on phones, each scene stacks its items in its own simpler order.
 */
export function SceneCanvas({
  width = 1440,
  height,
  className,
  style,
  children,
}: {
  width?: number;
  height: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("scene-canvas", className)}
      style={{ "--ar": `${width} / ${height}`, "--cw": width, "--ch": height, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Places a child at board coordinates (x, y, width) on md and up. */
export function Place({
  x,
  y,
  w,
  z,
  className,
  style,
  children,
}: {
  x: number;
  y: number;
  w: number;
  z?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("scene-item", className)}
      style={{ "--x": x, "--y": y, "--w": w, zIndex: z, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function Shot({
  id,
  alt,
  sizes,
  className,
  rounded = "rounded-[12px]",
  rtl,
  eager,
  aspect,
}: {
  id: MediaId;
  alt: string;
  sizes: string;
  className?: string;
  rounded?: string;
  rtl?: boolean;
  eager?: boolean;
  /** Crops a tall image to this ratio, keeping its top (for example "16 / 10"). */
  aspect?: string;
}) {
  return (
    <div className={cn("stage-shadow overflow-hidden bg-bg-raised", rounded, className)}>
      {aspect ? (
        <div className="relative" style={{ aspectRatio: aspect }}>
          <MediaImage id={id} alt={alt} sizes={sizes} lang={rtl ? "ar" : undefined} eager={eager} fill className="object-cover object-top" />
        </div>
      ) : (
        <MediaImage id={id} alt={alt} sizes={sizes} lang={rtl ? "ar" : undefined} eager={eager} />
      )}
    </div>
  );
}

export function PhoneShot({
  id,
  alt,
  sizes = "(min-width: 768px) 220px, 42vw",
  className,
  rtl,
}: {
  id: MediaId;
  alt: string;
  sizes?: string;
  className?: string;
  rtl?: boolean;
}) {
  return (
    <div className={cn("phone-frame overflow-hidden rounded-[1.75rem]", className)}>
      <MediaImage id={id} alt={alt} sizes={sizes} lang={rtl ? "ar" : undefined} className="rounded-[1.5rem]" />
    </div>
  );
}

/** Names the element that morphs into the case study's hero when the visitor opens it. */
export function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}

export function SceneNote({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-small",
        tone === "accent" ? "text-accent-text" : "text-text-2",
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", tone === "accent" ? "bg-accent" : "bg-text-3")} />
      {children}
    </p>
  );
}
