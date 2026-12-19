import { useLocale, useTranslations } from "next-intl";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";
import { Logo } from "./Logo";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const links = navigation.map((item) => ({
    href: `/${locale}${item.path}`,
    label: t(`Nav.${item.key}`),
  }));

  return (
    <header className="relative z-40 bg-ink">
      <div className="mx-auto flex h-[4.25rem] max-w-[1920px] items-center justify-between gap-4 px-5 sm:px-6 lg:h-[calc(0.0567*var(--sf))] lg:pr-[2.384%] lg:pl-[1.808%]">
        <div className="flex items-center lg:gap-[calc(0.018*var(--sf))]">
          <Logo href={`/${locale}`} label={t("Common.home", { brand: site.brand })} />

          <nav aria-label={t("Nav.label")} className="hidden lg:block">
            <NavLinks links={links} locale={locale} variant="header" />
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <LocaleSwitcher className="hidden sm:block" />
          <div className="hidden sm:block">
            <TrialButton
              label={t("Common.freeTrial")}
              size="sm"
              className="lg:h-[calc(0.022*var(--sf))] lg:min-w-[calc(0.0955*var(--sf))] lg:px-[calc(0.012*var(--sf))] lg:text-[calc(0.0109375*var(--sf))]"
            />
          </div>
          <MobileNav
            links={links}
            navLabel={t("Nav.label")}
            openLabel={t("Common.menuOpen")}
            closeLabel={t("Common.menuClose")}
          >
            <LocaleSwitcher className="sm:hidden" />
            <div className="w-full sm:hidden">
              <TrialButton label={t("Common.freeTrial")} size="lg" className="w-full" />
            </div>
          </MobileNav>
        </div>
      </div>
    </header>
  );
}
