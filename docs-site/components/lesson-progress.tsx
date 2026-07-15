'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { useProgressStore, getCourseStats, getCompletedChapterCount } from '@/lib/progress-store';
import { fireLessonConfetti } from '@/lib/confetti';
import { CourseCompleteModal } from './course-complete-modal';

const REDIRECT_SECONDS = 3;

export function LessonProgress({
  slug,
  nextHref,
  lessonHrefs,
  chapterGroups,
}: {
  slug: string;
  nextHref?: string;
  lessonHrefs: string[];
  chapterGroups: string[][];
}) {
  const router = useRouter();
  const startLesson = useProgressStore((state) => state.startLesson);
  const completeLesson = useProgressStore((state) => state.completeLesson);
  const lessons = useProgressStore((state) => state.lessons);
  const done = Boolean(lessons[slug]?.completedAt);

  const [countdown, setCountdown] = useState<number | null>(null);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  useEffect(() => {
    startLesson(slug);
  }, [slug, startLesson]);

  useEffect(() => {
    if (countdown === null || !nextHref) return;

    if (countdown <= 0) {
      router.push(nextHref);
      return;
    }

    const timer = setTimeout(() => setCountdown((c) => (c ?? 1) - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, nextHref, router]);

  function handleClick() {
    if (done) {
      if (nextHref) router.push(nextHref);
      return;
    }

    completeLesson(slug);

    const stats = getCourseStats(useProgressStore.getState().lessons, lessonHrefs);
    if (stats.isComplete) {
      setShowCompleteModal(true);
      return;
    }

    fireLessonConfetti();
    if (nextHref) setCountdown(REDIRECT_SECONDS);
  }

  if (countdown !== null) {
    return (
      <div className="not-prose mt-10 flex flex-col items-center gap-3 rounded-xl border bg-fd-card p-6 text-center">
        <div className="flex items-center gap-2 font-semibold text-fd-primary">
          <span className="text-lg">🎊</span>
          Nice work! Next lesson in {countdown}...
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => nextHref && router.push(nextHref)}
            className={cn(buttonVariants({ color: 'primary' }), 'px-6 py-2.5 font-semibold')}
          >
            Continue now
          </button>
          <button
            type="button"
            onClick={() => setCountdown(null)}
            className={cn(buttonVariants({ color: 'outline' }), 'px-4 py-2.5')}
          >
            Stay here
          </button>
        </div>
      </div>
    );
  }

  const stats = getCourseStats(lessons, lessonHrefs);
  const chapters = getCompletedChapterCount(lessons, chapterGroups);

  return (
    <>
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

      <CourseCompleteModal
        open={showCompleteModal}
        onOpenChange={setShowCompleteModal}
        stats={stats}
        chapters={chapters}
      />
    </>
  );
}
