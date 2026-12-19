import type { Stat } from "@/types";

export const stats: Stat[] = [
  {
    id: "classes",
    value: 40,
    suffix: "+",
    label: { en: "classes every week", de: "Kurse pro Woche", uk: "занять щотижня" },
  },
  {
    id: "coaches",
    value: 12,
    label: { en: "certified coaches", de: "zertifizierte Coaches", uk: "сертифікованих тренерів" },
  },
  {
    id: "members",
    value: 1500,
    suffix: "+",
    label: { en: "active members", de: "aktive Mitglieder", uk: "активних учасників" },
  },
  {
    id: "area",
    value: 900,
    suffix: " m²",
    label: { en: "of training space", de: "Trainingsfläche", uk: "тренувального простору" },
  },
];
