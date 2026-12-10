import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAllPosts, getPost, getPublishedPosts, parsePost } from '@/lib/posts';

describe('posts', () => {
  it('parses front matter and markdown', () => {
    const p = parsePost('a', '---\ntitle: T: sub\ndate: 2026-12-10\nlang: ja\n---\n# H\n\ntext');
    expect(p).toMatchObject({ slug: 'a', title: 'T: sub', date: '2026-12-10', lang: 'ja', summary: '', draft: false });
    expect(p.html).toContain('<h1>H</h1>');
  });

  it('drops HTML comments so author notes never reach the page', () => {
    const p = parsePost('a', '---\ntitle: T\ndate: 2026-12-10\nlang: ja\n---\nkeep<!-- hidden note -->\n\n<!--\nhidden block\n-->\nend');
    expect(p.html).not.toContain('hidden');
    expect(p.html).toContain('keep');
    expect(p.html).toContain('end');
  });

  it('rejects posts without required fields', () => {
    expect(() => parsePost('a', 'no front matter')).toThrow();
    expect(() => parsePost('a', '---\ntitle: T\nlang: ja\n---\nx')).toThrow(/date/);
    expect(() => parsePost('a', '---\ntitle: T\ndate: 10/12\nlang: ja\n---\nx')).toThrow(/YYYY/);
  });

  it('sorts newest first', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'posts-'));
    writeFileSync(path.join(dir, 'old.md'), '---\ntitle: Old\ndate: 2026-01-01\nlang: ja\n---\nx');
    writeFileSync(path.join(dir, 'new.md'), '---\ntitle: New\ndate: 2026-12-01\nlang: ja\n---\nx');
    expect(getAllPosts(dir).map((p) => p.slug)).toEqual(['new', 'old']);
  });

  it('leaves drafts out of the site', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'posts-'));
    writeFileSync(path.join(dir, 'pub.md'), '---\ntitle: P\ndate: 2026-01-01\nlang: ja\ndraft: false\n---\nx');
    writeFileSync(path.join(dir, 'wip.md'), '---\ntitle: W\ndate: 2026-12-01\nlang: ja\ndraft: true\n---\nx');
    expect(getAllPosts(dir).map((p) => p.slug)).toEqual(['wip', 'pub']);
    expect(getPublishedPosts(dir).map((p) => p.slug)).toEqual(['pub']);
    expect(getPost('wip', dir)).toBeUndefined();
    expect(getPublishedPosts(dir, true).map((p) => p.slug)).toEqual(['wip', 'pub']);
    expect(getPost('wip', dir, true)?.title).toBe('W');
    expect(getPost('pub', dir)?.title).toBe('P');
    expect(() => parsePost('a', '---\ntitle: T\ndate: 2026-01-01\nlang: ja\ndraft: yes\n---\nx')).toThrow(/draft/);
  });

  it('loads the real posts; the first post stays a draft until reviewed', () => {
    const first = getAllPosts().find((p) => p.slug === 'self-hosted-paas');
    expect(first?.draft).toBe(true);
    expect(getPublishedPosts().map((p) => p.slug)).not.toContain('self-hosted-paas');
  });
});
