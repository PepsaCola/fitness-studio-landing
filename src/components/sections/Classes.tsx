import { useLocale, useTranslations } from "next-intl";
import type { Intensity } from "@/types";
import { classes } from "@/data/classes";
import { currency } from "@/data/pricing";
import { formatPrice } from "@/lib/format";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/cn";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";

interface IntensityMeterProps {
  level: Intensity;
  label: string;
}

function IntensityMeter({ level, label }: IntensityMeterProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="flex gap-1">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn("h-3 w-1.5 rounded-sm", step <= level ? "bg-ink" : "bg-ink/20")}
          />
        ))}
      </span>
    </span>
  );
}

interface ClassesProps {
  /** Number of class cards to render (3 on Home to match Wix 1-row grid; omit to show all). */
  limit?: number;
  /** Compact 1:1 Wix landing card anatomy (photo, title, price, Book button). */
  minimal?: boolean;
  headingAs?: "h1" | "h2";
}

export function Classes({ limit, minimal = false, headingAs = "h2" }: ClassesProps) {
  const t = useTranslations("Classes");
  const locale = useLocale();
  const visibleClasses = limit ? classes.slice(0, limit) : classes;

  const Heading = headingAs;

  return (
    <section
      id="classes"
      aria-labelledby="classes-title"
      className="bg-ink py-16 text-fg lg:pt-[calc(0.06846*var(--sf))] lg:pb-[calc(0.07528*var(--sf))]"
    >
      <div className="mx-auto max-w-[1920px] px-5 lg:px-0">
        <div
          className={cn(
            "mx-auto text-center",
            minimal ? "mb-10 lg:mb-[calc(0.03675*var(--sf))]" : "mb-12 lg:mb-14",
          )}
        >
          <Heading
            id="classes-title"
            className="font-display text-[clamp(2rem,7.5vw,2.75rem)] leading-[0.9] font-black tracking-tight uppercase lg:text-[calc(0.05*var(--sf))]"
          >
            {t("title")}
          </Heading>
          {minimal ? null : (
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted lg:text-[calc(0.0125*var(--sf))]">
              {t("subtitle")}
            </p>
          )}
        </div>

        <ul className="mx-auto grid w-full grid-cols-1 gap-[20px] md:grid-cols-3 lg:w-[86.07%] lg:max-w-[1653px]">
          {visibleClasses.map((c, index) => {
            const name = localize(c.name, locale);
            return (
              <Reveal as="li" key={c.id} delay={(index % 3) * 80} className="flex">
                <article
                  className={cn(
                    "card-lift flex w-full flex-col rounded-[4px] bg-cream text-center text-ink",
                    minimal && "lg:min-h-[624px]",
                  )}
                >
                  <div className="p-[20px] pb-0">
                    <div className="relative aspect-square w-full overflow-hidden rounded-[4px]">
                      <Media
                        image={c.image}
                        alt={c.image ? localize(c.image.alt, locale) : ""}
                        tone={c.tone}
                        sizes="(min-width: 1024px) 28vw, (min-width: 768px) 32vw, 100vw"
                        placeholderLabel={String(index + 1).padStart(2, "0")}
                        className="contrast-110 grayscale"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col items-center px-[24px] py-[24px]">
                    <h3 className="font-display text-[1.5rem] leading-[1.2] font-black lg:text-[2rem] lg:leading-[40px]">
                      {name}
                    </h3>
                    {minimal ? (
                      <div aria-hidden="true" className="my-5 h-px w-full bg-periwinkle/35" />
                    ) : (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                        {localize(c.description, locale)}
                      </p>
                    )}
                    <div className={cn("flex flex-col items-center gap-2", !minimal && "mt-5")}>
                      <p className="text-[16px] leading-[1.4] font-normal text-ink">
                        {formatPrice(c.dropInPrice, locale, currency)}
                      </p>
                      {minimal ? null : (
                        <p className="flex items-center gap-3 text-xs text-ink-soft">
                          <span>{t("duration", { count: c.durationMin })}</span>
                          <span aria-hidden="true">·</span>
                          <IntensityMeter
                            level={c.intensity}
                            label={t("intensity", { level: c.intensity })}
                          />
                        </p>
                      )}
                    </div>
                    <div className="mt-[20px]">
                      <TrialButton
                        program={c.id}
                        label={t("book")}
                        ariaLabel={t("bookAria", { name })}
                        variant="secondary"
                        size="sm"
                        className="h-[38px] min-w-[100px] px-4 text-[14px] hover:bg-accent"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
