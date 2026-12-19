import type { ClassId, DayIndex, ScheduleSession, TrainerId } from "@/types";
import { classById } from "./classes";

type Row = [day: DayIndex, start: string, classId: ClassId, trainerId: TrainerId];

const rows: Row[] = [
  [0, "07:00", "hiit", "mara"],
  [0, "12:15", "mobility", "jonas"],
  [0, "18:00", "strength", "jonas"],
  [0, "19:30", "boxing", "theo"],
  [1, "06:30", "cycling", "theo"],
  [1, "09:00", "yoga", "olena"],
  [1, "17:30", "hiit", "mara"],
  [1, "19:00", "mobility", "olena"],
  [2, "07:00", "strength", "jonas"],
  [2, "12:15", "hiit", "theo"],
  [2, "18:30", "cycling", "mara"],
  [2, "20:00", "yoga", "olena"],
  [3, "06:30", "boxing", "theo"],
  [3, "09:30", "mobility", "jonas"],
  [3, "17:30", "strength", "jonas"],
  [3, "19:00", "hiit", "mara"],
  [4, "07:00", "yoga", "olena"],
  [4, "13:00", "cycling", "mara"],
  [4, "18:00", "boxing", "theo"],
  [5, "09:00", "hiit", "mara"],
  [5, "10:30", "strength", "jonas"],
  [5, "12:00", "yoga", "olena"],
  [6, "10:00", "mobility", "olena"],
  [6, "11:30", "cycling", "theo"],
];

export const schedule: ScheduleSession[] = rows.map(([day, start, classId, trainerId]) => ({
  id: `${day}-${start}-${classId}`,
  day,
  start,
  classId,
  trainerId,
  durationMin: classById[classId].durationMin,
}));

export const days: DayIndex[] = [0, 1, 2, 3, 4, 5, 6];
