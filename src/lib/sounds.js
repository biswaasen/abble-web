export function cue(ctx, name) {
  const t = ctx.currentTime + 0.005;
  const out = ctx.createGain();
  out.gain.value = 0.3;
  out.connect(ctx.destination);

  const tone = (f0, f1, len, vol, at = 0, type = 'sine') => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const s = t + at;
    o.type = type;
    o.frequency.setValueAtTime(f0, s);
    o.frequency.exponentialRampToValueAtTime(f1, s + len * 0.5);
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(vol, s + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, s + len);
    o.connect(g);
    g.connect(out);
    o.start(s);
    o.stop(s + len + 0.02);
  };

  const hiss = (f0, f1, len, vol) => {
    const n = Math.floor(ctx.sampleRate * len);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i += 1) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    src.buffer = buf;
    f.type = 'bandpass';
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + len * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(t);
  };

  if (name === 'pop') tone(380, 920, 0.09, 0.9);
  if (name === 'bottle') {
    tone(330, 290, 0.24, 0.7);
    hiss(520, 420, 0.12, 0.12);
  }
  if (name === 'glass') {
    tone(1568, 1568, 1.1, 0.35);
    tone(2352, 2352, 0.7, 0.14);
    tone(3136, 3136, 0.4, 0.06);
  }
  if (name === 'click') tone(1900, 1500, 0.03, 0.25, 0, 'triangle');
  if (name === 'blow') hiss(500, 1800, 0.38, 0.6);
  if (name === 'purr') {
    const o = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    const trem = ctx.createGain();
    const env = ctx.createGain();
    o.frequency.setValueAtTime(200, t);
    o.frequency.exponentialRampToValueAtTime(170, t + 0.3);
    lfo.frequency.value = 26;
    depth.gain.value = 0.3;
    trem.gain.value = 0.7;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.6, t + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    lfo.connect(depth);
    depth.connect(trem.gain);
    o.connect(trem);
    trem.connect(env);
    env.connect(out);
    [o, lfo].forEach((n) => { n.start(t); n.stop(t + 0.5); });
  }
}
