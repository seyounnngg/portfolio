'use client';

import { useEffect, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import type { PublicStatus } from '@/lib/status';

type State = { kind: 'loading' } | { kind: 'ok'; data: PublicStatus } | { kind: 'error' };

const REFRESH_MS = 60_000;

/** "2026-12-10 14:10" in Japan/Korea time (both UTC+9). */
export function formatUpdated(iso: string): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tokyo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date(iso))
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

/** Status card: overall state, three figures, and when the host last wrote them. */
export default function StatusWidget({ dict }: { dict: Dict['status'] }) {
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
  const ok = d !== null && !d.stale;
  const headline =
    state.kind === 'loading' ? dict.loading : state.kind === 'error' ? dict.unavailable : ok ? dict.operational : dict.stale;

  return (
    <section className="status" aria-live="polite" aria-label={dict.title}>
      <div className="status-head">
        <span className={`dot ${ok ? 'dot-ok' : 'dot-off'}`} aria-hidden="true" />
        <span className="status-state">{headline}</span>
        <span className="status-sub">{dict.title}</span>
      </div>
      <dl className="status-grid">
        <div>
          <dt>{dict.availability}</dt>
          <dd className="num">{d?.availability7d != null ? `${d.availability7d.toFixed(2)}%` : dash}</dd>
        </div>
        <div>
          <dt>{dict.services}</dt>
          <dd className="num">{d?.servicesRunning ?? dash}</dd>
        </div>
        <div>
          <dt>{dict.backup}</dt>
          <dd className="num">{d?.lastBackupDate ?? dash}</dd>
        </div>
      </dl>
      <p className="status-foot">
        {dict.updated} <span className="num">{d ? `${formatUpdated(d.generatedAt)} ${dict.tz}` : dash}</span>
      </p>
    </section>
  );
}
