import { useLocale, useTranslations } from "next-intl";
import { stats } from "@/data/stats";
import { aboutVisual } from "@/data/media";
import { formatNumber } from "@/lib/format";
import { localize } from "@/lib/localize";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";

interface AboutProps {
  showStats?: boolean;
  headingAs?: "h1" | "h2";
  ctaHref?: string;
}

export function About({ showStats = false, headingAs: Heading = "h2", ctaHref }: AboutProps) {
  const t = useTranslations("About");
  const locale = useLocale();
  const targetHref = ctaHref ?? `/${locale}/about`;

  return (
    <Section id="about" labelledBy="about-title" tone="band">
      <div className="grid grid-cols-1 overflow-hidden rounded-[4px] lg:min-h-[calc(0.4497*var(--sf))] lg:grid-cols-2">
        <Reveal className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-full">
          <Media
            image={aboutVisual.image}
            alt={localize(aboutVisual.alt, locale)}
            tone="violet"
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholderLabel="2019"
          />
        </Reveal>
        <Reveal
          delay={80}
          className="flex flex-col justify-start bg-cream px-6 py-10 text-ink sm:px-10 sm:py-12 lg:pt-[calc(0.03455*var(--sf))] lg:pr-[8%] lg:pb-[calc(0.048*var(--sf))] lg:pl-[7.32%]"
        >
          <Heading
            id="about-title"
            className="font-display text-[clamp(1.85rem,7.5vw,2.75rem)] leading-[0.9] font-black tracking-tight uppercase lg:text-[calc(0.044*var(--sf))]"
          >
            <span className="block">{t("titleLine1")}</span>
            <span className="block">{t("titleLine2")}</span>
            <span className="block">{t("titleLine3")}</span>
          </Heading>
          <p className="mt-6 text-base leading-[1.35] text-ink lg:mt-[calc(0.01837*var(--sf))] lg:max-w-[79%] lg:text-[calc(0.0125*var(--sf))] lg:leading-[1.3]">
            {t("text1")}
          </p>
          <p className="mt-4 text-base leading-[1.35] text-ink lg:mt-[calc(0.014*var(--sf))] lg:max-w-[79%] lg:text-[calc(0.0125*var(--sf))] lg:leading-[1.3]">
            {t("text2")}
          </p>

          {showStats ? (
            <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-8 gap-y-5 border-t border-ink/15 pt-6">
              {stats.map((stat) => (
                <div key={stat.id} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-ink-soft sm:text-sm">
                    {localize(stat.label, locale)}
                  </dt>
                  <dd className="font-display text-2xl font-black sm:text-3xl">
                    <CountUp
                      value={stat.value}
                      formatted={formatNumber(stat.value, locale)}
                      locale={locale}
                      suffix={stat.suffix}
                    />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-7 lg:mt-[calc(0.01803*var(--sf))]">
            <Button
              href={targetHref}
              size="md"
              className="min-w-[150px] lg:h-[calc(0.032422*var(--sf))] lg:min-w-[calc(0.1056*var(--sf))] lg:px-[calc(0.015*var(--sf))] lg:text-[calc(0.0125*var(--sf))]"
            >
              {t("cta")}
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
