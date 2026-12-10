import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAllPosts, parsePost } from '@/lib/posts';

describe('posts', () => {
  it('parses front matter and markdown', () => {
    const p = parsePost('a', '---\ntitle: T: sub\ndate: 2026-12-10\nlang: ja\n---\n# H\n\ntext');
    expect(p).toMatchObject({ slug: 'a', title: 'T: sub', date: '2026-12-10', lang: 'ja', summary: '' });
    expect(p.html).toContain('<h1>H</h1>');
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

  it('loads the real posts', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.map((p) => p.slug)).toContain('self-hosted-paas');
  });
});
