import type { Testimonial } from "@/types";

/** Fictional testimonials: always rendered with a visible "Demo content" badge. */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Anna K.",
    role: { en: "Member for 1 year", de: "Mitglied seit 1 Jahr", uk: "У клубі 1 рік" },
    quote: {
      en: "I came for the free trial and stayed for the people. Ride Volta on Tuesday mornings is now non-negotiable.",
      de: "Ich kam zum Probetraining und blieb wegen der Leute. Ride Volta am Dienstagmorgen ist jetzt Pflicht.",
      uk: "Прийшла на пробне заняття, а залишилася через людей. Ride Volta у вівторок зранку тепер святе.",
    },
    rating: 5,
  },
  {
    id: "t2",
    name: "Daniel M.",
    role: {
      en: "Strength Lab regular",
      de: "Stammgast im Strength Lab",
      uk: "Постійний учасник Strength Lab",
    },
    quote: {
      en: "Jonas fixed my squat in two sessions. Six months later I'm lifting more than I did at twenty-five.",
      de: "Jonas hat meine Kniebeuge in zwei Einheiten korrigiert. Sechs Monate später hebe ich mehr als mit 25.",
      uk: "Йонас виправив мій присід за два заняття. За пів року я піднімаю більше, ніж у двадцять п'ять.",
    },
    rating: 5,
  },
  {
    id: "t3",
    name: "Sofiia P.",
    role: { en: "Boxing beginner", de: "Box-Einsteigerin", uk: "Новачка в боксі" },
    quote: {
      en: "I'd never thrown a punch before. Now Box & Burn is the best part of my week, and my stress level agrees.",
      de: "Ich hatte noch nie zugeschlagen. Jetzt ist Box & Burn das Highlight meiner Woche – mein Stresslevel sieht das genauso.",
      uk: "Я ніколи раніше не била по лапах. Тепер Box & Burn — найкраща частина тижня, і мій рівень стресу згоден.",
    },
    rating: 4,
  },
];
