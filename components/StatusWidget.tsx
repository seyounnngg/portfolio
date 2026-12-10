'use client';

import { useEffect, useState } from 'react';
import type { Dict, Lang } from '@/lib/i18n';
import type { PublicStatus } from '@/lib/status';

type State = { kind: 'loading' } | { kind: 'ok'; data: PublicStatus } | { kind: 'error' };

const REFRESH_MS = 60_000;

function formatTime(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'ko-KR', {
    timeZone: 'Asia/Tokyo',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(iso));
}

/** A small terminal-style panel with the public server figures. */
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
  const live = d ? (d.stale ? 'stale' : 'online') : state.kind === 'loading' ? '…' : 'offline';

  return (
    <section className="term" aria-live="polite" aria-label={dict.title}>
      <div className="term-bar">
        <span className="term-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term-title">status — {dict.subtitle}</span>
        <span className={`term-live ${live === 'online' ? 'is-ok' : 'is-off'}`}>● {live}</span>
      </div>
      <div className="term-body">
        <p className="term-cmd">
          <span className="term-prompt" aria-hidden="true">$</span> status --public
        </p>
        <p className="term-note"># {dict.title}</p>
        <dl className="term-grid">
          <div>
            <dt>{dict.availability}</dt>
            <dd>{d?.availability7d != null ? `${d.availability7d.toFixed(2)}%` : dash}</dd>
          </div>
          <div>
            <dt>{dict.services}</dt>
            <dd>{d?.servicesRunning != null ? `${d.servicesRunning}` : dash}</dd>
          </div>
          <div>
            <dt>{dict.backup}</dt>
            <dd>{d?.lastBackupDate ?? dash}</dd>
          </div>
        </dl>
        <p className="term-foot">
          {state.kind === 'loading' && dict.loading}
          {state.kind === 'error' && dict.unavailable}
          {d && (d.stale ? dict.stale : `${dict.updated} ${formatTime(d.generatedAt, lang)} JST`)}
          <span className="term-cursor" aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
