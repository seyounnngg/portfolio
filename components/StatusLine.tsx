'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dict } from '@/lib/i18n';
import type { PublicStatus } from '@/lib/status';

type State = { kind: 'loading' } | { kind: 'ok'; data: PublicStatus } | { kind: 'error' };

const REFRESH_MS = 60_000;

/** One decimal, rounded down so 99.97 never shows as 100.0. */
export function formatAvailability(v: number): string {
  return `${(Math.floor(v * 10) / 10).toFixed(1)}%`;
}

/** "2026-12-10" → "12-10". */
export function formatBackup(date: string): string {
  return date.slice(5);
}

/** Footer line: dot, where it runs, availability (with an explanation) and last backup. */
export default function StatusLine({ dict }: { dict: Dict['status'] }) {
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [tipOpen, setTipOpen] = useState(false);
  const tipRef = useRef<HTMLSpanElement>(null);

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

  // Close the explanation on a tap elsewhere or Escape.
  useEffect(() => {
    if (!tipOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!tipRef.current?.contains(e.target as Node)) setTipOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setTipOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [tipOpen]);

  const d = state.kind === 'ok' && !state.data.stale ? state.data : null;

  return (
    <p className="statusline" aria-live="polite">
      <span className={`dot ${d ? 'dot-ok' : 'dot-off'}`} aria-hidden="true" />
      {!d ? (
        <span>{state.kind === 'loading' ? dict.loading : dict.unavailable}</span>
      ) : (
        <>
          <span>{dict.running}</span>
          {d.availability7d != null && (
            <>
              <span className="sep" aria-hidden="true">·</span>
              <span className={`tip${tipOpen ? ' open' : ''}`} ref={tipRef}>
                <button
                  type="button"
                  className="tip-btn"
                  aria-expanded={tipOpen}
                  aria-describedby="availability-note"
                  onClick={() => setTipOpen((v) => !v)}
                >
                  {dict.availability}
                </button>{' '}
                <span className="num">{formatAvailability(d.availability7d)}</span>
                <span role="tooltip" id="availability-note" className="tip-body">
                  {dict.availabilityNote}
                </span>
              </span>
            </>
          )}
          {d.lastBackupDate && (
            <>
              <span className="sep" aria-hidden="true">·</span>
              <span>
                {dict.backup} <span className="num">{formatBackup(d.lastBackupDate)}</span>
              </span>
            </>
          )}
        </>
      )}
    </p>
  );
}
