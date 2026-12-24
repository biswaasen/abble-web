'use client';

import { useEffect, useRef, useState } from 'react';
import { watched } from '@/lib/buy';
import { track } from '@/lib/track';

const SOUND = {
  on: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11',
  off: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5',
};

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Film() {
  const video = useRef(null);
  const finished = useRef(false);
  const [sound, setSound] = useState(false);

  const play = () => video.current?.play().catch(() => {});

  useEffect(() => {
    const el = video.current;
    el.muted = true;
    let shown = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        shown = true;
        if (!still()) play();
      } else {
        el.pause();
        if (shown) watched();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    el.muted = sound;
    if (!sound) {
      track('Film Sound On');
      el.currentTime = 0;
      play();
    }
    setSound(!sound);
  };

  const ended = () => {
    if (!finished.current) track('Film Finished', { sound });
    finished.current = true;
    video.current.muted = true;
    setSound(false);
    watched();
    if (!still()) play();
  };

  return (
    <>
      <div className="stage">
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          poster="/film/poster.webp"
          onEnded={ended}
          onClick={() => (video.current.paused ? play() : video.current.pause())}
          aria-label="The abble film, 24 seconds. Someone holds fn and asks Claude to build a website for a coffee shop, then goes to watch a video. Claude's questions drop from the notch, they answer by voice, and the website is ready without leaving the video."
        >
          <source src="/film/small.mp4" type="video/mp4" media="(max-width: 734px)" />
          <source src="/film/wide.mp4" type="video/mp4" />
        </video>
      </div>

      <button type="button" className={sound ? 'snd on' : 'snd'} onClick={toggle} aria-pressed={sound}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={sound ? SOUND.on : SOUND.off} />
        </svg>
        <span>{sound ? 'sound on' : 'play with sound'}</span>
      </button>
    </>
  );
}
