import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Quiz } from "@/components/features/quiz/Quiz";

export function QuizSection() {
  const t = useTranslations("Quiz");
  return (
    <Section id="quiz" labelledBy="quiz-title" tone="lavender">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          id="quiz-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          onLight
          className="mb-0"
        />
        <Quiz />
      </div>
    </Section>
  );
}
