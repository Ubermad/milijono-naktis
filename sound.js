// Visi garsai sintezuojami naršyklėje (Web Audio), jokių įrašų
const Snd = (() => {
 let c, out, wet, mus, muted = false, mode = null, timer, next = 0, step = 0;
 const f = n => 440 * 2 ** ((n - 69) / 12);
 function init() {
  if (c) { if (c.state !== 'running') c.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  c = new AC(); out = c.createGain(); out.gain.value = muted ? 0 : .8;
  const lim = c.createDynamicsCompressor(); out.connect(lim).connect(c.destination);
  const len = c.sampleRate * 2.2, b = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6; }
  const cv = c.createConvolver(); cv.buffer = b; wet = c.createGain(); wet.gain.value = .35; wet.connect(cv).connect(out);
  mus = c.createGain(); mus.gain.value = .5; mus.connect(out); mus.connect(wet);
  timer = setInterval(tick, 60); if (c.state !== 'running') c.resume();
 }
 function tone(n, t, d, type = 'sawtooth', v = .15, o = {}) {
  if (!c) return; const s = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter();
  t = Math.max(t, c.currentTime); s.type = type; s.frequency.setValueAtTime(f(n), t); if (o.to != null) s.frequency.exponentialRampToValueAtTime(f(o.to), t + d);
  s.detune.value = o.det || 0; l.type = 'lowpass'; l.frequency.setValueAtTime(o.cut || 2400, t); if (o.open) l.frequency.exponentialRampToValueAtTime(o.open, t + d);
  const a = o.a || .008; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + Math.max(a, d * .5)); g.gain.exponentialRampToValueAtTime(.0008, t + d);
  s.connect(l).connect(g); g.connect(o.bus || out); if (!o.bus) g.connect(wet); s.start(t); s.stop(t + d + .05);
 }
 let nb; function noise(t, d, fr, v = .2, o = {}) {
  if (!c) return; if (!nb) { nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), g = c.createGain(), l = c.createBiquadFilter(); t = Math.max(t, c.currentTime); s.buffer = nb; s.loop = true; l.type = o.type || 'bandpass'; l.Q.value = o.q || .8;
  l.frequency.setValueAtTime(fr, t); if (o.to) l.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (o.a || .005)); g.gain.exponentialRampToValueAtTime(.0008, t + d);
  s.connect(l).connect(g); g.connect(o.bus || out); if (!o.bus) g.connect(wet); s.start(t, Math.random()); s.stop(t + d + .05);
 }
 const kick = (t, v = .5, bus) => tone(43, t, .28, 'sine', v, { to: 24, bus });
 // muzika: užsakomi šešioliktiniai į priekį
 function tick() {
  if (!c || !mode || c.state !== 'running') return;
  if (next < c.currentTime) next = c.currentTime + .05;
  while (next < c.currentTime + .3) { SEQ[mode](step++, next); next += ({ theme: .125, board: .14, tense: .15, hot: .11 })[mode]; }
 }
 const pad = (ns, t, d, v = .05) => ns.forEach((n, i) => { tone(n, t, d, 'sawtooth', v, { a: d * .3, cut: 500, open: 1300, bus: mus, det: i % 2 ? 7 : -7 }); });
 const SEQ = {
  theme(s, t) { const ch = [[50, 57, 62, 65], [46, 58, 62, 65], [43, 55, 58, 62], [45, 57, 61, 64]][(s >> 4) % 4], k = s % 16;
   if (!k) { pad(ch, t, 2.2, .06); tone(ch[0] - 12, t, 1.9, 'sawtooth', .16, { cut: 300, bus: mus }); }
   if (k % 4 == 0) kick(t, .35, mus); if (k % 4 == 2) noise(t, .06, 7000, .05, { bus: mus });
   tone(ch[1 + (s * 5 + (s >> 2)) % 3] + 12, t, .22, 'triangle', .1, { bus: mus }); },
  board(s, t) { const ch = [[38, 57, 62, 65], [41, 57, 60, 65], [36, 55, 60, 64], [34, 53, 58, 62]][(s >> 5) % 4], k = s % 32;
   if (!k) pad(ch.slice(1), t, 4.6, .035); if (k % 8 == 0) tone(ch[0], t, .9, 'sawtooth', .13, { cut: 260, bus: mus }); if (k % 4 == 2) tone(ch[1 + (s >> 2) % 3] + 12, t, .3, 'triangle', .06, { bus: mus }); },
  tense(s, t) { const k = s % 32, r = (s >> 5) % 2 ? 37 : 38; if (!k) { pad([r + 12, r + 19, r + 24, r + 27], t, 5, .035); tone(r - 0, t, 4.7, 'sawtooth', .15, { cut: 170, bus: mus, a: .3 }); }
   if (k % 8 == 0) kick(t, .5, mus); if (k % 8 == 1.0) kick(t + .06, .28, mus); if (k % 4 == 2) tone(r + 36 + (k == 26 ? 1 : 0), t, .12, 'triangle', .05, { bus: mus }); },
  hot(s, t) { const k = s % 16; if (k % 4 == 0) kick(t, .5, mus); tone(40 + (k > 11 ? 1 : 0), t, .1, 'sawtooth', .15, { cut: 600, bus: mus }); if (k % 2) noise(t, .04, 8000, .06, { bus: mus }); if (k == 0) tone(64, t, .8, 'sawtooth', .05, { bus: mus }); }
 };
 const now = () => c ? c.currentTime + .02 : 0;
 return { init,
  music(m) { if (m !== mode) { mode = m; step = 0; next = 0; } },
  mute(b) { muted = b; if (c) out.gain.setTargetAtTime(b ? 0 : .8, c.currentTime, .05); }, get muted() { return muted; },
  tap() { tone(76, now(), .08, 'triangle', .15); },
  spin(i) { tone(64 + i % 5 * 2, now(), .07, 'square', .06); },
  open() { const t = now(); noise(t, .8, 300, .3, { to: 5000, a: .5 }); [50, 57, 62, 69].forEach((n, i) => tone(n, t + .6 + i * .05, 1.4, 'sawtooth', .1, { open: 500 })); kick(t + .6, .7); },
  dbl() { [62, 66, 69, 74, 78, 81].forEach((n, i) => tone(n, now() + i * .08, .5, 'square', .07)); },
  ask() { const t = now(); tone(38, t, 1.8, 'sawtooth', .22, { cut: 900, open: 150 }); tone(62, t, 1.2, 'sawtooth', .08); tone(65, t, 1.2, 'sawtooth', .08); kick(t, .6); },
  ans(i) { tone(62 + [0, 3, 7, 10][i], now(), .35, 'triangle', .16); noise(now(), .15, 3000, .06); },
  lock() { const t = now(); kick(t, .8); [50, 53, 56, 62].forEach(n => tone(n, t, 1.6, 'sawtooth', .1, { cut: 3000, open: 250 })); },
  roll(d) { const t = now(); for (let x = 0; x < d; x += .055) noise(t + x, .07, 220, .1 + .25 * x / d, { type: 'lowpass' }); tone(38, t, d, 'sawtooth', .13, { to: 50, cut: 300, open: 2400, a: .2 }); },
  win(big) { const t = now(), m = [62, 66, 69, 74, 78]; kick(t, .8); m.forEach((n, i) => tone(n, t + i * .09, 1.5 - i * .09, 'sawtooth', .1)); [50, 57, 62, 66, 69, 74].forEach(n => tone(n, t + .5, 2, 'sawtooth', .07, { open: 700 })); this.clap(big ? 4.5 : 2.2); },
  lose() { const t = now();[[57, 60, 63], [56, 59, 62], [55, 58, 61], [50, 53, 56]].forEach((ch, i) => ch.forEach(n => tone(n, t + i * .28, i == 3 ? 1.6 : .3, 'sawtooth', .09, { to: i == 3 ? n - 3 : n, cut: 1300 }))); kick(t + .84, .8); },
  steal() { const t = now(); for (let i = 0; i < 6; i++) tone(i % 2 ? 74 : 69, t + i * .13, .13, 'square', .08); noise(t, .8, 800, .12, { to: 4000 }); },
  clap(d) { const t = now(); for (let i = 0; i < d * 70; i++) { const x = Math.random() * d; noise(t + x, .03, 900 + Math.random() * 1800, .13 * Math.min(1, (d - x) * 1.2) * Math.random(), { q: 1.4 }); } },
  coin() { tone(88, now(), .09, 'square', .035); tone(95, now() + .04, .14, 'square', .03); },
  blip() { tone(52 + Math.random() * 9, now(), .07, 'square', .05, { to: 50 + Math.random() * 12, cut: 1100 }); }
 };
})();
