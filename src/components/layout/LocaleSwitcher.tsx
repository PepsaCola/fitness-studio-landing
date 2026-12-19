"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

interface LocaleSwitcherProps {
  className?: string;
}

/** Switches locale while preserving the active subpath (e.g. /en/classes -> /uk/classes). */
export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const t = useTranslations("Locale");
  const current = useLocale();
  const pathname = usePathname();
  const rest = pathname.replace(new RegExp(`^/${current}(?=/|$)`), "");

  return (
    <nav aria-label={t("label")} className={className}>
      <ul className="flex items-center gap-0.5 rounded-[4px] border border-fg/25 p-0.5">
        {routing.locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                href={`/${locale}${rest}`}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex h-8 min-w-9 items-center justify-center rounded-[2px] px-2 text-xs font-medium tracking-wide uppercase transition-colors",
                  active ? "bg-fg text-ink" : "text-muted hover:text-fg",
                )}
              >
                <span aria-hidden="true">{locale}</span>
                <span className="sr-only">{t(locale)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
