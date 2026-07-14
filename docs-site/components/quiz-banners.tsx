'use client';

import { useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import type { Quiz } from '@/lib/quizzes';

function dismissedKey(id: string) {
  return `quiz-banner-dismissed:${id}`;
}

function subscribeToDismissed(callback: () => void) {
  window.addEventListener('quiz-banner-dismissed', callback);
  return () => window.removeEventListener('quiz-banner-dismissed', callback);
}

function isDismissed(id: string) {
  return localStorage.getItem(dismissedKey(id)) === 'true';
}

function dismiss(id: string) {
  localStorage.setItem(dismissedKey(id), 'true');
  window.dispatchEvent(new Event('quiz-banner-dismissed'));
}

function formatDeadline(endsAt?: string) {
  if (!endsAt) return undefined;
  return new Date(endsAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
}

function QuizBannerRow({ quiz }: { quiz: Quiz }) {
  const dismissed = useSyncExternalStore(
    subscribeToDismissed,
    () => isDismissed(quiz.id),
    () => false,
  );

  if (dismissed) return null;

  const deadline = formatDeadline(quiz.endsAt);

  return (
    <div className="relative flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b bg-fd-secondary px-10 py-2 text-center text-sm">
      <span className="font-medium">{quiz.title}</span>
      {quiz.description && <span className="text-fd-muted-foreground">{quiz.description}</span>}
      {deadline && <span className="text-xs text-fd-muted-foreground">Closes {deadline}</span>}
      <a
        href={quiz.href}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(buttonVariants({ color: 'primary', size: 'sm' }))}
      >
        Take the quiz
      </a>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => dismiss(quiz.id)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export function QuizBanners({ quizzes }: { quizzes: Quiz[] }) {
  if (quizzes.length === 0) return null;

  return (
    <div className="sticky top-0 z-40 flex flex-col">
      {quizzes.map((quiz) => (
        <QuizBannerRow key={quiz.id} quiz={quiz} />
      ))}
    </div>
  );
}
