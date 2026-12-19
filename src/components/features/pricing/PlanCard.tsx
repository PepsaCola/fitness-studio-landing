"use client";

import { useTranslations } from "next-intl";
import type { BillingPeriod, Locale, PricingPlan } from "@/types";
import type { PriceBreakdown } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";

interface PlanCardProps {
  plan: PricingPlan;
  period: BillingPeriod;
  price: PriceBreakdown;
  locale: Locale;
  currency: string;
}

export function PlanCard({ plan, period, price, locale, currency }: PlanCardProps) {
  const t = useTranslations("Pricing");
  const name = localize(plan.name, locale);

  return (
    <article
      aria-labelledby={`plan-${plan.id}`}
      className={cn(
        "card-lift relative flex w-full min-w-0 flex-col rounded-[4px] border p-6 sm:p-8",
        plan.highlighted ? "border-accent bg-surface-2" : "border-line bg-surface",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 id={`plan-${plan.id}`} className="font-display text-xl font-black sm:text-2xl">
          {name}
        </h3>
        {plan.highlighted ? <Badge>{t("popular")}</Badge> : null}
      </div>
      <p className="mt-2 text-sm text-muted sm:text-base">{localize(plan.tagline, locale)}</p>

      <div className="mt-7">
        <p className="flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className="font-display text-4xl leading-none font-black tabular-nums sm:text-5xl">
            {formatPrice(price.perMonth, locale, currency)}
          </span>
          <span className="pb-1 text-sm text-muted">{t("perMonth")}</span>
        </p>
        <p className="mt-3 min-h-6 text-sm text-muted">
          {period === "yearly" ? (
            <>
              <span className="sr-only">{t("regularPrice")}</span>
              <span className="mr-2 text-fg line-through decoration-danger/80">
                {formatPrice(plan.monthlyPrice, locale, currency)}
              </span>
              {t("billedYearly", { total: formatPrice(price.total, locale, currency) })}
              <Badge variant="outline" className="ml-2 align-middle">
                {t("save", { percent: price.discountPercent })}
              </Badge>
            </>
          ) : (
            t("billedMonthly")
          )}
        </p>
      </div>

      <ul className="mt-7 grid gap-3 border-t border-line/60 pt-7 text-sm sm:text-base">
        {plan.features.map((feature) => (
          <li key={feature.en} className="flex gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="mt-0.5 size-5 shrink-0 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{localize(feature, locale)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-9">
        <TrialButton
          label={t("choose")}
          ariaLabel={t("chooseAria", { plan: name })}
          variant={plan.highlighted ? "primary" : "secondary"}
          className="w-full"
          size="md"
        />
      </div>
    </article>
  );
}
