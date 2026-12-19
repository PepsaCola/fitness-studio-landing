import type { Locale } from "@/types";

const intlLocale: Record<Locale, string> = { en: "en-IE", de: "de-DE", uk: "uk-UA" };

export function formatPrice(amount: number, locale: Locale, currency = "EUR"): string {
  const isWhole = Number.isInteger(amount);
  return new Intl.NumberFormat(intlLocale[locale], {
    style: "currency",
    currency,
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: isWhole ? 0 : 2,
  }).format(amount);
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale]).format(value);
}

/** "18:30" → "18:30" (de, uk) or "6:30 PM" (en). */
export function formatTime(time: string, locale: Locale): string {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : intlLocale[locale], {
    hour: locale === "en" ? "numeric" : "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2024, 0, 1, hours, minutes)));
}

/** Adds minutes to "HH:MM" and returns "HH:MM". */
export function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + minutes;
  const hh = String(Math.floor(total / 60) % 24).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}
