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
      <section className="intro">
        <h1>{d.name}</h1>
        <p className="intro-sub">
          {d.nameSub} · {d.tagline}
        </p>
        <p className="intro-text">{d.intro}</p>
      </section>

      <StatusWidget dict={d.status} />

      <section aria-labelledby="featured">
        <h2 id="featured" className="label">{d.featured}</h2>
        <ul className="rows">
          {getProjects(lang).map((p) => (
            <li key={p.id}>
              <Link href={`/${lang}/projects#${p.id}`} className="row">
                <span className="row-title">{p.title}</span>
                <span className="row-text">{p.summary}</span>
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
          <h2 id="latest" className="label">{d.latestPosts}</h2>
          <ul className="rows">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/${lang}/blog/${p.slug}`} className="row row-dated">
                  <time className="num" dateTime={p.date}>{p.date}</time>
                  <span className="row-title">{p.title}</span>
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
