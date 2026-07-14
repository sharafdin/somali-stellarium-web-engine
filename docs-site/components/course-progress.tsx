'use client';

import { useProgressStore, getCourseStats } from '@/lib/progress-store';

export function CourseProgress({ hrefs }: { hrefs: string[] }) {
  const lessons = useProgressStore((state) => state.lessons);
  const { completedCount, totalCount } = getCourseStats(lessons, hrefs);

  if (completedCount === 0) return null;

  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="flex w-full max-w-xs flex-col gap-1.5">
      <div className="flex justify-between text-xs text-fd-muted-foreground">
        <span>Your progress</span>
        <span>
          {completedCount} / {totalCount} lessons
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-fd-secondary">
        <div
          className="h-full rounded-full bg-fd-primary transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
