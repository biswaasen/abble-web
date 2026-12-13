import { NextResponse } from 'next/server';
import { SITE } from '@/lib/site';

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Something went wrong. Please try again.' }, { status: 400 });
  }
  const email = String(body?.email || '').trim().toLowerCase();
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, error: 'That email doesn’t look right.' }, { status: 400 });

  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_SECRET;
  if (!url || !secret) {
    return NextResponse.json({ ok: false, error: `Sign-ups open soon. Email ${SITE.email} to get on the list.` }, { status: 503 });
  }

  const row = {
    secret,
    email,
    source: String(body?.source || '').slice(0, 40),
    page: String(body?.page || '').slice(0, 120),
    country: req.headers.get('x-vercel-ip-country') || '',
    at: new Date().toISOString(),
  };
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(row), redirect: 'follow' });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) throw new Error('sheet refused');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'That didn’t go through. Please try again in a minute.' }, { status: 502 });
  }
}
