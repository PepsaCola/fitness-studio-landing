"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import {
  contactFieldOrder,
  firstInvalidField,
  validateContactForm,
  type ContactField,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/validation";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { FormField, fieldDescribedBy, inputClasses } from "@/components/ui/FormField";

type Status = "idle" | "submitting" | "success";

const emptyValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

const SUBMIT_DELAY_MS = 900;

type FieldElement = HTMLInputElement | HTMLTextAreaElement;

export function ContactForm() {
  const t = useTranslations("Contact.form");
  const [values, setValues] = useState<ContactFormValues>(emptyValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const successRef = useRef<HTMLParagraphElement>(null);

  const update = (field: ContactField) => (event: ChangeEvent<FieldElement>) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (status === "success") setStatus("idle");
    if (submitted) setErrors(validateContactForm(next));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setSubmitted(true);
    const invalid = firstInvalidField(nextErrors, contactFieldOrder);
    if (invalid) {
      const control = event.currentTarget.elements.namedItem(invalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      setValues(emptyValues);
      setSubmitted(false);
      requestAnimationFrame(() => successRef.current?.focus());
    }, SUBMIT_DELAY_MS);
  };

  const field = (name: ContactField) => {
    const code = errors[name];
    const error = code ? t(`errors.${code}`) : undefined;
    const id = `contact-${name}`;
    return {
      error,
      props: {
        id,
        name,
        value: values[name],
        onChange: update(name),
        "aria-invalid": code ? true : undefined,
        "aria-describedby": fieldDescribedBy(id, error),
      },
    };
  };

  const firstName = field("firstName");
  const lastName = field("lastName");
  const email = field("email");
  const phone = field("phone");
  const message = field("message");
  const errorCount = Object.keys(errors).length;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label={t("label")}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
    >
      <FormField id="contact-firstName" label={t("firstName")} error={firstName.error}>
        <input
          {...firstName.props}
          type="text"
          autoComplete="given-name"
          required
          className={inputClasses(Boolean(firstName.error))}
        />
      </FormField>
      <FormField id="contact-lastName" label={t("lastName")} error={lastName.error}>
        <input
          {...lastName.props}
          type="text"
          autoComplete="family-name"
          required
          className={inputClasses(Boolean(lastName.error))}
        />
      </FormField>
      <FormField id="contact-email" label={t("email")} error={email.error}>
        <input
          {...email.props}
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          className={inputClasses(Boolean(email.error))}
        />
      </FormField>
      <FormField id="contact-phone" label={t("phone")} hint={t("optional")} error={phone.error}>
        <input
          {...phone.props}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className={inputClasses(Boolean(phone.error))}
        />
      </FormField>
      <FormField
        id="contact-message"
        label={t("message")}
        error={message.error}
        className="sm:col-span-2"
      >
        <textarea
          {...message.props}
          rows={3}
          required
          className={cn(inputClasses(Boolean(message.error)), "h-[74px] resize-y py-2.5")}
        />
      </FormField>

      <div className="sm:col-span-2">
        <Button
          type="submit"
          size="md"
          className="h-[41px] w-full text-[16px] hover:bg-periwinkle"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? t("submitting") : t("submit")}
        </Button>
        <div role="status" aria-live="polite" className="mt-4 text-sm">
          {submitted && errorCount > 0 ? (
            <p className="font-semibold text-danger">{t("errorSummary", { count: errorCount })}</p>
          ) : null}
          {status === "success" ? (
            <p
              ref={successRef}
              tabIndex={-1}
              className="rounded-[4px] bg-periwinkle px-4 py-3 font-medium text-ink"
            >
              {t("success")}
            </p>
          ) : null}
        </div>
        <p className="mt-3 text-xs text-muted">{t("demoNote")}</p>
      </div>
    </form>
  );
}
