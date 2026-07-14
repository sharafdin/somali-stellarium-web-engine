export interface Quiz {
  id: string;
  title: string;
  description?: string;
  href: string;
  /** ISO date string, e.g. "2026-07-20". Omit for no start bound. */
  startsAt?: string;
  /** ISO date string, e.g. "2026-07-27". Omit for no end bound. */
  endsAt?: string;
  /**
   * Manual override: `true` forces the quiz to show regardless of dates,
   * `false` forces it to never show. Omit to go by startsAt/endsAt alone.
   */
  active?: boolean;
}

// Add new quizzes here to show a top banner on every page. Nothing else
// needs to change -- see lib/quizzes.ts usage in app/layout.tsx.
export const quizzes: Quiz[] = [];

export function isQuizActive(quiz: Quiz, now: Date = new Date()): boolean {
  if (quiz.active === false) return false;
  if (quiz.active === true) return true;

  if (quiz.startsAt && now < new Date(quiz.startsAt)) return false;
  if (quiz.endsAt && now > new Date(quiz.endsAt)) return false;

  return Boolean(quiz.startsAt || quiz.endsAt);
}

export function getActiveQuizzes(now: Date = new Date()): Quiz[] {
  return quizzes.filter((quiz) => isQuizActive(quiz, now));
}
