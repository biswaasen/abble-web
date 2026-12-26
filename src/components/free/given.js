'use client';

import Command from '@/components/ui/command';
import { track } from '@/lib/track';

export default function Given({ code }) {
  const buy = `https://abble.si/buy?code=${encodeURIComponent(code)}`;
  const mail = `mailto:?subject=${encodeURIComponent('my free abble code')}&body=${encodeURIComponent(`open this on your mac:\n\n${buy}\n\ncode: ${code}`)}`;
  return (
    <div className="step" key="given">
      <h2>here’s your code.</h2>
      <Command text={code} />
      <a className="gbtn" href={buy} onClick={() => track('Checkout Started', { button: 'get abble free' })}>get abble · ₹0 / $0</a>
      <p className="phone">abble is a mac app. <a href={mail} onClick={() => track('Link Emailed', { button: 'email it to myself' })}>email it to myself</a></p>
    </div>
  );
}
