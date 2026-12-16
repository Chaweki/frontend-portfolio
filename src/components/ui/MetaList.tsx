import type { LabelValue } from "@/content/types";
import { cn } from "@/lib/cn";

/** Label and value pairs, as a description list. */
export function MetaList({
  items,
  className,
  layout = "stack",
}: {
  items: LabelValue[];
  className?: string;
  layout?: "stack" | "row";
}) {
  return (
    <dl
      className={cn(
        layout === "row"
          ? "grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4"
          : "flex flex-col divide-y divide-line border-y border-line",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label} className={cn("flex flex-col gap-1", layout === "stack" && "py-4")}>
          <dt className="text-caption font-medium text-text-3">{item.label}</dt>
          <dd className={cn(layout === "row" ? "text-body text-text" : "text-small text-text-2")}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
