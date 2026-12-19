import type { GalleryItem, ImageAsset, LocalizedText } from "@/types";

export interface SectionVisual {
  /** Set once the photo is in /public/images (see README "Photo credits"). */
  image?: ImageAsset;
  alt: LocalizedText;
}

export const heroVisual: SectionVisual = {
  image: {
    src: "/images/hero.jpg",
    alt: {
      en: "Athlete preparing to lift a loaded Olympic barbell on dark studio flooring",
      de: "Athlet greift eine beladene Langhantel auf dunklem Studioboden",
      uk: "Спортсмен готується до підйому штанги на темній підлозі студії",
    },
    width: 2400,
    height: 1600,
  },
  alt: {
    en: "Athlete preparing to lift a loaded Olympic barbell on dark studio flooring",
    de: "Athlet greift eine beladene Langhantel auf dunklem Studioboden",
    uk: "Спортсмен готується до підйому штанги на темній підлозі студії",
  },
};

export const aboutVisual: SectionVisual = {
  image: {
    src: "/images/about.jpg",
    alt: {
      en: "Members resting and laughing together on the floor of the studio after class",
      de: "Mitglieder entspannen und lachen nach dem Kurs gemeinsam auf dem Studioboden",
      uk: "Учасники клубу спілкуються й сміються на підлозі студії після тренування",
    },
    width: 1200,
    height: 900,
  },
  alt: {
    en: "Members resting and laughing together on the floor of the studio after class",
    de: "Mitglieder entspannen und lachen nach dem Kurs gemeinsam auf dem Studioboden",
    uk: "Учасники клубу спілкуються й сміються на підлозі студії після тренування",
  },
};

export const ctaVisual: SectionVisual = {
  image: {
    src: "/images/cta-bg.jpg",
    alt: {
      en: "Dark modern athletic club training floor lined with black strength equipment",
      de: "Dunkle moderne Trainingsfläche mit schwarzen Kraftgeräten",
      uk: "Темна сучасна тренувальна зала з чорним силовим обладнанням",
    },
    width: 2400,
    height: 1600,
  },
  alt: {
    en: "Dark modern athletic club training floor lined with black strength equipment",
    de: "Dunkle moderne Trainingsfläche mit schwarzen Kraftgeräten",
    uk: "Темна сучасна тренувальна зала з чорним силовим обладнанням",
  },
};

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    tone: "coral",
    image: {
      src: "/images/gallery-1.jpg",
      alt: {
        en: "Boxer with red hand wraps gripping push-up handles next to a heavy dumbbell",
        de: "Boxerin mit roten Bandagen an Liegestützgriffen neben einer Kurzhantel",
        uk: "Боксер із червоними бинтами на упорах для віджимань поруч із гантеллю",
      },
      width: 900,
      height: 900,
    },
  },
  {
    id: "g2",
    tone: "violet",
    image: {
      src: "/images/gallery-2.jpg",
      alt: {
        en: "Athlete training with thick black battle ropes in front of industrial studio windows",
        de: "Athletin beim Training mit schwarzen Battle Ropes vor Industriefenstern",
        uk: "Спортсменка тренується з чорними канатами перед великими вікнами студії",
      },
      width: 1024,
      height: 1024,
    },
  },
  {
    id: "g3",
    tone: "cyan",
    image: {
      src: "/images/gallery-3.jpg",
      alt: {
        en: "Athlete selecting heavy dumbbells from the strength rack",
        de: "Athletin wählt schwere Kurzhanteln am Hantelregal",
        uk: "Спортсменка обирає гантелі на силовій стійці",
      },
      width: 900,
      height: 900,
    },
  },
  {
    id: "g4",
    tone: "steel",
    image: {
      src: "/images/gallery-4.jpg",
      alt: {
        en: "Two athletes pressing medicine balls overhead in a sunlit loft studio",
        de: "Zwei Athletinnen drücken Medizinbälle über Kopf im hellen Loft-Studio",
        uk: "Дві спортсменки піднімають медболи над головою в залитій сонцем залі",
      },
      width: 1024,
      height: 1024,
    },
  },
];
