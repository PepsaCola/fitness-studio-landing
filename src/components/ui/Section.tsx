import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionTone = "dark" | "cream" | "lavender" | "band";

interface SectionProps {
  id?: string;
  labelledBy: string;
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
}

/**
 * Full-bleed section matching the Wix wh-1057 cadence:
 * - "dark": full-bleed #181818 surface with centered content container.
 * - "band": #5a5a59 outer frame (~16-22px) wrapping edge-to-edge split cards (4px corners).
 * - "cream" / "lavender": #5a5a59 outer frame wrapping a crisp 4px light/lavender canvas.
 */
export function Section({ id, labelledBy, tone = "dark", children, className }: SectionProps) {
  if (tone === "dark") {
    return (
      <section
        id={id}
        aria-labelledby={labelledBy}
        className={cn("bg-ink py-16 text-fg sm:py-20 lg:py-24", className)}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">{children}</div>
      </section>
    );
  }

  if (tone === "band") {
    return (
      <section id={id} aria-labelledby={labelledBy} className={cn("wix-frame", className)}>
        <div className="mx-auto max-w-[1920px]">{children}</div>
      </section>
    );
  }

  const surface = tone === "cream" ? "bg-cream text-ink" : "bg-lavender text-ink";

  return (
    <section id={id} aria-labelledby={labelledBy} className="wix-frame">
      <div
        className={cn(
          "mx-auto max-w-[1920px] rounded-[4px] px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24",
          surface,
          className,
        )}
      >
        <div className="mx-auto max-w-[1340px]">{children}</div>
      </div>
    </section>
  );
}
