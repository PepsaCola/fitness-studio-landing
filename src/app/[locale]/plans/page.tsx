import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) return {};
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: `${tNav("pricing")} · ${tMeta("title")}`,
    description: tMeta("description"),
    alternates: {
      canonical: `/${locale}/plans`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/plans`])),
    },
  };
}

export default function PlansPage() {
  return (
    <>
      <Pricing headingAs="h1" />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
