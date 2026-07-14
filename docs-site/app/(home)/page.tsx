import Link from 'next/link';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { source } from '@/lib/source';
import { CourseProgress } from '@/components/course-progress';

const chapters = [
  {
    number: '01',
    title: 'Introduction',
    description: 'Certification overview, how to build a study plan, and the penetration testing lifecycle.',
    tag: 'Exam overview',
    href: '/docs/01-penetration-testing-foundations/01-introduction',
  },
  {
    number: '02',
    title: 'Pre-Engagement Activities',
    description: 'Scope, compliance, agreements, legal and ethical considerations, and rules of engagement.',
    tag: 'Objectives 1.1, 1.2',
    href: '/docs/01-penetration-testing-foundations/02-pre-engagement-activities',
  },
  {
    number: '03',
    title: 'Frameworks',
    description: 'Industry frameworks for methodology, threat modeling, and risk scoring.',
    tag: 'Objective 1.3',
    href: '/docs/01-penetration-testing-foundations/03-frameworks',
  },
];

export default function HomePage() {
  const totalPages = source.getPages().length;

  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-col items-center gap-6 px-4 pt-16 pb-12 text-center md:pt-24 md:pb-16">
        <span className="rounded-full border border-fd-border bg-fd-secondary px-3 py-1 text-xs font-medium text-fd-muted-foreground">
          CompTIA PenTest+ PT0-003
        </span>
        <h1 className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
          A Study Guide for the CompTIA PenTest+ Certification
        </h1>
        <p className="max-w-xl text-fd-muted-foreground md:text-lg">
          Structured, exam-focused lessons that combine clear explanations, practical examples, and
          key points for review — covering engagement management, reconnaissance, vulnerability
          discovery, exploitation, and post-exploitation.
        </p>
        <Link
          href="/docs/01-penetration-testing-foundations/01-introduction/01-what-is-pentest-plus"
          className={cn(buttonVariants({ color: 'primary' }), 'px-6 py-3 text-base font-semibold')}
        >
          Start the Course
        </Link>
        <CourseProgress total={totalPages} />
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pb-20">
        <h2 className="mb-6 text-center text-sm font-semibold uppercase tracking-wide text-fd-muted-foreground">
          Course Content
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter) => (
            <Link
              key={chapter.href}
              href={chapter.href}
              className="group flex flex-col gap-2 rounded-xl border bg-fd-card p-5 text-fd-card-foreground transition-colors hover:bg-fd-accent/80"
            >
              <span className="text-xs font-medium text-fd-muted-foreground">
                Chapter {chapter.number}
              </span>
              <h3 className="font-semibold group-hover:underline">{chapter.title}</h3>
              <p className="text-sm text-fd-muted-foreground">{chapter.description}</p>
              <span className="mt-auto inline-block w-fit rounded-full border border-fd-border bg-fd-secondary px-2.5 py-0.5 text-xs font-medium text-fd-muted-foreground">
                {chapter.tag}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
