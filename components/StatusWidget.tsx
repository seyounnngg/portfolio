'use client';

import { useEffect, useState } from 'react';
import type { Dict, Lang } from '@/lib/i18n';
import type { PublicStatus } from '@/lib/status';

type State = { kind: 'loading' } | { kind: 'ok'; data: PublicStatus } | { kind: 'error' };

const REFRESH_MS = 60_000;

function formatTime(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'ko-KR', {
    timeZone: 'Asia/Tokyo',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

export default function StatusWidget({ lang, dict }: { lang: Lang; dict: Dict['status'] }) {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch('/api/status', { cache: 'no-store' });
        const body = res.ok ? ((await res.json()) as PublicStatus | null) : null;
        if (alive) setState(body ? { kind: 'ok', data: body } : { kind: 'error' });
      } catch {
        if (alive) setState({ kind: 'error' });
      }
    };
    load();
    const id = setInterval(load, REFRESH_MS);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const dash = '—';
  const d = state.kind === 'ok' ? state.data : null;

  return (
    <section className="status" aria-live="polite">
      <div className="status-head">
        <span className={`dot ${d && !d.stale ? 'dot-ok' : 'dot-off'}`} aria-hidden="true" />
        <div>
          <p className="status-title">{dict.title}</p>
          <p className="status-sub">{dict.subtitle}</p>
        </div>
      </div>
      <dl className="status-grid">
        <div>
          <dt>{dict.availability}</dt>
          <dd>{d?.availability7d != null ? `${d.availability7d.toFixed(2)}%` : dash}</dd>
        </div>
        <div>
          <dt>{dict.services}</dt>
          <dd>{d?.servicesRunning != null ? `${d.servicesRunning}${dict.servicesUnit}` : dash}</dd>
        </div>
        <div>
          <dt>{dict.backup}</dt>
          <dd>{d?.lastBackupDate ?? dash}</dd>
        </div>
      </dl>
      <p className="status-foot">
        {state.kind === 'loading' && dict.loading}
        {state.kind === 'error' && dict.unavailable}
        {d && (d.stale ? dict.stale : `${dict.updated} ${formatTime(d.generatedAt, lang)} JST`)}
      </p>
    </section>
  );
}
