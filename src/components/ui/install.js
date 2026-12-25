'use client';

import { useEffect, useState } from 'react';
import Command from '@/components/ui/command';
import { Done, Find, Paste } from '@/components/ui/scenes';
import { SITE } from '@/lib/site';

const mac = () => /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;

export default function Install() {
  const [away, setAway] = useState(false);

  useEffect(() => setAway(!mac()), []);

  if (away) {
    return (
      <div className="narrow">
        <h1 className="sh">abble runs on a <em>mac</em>.</h1>
        <p className="ss">email yourself the link, then open it on your mac.</p>
        <a className="gbtn get" href={SITE.handoff}>email it to me</a>
      </div>
    );
  }

  return (
    <>
      <div className="narrow">
        <h1 className="sh">install <em>abble</em>.</h1>
        <p className="ss">three steps, about a minute. it skips the warning your mac shows for new apps.</p>
      </div>
      <ol className="setup">
        <li>
          <div className="setup-text">
            <b>1</b>
            <h2>open terminal</h2>
            <p>press ⌘ space, type terminal and open it.</p>
          </div>
          <Find />
        </li>
        <li>
          <div className="setup-text">
            <b>2</b>
            <h2>paste this</h2>
            <Command text={SITE.install} />
            <p>copy it, then press ⌘ V in terminal.</p>
          </div>
          <Paste />
        </li>
        <li>
          <div className="setup-text">
            <b>3</b>
            <h2>press return</h2>
            <p>abble goes into applications, connects your agents and opens in your notch. no account needed: use it free for 7 days, or buy it now.</p>
          </div>
          <Done />
        </li>
      </ol>
      <div className="narrow">
        <details className="file">
          <summary>using abble.dmg instead?</summary>
          <div className="file-in">
            <a className="gbtn white sm" href={SITE.download}>download abble.dmg</a>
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
            <p className="file-note">no terminal? open abble and close the warning. then go to system settings, privacy &amp; security, scroll down and click open anyway.</p>
          </div>
        </details>
        <p className="install-fine">{SITE.needs}. stuck? email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
      </div>
    </>
  );
}
