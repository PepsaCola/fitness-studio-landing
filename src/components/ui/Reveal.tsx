"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  /** Delay in ms, handy for staggering cards. */
  delay?: number;
  className?: string;
  as?: "div" | "li";
}

export function Reveal({ children, delay = 0, className, as: Tag = "div" }: RevealProps) {
  const [ref, visible] = useReveal<HTMLDivElement & HTMLLIElement>();
  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <Tag ref={ref} style={style} className={cn("reveal", visible && "is-visible", className)}>
      {children}
    </Tag>
  );
}
