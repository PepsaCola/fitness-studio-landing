import type { Benefit } from "@/types";

export const benefits: Benefit[] = [
  {
    id: "crew",
    title: { en: "A crew that shows up", de: "Eine Crew, die da ist", uk: "Команда, яка поруч" },
    text: {
      en: "Small groups, coaches who learn your name on day one and members who notice when you skip. That is how habits stick.",
      de: "Kleine Gruppen, Coaches, die sich am ersten Tag deinen Namen merken, und Mitglieder, die merken, wenn du fehlst. So bleiben Gewohnheiten.",
      uk: "Невеликі групи, тренери, які з першого дня знають тебе на ім'я, і учасники, які помітять, якщо ти пропустиш. Так звички й закріплюються.",
    },
    tone: "violet",
    image: {
      src: "/images/benefit-crew.jpg",
      alt: {
        en: "Two studio members training side-by-side with heavy battle ropes",
        de: "Zwei Mitglieder trainieren nebeneinander mit schweren Battle Ropes",
        uk: "Двоє учасників клубу тренуються поруч із бойовими канатами",
      },
      width: 1200,
      height: 900,
    },
  },
  {
    id: "energy",
    title: {
      en: "Energy you can borrow",
      de: "Energie zum Ausleihen",
      uk: "Енергія, яку можна позичити",
    },
    text: {
      en: "Some days you bring the fire, some days the room does. Loud music, honest cues and a crowd pushing the same last rep.",
      de: "An manchen Tagen bringst du das Feuer mit, an anderen der Raum. Laute Musik, klare Ansagen und alle kämpfen um dieselbe letzte Wiederholung.",
      uk: "Іноді запал приносиш ти, іноді — зала. Гучна музика, чесні підказки й люди, які разом дотискають останній повтор.",
    },
    tone: "coral",
    image: {
      src: "/images/benefit-energy.jpg",
      alt: {
        en: "Athlete performing dumbbell renegade rows with coach timing the round",
        de: "Athletin bei Kurzhantel-Renegade-Rows mit Coach an der Stoppuhr",
        uk: "Спортсменка виконує тягу гантелей у планці під наглядом тренера",
      },
      width: 1200,
      height: 900,
    },
  },
  {
    id: "progress",
    title: {
      en: "Progress you can see",
      de: "Fortschritt, den du siehst",
      uk: "Прогрес, який видно",
    },
    text: {
      en: "Monthly check-ins, tracked lifts and plans that adapt. You will always know what is working and what comes next.",
      de: "Monatliche Check-ins, dokumentierte Gewichte und Pläne, die sich anpassen. Du weißt immer, was wirkt und was als Nächstes kommt.",
      uk: "Щомісячні перевірки, записані результати й плани, що підлаштовуються. Ти завжди знатимеш, що працює і що далі.",
    },
    tone: "cyan",
    image: {
      src: "/images/benefit-progress.jpg",
      alt: {
        en: "Members working on core strength with medicine balls on studio mats",
        de: "Mitglieder trainieren mit Medizinbällen auf Matten im Studio",
        uk: "Учасники тренують кор із медболами на килимках у студії",
      },
      width: 1200,
      height: 900,
    },
  },
];
