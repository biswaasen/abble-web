'use client';

import { useEffect, useState } from 'react';
import AppleMark from '@/components/ui/applemark';
import Command from '@/components/ui/command';
import Dialog from '@/components/ui/dialog';
import Priceline from '@/components/ui/priceline';
import { SITE } from '@/lib/site';

const mac = () => /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;

export default function Get() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('ready');

  useEffect(() => {
    const show = (start) => {
      setView(mac() ? (start ? 'started' : 'ready') : 'away');
      setOpen(true);
      if (start && mac()) window.location.assign(SITE.download);
    };
    const click = (e) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = e.target.closest?.('a')?.getAttribute('href');
      if (href !== '/download' && href !== '/#download') return;
      e.preventDefault();
      show(href === '/download');
    };
    const arrive = () => {
      if (window.location.hash !== '#download') return;
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      show(false);
    };
    arrive();
    document.addEventListener('click', click, true);
    window.addEventListener('hashchange', arrive);
    return () => {
      document.removeEventListener('click', click, true);
      window.removeEventListener('hashchange', arrive);
    };
  }, []);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="get-title" wide>
      {view === 'away' ? (
        <>
          <h2 id="get-title">abble runs on a mac.</h2>
          <p className="get-sub">email yourself the link, then open it on your mac.</p>
          <a className="gbtn" href={SITE.handoff}>email it to me</a>
        </>
      ) : (
        <>
          <h2 id="get-title">{view === 'started' ? 'abble is downloading.' : 'download abble.'}</h2>
          {view === 'started' ? (
            <p className="get-sub">didn’t start? <a href="/download">try again</a></p>
          ) : (
            <a className="gbtn" href="/download"><AppleMark size={18} />download</a>
          )}
          <ol className="install">
            <li>
              <b>1</b>
              <h3>drag abble into applications</h3>
              <p>open abble.dmg from your downloads first.</p>
            </li>
            <li>
              <b>2</b>
              <h3>paste this in terminal, press return</h3>
              <p>apple hasn’t checked abble yet. this tells your mac you trust it, just once.</p>
              <Command text={SITE.unblock} />
            </li>
            <li>
              <b>3</b>
              <h3>sign in, pay once, talk</h3>
              <p>abble opens in your notch and shows you the rest.</p>
            </li>
          </ol>
          <details className="get-more">
            <summary>other ways to install</summary>
            <p>one line does it all: downloads abble, installs it and opens it. paste it in terminal.</p>
            <Command text={SITE.install} />
            <p>no terminal: after step 1, open abble and close the warning. then go to system settings, privacy & security, scroll down and click open anyway.</p>
          </details>
          <p className="get-help">stuck? email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </>
      )}
      <p className="get-fine"><Priceline /></p>
    </Dialog>
  );
}
