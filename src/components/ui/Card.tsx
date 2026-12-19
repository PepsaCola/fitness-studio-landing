import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: "article" | "div" | "li";
}

export function Card({ children, className, as: Tag = "article" }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-[4px] border border-line bg-surface transition-colors duration-300 hover:border-fg/40",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
