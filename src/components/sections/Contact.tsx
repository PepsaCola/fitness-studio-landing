import { useLocale, useTranslations } from "next-intl";
import { contacts } from "@/data/contacts";
import { localize } from "@/lib/localize";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/features/contact/ContactForm";

export function Contact() {
  const t = useTranslations("Contact");
  const locale = useLocale();

  return (
    <Section
      id="contact"
      labelledBy="contact-title"
      tone="band"
      className="lg:pt-[calc(0.0164*var(--sf))] lg:pb-[21px]"
    >
      {/* Exact Wix Contact split: inner height ~460px @ 1440px, H2 3.75vw, sub 1.25vw. */}
      <div className="grid grid-cols-1 overflow-hidden rounded-[4px] lg:min-h-[calc(0.3224*var(--sf))] lg:grid-cols-2">
        <Reveal className="flex flex-col bg-cream px-6 py-10 text-ink sm:px-10 lg:pt-[calc(0.0259*var(--sf))] lg:pr-[6%] lg:pb-[calc(0.024*var(--sf))] lg:pl-[6.53%]">
          <h2
            id="contact-title"
            className="font-display text-[clamp(1.85rem,7.2vw,2.5rem)] leading-[0.9] font-black tracking-tight uppercase lg:text-[calc(0.0375*var(--sf))]"
          >
            <span className="block">{t("titleLine1")}</span>
            <span className="block">{t("titleLine2")}</span>
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-[1.3] text-ink lg:mt-[calc(0.01557*var(--sf))] lg:max-w-[54.04%] lg:text-[calc(0.0125*var(--sf))]">
            {t("subtitle")}
          </p>

          <div className="mt-auto grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-xs font-black tracking-wide uppercase">
                {t("addressLabel")}
              </h3>
              <address className="mt-2 text-sm leading-relaxed text-ink-soft not-italic">
                {contacts.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <h3 className="font-display text-xs font-black tracking-wide uppercase">
                {t("hoursLabel")}
              </h3>
              <dl className="mt-2 grid gap-1 text-sm">
                {contacts.hours.map((row) => (
                  <div key={row.id} className="flex justify-between gap-4">
                    <dt className="text-ink-soft">{localize(row.days, locale)}</dt>
                    <dd className="font-medium text-ink tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={80}
          className="flex flex-col justify-center bg-ink p-6 sm:p-8 lg:px-[4.5%] lg:py-[24px]"
        >
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
