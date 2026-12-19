import type { QuizQuestion } from "@/types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "goal",
    title: {
      en: "What is your main goal right now?",
      de: "Was ist gerade dein wichtigstes Ziel?",
      uk: "Яка твоя головна мета зараз?",
    },
    options: [
      {
        id: "lose",
        label: {
          en: "Burn fat and get lean",
          de: "Fett verbrennen und definierter werden",
          uk: "Спалити жир і підсушитися",
        },
        scores: { hiit: 3, cycling: 2, boxing: 1 },
      },
      {
        id: "strong",
        label: { en: "Get stronger", de: "Stärker werden", uk: "Набрати силу" },
        scores: { strength: 3, boxing: 1 },
      },
      {
        id: "stress",
        label: { en: "Blow off stress", de: "Stress abbauen", uk: "Скинути стрес" },
        scores: { boxing: 3, cycling: 1, yoga: 1 },
      },
      {
        id: "move",
        label: {
          en: "Move better, feel looser",
          de: "Besser bewegen, beweglicher fühlen",
          uk: "Рухатися краще й вільніше",
        },
        scores: { mobility: 3, yoga: 2 },
      },
    ],
  },
  {
    id: "level",
    title: {
      en: "How would you describe your fitness level?",
      de: "Wie würdest du dein Fitnesslevel beschreiben?",
      uk: "Як ти оцінюєш свій рівень підготовки?",
    },
    options: [
      {
        id: "new",
        label: { en: "Just starting out", de: "Ich fange gerade an", uk: "Тільки починаю" },
        scores: { mobility: 2, yoga: 2, strength: 1 },
      },
      {
        id: "regular",
        label: {
          en: "I train now and then",
          de: "Ich trainiere ab und zu",
          uk: "Тренуюся час від часу",
        },
        scores: { cycling: 2, strength: 1, boxing: 1 },
      },
      {
        id: "athlete",
        label: {
          en: "I train hard and often",
          de: "Ich trainiere hart und oft",
          uk: "Тренуюся часто й інтенсивно",
        },
        scores: { hiit: 2, boxing: 2, strength: 1 },
      },
    ],
  },
  {
    id: "frequency",
    title: {
      en: "How many times a week can you train?",
      de: "Wie oft pro Woche kannst du trainieren?",
      uk: "Скільки разів на тиждень можеш тренуватися?",
    },
    options: [
      {
        id: "one",
        label: { en: "1–2 times", de: "1–2 Mal", uk: "1–2 рази" },
        scores: { hiit: 2, strength: 1 },
      },
      {
        id: "three",
        label: { en: "3–4 times", de: "3–4 Mal", uk: "3–4 рази" },
        scores: { strength: 2, cycling: 1, boxing: 1 },
      },
      {
        id: "five",
        label: { en: "5 or more", de: "5 Mal oder öfter", uk: "5 і більше" },
        scores: { mobility: 1, yoga: 1, hiit: 1, cycling: 1 },
      },
    ],
  },
  {
    id: "format",
    title: {
      en: "Which vibe sounds most like you?",
      de: "Welche Stimmung passt am besten zu dir?",
      uk: "Яка атмосфера тобі найближча?",
    },
    options: [
      {
        id: "loud",
        label: {
          en: "Loud music, big energy",
          de: "Laute Musik, volle Energie",
          uk: "Гучна музика й драйв",
        },
        scores: { cycling: 3, hiit: 2 },
      },
      {
        id: "focused",
        label: {
          en: "Focused, technique first",
          de: "Fokussiert, Technik zuerst",
          uk: "Зосереджено, техніка насамперед",
        },
        scores: { strength: 3, boxing: 1 },
      },
      {
        id: "fight",
        label: {
          en: "Hit something (safely)",
          de: "Auf etwas einschlagen (sicher)",
          uk: "Щось погамселити (безпечно)",
        },
        scores: { boxing: 3 },
      },
      {
        id: "calm",
        label: {
          en: "Calm, mindful, deep",
          de: "Ruhig, achtsam, intensiv",
          uk: "Спокійно, усвідомлено, глибоко",
        },
        scores: { yoga: 3, mobility: 2 },
      },
    ],
  },
];
