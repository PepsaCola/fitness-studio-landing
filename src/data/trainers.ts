import type { Trainer, TrainerId } from "@/types";

export const trainers: Trainer[] = [
  {
    id: "mara",
    name: "Mara Lindqvist",
    specialty: { en: "HIIT & conditioning", de: "HIIT & Kondition", uk: "HIIT і витривалість" },
    bio: {
      en: "Former 400 m sprinter. Mara builds sessions that feel impossible at minute five and addictive by week three.",
      de: "Ehemalige 400-m-Sprinterin. Maras Einheiten wirken in Minute fünf unmöglich und machen ab Woche drei süchtig.",
      uk: "Колишня спринтерка на 400 м. Її тренування здаються неможливими на п'ятій хвилині й затягують уже на третьому тижні.",
    },
    classes: ["hiit", "cycling"],
    tone: "coral",
    image: {
      src: "/images/trainer-mara.jpg",
      alt: {
        en: "Coach Mara Lindqvist preparing for a conditioning session in the studio",
        de: "Coach Mara Lindqvist bereitet sich im Studio auf ein Konditionstraining vor",
        uk: "Тренерка Мара Ліндквіст готується до тренування у студії",
      },
      width: 800,
      height: 1000,
    },
  },
  {
    id: "jonas",
    name: "Jonas Becker",
    specialty: {
      en: "Strength & powerlifting",
      de: "Kraft & Powerlifting",
      uk: "Сила й пауерліфтинг",
    },
    bio: {
      en: "Certified strength coach with a soft spot for perfect deadlifts. Patient with beginners, ruthless with form.",
      de: "Zertifizierter Krafttrainer mit Schwäche für perfekte Kreuzheben. Geduldig mit Neulingen, kompromisslos bei der Technik.",
      uk: "Сертифікований тренер із сили, який обожнює ідеальну станову тягу. Терплячий до новачків, безкомпромісний щодо техніки.",
    },
    classes: ["strength", "mobility"],
    tone: "steel",
    image: {
      src: "/images/trainer-jonas.jpg",
      alt: {
        en: "Strength coach Jonas Becker standing on the training floor",
        de: "Krafttrainer Jonas Becker auf der Trainingsfläche",
        uk: "Силовий тренер Йонас Бекер у тренувальній залі",
      },
      width: 800,
      height: 1000,
    },
  },
  {
    id: "olena",
    name: "Olena Kravets",
    specialty: {
      en: "Power yoga & mobility",
      de: "Power Yoga & Mobility",
      uk: "Power yoga й мобільність",
    },
    bio: {
      en: "Yoga teacher and physio student. Olena blends strength work with breathing so you leave calm and capable.",
      de: "Yogalehrerin und Physiotherapie-Studentin. Olena verbindet Kraftarbeit mit Atmung – du gehst ruhig und stark.",
      uk: "Викладачка йоги й студентка фізіотерапії. Поєднує силову роботу з диханням: після заняття — спокій і сила.",
    },
    classes: ["yoga", "mobility"],
    tone: "violet",
    image: {
      src: "/images/trainer-olena.jpg",
      alt: {
        en: "Coach Olena Kravets demonstrating an open crescent yoga lunge",
        de: "Coach Olena Kravets zeigt einen offenen Yoga-Ausfallschritt",
        uk: "Тренерка Олена Кравець демонструє асану з йоги",
      },
      width: 800,
      height: 1000,
    },
  },
  {
    id: "theo",
    name: "Theo Okafor",
    specialty: { en: "Boxing & cycling", de: "Boxen & Cycling", uk: "Бокс і сайкл" },
    bio: {
      en: "Amateur boxing champion turned coach. Expect loud music, sharp pads and a lot of honest encouragement.",
      de: "Amateurbox-Champion, heute Coach. Erwarte laute Musik, präzise Pratzen und viel ehrliche Motivation.",
      uk: "Чемпіон з аматорського боксу, тепер тренер. Чекай гучної музики, чітких лап і щирої підтримки.",
    },
    classes: ["boxing", "cycling", "hiit"],
    tone: "orange",
    image: {
      src: "/images/trainer-theo.jpg",
      alt: {
        en: "Coach Theo Okafor performing high-intensity battle rope waves",
        de: "Coach Theo Okafor beim hochintensiven Battle-Rope-Training",
        uk: "Тренер Тео Окафор виконує інтенсивне тренування з канатами",
      },
      width: 800,
      height: 1000,
    },
  },
];

export const trainerById = Object.fromEntries(trainers.map((t) => [t.id, t])) as Record<
  TrainerId,
  Trainer
>;
