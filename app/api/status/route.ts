import { readStatus } from '@/lib/status';

export const dynamic = 'force-dynamic';

export async function GET() {
  const status = await readStatus();
  return Response.json(status, {
    status: status ? 200 : 503,
    headers: { 'Cache-Control': 'public, max-age=30' },
  });
}
