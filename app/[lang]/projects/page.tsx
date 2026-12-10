import type { Metadata } from 'next';
import { type Lang, t } from '@/lib/i18n';
import { getProjects } from '@/lib/projects';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return { title: t((await params).lang as Lang).projectsTitle };
}

export default async function Projects({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const d = t(lang);
  return (
    <>
      <h1>{d.projectsTitle}</h1>
      {getProjects(lang).map((p) => (
        <article key={p.id} id={p.id} className="card">
          <h2>{p.title}</h2>
          <p className="summary">{p.summary}</p>
          <h3>{d.problem}</h3>
          <ul>{p.problem.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3>{d.did}</h3>
          <ul>{p.did.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3>{d.result}</h3>
          <ul className="result">{p.result.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="tags" aria-label={d.stack}>
            {p.stack.map((s) => <span key={s}>{s}</span>)}
          </p>
          <p className="links">
            {p.siteUrl && <a href={p.siteUrl}>{d.site} ↗</a>}
            {p.repoUrl ? <a href={p.repoUrl}>{d.repo} ↗</a> : <span className="muted">{d.repoPrivate}</span>}
          </p>
        </article>
      ))}
    </>
  );
}
