import type { Metadata } from 'next';
import { type Lang, t } from '@/lib/i18n';
import { getProjects } from '@/lib/projects';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return { title: t((await params).lang as Lang).projectsTitle };
}

export default async function Projects({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const d = t(lang);
  const steps = [
    [d.problem, 'problem'],
    [d.did, 'did'],
    [d.result, 'result'],
  ] as const;
  return (
    <>
      <h1>{d.projectsTitle}</h1>
      <aside className="note" aria-labelledby="dev-note">
        <h2 id="dev-note">{d.devNoteTitle}</h2>
        <p>{d.devNote}</p>
      </aside>
      {getProjects(lang).map((p) => (
        <article key={p.id} id={p.id} className="card">
          <h2>{p.title}</h2>
          <p className="summary">{p.summary}</p>
          <dl className="flow">
            {steps.map(([label, key]) => (
              <div key={key} className={`flow-row flow-${key}`}>
                <dt>{label}</dt>
                <dd>
                  <ul>{p[key].map((x) => <li key={x}>{x}</li>)}</ul>
                </dd>
              </div>
            ))}
          </dl>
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
