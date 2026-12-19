import type { ClassId } from "@/types";

export interface TrialFormValues {
  name: string;
  email: string;
  phone: string;
  program: ClassId | "";
  date: string;
  consent: boolean;
}

export type TrialField = keyof TrialFormValues;

export type ValidationErrorCode =
  | "required"
  | "nameShort"
  | "emailInvalid"
  | "phoneInvalid"
  | "dateInvalid"
  | "datePast"
  | "consentRequired";

export type TrialFormErrors = Partial<Record<TrialField, ValidationErrorCode>>;

/** Field order used to focus the first invalid field. */
export const trialFieldOrder: TrialField[] = [
  "name",
  "email",
  "phone",
  "program",
  "date",
  "consent",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s()-]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** `today` is an ISO date (YYYY-MM-DD) so the function stays pure and testable. */
export function validateTrialForm(values: TrialFormValues, today: string): TrialFormErrors {
  const errors: TrialFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!name) errors.name = "required";
  else if (name.length < 2) errors.name = "nameShort";

  if (!email) errors.email = "required";
  else if (!EMAIL_RE.test(email)) errors.email = "emailInvalid";

  if (phone && !PHONE_RE.test(phone)) errors.phone = "phoneInvalid";

  if (!values.program) errors.program = "required";

  if (!values.date) errors.date = "required";
  else if (!DATE_RE.test(values.date)) errors.date = "dateInvalid";
  else if (values.date < today) errors.date = "datePast";

  if (!values.consent) errors.consent = "consentRequired";

  return errors;
}

/** First field (in visual order) that has an error. */
export function firstInvalidField<F extends string>(
  errors: Partial<Record<F, string>>,
  order: readonly F[],
): F | undefined {
  return order.find((field) => errors[field]);
}

/** Local date as YYYY-MM-DD. */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/* ---------- Contact form ---------- */

export interface ContactFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export type ContactField = keyof ContactFormValues;

export type ContactErrorCode =
  "required" | "nameShort" | "emailInvalid" | "phoneInvalid" | "messageShort";

export type ContactFormErrors = Partial<Record<ContactField, ContactErrorCode>>;

export const contactFieldOrder: ContactField[] = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "message",
];

const MESSAGE_MIN = 10;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const field of ["firstName", "lastName"] as const) {
    const value = values[field].trim();
    if (!value) errors[field] = "required";
    else if (value.length < 2) errors[field] = "nameShort";
  }
  const email = values.email.trim();
  if (!email) errors.email = "required";
  else if (!EMAIL_RE.test(email)) errors.email = "emailInvalid";

  const phone = values.phone.trim();
  if (phone && !PHONE_RE.test(phone)) errors.phone = "phoneInvalid";

  const message = values.message.trim();
  if (!message) errors.message = "required";
  else if (message.length < MESSAGE_MIN) errors.message = "messageShort";

  return errors;
}
