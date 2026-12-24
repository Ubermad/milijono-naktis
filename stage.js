// Fono scena (šviesos, grindys) ir efektų sluoksnis (konfeti, monetos, kibirkštys)
const Stage = (() => {
 const cv = document.getElementById('stage'), fx = document.getElementById('fx'), g = cv.getContext('2d'), x = fx.getContext('2d');
 let W, H, S, P = [], back, beam, cur = [40, 80, 255], tgt = cur, energy = .4, eT = .4, t0 = 0, dirty = false, last = 0, rain = 0, flash = 0, flashC = '';
 const MOOD = { blue: [[40, 80, 255], .4], play: [[60, 60, 235], .3], hot: [[255, 140, 20], .75], good: [[40, 230, 110], 1], bad: [[235, 30, 50], .8], steal: [[255, 60, 170], .9], gold: [[255, 190, 60], 1] };
 function size() {
  const w = innerWidth, h = innerHeight; S = Math.min(1, 1000 / Math.max(w, h)); W = cv.width = Math.round(w * S); H = cv.height = Math.round(h * S);
  const d = Math.min(1.5, 1600 / Math.max(w, h)); fx.width = Math.round(w * d); fx.height = Math.round(h * d);
  back = document.createElement('canvas'); back.width = W; back.height = H; const b = back.getContext('2d'); let q = b.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#02031a'); q.addColorStop(.55, '#0a1166'); q.addColorStop(.66, '#050833'); q.addColorStop(1, '#01020f'); b.fillStyle = q; b.fillRect(0, 0, W, H);
  q = b.createRadialGradient(W / 2, H * .6, 0, W / 2, H * .6, W * .5); q.addColorStop(0, '#3a55ff66'); q.addColorStop(1, '#3a55ff00'); b.fillStyle = q; b.fillRect(0, 0, W, H);
  // žiūrovų siluetai
  for (let r = 0; r < 3; r++) { b.fillStyle = ['#0a1050', '#070b3a', '#040726'][r]; for (let i = 0; i < 46; i++) { const px = (i + (r % 2) * .5) * W / 45, py = H * (.55 + r * .035) + Math.sin(i * 7 + r) * H * .006, s = W * .0085; b.beginPath(); b.arc(px, py, s, 0, 7); b.ellipse(px, py + s * 2.2, s * 1.7, s * 1.5, 0, 0, 7); b.fill(); } }
 }
 const spr = {}; function sprite(c) { // spindulys, nuspalvintas ir išsaugotas
  const k = c.map(v => v >> 4).join(); if (spr[k]) return spr[k]; const s = document.createElement('canvas'); s.width = 96; s.height = 256; const b = s.getContext('2d'), q = b.createLinearGradient(0, 0, 0, 256), r = c.map(v => (v >> 4) * 16 + 8).join(); q.addColorStop(0, `rgba(255,255,255,.75)`); q.addColorStop(.12, `rgba(${r},.5)`); q.addColorStop(1, `rgba(${r},0)`); b.fillStyle = q;
  for (let i = 0; i < 5; i++) { b.globalAlpha = .3; const w = 8 + i * 9; b.beginPath(); b.moveTo(46, 0); b.lineTo(50, 0); b.lineTo(48 + w, 256); b.lineTo(48 - w, 256); b.fill(); } if (Object.keys(spr).length > 90) for (const z in spr) delete spr[z]; return spr[k] = s;
 }
 function draw(ms) {
  requestAnimationFrame(draw); if (ms - last < 22) return; const dt = Math.min(.06, (ms - last) / 1000); last = ms; t0 += dt * (.5 + energy);
  cur = cur.map((v, i) => v + (tgt[i] - v) * Math.min(1, dt * 4)); energy += (eT - energy) * Math.min(1, dt * 3);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(back, 0, 0); g.globalCompositeOperation = 'lighter';
  const c = cur.map(v => v | 0), rgb = c.join(), s = sprite(c), L = Math.hypot(W, H);
  for (let i = 0; i < 12; i++) { const px = W * (i + .5) / 12, a = Math.sin(t0 * .7 + i * 1.35) * .5 * (.5 + energy) + (.5 - (i + .5) / 12) * .5; g.save(); g.translate(px, -H * .04); g.rotate(a); g.globalAlpha = .22 + .5 * energy * (.6 + .4 * Math.sin(t0 * 2 + i * 2)); g.drawImage(s, -W * .055, 0, W * .11, L * .85); g.restore(); }
  // grindys
  const cx = W / 2, cy = H * .8; g.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const r = W * (.16 + i * .085), p = .5 + .5 * Math.sin(t0 * 3 - i * .9); g.strokeStyle = `rgba(${rgb},${.16 + p * .42 * (.4 + energy)})`; g.lineWidth = 1 + p * 2.2; g.beginPath(); g.ellipse(cx, cy, r, r * .2, 0, 0, 7); g.stroke(); }
  g.lineWidth = 2; g.strokeStyle = `rgba(${rgb},.32)`; g.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283 + t0 * .15; g.moveTo(cx + Math.cos(a) * W * .5, cy + Math.sin(a) * W * .1); g.lineTo(cx + Math.cos(a) * W * .58, cy + Math.sin(a) * W * .116); } g.stroke();
  // lempučių arka
  for (let i = 0; i <= 40; i++) { const a = Math.PI * (1 + i / 40), p = Math.max(0, Math.sin(t0 * 4 - i * .5)); g.fillStyle = `rgba(${p > .8 ? '255,255,255' : rgb},${.25 + p * .7})`; g.beginPath(); g.arc(cx + Math.cos(a) * W * .44, H * .62 + Math.sin(a) * H * .5, W * .0022 + p * W * .0018, 0, 7); g.fill(); }
  parts(dt);
 }
 function parts(dt) {
  if (rain > 0) { rain -= dt; if (P.length < 260) for (let i = 0; i < 4; i++) P.push({ k: Math.random() < .6 ? 'coin' : 'conf', x: Math.random(), y: -.05, vx: (Math.random() - .5) * .1, vy: .2 + Math.random() * .25, r: Math.random() * 6, s: .7 + Math.random() * .7, l: 4, c: pal() }); if (Math.random() < dt * 1.6) firework(); }
  if (!P.length && flash <= 0) { if (dirty) { x.clearRect(0, 0, fx.width, fx.height); dirty = false; } return; }
  dirty = true; const w = fx.width, h = fx.height, m = Math.max(w, h); x.clearRect(0, 0, w, h);
  if (flash > 0) { x.globalAlpha = flash; x.fillStyle = flashC; x.fillRect(0, 0, w, h); flash -= dt * 1.6; }
  P = P.filter(p => (p.l -= dt) > 0 && p.y < 1.1);
  for (const p of P) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6; const a = Math.min(1, p.l * 1.5); x.globalAlpha = a; const px = p.x * w, py = p.y * h;
   if (p.k == 'spark') { p.vx *= .97; p.vy = p.vy * .97 + dt * .25; x.fillStyle = p.c; x.beginPath(); x.arc(px, py, m * .0022 * p.s, 0, 7); x.fill(); x.globalAlpha = a * .35; x.beginPath(); x.arc(px, py, m * .006 * p.s, 0, 7); x.fill(); }
   else if (p.k == 'coin') { p.vy += dt * .35; const q = Math.abs(Math.cos(p.r)), z = m * .011 * p.s; x.fillStyle = '#b86c08'; x.beginPath(); x.ellipse(px + 1.5, py, z * q + 1, z, 0, 0, 7); x.fill(); x.fillStyle = q > .8 ? '#fff0b0' : '#ffc93d'; x.beginPath(); x.ellipse(px, py, z * q, z, 0, 0, 7); x.fill(); }
   else { p.vy += (.35 - p.vy) * dt; x.save(); x.translate(px, py); x.rotate(p.r * .5); x.scale(1, Math.cos(p.r * 1.3)); x.fillStyle = p.c; const z = m * .008 * p.s; x.fillRect(-z, -z * .5, z * 2, z); x.restore(); } }
  x.globalAlpha = 1;
 }
 const pal = () => ['#ffd166', '#ff5fa2', '#41e0ff', '#7df08a', '#fff', '#a98bff'][Math.random() * 6 | 0];
 function burst(n, px, py, k, v) { const as = innerWidth / innerHeight, c = pal(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = v * (.3 + Math.random() * .7); P.push({ k, x: px, y: py, vx: Math.cos(a) * s / as, vy: Math.sin(a) * s - (k == 'spark' ? 0 : v * .5), r: Math.random() * 6, s: .6 + Math.random() * .8, l: k == 'spark' ? .7 + Math.random() * .7 : 3, c: k == 'spark' ? (Math.random() < .3 ? '#fff' : c) : pal() }); } }
 const firework = () => burst(60, .12 + Math.random() * .76, .1 + Math.random() * .35, 'spark', .7);
 addEventListener('resize', size); size(); requestAnimationFrame(draw);
 const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
 return { mood(m) { [tgt, eT] = MOOD[m]; }, flash(c = '#fff', v = .8) { if (!calm) { flash = v; flashC = c; } }, win() { burst(80, .5, .55, 'conf', 1.1); burst(40, .5, .55, 'coin', 1); firework(); firework(); }, firework, sparks(px, py) { burst(26, px, py, 'spark', .4); }, rain(s) { rain = s; }, clear() { rain = 0; P = []; } };
})();
