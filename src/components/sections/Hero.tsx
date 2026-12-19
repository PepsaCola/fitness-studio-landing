import { useLocale, useTranslations } from "next-intl";
import { heroVisual } from "@/data/media";
import { localize } from "@/lib/localize";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";

export function Hero() {
  const t = useTranslations("Hero");
  const locale = useLocale();

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-hero-from">
      {/* Full-bleed 2400px studio photograph with strong 0.65 scroll parallax. */}
      <ParallaxMedia
        image={heroVisual.image}
        alt={localize(heroVisual.alt, locale)}
        tone="violet"
        sizes="100vw"
        speed={0.65}
        anchor="top"
        preload
        imageClassName="object-[58%_center] lg:object-[72%_center]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#090814]/80 via-[#120d26]/45 to-[#090814]/50 lg:bg-linear-to-r lg:from-[#090814]/90 lg:via-[#120d26]/55 lg:to-[#180f32]/30"
      />

      {/* Exact Wix Hero dimensions: height ~846px @ 1440px, left offset 5.155%, H1 5.46875vw. */}
      <div className="mx-auto flex min-h-[658px] max-w-[1920px] flex-col justify-start px-6 pt-12 pb-52 sm:px-10 lg:min-h-[calc(0.594*var(--sf))] lg:px-0 lg:pt-[calc(0.04285*var(--sf))] lg:pb-[calc(0.3132*var(--sf))] lg:pl-[5.155%]">
        <p className="mb-4 animate-hero-in text-base leading-none font-normal text-fg lg:mb-[calc(0.01527*var(--sf))] lg:text-[calc(0.0140625*var(--sf))]">
          {t("eyebrow")}
        </p>
        <h1
          id="hero-title"
          className="max-w-[79.6%] animate-hero-in font-display text-[clamp(2rem,7.7vw,3rem)] leading-[0.9] font-black tracking-tight text-fg uppercase [animation-delay:80ms] lg:text-[calc(0.0546875*var(--sf))]"
        >
          <span className="block">{t("titleLine1")}</span>
          <span className="block">{t("titleLine2")}</span>
          <span className="block">{t("titleLine3")}</span>
        </h1>
        <div className="mt-8 animate-hero-in [animation-delay:160ms] lg:mt-[calc(0.02839*var(--sf))]">
          <TrialButton
            label={t("ctaPrimary")}
            size="lg"
            className="min-w-[168px] lg:h-[calc(0.032422*var(--sf))] lg:min-w-[calc(0.1225*var(--sf))] lg:px-[calc(0.016*var(--sf))] lg:text-[calc(0.0125*var(--sf))]"
          />
        </div>
      </div>
    </section>
  );
}
