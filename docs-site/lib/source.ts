import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { flattenTree } from 'fumadocs-core/page-tree';
import { docsContentRoute, docsImageRoute, docsRoute } from './shared';

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export function getPageImage(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `${docsImageRoute}/${segments.join('/')}`,
  };
}

export function getPageMarkdownUrl(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'content.md'];

  return {
    segments,
    url: `${docsContentRoute}/${segments.join('/')}`,
  };
}

export async function getLLMText(page: (typeof source)['$inferPage']) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title} (${page.url})

${processed}`;
}

/**
 * Real lesson pages only, in true reading order (respects meta.json, same
 * order Fumadocs uses for its own previous/next navigation) -- overview/index
 * pages (chapter landing pages, the site root, resources index) are excluded
 * since they're navigation, not something a student "completes".
 */
export function getOrderedLessonHrefs() {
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

const FOUNDATIONS_FOLDER = '01-penetration-testing-foundations';

/** Lesson URLs grouped by chapter, for a "X of Y chapters finished" stat. */
export function getChapterLessonGroups() {
  const chapterFolders = new Set(
    source
      .getPages()
      .filter((page) => {
        const parts = page.path.split('/');
        return parts.length === 3 && parts[0] === FOUNDATIONS_FOLDER && parts[2] === 'index.mdx';
      })
      .map((page) => page.path.split('/')[1]),
  );

  const groups = new Map<string, string[]>();

  for (const page of source.getPages()) {
    const parts = page.path.split('/');
    if (parts.length < 3 || parts[0] !== FOUNDATIONS_FOLDER || !chapterFolders.has(parts[1])) continue;
    if (parts[parts.length - 1] === 'index.mdx') continue;

    const list = groups.get(parts[1]) ?? [];
    list.push(page.url);
    groups.set(parts[1], list);
  }

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, hrefs]) => hrefs);
}
