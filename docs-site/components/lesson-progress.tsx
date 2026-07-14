'use client';

import { useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { isPageComplete, setPageComplete, subscribeToProgress } from '@/lib/progress';

export function LessonProgress({ slug, nextHref }: { slug: string; nextHref?: string }) {
  const router = useRouter();
  const done = useSyncExternalStore(
    subscribeToProgress,
    () => isPageComplete(slug),
    () => false,
  );

  function handleClick() {
    if (!done) setPageComplete(slug, true);
    if (nextHref) router.push(nextHref);
  }

  return (
    <div className="not-prose mt-10 flex flex-col items-center gap-3 rounded-xl border bg-fd-card p-6 text-center">
      {done ? (
        <div className="flex items-center gap-2 font-semibold text-fd-primary">
          <Check className="size-5" />
          Lesson Completed
        </div>
      ) : (
        <>
          <h3 className="font-semibold">Complete Lesson</h3>
          <p className="text-sm text-fd-muted-foreground">
            Mark this lesson as complete to track your progress.
          </p>
        </>
      )}
      {(!done || nextHref) && (
        <button
          type="button"
          onClick={handleClick}
          className={cn(buttonVariants({ color: 'primary' }), 'w-full max-w-xs px-6 py-2.5 font-semibold')}
        >
          {done ? 'Continue' : nextHref ? 'Complete & Continue' : 'Complete Lesson'}
        </button>
      )}
    </div>
  );
}
