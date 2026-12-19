import type { PricingPlan } from "@/types";

/** Discount applied to 12 × monthly price when paying yearly (0.2 = 20 %). */
export const yearlyDiscount = 0.2;

export const currency = "EUR";

export const plans: PricingPlan[] = [
  {
    id: "flex",
    name: { en: "Flex", de: "Flex", uk: "Flex" },
    tagline: {
      en: "For busy weeks and first steps.",
      de: "Für volle Wochen und erste Schritte.",
      uk: "Для насичених тижнів і перших кроків.",
    },
    monthlyPrice: 49,
    features: [
      { en: "8 classes per month", de: "8 Kurse pro Monat", uk: "8 занять на місяць" },
      {
        en: "Open gym off-peak",
        de: "Freies Training außerhalb der Stoßzeiten",
        uk: "Вільний зал у непікові години",
      },
      { en: "App booking", de: "Buchung per App", uk: "Бронювання в застосунку" },
    ],
  },
  {
    id: "unlimited",
    name: { en: "Unlimited", de: "Unlimited", uk: "Unlimited" },
    tagline: {
      en: "Every class, every day.",
      de: "Jeder Kurs, jeden Tag.",
      uk: "Усі заняття, щодня.",
    },
    monthlyPrice: 79,
    highlighted: true,
    features: [
      { en: "Unlimited classes", de: "Unbegrenzt Kurse", uk: "Необмежені заняття" },
      { en: "24/7 open gym", de: "Freies Training rund um die Uhr", uk: "Вільний зал 24/7" },
      {
        en: "Monthly progress check",
        de: "Monatlicher Fortschritts-Check",
        uk: "Щомісячна перевірка прогресу",
      },
      {
        en: "Bring a friend twice a month",
        de: "Zweimal im Monat Freund:in mitbringen",
        uk: "Двічі на місяць — з другом безкоштовно",
      },
    ],
  },
  {
    id: "elite",
    name: { en: "Elite", de: "Elite", uk: "Elite" },
    tagline: {
      en: "Coaching built around you.",
      de: "Coaching, das sich nach dir richtet.",
      uk: "Коучинг, побудований навколо тебе.",
    },
    monthlyPrice: 139,
    features: [
      { en: "Everything in Unlimited", de: "Alles aus Unlimited", uk: "Усе з Unlimited" },
      {
        en: "4 personal training sessions",
        de: "4 Personal-Training-Einheiten",
        uk: "4 персональні тренування",
      },
      { en: "Nutrition plan", de: "Ernährungsplan", uk: "План харчування" },
      {
        en: "Recovery zone access",
        de: "Zugang zur Recovery-Zone",
        uk: "Доступ до зони відновлення",
      },
    ],
  },
];
