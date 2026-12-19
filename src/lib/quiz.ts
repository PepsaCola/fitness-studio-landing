import type { ClassId, QuizAnswers, QuizQuestion } from "@/types";

/**
 * Sums option scores per program and returns the best match.
 * Ties are resolved by the order of `programOrder`.
 */
export function scoreQuiz(
  questions: readonly QuizQuestion[],
  answers: QuizAnswers,
  programOrder: readonly ClassId[],
): ClassId {
  const totals = new Map<ClassId, number>(programOrder.map((id) => [id, 0]));

  for (const question of questions) {
    const option = question.options.find((o) => o.id === answers[question.id]);
    if (!option) continue;
    for (const [program, points] of Object.entries(option.scores) as [ClassId, number][]) {
      totals.set(program, (totals.get(program) ?? 0) + points);
    }
  }

  let best = programOrder[0];
  for (const id of programOrder) {
    if ((totals.get(id) ?? 0) > (totals.get(best) ?? 0)) best = id;
  }
  return best;
}
