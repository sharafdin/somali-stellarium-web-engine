# Adding Lessons to the Study Guide

This file explains how to add new lessons and chapters to `docs-site` so they show up correctly everywhere: the sidebar, the homepage chapter grid, the Objectives Index, and the progress tracker.

## Adding a lesson to an existing chapter

1. **Create the `.mdx` file** under the chapter's folder in `content/docs/`, following the existing numbering (e.g. `content/docs/01-penetration-testing-foundations/03-frameworks/10-octave.mdx`).

2. **Add frontmatter**:

   ```yaml
   ---
   title: OCTAVE
   description: One-sentence summary shown in Cards and search results.
   objectives: ["1.3"] # optional, see below
   ---
   ```

3. **Register it in the chapter's `meta.json`**, in the `pages` array, in the order you want it to appear in the sidebar:

   ```json
   {
     "title": "3. Frameworks",
     "pages": ["index", "01-frameworks-overview", "...", "10-octave"]
   }
   ```

   If you skip this step, the page still exists and is reachable by direct URL (and it'll still count toward the homepage progress total), but it won't show up in the sidebar or the chapter's Cards grid — easy to miss, so don't forget it.

4. **Add a `Card` for it** in the chapter's `index.mdx`, inside the existing `<Cards>` block, so it's discoverable from the chapter overview page too.

That's it. The homepage progress total, the "Mark as complete" button, and the previous/next page footer all pick up the new page automatically — nothing else to wire up.

## Adding a whole new chapter

1. Create the folder: `content/docs/01-penetration-testing-foundations/04-my-chapter/`.
2. Add a `meta.json` (title + `pages` array) and an `index.mdx` (frontmatter `title`/`description`, plus a `<Cards>` grid linking to its lessons — copy the pattern from an existing chapter's `index.mdx`).
3. Add the new folder name to `01-penetration-testing-foundations/meta.json`'s `pages` array.

The homepage's "Course Content" grid is generated from the content tree (`app/(home)/page.tsx`), so a new chapter appears there automatically — no code changes needed.

## The `objectives` frontmatter field

Tags a page with the PT0-003 exam objective number(s) it covers, e.g. `objectives: ["1.1", "1.2"]`. This feeds the [Objectives Index](/docs/objectives) page automatically.

Only add it when the lesson's own text explicitly cites an objective number (e.g. "Objective 1.1 expects you to..."). Don't guess or infer objective mappings — leave it off intro/overview lessons that don't map to one specific objective.

## MDX components available in lessons

Registered in `components/mdx.tsx`, on top of the Fumadocs defaults:

| Component | Use it for |
|---|---|
| `<Callout title="..." type="info\|warn\|success">` | A warning, exam tip, or definitional call-out already present in the prose — wrap the key sentence, don't invent new text. |
| `<Cards>` / `<Card title description href>` | A navigation grid (lesson lists, further-reading links). |
| `<Tabs items={[...]}>` / `<Tab value="...">` | Content that walks through several parallel options of the same category (e.g. GDPR / GLBA / HIPAA, or NDA / MSA / SOW). |
| `<Steps>` / `<Step>` | A sequential or lifecycle flow (e.g. the 7 PTES phases, a document-signing order). Converts well from an ASCII arrow diagram. |
| `<Button>` | A styled link, rarely needed — `Card` usually reads better for a single external reference. |

When migrating existing markdown content, don't change the wording — only restructure it with these components where the content is genuinely parallel/sequential. See any existing lesson under `content/docs/01-penetration-testing-foundations/` for the established pattern.

## Before pushing

```bash
npm run lint
npm run build
```

Both must pass clean. If you want to eyeball the result, `npm run dev` and check the page in a browser — the build alone won't catch things like a Tabs block that's missing content or a broken internal link.
