import { useLocale, useTranslations } from "next-intl";
import { benefits } from "@/data/benefits";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/Section";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

const rowHeights = [
  "lg:min-h-[calc(0.3748*var(--sf))]",
  "lg:min-h-[calc(0.3663*var(--sf))]",
  "lg:min-h-[calc(0.3592*var(--sf))]",
] as const;

export function Benefits() {
  const t = useTranslations("Benefits");
  const locale = useLocale();

  return (
    <Section labelledBy="benefits-title" tone="band" className="lg:pt-[20px]">
      <div className="overflow-hidden rounded-[4px]">
        {/* Exact Wix Row 1: #BAC2FF banner, height ~448px @ 1440px, H2 5.0vw, top offset 8.23vw. */}
        <div className="flex flex-col items-center justify-center bg-lavender px-6 py-16 text-center text-ink lg:min-h-[calc(0.3142*var(--sf))] lg:px-[18.5%] lg:pt-[calc(0.08228*var(--sf))] lg:pb-[calc(0.068*var(--sf))]">
          <h2
            id="benefits-title"
            className="font-display text-[clamp(1.85rem,7.5vw,2.75rem)] leading-[0.9] font-black tracking-tight lg:text-[calc(0.05*var(--sf))]"
          >
            {t("title")}
          </h2>
        </div>

        {/* Exact Wix Rows 2-4: gapless 50/50 checkerboard (~534px / 522px / 512px @ 1440px). */}
        <ul className="grid">
          {benefits.map((benefit, index) => {
            const reversed = index % 2 === 1;
            const dark = index % 2 === 1;
            const rowHeight = rowHeights[index] ?? rowHeights[0];
            return (
              <li key={benefit.id} className={cn("grid grid-cols-1 md:grid-cols-2", rowHeight)}>
                <Reveal
                  className={cn(
                    "relative min-h-[300px] sm:min-h-[380px] lg:min-h-full",
                    reversed && "md:order-last",
                  )}
                >
                  <Media
                    image={benefit.image}
                    alt={benefit.image ? localize(benefit.image.alt, locale) : ""}
                    tone={benefit.tone}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    placeholderLabel={String(index + 1).padStart(2, "0")}
                  />
                </Reveal>
                <Reveal
                  delay={80}
                  className={cn(
                    "flex flex-col justify-start px-6 py-10 sm:px-10 sm:py-12 lg:pt-[calc(0.0443*var(--sf))] lg:pr-[10%] lg:pb-[calc(0.04*var(--sf))] lg:pl-[9.85%]",
                    dark ? "bg-ink text-fg" : "bg-cream text-ink",
                  )}
                >
                  <h3 className="font-display text-[clamp(1.65rem,7vw,2.25rem)] leading-[0.9] font-black lg:text-[calc(0.0375*var(--sf))]">
                    {localize(benefit.title, locale)}
                  </h3>
                  <p
                    className={cn(
                      "mt-5 text-base leading-[1.35] lg:mt-[calc(0.0156*var(--sf))] lg:max-w-[54.04%] lg:text-[calc(0.0125*var(--sf))] lg:leading-[1.3]",
                      dark ? "text-fg/95" : "text-ink",
                    )}
                  >
                    {localize(benefit.text, locale)}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
