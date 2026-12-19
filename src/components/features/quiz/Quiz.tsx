"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ClassId, QuizAnswers } from "@/types";
import { quizQuestions } from "@/data/quiz";
import { classes } from "@/data/classes";
import { scoreQuiz } from "@/lib/quiz";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { QuizResult } from "./QuizResult";

const programOrder: ClassId[] = classes.map((c) => c.id);

export function Quiz() {
  const t = useTranslations("Quiz");
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [result, setResult] = useState<ClassId | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const total = quizQuestions.length;
  const question = quizQuestions[step];
  const selected = answers[question.id];
  const isLast = step === total - 1;
  const progress = result ? 100 : Math.round((step / total) * 100);

  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());

  const goTo = (next: number) => {
    setStep(next);
    focusHeading();
  };

  const next = () => {
    if (!selected) return;
    if (isLast) {
      setResult(scoreQuiz(quizQuestions, answers, programOrder));
      focusHeading();
    } else {
      goTo(step + 1);
    }
  };

  const restart = () => {
    setAnswers({});
    setResult(null);
    goTo(0);
  };

  return (
    <div className="rounded-[4px] bg-ink p-6 text-fg sm:p-10">
      <div className="mb-8">
        <div className="mb-3 flex justify-between text-sm font-medium text-muted">
          <span>{result ? t("done") : t("progress", { current: step + 1, total })}</span>
          <span aria-hidden="true">{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={t("progressLabel")}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-2 overflow-hidden rounded-[2px] bg-surface-2"
        >
          <div
            className="h-full rounded-[2px] bg-accent transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {result ? (
        <QuizResult programId={result} headingRef={headingRef} onRestart={restart} />
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            next();
          }}
        >
          <fieldset aria-labelledby="quiz-question">
            <h3
              id="quiz-question"
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-2xl leading-tight font-black sm:text-3xl"
            >
              {localize(question.title, locale)}
            </h3>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {question.options.map((option) => {
                const id = `quiz-${question.id}-${option.id}`;
                const checked = selected === option.id;
                return (
                  <label
                    key={option.id}
                    htmlFor={id}
                    className={cn(
                      "flex cursor-pointer items-center gap-3.5 rounded-[4px] border p-4 text-base font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent",
                      checked ? "border-accent bg-accent/15" : "border-line hover:border-fg/50",
                    )}
                  >
                    <input
                      id={id}
                      type="radio"
                      name={question.id}
                      value={option.id}
                      checked={checked}
                      onChange={() => setAnswers((prev) => ({ ...prev, [question.id]: option.id }))}
                      className="size-4 shrink-0 accent-accent focus-visible:outline-none"
                    />
                    {localize(option.label, locale)}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Button
              variant="ghost"
              onClick={() => goTo(step - 1)}
              disabled={step === 0}
              className="disabled:bg-transparent disabled:opacity-40"
            >
              ← {t("back")}
            </Button>
            <Button type="submit" disabled={!selected}>
              {isLast ? t("seeResult") : t("next")}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
