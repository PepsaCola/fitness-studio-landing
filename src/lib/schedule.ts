import type { DayIndex, ScheduleFilters, ScheduleSession, TimeOfDay } from "@/types";

export const defaultScheduleFilters: ScheduleFilters = {
  classId: "all",
  trainerId: "all",
  timeOfDay: "all",
};

/** Morning: before 12:00, afternoon: 12:00–16:59, evening: 17:00 and later. */
export function getTimeOfDay(start: string): TimeOfDay {
  const hour = Number(start.split(":")[0]);
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

export function filterSessions(
  sessions: readonly ScheduleSession[],
  filters: ScheduleFilters,
): ScheduleSession[] {
  return sessions
    .filter(
      (s) =>
        (filters.classId === "all" || s.classId === filters.classId) &&
        (filters.trainerId === "all" || s.trainerId === filters.trainerId) &&
        (filters.timeOfDay === "all" || getTimeOfDay(s.start) === filters.timeOfDay),
    )
    .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));
}

export function groupByDay(
  sessions: readonly ScheduleSession[],
): Record<DayIndex, ScheduleSession[]> {
  const groups: Record<DayIndex, ScheduleSession[]> = {
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
  };
  for (const session of sessions) groups[session.day].push(session);
  return groups;
}

export function hasActiveFilters(filters: ScheduleFilters): boolean {
  return Object.values(filters).some((value) => value !== "all");
}
