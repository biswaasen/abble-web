'use client';

import { useEffect, useState } from 'react';
import AppleMark from '@/components/ui/applemark';
import Command from '@/components/ui/command';
import { SITE } from '@/lib/site';

const mac = () => /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;

export default function Install() {
  const [view, setView] = useState('ready');

  useEffect(() => {
    if (!mac()) return setView('away');
    if (sessionStorage.getItem('download') !== '1') return undefined;
    sessionStorage.removeItem('download');
    setView('started');
    window.location.assign(SITE.download);
    return undefined;
  }, []);

  if (view === 'away') {
    return (
      <>
        <h1 className="sh">abble runs on a <em>mac</em>.</h1>
        <p className="ss">email yourself the link, then open it on your mac.</p>
        <a className="gbtn get" href={SITE.handoff}>email it to me</a>
      </>
    );
  }

  return (
    <>
      <h1 className="sh">{view === 'started' ? <>abble is <em>downloading</em>.</> : <>download <em>abble</em>.</>}</h1>
      <p className="ss">abble is new and apple hasn&rsquo;t checked it yet, so your mac stops it the first time. one small step tells your mac it&rsquo;s fine. after that it opens like any app.</p>
      {view === 'started' ? (
        <p className="again">didn&rsquo;t start? <a href={SITE.download}>download again</a></p>
      ) : (
        <a className="gbtn get" href={SITE.download}><AppleMark size={20} />download</a>
      )}
      <div className="ways">
        <div className="way">
          <span className="way-tag">fastest</span>
          <h2>one command</h2>
          <p>open terminal, paste this, press return. it puts abble in applications, gets it past apple&rsquo;s check and opens it.</p>
          <Command text={SITE.install} />
        </div>
        <div className="way">
          <h2>with the file</h2>
          <ol className="install">
            <li>
              <b>1</b>
              <h3>open abble.dmg, drag abble into applications</h3>
            </li>
            <li>
              <b>2</b>
              <h3>open terminal, paste this, press return</h3>
              <Command text={SITE.unblock} />
              <p>this tells your mac you trust abble. you only do it once.</p>
            </li>
          </ol>
          <p className="way-note">no terminal? open abble and close the warning. then go to system settings, privacy &amp; security, scroll down and click open anyway.</p>
        </div>
      </div>
      <div className="then">
        <h2>then sign in, pay once, talk.</h2>
        <p>abble opens in your notch and shows you the rest.</p>
      </div>
      <p className="way-fine">{SITE.needs}. stuck? email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    </>
  );
}
