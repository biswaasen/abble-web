import { cookies } from 'next/headers';
import { SITE } from '@/lib/site';

const NAME = 'free';
const failed = () => Response.json({ error: 'failed' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });

async function ask(request, path, body) {
  const jar = await cookies();
  try {
    const response = await fetch(SITE.api + path, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-free': process.env.FREE_SECRET ?? '' },
      body: JSON.stringify({ ...body, token: jar.get(NAME)?.value, ip: request.headers.get('x-real-ip') ?? 'local' }),
    });
    const { token, ...rest } = await response.json();
    if (token) {
      jar.set(NAME, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/free', maxAge: 60 * 60 * 24 * 30 });
    }
    return Response.json(rest, { status: response.status, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return failed();
  }
}

export const GET = (request) => ask(request, '/free', {});

export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return failed();
  const { link, paid } = (await request.json().catch(() => null)) ?? {};
  return ask(request, '/free/claim', { link, paid });
}
