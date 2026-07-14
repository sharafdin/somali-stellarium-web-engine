'use client';

import {
  useProgressStore,
  getCourseStats,
  getCompletedChapterCount,
  formatDate,
} from '@/lib/progress-store';

export function CourseCompleteCard({
  hrefs,
  chapterGroups,
}: {
  hrefs: string[];
  chapterGroups: string[][];
}) {
  const lessons = useProgressStore((state) => state.lessons);
  const stats = getCourseStats(lessons, hrefs);
  const chapters = getCompletedChapterCount(lessons, chapterGroups);

  if (!stats.isComplete) return null;

  const finished = formatDate(stats.finishedAt);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-1 rounded-xl border bg-fd-card p-5 text-center">
      <div className="text-2xl">🎉</div>
      <h3 className="font-semibold">Course Complete!</h3>
      <p className="text-sm text-fd-muted-foreground">
        {stats.completedCount} lessons across {chapters.total} chapters
        {finished ? ` — finished ${finished}` : ''}
      </p>
    </div>
  );
}
