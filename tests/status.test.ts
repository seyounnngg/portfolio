import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseStatus, readStatus } from '@/lib/status';

const now = new Date('2026-12-10T05:10:00Z');
const good = {
  schema: 1,
  generated_at: '2026-12-10T05:05:00Z',
  availability_7d: 99.987,
  services_running: 14,
  last_backup_date: '2026-12-10',
};

describe('parseStatus', () => {
  it('keeps only the public fields', () => {
    const s = parseStatus({ ...good, containers: ['web-1'], host: '192.168.0.1', port: 3000 }, now);
    expect(s).toEqual({
      generatedAt: '2026-12-10T05:05:00.000Z',
      availability7d: 99.98,
      servicesRunning: 14,
      lastBackupDate: '2026-12-10',
      stale: false,
    });
    expect(JSON.stringify(s)).not.toMatch(/web-1|192\.168|3000/);
  });

  it('never rounds availability up to 100', () => {
    expect(parseStatus({ ...good, availability_7d: 99.999 }, now)?.availability7d).toBe(99.99);
  });

  it('rejects other schemas and non-objects', () => {
    expect(parseStatus({ ...good, schema: 2 }, now)).toBeNull();
    expect(parseStatus([], now)).toBeNull();
    expect(parseStatus(null, now)).toBeNull();
    expect(parseStatus('x', now)).toBeNull();
    expect(parseStatus({ ...good, generated_at: 'nope' }, now)).toBeNull();
  });

  it('turns bad values into null instead of passing them on', () => {
    const s = parseStatus(
      { ...good, availability_7d: 120, services_running: 2.5, last_backup_date: '2026-13-40' },
      now,
    );
    expect(s?.availability7d).toBeNull();
    expect(s?.servicesRunning).toBeNull();
    expect(s?.lastBackupDate).toBeNull();
    expect(parseStatus({ ...good, services_running: '14', last_backup_date: '<script>' }, now)).toMatchObject({
      servicesRunning: null,
      lastBackupDate: null,
    });
  });

  it('marks data older than 15 minutes as stale', () => {
    expect(parseStatus({ ...good, generated_at: '2026-12-10T04:54:00Z' }, now)?.stale).toBe(true);
    expect(parseStatus({ ...good, generated_at: '2026-12-10T04:56:00Z' }, now)?.stale).toBe(false);
  });
});

describe('readStatus', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'status-'));

  it('reads a valid file', async () => {
    const f = path.join(dir, 'ok.json');
    writeFileSync(f, JSON.stringify(good));
    expect((await readStatus(f, now))?.servicesRunning).toBe(14);
  });

  it('returns null for missing, broken or oversized files', async () => {
    expect(await readStatus(path.join(dir, 'missing.json'), now)).toBeNull();
    const broken = path.join(dir, 'broken.json');
    writeFileSync(broken, '{"schema":1,');
    expect(await readStatus(broken, now)).toBeNull();
    const big = path.join(dir, 'big.json');
    writeFileSync(big, JSON.stringify({ ...good, pad: 'x'.repeat(5000) }));
    expect(await readStatus(big, now)).toBeNull();
  });
});
