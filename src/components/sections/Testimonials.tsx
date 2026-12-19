import { useLocale, useTranslations } from "next-intl";
import { testimonials } from "@/data/testimonials";
import { localize } from "@/lib/localize";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const t = useTranslations("Testimonials");
  const locale = useLocale();

  return (
    <Section id="testimonials" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow={t("eyebrow")} title={t("title")}>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge>{t("demoBadge")}</Badge>
          <p className="text-sm text-muted">{t("demoNote")}</p>
        </div>
      </SectionHeading>
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 80} className="flex">
            <figure className="card-lift relative flex w-full flex-col rounded-[4px] bg-cream p-7 text-ink">
              <Badge variant="muted" className="absolute top-6 right-6">
                {t("demoBadge")}
              </Badge>
              <p
                className="flex gap-1 text-lg"
                aria-label={t("rating", { rating: item.rating })}
                role="img"
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className={i < item.rating ? "text-ink" : "text-ink/25"}
                  >
                    ★
                  </span>
                ))}
              </p>
              <blockquote className="mt-5 flex-1 text-base leading-relaxed">
                <p>“{localize(item.quote, locale)}”</p>
              </blockquote>
              <figcaption className="mt-7 border-t border-ink/15 pt-4">
                <span className="block font-display text-base font-black">{item.name}</span>
                <span className="text-sm text-ink-soft">{localize(item.role, locale)}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
