'use client';

import Command from '@/components/ui/command';
import { track } from '@/lib/track';

export default function Given({ code }) {
  const buy = `https://abble.si/buy?code=${encodeURIComponent(code)}`;
  const mail = `mailto:?subject=${encodeURIComponent('my free abble code')}&body=${encodeURIComponent(`open this on your mac:\n\n${buy}\n\ncode: ${code}`)}`;
  return (
    <div className="deal blue">
      <h2>here’s your code.</h2>
      <p className="phone">abble is a mac app. copy the code, or email it to yourself and open it on your mac.</p>
      <Command text={code} className="tall" label />
      <a className="gbtn" href={buy} onClick={() => track('Checkout Started', { button: 'get abble free' })}>get abble · ₹0 / $0</a>
      <a className="gbtn phone" href={mail} onClick={() => track('Link Emailed', { button: 'email it to myself' })}>email it to myself</a>
      <p className="small">want to see what i fix next?</p>
      <a className="gbtn" href="https://x.com/intent/follow?screen_name=ogbiswa" target="_blank" rel="noopener">follow @ogbiswa on x</a>
    </div>
  );
}
