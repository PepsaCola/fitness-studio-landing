import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  /** Use dark text colours (cream / lavender backgrounds). */
  onLight?: boolean;
  as?: "h1" | "h2";
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "left",
  onLight = false,
  as: Heading = "h2",
  children,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("mb-3 text-sm font-medium", onLight ? "text-ink-soft" : "text-accent")}>
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={id}
        className="font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.9] font-black tracking-tight break-words uppercase"
      >
        {title}
      </Heading>
      {subtitle ? (
        <p className={cn("mt-5 text-base sm:text-lg", onLight ? "text-ink-soft" : "text-muted")}>
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
