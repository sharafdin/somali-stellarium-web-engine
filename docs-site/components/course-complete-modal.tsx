'use client';

import { useEffect } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import Link from 'next/link';
import { X } from 'lucide-react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { formatDate, type CourseStats } from '@/lib/progress-store';
import { fireCourseConfetti } from '@/lib/confetti';

export function CourseCompleteModal({
  open,
  onOpenChange,
  stats,
  chapters,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  stats: CourseStats;
  chapters: { completed: number; total: number };
}) {
  useEffect(() => {
    if (open) fireCourseConfetti();
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-fd-overlay" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-fd-popover p-6 text-center text-fd-popover-foreground shadow-lg">
          <Dialog.Close
            className="absolute right-3 top-3 rounded-md p-1 text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground"
            aria-label="Close"
          >
            <X className="size-4" />
          </Dialog.Close>

          <div className="text-4xl">🎉</div>
          <Dialog.Title className="mt-2 text-lg font-semibold">Course Complete!</Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-fd-muted-foreground">
            You finished every lesson in the CompTIA PenTest+ study guide.
          </Dialog.Description>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-left text-sm">
            <div className="rounded-lg border p-3">
              <dt className="text-xs text-fd-muted-foreground">Lessons</dt>
              <dd className="font-semibold">
                {stats.completedCount} / {stats.totalCount}
              </dd>
            </div>
            <div className="rounded-lg border p-3">
              <dt className="text-xs text-fd-muted-foreground">Chapters</dt>
              <dd className="font-semibold">
                {chapters.completed} / {chapters.total}
              </dd>
            </div>
            {formatDate(stats.startedAt) && (
              <div className="rounded-lg border p-3">
                <dt className="text-xs text-fd-muted-foreground">Started</dt>
                <dd className="font-semibold">{formatDate(stats.startedAt)}</dd>
              </div>
            )}
            {formatDate(stats.finishedAt) && (
              <div className="rounded-lg border p-3">
                <dt className="text-xs text-fd-muted-foreground">Finished</dt>
                <dd className="font-semibold">{formatDate(stats.finishedAt)}</dd>
              </div>
            )}
          </dl>

          <Link
            href="/"
            className={cn(buttonVariants({ color: 'primary' }), 'mt-5 w-full py-2.5 font-semibold')}
          >
            Back to Home
          </Link>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
