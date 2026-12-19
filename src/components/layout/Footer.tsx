import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { SocialLink } from "@/types";
import { navigation } from "@/data/navigation";
import { contacts, socials } from "@/data/contacts";
import { site } from "@/data/site";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";
import { NavLinks } from "./NavLinks";

const icons: Record<SocialLink["id"], ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </>
  ),
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
    </>
  ),
};

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 font-display text-base leading-[1.2] font-black tracking-tight uppercase lg:mb-[calc(0.034*var(--sf))] lg:text-[calc(0.0140625*var(--sf))]">
      {children}
    </h2>
  );
}

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const year = 2026;
  const links = navigation.map((item) => ({
    href: `/${locale}${item.path}`,
    label: t(`Nav.${item.key}`),
  }));

  return (
    <footer className="bg-ink pt-8 pb-24 text-fg lg:pt-[calc(0.0138*var(--sf))] lg:pb-[calc(0.009*var(--sf))]">
      <div className="mx-auto max-w-[1920px] px-5 sm:px-6 md:pr-14 lg:pr-[3.6%] lg:pl-[1.68%]">
        <div className="grid gap-10 lg:grid-cols-[46.5%_19.5%_19%_15%] lg:gap-0">
          <div className="lg:pr-8">
            <p
              aria-hidden="true"
              className="inline-flex items-baseline gap-1.5 leading-[0.88] text-accent select-none"
            >
              <span className="font-display text-[clamp(2.5rem,11vw,3.75rem)] font-black tracking-[-0.04em] uppercase lg:text-[calc(0.056*var(--sf))]">
                Volta
              </span>
              <span className="font-display text-[clamp(2.5rem,11vw,3.75rem)] font-light tracking-[-0.02em] uppercase lg:text-[calc(0.056*var(--sf))]">
                Club
              </span>
            </p>
            <div className="mt-6 lg:mt-[calc(0.02014*var(--sf))]">
              <TrialButton
                label={t("Footer.cta")}
                variant="cream"
                size="md"
                className="w-full sm:w-auto lg:h-[calc(0.032422*var(--sf))] lg:min-w-[calc(0.2009*var(--sf))] lg:text-[calc(0.0125*var(--sf))]"
              />
            </div>
          </div>

          <div className="lg:min-h-[calc(0.1392*var(--sf))] lg:border-l lg:border-fg/80 lg:px-[calc(0.018*var(--sf))]">
            <ColumnTitle>{t("Footer.visitTitle")}</ColumnTitle>
            <address className="text-sm leading-[1.35] text-fg/90 not-italic lg:text-[calc(0.0109375*var(--sf))]">
              {contacts.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div className="lg:min-h-[calc(0.1392*var(--sf))] lg:border-l lg:border-fg/80 lg:px-[calc(0.018*var(--sf))]">
            <ColumnTitle>{t("Footer.contactTitle")}</ColumnTitle>
            <ul className="grid gap-1 text-sm leading-[1.35] text-fg/90 lg:text-[calc(0.0109375*var(--sf))]">
              <li>
                <a href={contacts.emailHref} className="break-words hover:text-accent">
                  {contacts.email}
                </a>
              </li>
              <li>
                <a href={contacts.phoneHref} className="hover:text-accent">
                  {contacts.phone}
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex gap-[9px]" aria-label={t("Footer.socialLabel")}>
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex size-7 items-center justify-center rounded-full bg-fg text-ink transition-colors hover:bg-accent lg:size-[calc(0.01719*var(--sf))]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-3.5 lg:size-[calc(0.01*var(--sf))]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {icons[social.id]}
                    </svg>
                    <span className="sr-only">
                      {social.label} {t("Common.newTab")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label={t("Footer.navLabel")}
            className="lg:min-h-[calc(0.1392*var(--sf))] lg:border-l lg:border-fg/80 lg:pl-[calc(0.018*var(--sf))]"
          >
            <ColumnTitle>{t("Footer.exploreTitle")}</ColumnTitle>
            <NavLinks links={links} locale={locale} variant="footer" />
          </nav>
        </div>

        <p className="mt-8 rounded-[4px] border border-fg/15 bg-surface px-4 py-2.5 text-xs text-muted lg:mt-[calc(0.024*var(--sf))]">
          <strong className="font-semibold text-accent">{t("Footer.demoTitle")}</strong>{" "}
          {t("Footer.demoNotice", { brand: site.brand })}
        </p>

        <div className="mt-4 flex flex-col gap-3 pt-2 text-xs text-fg/85 lg:flex-row lg:items-center lg:justify-between lg:text-[calc(0.0109375*var(--sf))]">
          <ul className="flex flex-wrap items-center divide-x divide-fg/60">
            {[
              { href: site.photoCreditsUrl, label: t("Footer.credits") },
              { href: site.repoUrl, label: t("Footer.source") },
              { href: `${site.repoUrl}#license`, label: t("Footer.license") },
            ].map((link) => (
              <li key={link.href} className="px-3 first:pl-0">
                <a
                  href={link.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="underline-offset-4 hover:text-accent hover:underline"
                >
                  {link.label}
                  <span className="sr-only"> {t("Common.newTab")}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-fg/80">{t("Footer.copyright", { year, brand: site.brand })}</p>
        </div>
      </div>
    </footer>
  );
}
