import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingTable } from "@/components/features/pricing/PricingTable";

interface PricingProps {
  headingAs?: "h1" | "h2";
}

export function Pricing({ headingAs = "h2" }: PricingProps) {
  const t = useTranslations("Pricing");
  return (
    <Section id="pricing" labelledBy="pricing-title">
      <SectionHeading
        id="pricing-title"
        as={headingAs}
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <PricingTable />
    </Section>
  );
}
