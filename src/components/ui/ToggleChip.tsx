"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ToggleChipProps {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function ToggleChip({ pressed, onClick, children }: ToggleChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "h-9 shrink-0 rounded-[4px] border px-4 text-sm font-medium transition-colors duration-200",
        pressed
          ? "border-accent bg-accent text-ink"
          : "border-line bg-surface text-fg hover:border-fg/60",
      )}
    >
      {children}
    </button>
  );
}
