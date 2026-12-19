import type { BillingPeriod } from "@/types";

export interface PriceBreakdown {
  /** Amount charged per billing period. */
  total: number;
  /** Effective price per month. */
  perMonth: number;
  /** Discount in whole percent (0 for monthly). */
  discountPercent: number;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export function getPrice(
  monthlyPrice: number,
  period: BillingPeriod,
  yearlyDiscount: number,
): PriceBreakdown {
  if (period === "monthly") {
    return { total: monthlyPrice, perMonth: monthlyPrice, discountPercent: 0 };
  }
  const total = round2(monthlyPrice * 12 * (1 - yearlyDiscount));
  return {
    total,
    perMonth: round2(total / 12),
    discountPercent: Math.round(yearlyDiscount * 100),
  };
}
