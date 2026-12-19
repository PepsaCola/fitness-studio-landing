"use client";

import { useRef, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import type { DayIndex } from "@/types";
import { days } from "@/data/schedule";
import { cn } from "@/lib/cn";

interface DayTabsProps {
  activeDay: DayIndex;
  counts: Record<DayIndex, number>;
  onChange: (day: DayIndex) => void;
}

export const dayTabId = (day: DayIndex) => `schedule-tab-${day}`;
export const dayPanelId = "schedule-day-panel";

export function DayTabs({ activeDay, counts, onChange }: DayTabsProps) {
  const t = useTranslations("Schedule");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = days.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    onChange(days[next]);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={t("daysLabel")} className="grid grid-cols-7 gap-1">
      {days.map((day, index) => {
        const selected = day === activeDay;
        return (
          <button
            key={day}
            ref={(node) => {
              refs.current[index] = node;
            }}
            id={dayTabId(day)}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={dayPanelId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(day)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-[4px] border py-2 text-xs font-semibold uppercase transition-colors",
              selected ? "border-accent bg-accent text-ink" : "border-line bg-surface text-fg",
            )}
          >
            <span>{t(`daysShort.${day}`)}</span>
            <span
              aria-hidden="true"
              className={cn("text-[0.7rem]", selected ? "text-ink/70" : "text-muted")}
            >
              {counts[day]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
