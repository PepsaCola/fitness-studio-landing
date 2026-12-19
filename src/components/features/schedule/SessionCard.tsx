"use client";

import { useLocale, useTranslations } from "next-intl";
import type { ScheduleSession } from "@/types";
import { classById } from "@/data/classes";
import { trainerById } from "@/data/trainers";
import { addMinutes, formatTime } from "@/lib/format";
import { localize } from "@/lib/localize";
import { cn } from "@/lib/cn";
import { TrialButton } from "@/components/features/trial-booking/TrialButton";

const toneBorder = {
  coral: "border-l-tone-coral",
  violet: "border-l-tone-violet",
  orange: "border-l-tone-orange",
  cyan: "border-l-tone-cyan",
  rose: "border-l-tone-rose",
  steel: "border-l-tone-steel",
} as const;

interface SessionCardProps {
  session: ScheduleSession;
  compact?: boolean;
}

export function SessionCard({ session, compact = false }: SessionCardProps) {
  const t = useTranslations("Schedule");
  const locale = useLocale();
  const fitnessClass = classById[session.classId];
  const trainer = trainerById[session.trainerId];
  const className = localize(fitnessClass.name, locale);
  const start = formatTime(session.start, locale);
  const end = formatTime(addMinutes(session.start, session.durationMin), locale);
  const day = t(`daysLong.${session.day}`);

  return (
    <article
      className={cn(
        "flex gap-3 rounded-[4px] border border-l-[3px] border-line bg-surface p-3.5",
        toneBorder[fitnessClass.tone],
        compact ? "flex-col" : "flex-row items-center justify-between",
      )}
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold text-accent tabular-nums">
          <time dateTime={session.start}>{start}</time>–{end}
        </p>
        <h4 className="mt-1 font-display text-sm leading-tight font-black">{className}</h4>
        <p className="mt-1 text-xs text-muted">{t("with", { trainer: trainer.name })}</p>
      </div>
      <TrialButton
        program={session.classId}
        label={t("book")}
        ariaLabel={t("bookAria", { className, day, time: start })}
        variant="secondary"
        size="sm"
        className={cn("h-8 shrink-0 px-3 text-xs", compact && "w-full")}
      />
    </article>
  );
}
