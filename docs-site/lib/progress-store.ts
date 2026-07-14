import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LessonRecord {
  startedAt: number;
  completedAt?: number;
}

interface ProgressState {
  lessons: Record<string, LessonRecord>;
  startLesson: (url: string) => void;
  completeLesson: (url: string) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      lessons: {},
      startLesson: (url) => {
        if (get().lessons[url]) return;

        set((state) => ({
          lessons: { ...state.lessons, [url]: { startedAt: Date.now() } },
        }));
      },
      completeLesson: (url) => {
        set((state) => ({
          lessons: {
            ...state.lessons,
            [url]: {
              startedAt: state.lessons[url]?.startedAt ?? Date.now(),
              completedAt: Date.now(),
            },
          },
        }));
      },
    }),
    { name: 'pentest-plus:progress-v2' },
  ),
);

export interface CourseStats {
  completedCount: number;
  totalCount: number;
  isComplete: boolean;
  startedAt?: number;
  finishedAt?: number;
}

export function getCourseStats(
  lessons: Record<string, LessonRecord>,
  hrefs: string[],
): CourseStats {
  const completedHrefs = hrefs.filter((url) => lessons[url]?.completedAt);
  const totalCount = hrefs.length;
  const completedCount = completedHrefs.length;
  const isComplete = totalCount > 0 && completedCount === totalCount;

  const startedTimestamps = hrefs
    .map((url) => lessons[url]?.startedAt)
    .filter((v): v is number => typeof v === 'number');
  const completedTimestamps = completedHrefs.map((url) => lessons[url]!.completedAt!);

  return {
    completedCount,
    totalCount,
    isComplete,
    startedAt: startedTimestamps.length ? Math.min(...startedTimestamps) : undefined,
    finishedAt: isComplete && completedTimestamps.length ? Math.max(...completedTimestamps) : undefined,
  };
}

export function getCompletedChapterCount(
  lessons: Record<string, LessonRecord>,
  chapterGroups: string[][],
): { completed: number; total: number } {
  const completed = chapterGroups.filter((hrefs) =>
    hrefs.every((url) => lessons[url]?.completedAt),
  ).length;

  return { completed, total: chapterGroups.length };
}

export function formatDate(ts?: number) {
  if (!ts) return undefined;
  return new Date(ts).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
