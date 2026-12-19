import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";
import { TrialBookingProvider } from "@/components/features/trial-booking/TrialBookingProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SideTab } from "@/components/layout/SideTab";
import "../globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#181818",
  colorScheme: "dark",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      locale,
    },
  };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Common" });
  const tSideTab = await getTranslations({ locale, namespace: "SideTab" });

  return (
    <html lang={locale} className={`${unbounded.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-[4px] bg-accent px-5 py-3 font-semibold text-ink focus:translate-y-0"
        >
          {t("skipLink")}
        </a>
        <NextIntlClientProvider>
          <TrialBookingProvider>
            <Header />
            <main id="main" tabIndex={-1} className="focus:outline-none">
              {children}
            </main>
            <SideTab label={tSideTab("label")} />
            <Footer />
          </TrialBookingProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
