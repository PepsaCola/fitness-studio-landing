import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Schedule } from "@/components/features/schedule/Schedule";

export function ScheduleSection() {
  const t = useTranslations("Schedule");
  return (
    <Section id="schedule" labelledBy="schedule-title">
      <SectionHeading
        id="schedule-title"
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <Schedule />
    </Section>
  );
}
