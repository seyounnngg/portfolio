import Link from 'next/link';
import StatusWidget from '@/components/StatusWidget';
import { GITHUB_URL, type Lang, t } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const d = t(lang);
  return (
    <>
      <section className="hero">
        <h1>{d.name}</h1>
        <p className="name-sub">{d.nameSub}</p>
        <p className="tagline">{d.tagline}</p>
        <p>{d.intro}</p>
        <p className="actions">
          <Link className="btn" href={`/${lang}/projects`}>
            {d.seeProjects}
          </Link>
          <a className="btn btn-ghost" href={GITHUB_URL}>
            {d.github}
          </a>
        </p>
      </section>
      <StatusWidget lang={lang} dict={d.status} />
    </>
  );
}
