import type { OpeningHours, SocialLink } from "@/types";

/** Fictional studio details for the demo. */
export const contacts = {
  addressLines: ["Voltastraße 42", "10115 Berlin, Germany"],
  phone: "+49 30 0000 0000",
  phoneHref: "tel:+493000000000",
  email: "hello@volta-club.example",
  emailHref: "mailto:hello@volta-club.example",
  hours: [
    {
      id: "weekdays",
      days: { en: "Mon – Fri", de: "Mo – Fr", uk: "Пн – Пт" },
      hours: "06:00 – 22:00",
    },
    {
      id: "saturday",
      days: { en: "Saturday", de: "Samstag", uk: "Субота" },
      hours: "08:00 – 20:00",
    },
    {
      id: "sunday",
      days: { en: "Sunday", de: "Sonntag", uk: "Неділя" },
      hours: "09:00 – 18:00",
    },
  ] satisfies OpeningHours[],
};

export const socials: SocialLink[] = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com/" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
];
