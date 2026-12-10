// Public server status shown on the site.
//
// The host (F1) writes a small JSON file into this app's volume
// (/app/data/public-status.json). This module only reads that file and
// passes on a fixed set of fields, so nothing else the file might
// contain can reach the browser. See docs/status-design.md.

import { readFile } from 'node:fs/promises';

export const STATUS_FILE = process.env.STATUS_FILE ?? '/app/data/public-status.json';

/** Older than this, the data is shown as "not updating". */
export const STALE_AFTER_MS = 15 * 60 * 1000;

const MAX_FILE_BYTES = 4096;

export type PublicStatus = {
  /** When the host wrote the file (ISO 8601, UTC). */
  generatedAt: string;
  /** Share of successful checks of the public sites over the last 7 days, 0–100. */
  availability7d: number | null;
  /** Number of running services (a count only). */
  servicesRunning: number | null;
  /** Date of the last successful off-site backup (YYYY-MM-DD, JST). */
  lastBackupDate: string | null;
  /** True when generatedAt is older than STALE_AFTER_MS. */
  stale: boolean;
};

function num(v: unknown, min: number, max: number): number | null {
  return typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max ? v : null;
}

function isoDate(v: unknown): string | null {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null;
  const d = new Date(`${v}T00:00:00Z`);
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v ? null : v;
}

/**
 * Validate the host file and keep only the public fields.
 * Returns null when the file is not a schema-1 status document.
 */
export function parseStatus(raw: unknown, now: Date = new Date()): PublicStatus | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;
  if (o.schema !== 1 || typeof o.generated_at !== 'string') return null;
  const generated = new Date(o.generated_at);
  if (Number.isNaN(generated.getTime())) return null;

  const availability = num(o.availability_7d, 0, 100);
  const services = num(o.services_running, 0, 1000);

  return {
    generatedAt: generated.toISOString(),
    availability7d: availability === null ? null : Math.floor(availability * 100) / 100,
    servicesRunning: services === null || !Number.isInteger(services) ? null : services,
    lastBackupDate: isoDate(o.last_backup_date),
    stale: now.getTime() - generated.getTime() > STALE_AFTER_MS,
  };
}

/** Read and parse the status file. Any problem yields null (the widget shows "unavailable"). */
export async function readStatus(file: string = STATUS_FILE, now: Date = new Date()): Promise<PublicStatus | null> {
  try {
    const buf = await readFile(/* turbopackIgnore: true */ file);
    if (buf.length > MAX_FILE_BYTES) return null;
    return parseStatus(JSON.parse(buf.toString('utf8')), now);
  } catch {
    return null;
  }
}
