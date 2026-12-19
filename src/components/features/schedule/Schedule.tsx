"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import type { DayIndex, ScheduleFilters as Filters } from "@/types";
import { days, schedule } from "@/data/schedule";
import {
  defaultScheduleFilters,
  filterSessions,
  groupByDay,
  hasActiveFilters,
} from "@/lib/schedule";
import { Button } from "@/components/ui/Button";
import { ScheduleFilters } from "./ScheduleFilters";
import { DayTabs, dayPanelId, dayTabId } from "./DayTabs";
import { SessionCard } from "./SessionCard";

export function Schedule() {
  const t = useTranslations("Schedule");
  const [filters, setFilters] = useState<Filters>(defaultScheduleFilters);
  const [activeDay, setActiveDay] = useState<DayIndex>(0);

  const filtered = useMemo(() => filterSessions(schedule, filters), [filters]);
  const byDay = useMemo(() => groupByDay(filtered), [filtered]);
  const counts = useMemo(
    () => Object.fromEntries(days.map((d) => [d, byDay[d].length])) as Record<DayIndex, number>,
    [byDay],
  );
  const reset = () => setFilters(defaultScheduleFilters);

  return (
    <div>
      <ScheduleFilters filters={filters} onChange={setFilters} />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p
          role="status"
          aria-live="polite"
          className="font-display text-lg tracking-wide uppercase"
        >
          {t("results", { count: filtered.length })}
        </p>
        {hasActiveFilters(filters) ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={reset}
            className="underline underline-offset-4"
          >
            {t("filters.reset")}
          </Button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[4px] border border-dashed border-line p-10 text-center">
          <h3 className="font-display text-2xl font-black uppercase">{t("emptyTitle")}</h3>
          <p className="mt-3 text-muted">{t("emptyText")}</p>
          <Button className="mt-6" onClick={reset}>
            {t("filters.reset")}
          </Button>
        </div>
      ) : (
        <>
          {/* Mobile & tablet: day tabs + list */}
          <div className="mt-8 lg:hidden">
            <DayTabs activeDay={activeDay} counts={counts} onChange={setActiveDay} />
            <div
              id={dayPanelId}
              role="tabpanel"
              aria-labelledby={dayTabId(activeDay)}
              tabIndex={0}
              className="mt-6"
            >
              <h3 className="sr-only">{t(`daysLong.${activeDay}`)}</h3>
              {byDay[activeDay].length === 0 ? (
                <p className="rounded-[4px] border border-dashed border-line p-6 text-center text-muted">
                  {t("emptyDay")}
                </p>
              ) : (
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {byDay[activeDay].map((session) => (
                    <li key={session.id}>
                      <SessionCard session={session} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Desktop: 7-day grid */}
          <div className="mt-8 hidden grid-cols-7 gap-3 lg:grid">
            {days.map((day) => (
              <section key={day} aria-labelledby={`schedule-col-${day}`} className="min-w-0">
                <h3
                  id={`schedule-col-${day}`}
                  className="mb-3 border-b-2 border-accent pb-2 font-display text-sm font-black tracking-wide uppercase"
                >
                  {t(`daysLong.${day}`)}
                </h3>
                {byDay[day].length === 0 ? (
                  <p className="rounded-[4px] border border-dashed border-line p-4 text-center text-sm text-muted">
                    {t("emptyDay")}
                  </p>
                ) : (
                  <ul className="grid gap-3">
                    {byDay[day].map((session) => (
                      <li key={session.id}>
                        <SessionCard session={session} compact />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
