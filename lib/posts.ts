// Blog posts are Markdown files in content/blog/<slug>.md with a small
// front matter block:
//
//   ---
//   title: 自宅ミニPCでPaaSを運用した話
//   date: 2026-12-10
//   lang: ja
//   summary: 一行の説明
//   draft: true      (optional: not built or listed)
//   ---
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

export const POSTS_DIR = path.join(/* turbopackIgnore: true */ process.cwd(), 'content', 'blog');

export type PostMeta = { slug: string; title: string; date: string; lang: string; summary: string; draft: boolean };
export type Post = PostMeta & { html: string };

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parsePost(slug: string, source: string): Post {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replace(/\r\n/g, '\n'));
  if (!m) throw new Error(`${slug}: missing front matter`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const key of ['title', 'date', 'lang']) {
    if (!meta[key]) throw new Error(`${slug}: front matter needs "${key}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${slug}: date must be YYYY-MM-DD`);
  if (meta.draft !== undefined && meta.draft !== 'true' && meta.draft !== 'false') {
    throw new Error(`${slug}: draft must be true or false`);
  }
  return {
    slug,
    title: meta.title,
    date: meta.date,
    lang: meta.lang,
    summary: meta.summary ?? '',
    draft: meta.draft === 'true',
    // HTML comments are notes for the author; drop them so they never reach the page source.
    html: marked.parse(m[2].replace(/<!--[\s\S]*?-->/g, ''), { async: false }),
  };
}

/** All posts including drafts, newest first. */
export function getAllPosts(dir: string = POSTS_DIR): Post[] {
  return readdirSync(/* turbopackIgnore: true */ dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const slug = f.slice(0, -3);
      if (!SLUG_RE.test(slug)) throw new Error(`invalid post file name: ${f}`);
      return parsePost(slug, readFileSync(/* turbopackIgnore: true */ path.join(dir, f), 'utf8'));
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

/** Drafts are shown only by the local dev server (`npm run dev`), never in a production build. */
export function showDrafts(): boolean {
  return process.env.NODE_ENV === 'development';
}

/** Posts that are built and listed on the site (drafts left out outside `npm run dev`). */
export function getPublishedPosts(dir: string = POSTS_DIR, includeDrafts: boolean = showDrafts()): Post[] {
  return getAllPosts(dir).filter((p) => includeDrafts || !p.draft);
}

/** A published post, or undefined (drafts only in `npm run dev`). */
export function getPost(slug: string, dir: string = POSTS_DIR, includeDrafts: boolean = showDrafts()): Post | undefined {
  return getPublishedPosts(dir, includeDrafts).find((p) => p.slug === slug);
}
