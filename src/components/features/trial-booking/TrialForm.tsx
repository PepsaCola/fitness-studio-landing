"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ClassId } from "@/types";
import { classes } from "@/data/classes";
import { localize } from "@/lib/localize";
import {
  firstInvalidField,
  toIsoDate,
  trialFieldOrder,
  validateTrialForm,
  type TrialField,
  type TrialFormErrors,
  type TrialFormValues,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { FormField, fieldDescribedBy, inputClasses } from "@/components/ui/FormField";
import { cn } from "@/lib/cn";

interface TrialFormProps {
  initialProgram: ClassId | "";
  onDone: () => void;
}

type Status = "idle" | "submitting" | "success";

const SUBMIT_DELAY_MS = 900;

export function TrialForm({ initialProgram, onDone }: TrialFormProps) {
  const t = useTranslations("Trial");
  const locale = useLocale();
  const [values, setValues] = useState<TrialFormValues>({
    name: "",
    email: "",
    phone: "",
    program: initialProgram,
    date: "",
    consent: false,
  });
  const [errors, setErrors] = useState<TrialFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [today] = useState(() => toIsoDate(new Date()));
  const successRef = useRef<HTMLHeadingElement>(null);

  const update =
    (field: TrialField) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const target = event.target;
      const value =
        target instanceof HTMLInputElement && target.type === "checkbox"
          ? target.checked
          : target.value;
      const next = { ...values, [field]: value } as TrialFormValues;
      setValues(next);
      // After the first submit attempt, re-validate live so errors disappear as they are fixed.
      if (submitted) setErrors(validateTrialForm(next, today));
    };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateTrialForm(values, today);
    setErrors(nextErrors);
    setSubmitted(true);
    const invalid = firstInvalidField(nextErrors, trialFieldOrder);
    if (invalid) {
      const control = event.currentTarget.elements.namedItem(invalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    }, SUBMIT_DELAY_MS);
  };

  const errorText = (field: TrialField) => {
    const code = errors[field];
    return code ? t(`errors.${code}`) : undefined;
  };
  const errorCount = Object.keys(errors).length;

  const register = (field: TrialField) => ({
    id: `trial-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": fieldDescribedBy(`trial-${field}`, errors[field]),
  });

  if (status === "success") {
    const selected = classes.find((c) => c.id === values.program);
    const programName = selected ? localize(selected.name, locale) : "";
    return (
      <div className="pt-6 text-center" role="status">
        <p
          aria-hidden="true"
          className="mx-auto mb-6 flex size-14 items-center justify-center rounded-[4px] bg-accent text-2xl font-bold text-ink"
        >
          ✓
        </p>
        <h2
          id="trial-title"
          ref={successRef}
          tabIndex={-1}
          className="font-display text-2xl font-black uppercase sm:text-4xl"
        >
          {t("successTitle")}
        </h2>
        <p id="trial-description" className="mt-4 text-muted">
          {t("successText", { name: values.name.trim(), program: programName })}
        </p>
        <Button className="mt-8" onClick={onDone}>
          {t("done")}
        </Button>
      </div>
    );
  }

  return (
    <>
      <h2
        id="trial-title"
        className="pr-12 font-display text-2xl leading-none font-black uppercase sm:text-4xl"
      >
        {t("title")}
      </h2>
      <p id="trial-description" className="mt-3 text-muted">
        {t("subtitle")}
      </p>

      <p
        role="status"
        aria-live="polite"
        className={cn("mt-4 text-sm font-semibold text-danger", errorCount === 0 && "sr-only")}
      >
        {submitted && errorCount > 0 ? t("errorSummary", { count: errorCount }) : ""}
      </p>

      <form noValidate onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
        <FormField
          id="trial-name"
          label={t("fields.name")}
          error={errorText("name")}
          className="sm:col-span-2"
        >
          <input
            {...register("name")}
            type="text"
            autoComplete="name"
            required
            data-autofocus
            value={values.name}
            onChange={update("name")}
            className={inputClasses(Boolean(errors.name))}
          />
        </FormField>

        <FormField id="trial-email" label={t("fields.email")} error={errorText("email")}>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={update("email")}
            className={inputClasses(Boolean(errors.email))}
          />
        </FormField>

        <FormField
          id="trial-phone"
          label={t("fields.phone")}
          hint={t("optional")}
          error={errorText("phone")}
        >
          <input
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={update("phone")}
            className={inputClasses(Boolean(errors.phone))}
          />
        </FormField>

        <FormField id="trial-program" label={t("fields.program")} error={errorText("program")}>
          <select
            {...register("program")}
            required
            value={values.program}
            onChange={update("program")}
            className={inputClasses(Boolean(errors.program))}
          >
            <option value="">{t("fields.programPlaceholder")}</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {localize(c.name, locale)}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="trial-date" label={t("fields.date")} error={errorText("date")}>
          <input
            {...register("date")}
            type="date"
            required
            min={today}
            value={values.date}
            onChange={update("date")}
            className={cn(inputClasses(Boolean(errors.date)), "[color-scheme:dark]")}
          />
        </FormField>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              {...register("consent")}
              type="checkbox"
              required
              checked={values.consent}
              onChange={update("consent")}
              className="mt-0.5 size-5 shrink-0 accent-accent"
            />
            <label htmlFor="trial-consent" className="text-sm text-muted">
              {t("fields.consent")}
            </label>
          </div>
          <p
            id="trial-consent-error"
            className={cn("mt-2 text-sm text-danger", !errors.consent && "sr-only")}
          >
            {errorText("consent")}
          </p>
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
            {status === "submitting" ? t("submitting") : t("submit")}
          </Button>
          <p className="mt-3 text-center text-xs text-muted">{t("demoNote")}</p>
        </div>
      </form>
    </>
  );
}
