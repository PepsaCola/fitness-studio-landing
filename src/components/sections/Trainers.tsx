import { useLocale, useTranslations } from "next-intl";
import { trainers } from "@/data/trainers";
import { localize } from "@/lib/localize";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export function Trainers() {
  const t = useTranslations("Trainers");
  const locale = useLocale();

  return (
    <Section id="trainers" labelledBy="trainers-title" tone="cream">
      <SectionHeading
        id="trainers-title"
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        onLight
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {trainers.map((trainer, index) => (
          <Reveal as="li" key={trainer.id} delay={index * 80}>
            <article className="card-lift flex h-full flex-col rounded-[4px] bg-white p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
                <Media
                  image={trainer.image}
                  alt={trainer.image ? localize(trainer.image.alt, locale) : ""}
                  tone={trainer.tone}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                  placeholderLabel={initials(trainer.name)}
                />
              </div>
              <div className="px-1 pt-5 pb-2">
                <p className="inline-block rounded-[4px] bg-periwinkle px-2.5 py-1 text-xs font-medium text-ink">
                  {localize(trainer.specialty, locale)}
                </p>
                <h3 className="mt-3.5 font-display text-lg leading-tight font-black">
                  {trainer.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {localize(trainer.bio, locale)}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
