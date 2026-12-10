import type { Metadata } from 'next';
import Link from 'next/link';
import { type Lang, t } from '@/lib/i18n';
import { getPublishedPosts } from '@/lib/posts';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return { title: t((await params).lang as Lang).blogTitle };
}

export default async function Blog({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const d = t(lang);
  const posts = getPublishedPosts();
  return (
    <>
      <h1>{d.blogTitle}</h1>
      {posts.length === 0 && <p>{d.noPosts}</p>}
      <ul className="posts">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/${lang}/blog/${p.slug}`}>{p.title}</Link>
            <p className="meta">
              <time className="mono" dateTime={p.date}>{p.date}</time>
              {p.lang !== lang && d.postLangNote && <span className="badge">{d.postLangNote}</span>}
              {p.draft && <span className="badge">{d.draft}</span>}
            </p>
            {p.summary && <p className="muted">{p.summary}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
