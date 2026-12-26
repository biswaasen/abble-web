import { useEffect, useRef, useState } from 'react';

const ENOUGH = 6000;

// x won't say who follows whom, so this only checks that they went there and some time passed
export default function Follow({ done }) {
  const left = useRef(null);
  const [gone, setGone] = useState(false);
  const [quick, setQuick] = useState(false);

  const stayed = () => left.current && Date.now() - left.current >= ENOUGH;

  useEffect(() => {
    const back = () => { if (!document.hidden && stayed()) done(); };
    window.addEventListener('focus', back);
    document.addEventListener('visibilitychange', back);
    return () => {
      window.removeEventListener('focus', back);
      document.removeEventListener('visibilitychange', back);
    };
  });

  return (
    <div className="step">
      <h2>{quick ? 'that was quick!' : 'one last thing.'}</h2>
      <p>{quick ? 'follow @ogbiswa on x first, then press the button again.' : 'follow @ogbiswa, then come back. your code will be here.'}</p>
      {gone && <button type="button" key="show" className="gbtn" onClick={() => (stayed() ? done() : setQuick(true))}>i followed, show my code</button>}
      <a key="follow" className={gone ? 'skip' : 'gbtn'} href="https://x.com/intent/follow?screen_name=ogbiswa" target="_blank" rel="noopener" onClick={() => { left.current ??= Date.now(); setGone(true); }}>{gone ? 'open x again' : 'follow on x'}<span className="go" aria-hidden="true">{gone ? '' : '→'}</span></a>
    </div>
  );
}
