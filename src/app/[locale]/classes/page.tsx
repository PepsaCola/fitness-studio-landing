import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";
import { Classes } from "@/components/sections/Classes";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { QuizSection } from "@/components/sections/QuizSection";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) return {};
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: `${tNav("classes")} · ${tMeta("title")}`,
    description: tMeta("description"),
    alternates: {
      canonical: `/${locale}/classes`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/classes`])),
    },
  };
}

export default function ClassesPage() {
  return (
    <>
      <Classes headingAs="h1" />
      <ScheduleSection />
      <QuizSection />
    </>
  );
}
