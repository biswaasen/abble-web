import Image from 'next/image';
import { SITE } from '@/lib/site';

function Screen({ open, keys, children }) {
  return (
    <div className="scene" aria-hidden="true">
      {open ? (
        <span className="scene-notch open">
          <Image src="/mascot96.png" width={96} height={96} alt="" />
          <span className="scene-bars"><i /><i /><i /><i /><i /></span>
        </span>
      ) : (
        <span className="scene-notch" />
      )}
      {children}
      <span className="scene-keys">{keys.map((k) => <kbd key={k}>{k}</kbd>)}</span>
    </div>
  );
}

function Terminal({ low, children }) {
  return (
    <div className={low ? 'term low' : 'term'}>
      <div className="term-bar">
        <span className="dots"><i /><i /><i /></span>
        <b>Terminal</b>
      </div>
      <div className="term-body">{children}</div>
    </div>
  );
}

export function Find() {
  return (
    <Screen keys={['⌘', 'space']}>
      <div className="spot">
        <div className="spot-bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          <span>terminal<i className="scene-caret" /></span>
        </div>
        <div className="spot-list">
          <p className="on"><span className="term-app">&gt;_</span><b>Terminal</b><small>Application</small></p>
          <p><span className="spot-folder" /><b>Utilities</b><small>Folder</small></p>
        </div>
      </div>
      <span className="scene-ptr" />
    </Screen>
  );
}

export function Paste() {
  return (
    <Screen keys={['⌘', 'V']}>
      <Terminal>
        <p className="dim">Last login: Mon Dec 21 09:41 on ttys000</p>
        <p>~ % {SITE.install}<i className="scene-caret" /></p>
      </Terminal>
    </Screen>
  );
}

export function Done() {
  return (
    <Screen open keys={['return ↩']}>
      <Terminal low>
        <p>~ % {SITE.install}</p>
        <p>downloading abble</p>
        <p>connecting your agents</p>
        <p>done. abble is in your notch.</p>
        <p>~ % <i className="scene-caret" /></p>
      </Terminal>
    </Screen>
  );
}
