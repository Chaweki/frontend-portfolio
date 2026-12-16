import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type Props = ComponentProps<typeof Link> & { tone?: "default" | "accent" };

/** A text link with an arrow that moves on hover. */
export function ArrowLink({ children, className, tone = "default", ...rest }: Props) {
  return (
    <Link
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-body font-medium transition-colors duration-(--dur-fast)",
        tone === "accent" ? "text-accent-text hover:text-text" : "text-text hover:text-accent-text",
        className,
      )}
      {...rest}
    >
      <span className="underline decoration-line-strong decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] duration-(--dur-fast) group-hover:decoration-current">
        {children}
      </span>
      <Icon
        name="arrowRight"
        className="transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-1 rtl:-scale-x-100"
      />
    </Link>
  );
}
