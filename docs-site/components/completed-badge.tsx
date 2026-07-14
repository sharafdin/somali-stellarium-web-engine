'use client';

import { Check } from 'lucide-react';
import { useProgressStore } from '@/lib/progress-store';

export function CompletedBadge({ slug }: { slug: string }) {
  const done = useProgressStore((state) => Boolean(state.lessons[slug]?.completedAt));

  if (!done) return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-fd-primary/50 bg-fd-primary/10 px-2.5 py-1.5 text-xs font-medium text-fd-primary">
      <Check className="size-3.5" />
      Completed
    </span>
  );
}
