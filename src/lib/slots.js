import { SITE } from '@/lib/site';

const whole = (value) => Number.isSafeInteger(value) && value >= 0;

export async function slots() {
  try {
    const response = await fetch(`${SITE.api}/launch`, { next: { revalidate: 300 } });
    const data = response.ok ? await response.json() : null;
    return whole(data?.cap) && whole(data?.used) && data.cap > 0 ? { cap: data.cap, used: Math.min(data.used, data.cap) } : null;
  } catch {
    return null;
  }
}
