'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { isPageComplete, subscribeToProgress } from '@/lib/progress';

export function StartCourseButton({ hrefs }: { hrefs: string[] }) {
  const nextHref = useSyncExternalStore(
    subscribeToProgress,
    () => hrefs.find((href) => !isPageComplete(href)) ?? hrefs[0],
    () => hrefs[0],
  );
  const started = useSyncExternalStore(
    subscribeToProgress,
    () => hrefs.some((href) => isPageComplete(href)),
    () => false,
  );

  return (
    <Link
      href={nextHref ?? '/docs'}
      className={cn(buttonVariants({ color: 'primary' }), 'px-6 py-3 text-base font-semibold')}
    >
      {started ? 'Continue' : 'Start the Course'}
    </Link>
  );
}
