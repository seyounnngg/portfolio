import Link from 'next/link';
import StatusWidget from '@/components/StatusWidget';
import { type Lang, t } from '@/lib/i18n';
import { getPublishedPosts } from '@/lib/posts';
import { getProjects } from '@/lib/projects';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const d = t(lang);
  const posts = getPublishedPosts().slice(0, 3);
  return (
    <>
      <h1 className="sr-only">{d.name}</h1>
      <p className="lead">{d.intro}</p>

      <StatusWidget lang={lang} dict={d.status} />

      <section aria-labelledby="featured">
        <h2 id="featured" className="section-title">{d.featured}</h2>
        <ul className="mini-list">
          {getProjects(lang).map((p) => (
            <li key={p.id}>
              <Link href={`/${lang}/projects#${p.id}`} className="mini">
                <span className="mini-title">{p.title}</span>
                <span className="mini-text">{p.summary}</span>
                <span className="tags">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="more">
          <Link href={`/${lang}/projects`}>{d.allProjects} →</Link>
        </p>
      </section>

      {posts.length > 0 && (
        <section aria-labelledby="latest">
          <h2 id="latest" className="section-title">{d.latestPosts}</h2>
          <ul className="mini-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/${lang}/blog/${p.slug}`} className="mini">
                  <time className="mono muted" dateTime={p.date}>{p.date}</time>
                  <span className="mini-title">{p.title}</span>
                  {p.summary && <span className="mini-text">{p.summary}</span>}
                </Link>
              </li>
            ))}
          </ul>
          <p className="more">
            <Link href={`/${lang}/blog`}>{d.allPosts} →</Link>
          </p>
        </section>
      )}
    </>
  );
}
