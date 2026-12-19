import type { routing } from "@/i18n/routing";

export type Locale = (typeof routing.locales)[number];

/** Entity text translated into every supported locale. */
export type LocalizedText = Record<Locale, string>;

export type Tone = "coral" | "violet" | "orange" | "cyan" | "rose" | "steel";

export interface ImageAsset {
  /** Path under /public, e.g. /images/hero.jpg */
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
}

export type ClassId = "hiit" | "strength" | "boxing" | "yoga" | "cycling" | "mobility";

export type Intensity = 1 | 2 | 3;

export interface FitnessClass {
  id: ClassId;
  name: LocalizedText;
  description: LocalizedText;
  durationMin: number;
  /** Single-class price in EUR. */
  dropInPrice: number;
  intensity: Intensity;
  tone: Tone;
  image?: ImageAsset;
}

export type TrainerId = "mara" | "jonas" | "olena" | "theo";

export interface Trainer {
  id: TrainerId;
  name: string;
  specialty: LocalizedText;
  bio: LocalizedText;
  classes: ClassId[];
  tone: Tone;
  image?: ImageAsset;
}

/** 0 = Monday … 6 = Sunday */
export type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type TimeOfDay = "morning" | "afternoon" | "evening";

export interface ScheduleSession {
  id: string;
  classId: ClassId;
  trainerId: TrainerId;
  day: DayIndex;
  /** 24h "HH:MM" */
  start: string;
  durationMin: number;
}

export interface ScheduleFilters {
  classId: ClassId | "all";
  trainerId: TrainerId | "all";
  timeOfDay: TimeOfDay | "all";
}

export type PlanId = "flex" | "unlimited" | "elite";

export interface PricingPlan {
  id: PlanId;
  name: LocalizedText;
  tagline: LocalizedText;
  monthlyPrice: number;
  features: LocalizedText[];
  highlighted?: boolean;
}

export type BillingPeriod = "monthly" | "yearly";

export interface QuizOption {
  id: string;
  label: LocalizedText;
  /** Points added to each program when this option is picked. */
  scores: Partial<Record<ClassId, number>>;
}

export interface QuizQuestion {
  id: "goal" | "level" | "frequency" | "format";
  title: LocalizedText;
  options: QuizOption[];
}

export type QuizAnswers = Partial<Record<QuizQuestion["id"], string>>;

export interface Testimonial {
  id: string;
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
  rating: 1 | 2 | 3 | 4 | 5;
}

export interface Stat {
  id: string;
  value: number;
  suffix?: string;
  label: LocalizedText;
}

export type NavKey = "home" | "about" | "classes" | "pricing" | "contact";

export interface NavItem {
  key: NavKey;
  /** Locale-relative path: "" for home, "/about", "/classes", "/plans", or "/#contact". */
  path: "" | `/${string}`;
}

export interface OpeningHours {
  id: string;
  days: LocalizedText;
  hours: string;
}

export interface SocialLink {
  id: "instagram" | "tiktok" | "youtube";
  label: string;
  href: string;
}

export interface Benefit {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
  tone: Tone;
  image?: ImageAsset;
}

export interface GalleryItem {
  id: string;
  tone: Tone;
  image?: ImageAsset;
}
