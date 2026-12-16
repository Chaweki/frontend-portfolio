import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  icon?: IconName;
  download?: boolean;
  /** Opens the link in a new tab, for files served by another site. */
  target?: "_blank";
  rel?: string;
  className?: string;
}

const variants = {
  primary: "bg-text text-on-light hover:bg-white",
  secondary: "bg-transparent text-text shadow-[inset_0_0_0_1px_var(--color-line-strong)] hover:bg-bg-elevated",
  dark: "bg-on-light text-text hover:bg-[#1f1f23]",
} as const;

/** A link styled as a button. Plain anchors: these go to files, sections and mail, not app routes. */
export function ButtonLink({ href, children, variant = "primary", icon, download, target, rel, className }: ButtonLinkProps) {
  return (
    <a
      href={href}
      download={download || undefined}
      target={target}
      rel={rel}
      className={cn(
        "inline-flex h-13 items-center justify-center gap-2.5 rounded-full px-6 text-body font-medium whitespace-nowrap",
        "transition-[background-color,scale] duration-(--dur-fast) ease-out active:scale-[0.96]",
        variants[variant],
        className,
      )}
    >
      {children}
      {icon ? <Icon name={icon} /> : null}
    </a>
  );
}
