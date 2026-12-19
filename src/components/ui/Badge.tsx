import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  variant?: "accent" | "outline" | "muted";
  className?: string;
}

const variants = {
  accent: "bg-accent text-ink",
  outline: "border border-accent text-accent",
  muted: "bg-surface-2 text-fg",
} as const;

export function Badge({ children, variant = "accent", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-sans text-xs font-semibold tracking-wide",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
