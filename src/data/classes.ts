import type { ClassId, FitnessClass } from "@/types";

export const classes: FitnessClass[] = [
  {
    id: "hiit",
    dropInPrice: 18,
    name: { en: "HIIT Burn", de: "HIIT Burn", uk: "HIIT Burn" },
    description: {
      en: "Short, sharp intervals that push your heart rate up and keep it there. Max effort, zero filler.",
      de: "Kurze, knackige Intervalle, die den Puls hochtreiben und oben halten. Voller Einsatz, kein Leerlauf.",
      uk: "Короткі інтенсивні інтервали, що розганяють пульс і тримають його високо. Максимум зусиль, нуль зайвого.",
    },
    durationMin: 45,
    intensity: 3,
    tone: "coral",
    image: {
      src: "/images/class-hiit.jpg",
      alt: {
        en: "Black-and-white action photo of an athlete performing a box jump in a HIIT session",
        de: "Schwarz-Weiß-Actionfoto einer Athletin beim Box Jump im HIIT-Kurs",
        uk: "Чорно-біле фото спортсменки під час стрибка на тумбу на тренуванні HIIT",
      },
      width: 1024,
      height: 1024,
    },
  },
  {
    id: "strength",
    dropInPrice: 20,
    name: { en: "Strength Lab", de: "Strength Lab", uk: "Strength Lab" },
    description: {
      en: "Barbells, kettlebells and smart progressions. Build real strength with coached technique.",
      de: "Langhanteln, Kettlebells und durchdachte Progression. Echte Kraft mit sauberer Technik unter Anleitung.",
      uk: "Штанги, гирі та продумана прогресія. Справжня сила з технікою під наглядом тренера.",
    },
    durationMin: 60,
    intensity: 2,
    tone: "steel",
    image: {
      src: "/images/class-strength.jpg",
      alt: {
        en: "Black-and-white photo of an athlete pulling heavy battle ropes in a strength class",
        de: "Schwarz-Weiß-Foto eines Athleten mit schweren Battle Ropes im Kraftkurs",
        uk: "Чорно-біле фото спортсмена з важкими канатами на силовому тренуванні",
      },
      width: 1024,
      height: 1024,
    },
  },
  {
    id: "boxing",
    dropInPrice: 20,
    name: { en: "Box & Burn", de: "Box & Burn", uk: "Box & Burn" },
    description: {
      en: "Pad work, footwork and conditioning rounds. Learn to throw clean combos and leave lighter.",
      de: "Pratzentraining, Beinarbeit und Konditionsrunden. Saubere Kombinationen lernen und Stress rauslassen.",
      uk: "Робота на лапах, техніка ніг і раунди на витривалість. Навчишся чистих комбінацій і скинеш напругу.",
    },
    durationMin: 50,
    intensity: 3,
    tone: "orange",
    image: {
      src: "/images/class-boxing.jpg",
      alt: {
        en: "Black-and-white photo of a boxer throwing a punch onto focus mitts",
        de: "Schwarz-Weiß-Foto beim Pratzentraining im Boxkurs",
        uk: "Чорно-біле фото боксера під час удару по лапах",
      },
      width: 1024,
      height: 1024,
    },
  },
  {
    id: "yoga",
    dropInPrice: 16,
    name: { en: "Power Yoga", de: "Power Yoga", uk: "Power Yoga" },
    description: {
      en: "Dynamic flows that build strength, balance and focus. Breathe hard, move with control.",
      de: "Dynamische Flows für Kraft, Balance und Fokus. Tief atmen, kontrolliert bewegen.",
      uk: "Динамічні послідовності для сили, балансу й концентрації. Глибоке дихання, контрольований рух.",
    },
    durationMin: 60,
    intensity: 1,
    tone: "violet",
    image: {
      src: "/images/class-yoga.jpg",
      alt: {
        en: "Black-and-white photo of an athlete holding a balance pose in Power Yoga",
        de: "Schwarz-Weiß-Foto einer Athletin in einer Balance-Haltung beim Power Yoga",
        uk: "Чорно-біле фото спортсменки в балансовій асані на занятті Power Yoga",
      },
      width: 1024,
      height: 1024,
    },
  },
  {
    id: "cycling",
    dropInPrice: 18,
    name: { en: "Ride Volta", de: "Ride Volta", uk: "Ride Volta" },
    description: {
      en: "Indoor cycling to a loud playlist and live coaching. Climbs, sprints and one last push.",
      de: "Indoor-Cycling mit lauter Playlist und Live-Coaching. Anstiege, Sprints und ein letzter Push.",
      uk: "Сайкл під гучний плейлист і живий коучинг. Підйоми, спринти й останній ривок.",
    },
    durationMin: 45,
    intensity: 2,
    tone: "cyan",
    image: {
      src: "/images/class-cycling.jpg",
      alt: {
        en: "Black-and-white photo of a rider sprinting on an indoor spin bike",
        de: "Schwarz-Weiß-Foto beim Sprint auf dem Indoor-Bike",
        uk: "Чорно-біле фото під час спринту на велотренажері",
      },
      width: 1024,
      height: 1024,
    },
  },
  {
    id: "mobility",
    dropInPrice: 14,
    name: { en: "Mobility Reset", de: "Mobility Reset", uk: "Mobility Reset" },
    description: {
      en: "Joint prep, stretching and recovery drills. Move better today, train harder tomorrow.",
      de: "Gelenkvorbereitung, Dehnung und Regenerationsübungen. Heute besser bewegen, morgen härter trainieren.",
      uk: "Підготовка суглобів, розтяжка й відновлення. Сьогодні рухаєшся краще, завтра тренуєшся сильніше.",
    },
    durationMin: 40,
    intensity: 1,
    tone: "rose",
    image: {
      src: "/images/class-mobility.jpg",
      alt: {
        en: "Black-and-white photo of an athlete performing seated medicine ball core work",
        de: "Schwarz-Weiß-Foto eines Athleten beim Rumpf- und Mobilitätstraining mit Medizinball",
        uk: "Чорно-біле фото спортсмена під час вправи з медболом на мобільність і кор",
      },
      width: 1024,
      height: 1024,
    },
  },
];

export const classById = Object.fromEntries(classes.map((c) => [c.id, c])) as Record<
  ClassId,
  FitnessClass
>;
