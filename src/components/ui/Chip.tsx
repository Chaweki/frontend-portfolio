import type { Chip as ChipData } from "@/content/types";
import { cn } from "@/lib/cn";

/** A status chip. The accent tone marks the current state, with a dot so colour is never the only cue. */
export function Chip({ label, tone = "neutral", className }: ChipData & { className?: string }) {
  const accent = tone === "accent";
  return (
    <span
      className={cn(
        "inline-flex h-7.5 items-center gap-2 rounded-full px-3 text-caption font-medium whitespace-nowrap",
        accent ? "bg-accent-soft text-accent-text" : "bg-bg-elevated text-text-2",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", accent ? "bg-accent" : "bg-text-3")}
      />
      {label}
    </span>
  );
}

export function ChipList({ chips, className }: { chips: ChipData[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} role="list">
      {chips.map((chip) => (
        <li key={chip.label}>
          <Chip {...chip} />
        </li>
      ))}
    </ul>
  );
}
