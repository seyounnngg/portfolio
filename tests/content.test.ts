import { describe, expect, it } from 'vitest';
import { getAbout } from '@/lib/about';
import { LANGS, t } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';
import { getProjects } from '@/lib/projects';
import { otherLangPath } from '@/components/LangSwitch';
import { isActive } from '@/components/NavLinks';
import { formatUpdated } from '@/components/StatusWidget';

function keys(o: object, prefix = ''): string[] {
  return Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

describe('content', () => {
  it('ja and ko dictionaries have the same keys and no empty labels', () => {
    expect(keys(t('ko')).sort()).toEqual(keys(t('ja')).sort());
    for (const lang of LANGS) {
      for (const [k, v] of Object.entries(t(lang).status)) expect(v, `${lang}.status.${k}`).not.toBe('');
    }
  });

  it('every project has problem, actions and results in both languages', () => {
    const ids = (l: 'ja' | 'ko') => getProjects(l).map((p) => p.id);
    expect(ids('ko')).toEqual(ids('ja'));
    for (const lang of LANGS) {
      for (const p of getProjects(lang)) {
        expect(p.problem.length, p.id).toBeGreaterThan(0);
        expect(p.did.length, p.id).toBeGreaterThan(0);
        expect(p.result.length, p.id).toBeGreaterThan(0);
        expect(p.result.join(' '), `${p.id} results need numbers`).toMatch(/\d/);
      }
    }
  });

  it('public text contains no private addresses, ports or container names', () => {
    const text = JSON.stringify(LANGS.map((l) => [getProjects(l), getAbout(l), t(l)])) +
      getAllPosts().map((p) => p.html).join('\n');
    const bad = [/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g, /[a-z\d]:\d{2,5}\b/g, /web-\d{6,}|handong|npm-app|vol-[a-z]/g];
    // 172.17.0.1 is Docker's default bridge gateway (same on every host), used in the blog on purpose.
    const hits = bad.flatMap((re) => text.match(re) ?? []).filter((h) => h !== '172.17.0.1');
    expect(hits).toEqual([]);
  });
});

describe('otherLangPath', () => {
  it('swaps the language prefix and keeps the rest', () => {
    expect(otherLangPath('/ja', 'ko')).toBe('/ko');
    expect(otherLangPath('/ja/blog/self-hosted-paas', 'ko')).toBe('/ko/blog/self-hosted-paas');
    expect(otherLangPath('/ko/projects', 'ja')).toBe('/ja/projects');
  });
});

describe('isActive', () => {
  it('marks home only on itself and sections on their sub-pages', () => {
    expect(isActive('/ja', '/ja', '/ja')).toBe(true);
    expect(isActive('/ja/blog', '/ja', '/ja')).toBe(false);
    expect(isActive('/ja/blog/self-hosted-paas', '/ja/blog', '/ja')).toBe(true);
    expect(isActive('/ja/blogx', '/ja/blog', '/ja')).toBe(false);
  });
});

describe('development note', () => {
  it('says how AI was used, in both languages and at the end of the post', () => {
    for (const lang of LANGS) expect(t(lang).devNote).toContain('Claude Code');
    const post = getAllPosts().find((p) => p.slug === 'self-hosted-paas');
    expect(post?.html).toContain('Claude Code');
  });
});

describe('formatUpdated', () => {
  it('shows UTC+9 time as YYYY-MM-DD HH:mm', () => {
    expect(formatUpdated('2026-12-10T05:10:00Z')).toBe('2026-12-10 14:10');
    expect(formatUpdated('2026-12-10T15:05:00Z')).toBe('2026-12-11 00:05');
  });
});
