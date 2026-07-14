'use client';

import { useSyncExternalStore } from 'react';
import { completedCount, subscribeToProgress } from '@/lib/progress';

export function CourseProgress({ total }: { total: number }) {
  const done = useSyncExternalStore(subscribeToProgress, completedCount, () => 0);

  if (done === 0) return null;

  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="flex w-full max-w-xs flex-col gap-1.5">
      <div className="flex justify-between text-xs text-fd-muted-foreground">
        <span>Your progress</span>
        <span>
          {done} / {total} pages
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
