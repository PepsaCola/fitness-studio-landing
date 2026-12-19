"use client";

import { useLocale, useTranslations } from "next-intl";
import type { ClassId, ScheduleFilters as Filters, TimeOfDay, TrainerId } from "@/types";
import { classes } from "@/data/classes";
import { trainers } from "@/data/trainers";
import { localize } from "@/lib/localize";
import { ToggleChip } from "@/components/ui/ToggleChip";
import { inputClasses } from "@/components/ui/FormField";

interface ScheduleFiltersProps {
  filters: Filters;
  onChange: (next: Filters) => void;
}

const timesOfDay: TimeOfDay[] = ["morning", "afternoon", "evening"];

export function ScheduleFilters({ filters, onChange }: ScheduleFiltersProps) {
  const t = useTranslations("Schedule.filters");
  const locale = useLocale();
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-semibold text-muted">{t("type")}</legend>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <ToggleChip pressed={filters.classId === "all"} onClick={() => set("classId", "all")}>
            {t("allTypes")}
          </ToggleChip>
          {classes.map((c) => (
            <ToggleChip
              key={c.id}
              pressed={filters.classId === c.id}
              onClick={() => set("classId", filters.classId === c.id ? "all" : (c.id as ClassId))}
            >
              {localize(c.name, locale)}
            </ToggleChip>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:items-end">
        <div className="flex flex-col gap-3">
          <label htmlFor="schedule-trainer" className="text-sm font-semibold text-muted">
            {t("trainer")}
          </label>
          <select
            id="schedule-trainer"
            value={filters.trainerId}
            onChange={(event) => set("trainerId", event.target.value as TrainerId | "all")}
            className={`${inputClasses(false)} h-9 rounded-[4px] bg-surface lg:w-52`}
          >
            <option value="all">{t("allTrainers")}</option>
            {trainers.map((trainer) => (
              <option key={trainer.id} value={trainer.id}>
                {trainer.name}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold text-muted">{t("time")}</legend>
          <div className="flex flex-wrap gap-2">
            <ToggleChip
              pressed={filters.timeOfDay === "all"}
              onClick={() => set("timeOfDay", "all")}
            >
              {t("anyTime")}
            </ToggleChip>
            {timesOfDay.map((time) => (
              <ToggleChip
                key={time}
                pressed={filters.timeOfDay === time}
                onClick={() => set("timeOfDay", filters.timeOfDay === time ? "all" : time)}
              >
                {t(time)}
              </ToggleChip>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
