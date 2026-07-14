'use client';

import { useSyncExternalStore } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { isPageComplete, setPageComplete, subscribeToProgress } from '@/lib/progress';

export function MarkComplete({ slug }: { slug: string }) {
  const done = useSyncExternalStore(
    subscribeToProgress,
    () => isPageComplete(slug),
    () => false,
  );

  return (
    <button
      type="button"
      onClick={() => setPageComplete(slug, !done)}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors',
        done
          ? 'border-fd-primary/50 bg-fd-primary/10 text-fd-primary'
          : 'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground',
      )}
    >
      <Check className={cn('size-3.5', !done && 'opacity-40')} />
      {done ? 'Completed' : 'Mark as complete'}
    </button>
  );
}
