"use client";

import type { RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ClassId } from "@/types";
import { classById } from "@/data/classes";
import { trainers } from "@/data/trainers";
import { localize } from "@/lib/localize";
import { Button } from "@/components/ui/Button";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";

interface QuizResultProps {
  programId: ClassId;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
}

export function QuizResult({ programId, headingRef, onRestart }: QuizResultProps) {
  const t = useTranslations("Quiz");
  const locale = useLocale();
  const program = classById[programId];
  const name = localize(program.name, locale);
  const coaches = trainers
    .filter((trainer) => trainer.classes.includes(programId))
    .map((c) => c.name);

  return (
    <div aria-live="polite">
      <p className="font-display text-sm tracking-[0.3em] text-accent uppercase">
        {t("resultEyebrow")}
      </p>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 font-display text-5xl leading-none font-bold uppercase sm:text-6xl"
      >
        {name}
      </h3>
      <p className="mt-5 max-w-2xl text-lg text-muted">{localize(program.description, locale)}</p>
      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
        <div>
          <dt className="text-muted">{t("duration")}</dt>
          <dd className="font-semibold">{t("minutes", { count: program.durationMin })}</dd>
        </div>
        <div>
          <dt className="text-muted">{t("coaches")}</dt>
          <dd className="font-semibold">{coaches.join(", ")}</dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-wrap gap-4">
        <TrialButton program={programId} label={t("book", { program: name })} size="lg" />
        <Button variant="outline" size="lg" onClick={onRestart}>
          {t("restart")}
        </Button>
      </div>
    </div>
  );
}
