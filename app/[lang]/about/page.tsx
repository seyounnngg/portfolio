import type { Metadata } from 'next';
import { getAbout, type Entry } from '@/lib/about';
import { type Lang, t } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return { title: t((await params).lang as Lang).aboutTitle };
}

function Entries({ items, empty }: { items: Entry[]; empty: string }) {
  if (items.length === 0) return <p className="muted">{empty}</p>;
  return (
    <ul className="entries">
      {items.map((e) => (
        <li key={e.text}>
          {e.period && <span className="period">{e.period}</span>}
          <span className="entry-body">
            {e.text}
            {e.note && <span className="entry-note">{e.note}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const d = t(lang);
  const a = getAbout(lang);
  return (
    <>
      <h1>{d.aboutTitle}</h1>
      <h2>{d.education}</h2>
      <Entries items={a.education} empty={d.tbd} />
      <h2>{d.career}</h2>
      <Entries items={a.career} empty={d.tbd} />
      <h2>{d.certifications}</h2>
      <Entries items={a.certifications} empty={d.tbd} />
      <h2>{d.languages}</h2>
      <Entries items={a.languages} empty={d.tbd} />
      <h2>{d.skills}</h2>
      <dl className="skills">
        {a.skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd className="tags">{s.items.map((i) => <span key={i}>{i}</span>)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
