import { useLocale, useTranslations } from "next-intl";
import { ctaVisual } from "@/data/media";
import { localize } from "@/lib/localize";
import { Button } from "@/components/ui/Button";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { Reveal } from "@/components/ui/Reveal";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";

export function CtaBanner() {
  const t = useTranslations("Cta");
  const locale = useLocale();

  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-ink px-5 py-16 lg:px-[18.125%] lg:py-[calc(0.115625*var(--sf))]"
    >
      {/* Full-bleed 2400px dark studio equipment photo with strong 0.68 scroll parallax. */}
      <ParallaxMedia
        image={ctaVisual.image}
        alt={localize(ctaVisual.alt, locale)}
        tone="violet"
        sizes="100vw"
        speed={0.68}
        anchor="center"
        imageClassName="opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#120b28]/45 via-transparent to-[#180d36]/45"
      />

      {/* Exact Wix coral box: ~908x396px @ 1440px, H2 4.375vw, subtitle 1.25vw. */}
      <Reveal className="mx-auto flex w-full max-w-[1224px] flex-col items-center justify-center rounded-[4px] bg-accent px-6 py-12 text-center text-ink lg:min-h-[calc(0.2778*var(--sf))] lg:px-[8.83%] lg:pt-[calc(0.03993*var(--sf))] lg:pb-[calc(0.053*var(--sf))]">
        <h2
          id="cta-title"
          className="font-display text-[clamp(1.75rem,7.2vw,2.5rem)] leading-[0.9] font-black tracking-tight uppercase lg:text-[calc(0.04375*var(--sf))]"
        >
          {t("title")}
        </h2>
        <p className="mt-4 max-w-[60ch] text-base leading-[1.3] text-ink lg:mt-[calc(0.01855*var(--sf))] lg:text-[calc(0.0125*var(--sf))]">
          {t("text")}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:mt-[calc(0.068*var(--sf))] lg:gap-[calc(0.015*var(--sf))]">
          <TrialButton
            label={t("button")}
            size="md"
            variant="dark"
            className="min-w-[175px] lg:h-[calc(0.0355*var(--sf))] lg:min-w-[calc(0.118*var(--sf))] lg:px-[calc(0.016*var(--sf))] lg:text-[calc(0.0125*var(--sf))]"
          />
          <Button
            href={`/${locale}/classes#quiz`}
            variant="outlineDark"
            size="md"
            className="min-w-[165px] lg:h-[calc(0.0355*var(--sf))] lg:min-w-[calc(0.118*var(--sf))] lg:px-[calc(0.016*var(--sf))] lg:text-[calc(0.0125*var(--sf))]"
          >
            {t("quizButton")}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
