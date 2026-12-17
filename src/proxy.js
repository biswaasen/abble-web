import { NextResponse } from 'next/server';

export function proxy(request) {
  const dev = process.env.NODE_ENV !== 'production';
  const test = dev && (request.nextUrl.searchParams.get('cc') || 'IN');
  const country = test || request.headers.get('x-vercel-ip-country');
  const response = NextResponse.next();
  if (!country) return response;
  const region = country.toUpperCase() === 'IN' ? 'in' : 'world';
  if (request.cookies.get('region')?.value !== region) response.cookies.set('region', region, { path: '/', sameSite: 'lax' });
  return response;
}

export const config = {
  matcher: ['/((?!_next/|api/|.*\\..*).*)'],
};
