'use client';

import Link from 'next/link';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { useProgressStore, getCourseStats } from '@/lib/progress-store';

export function StartCourseButton({ hrefs }: { hrefs: string[] }) {
  const lessons = useProgressStore((state) => state.lessons);
  const { completedCount, isComplete } = getCourseStats(lessons, hrefs);

  const nextHref = isComplete
    ? hrefs[0]
    : (hrefs.find((href) => !lessons[href]?.completedAt) ?? hrefs[0]);

  const label = isComplete ? 'Review the Course' : completedCount > 0 ? 'Continue' : 'Start the Course';

  return (
    <Link
      href={nextHref ?? '/docs'}
      className={cn(buttonVariants({ color: 'primary' }), 'px-6 py-3 text-base font-semibold')}
    >
      {label}
    </Link>
  );
}
