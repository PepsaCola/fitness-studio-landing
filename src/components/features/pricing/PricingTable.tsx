"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { BillingPeriod } from "@/types";
import { currency, plans, yearlyDiscount } from "@/data/pricing";
import { getPrice } from "@/lib/pricing";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { PlanCard } from "./PlanCard";

export function PricingTable() {
  const t = useTranslations("Pricing");
  const locale = useLocale();
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const discountPercent = Math.round(yearlyDiscount * 100);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <SegmentedControl<BillingPeriod>
          label={t("billingLabel")}
          value={period}
          onChange={setPeriod}
          options={[
            { value: "monthly", label: t("monthly") },
            {
              value: "yearly",
              label: (
                <>
                  {t("yearly")}
                  <span className="rounded-[3px] bg-ink px-2 py-0.5 text-xs text-accent">
                    {t("save", { percent: discountPercent })}
                  </span>
                </>
              ),
            },
          ]}
        />
      </div>

      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <li key={plan.id} className="flex">
            <PlanCard
              plan={plan}
              period={period}
              price={getPrice(plan.monthlyPrice, period, yearlyDiscount)}
              locale={locale}
              currency={currency}
            />
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">{t("note")}</p>
    </div>
  );
}
