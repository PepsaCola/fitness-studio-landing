import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";
import { About } from "@/components/sections/About";
import { Trainers } from "@/components/sections/Trainers";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) return {};
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: `${tNav("about")} · ${tMeta("title")}`,
    description: tMeta("description"),
    alternates: {
      canonical: `/${locale}/about`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/about`])),
    },
  };
}

export default async function AboutPage() {
  const locale = await rootLocale();
  const safeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;

  return (
    <>
      <About showStats headingAs="h1" ctaHref={`/${safeLocale}/classes`} />
      <Trainers />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
