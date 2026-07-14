import Link from 'next/link';
import { flattenTree } from 'fumadocs-core/page-tree';
import { source } from '@/lib/source';
import { CourseProgress } from '@/components/course-progress';
import { StartCourseButton } from '@/components/start-course-button';

const FOUNDATIONS_FOLDER = '01-penetration-testing-foundations';

function getChapters() {
  return source
    .getPages()
    .filter((page) => {
      const parts = page.path.split('/');
      return parts.length === 3 && parts[0] === FOUNDATIONS_FOLDER && parts[2] === 'index.mdx';
    })
    .sort((a, b) => a.path.localeCompare(b.path))
    .map((page) => {
      const folderName = page.path.split('/')[1];
      const objectives = page.data.objectives;

      return {
        number: folderName.slice(0, 2),
        title: page.data.title.split(' — ').pop() ?? page.data.title,
        description: page.data.description ?? '',
        tag: objectives?.length
          ? `Objective${objectives.length > 1 ? 's' : ''} ${objectives.join(', ')}`
          : 'Overview',
        href: page.url,
      };
    });
}

/**
 * Real lesson pages only, in true reading order (respects meta.json, same
 * order Fumadocs uses for its own previous/next navigation) -- overview/index
 * pages (chapter landing pages, the site root, resources index) are excluded
 * since they're navigation, not something a student "continues" into.
 */
function getLessonHrefs() {
  const indexUrls = new Set(
    source
      .getPages()
      .filter((page) => page.path === 'index.mdx' || page.path.endsWith('/index.mdx'))
      .map((page) => page.url),
  );

  return flattenTree(source.pageTree.children)
    .map((item) => item.url)
    .filter((url) => !indexUrls.has(url));
}

export default function HomePage() {
  const chapters = getChapters();
  const totalPages = source.getPages().length;
  const hrefs = getLessonHrefs();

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
        <StartCourseButton hrefs={hrefs} />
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
