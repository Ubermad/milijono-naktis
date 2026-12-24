const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), wait = ms => new Promise(r => setTimeout(r, ms)), rnd = a => a[Math.random() * a.length | 0];
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const eur = n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0€';
const store = { get(k) { try { return JSON.parse(localStorage.getItem('milijono-naktis-' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('milijono-naktis-' + k, JSON.stringify(v)); } catch (e) {} } };
// šauksmininkas: Edgaras → Edgarai
const voc = n => { n = n.trim(); for (const [a, b] of [['as', 'ai'], ['ys', 'y'], ['is', 'i'], ['us', 'au'], ['ė', 'e']]) if (n.length > 3 && n.endsWith(a)) return n.slice(0, -a.length) + b; return n; };
const NAMES = ['Monica', 'Efka', 'Edgaras', 'Dalia'], STEP = 10000;
let G = null, Q = null, run = 0;

/* ---------- vedėjas ---------- */
const SAY = {
 hello: ['Labas vakaras! Aš esu ponas Šaltibarštis. Šaltas iš išorės, dar šaltesnis viduje!', 'Sveiki! Mano akys yra kiaušiniai, bet matau viską!'],
 first: n => [`Pirmas pasirinkimas tavo, ${n}! Šaukštas taip nusprendė.`],
 pick: n => [`${n}, rinkis! Tik greičiau, aš šylu.`, `Kur keliausim, ${n}?`, `${n}, lenta tavo. Mano krapai dreba.`, `Rinkis, ${n}. Drąsiau, bulvės jau verda!`, `Kas toliau, ${n}?`, `${n}, imk brangų! Pinigai juk ne mano.`],
 ask: ['Klausimas šaltas kaip aš!', 'Čia net agurkas susimąstė.', 'Atsakymą žinau. Bet aš tik sriuba.', 'Galvokit garsiai, man nuobodu dubenyje.', 'Na, įdomu, įdomu...', 'Šitą žino net mano močiutė barščiai.'],
 hard: ['O čia jau karšta! Man tai pavojinga.', 'Už tokią sumą nusipirkčiau naują dubenį!', 'Brangus klausimas. Kefyras tuoj sutrauks!'],
 sure: ['Galutinis atsakymas?', 'Tikrai tikrai? Galutinis?', 'Paskutinis žodis?', 'Ar burokėliu prisieki?'],
 roll: ['Ooooo...', 'Tuoj tuoj tuoj...', 'Širdis plaka. Arba tai ridikėlis.', 'Įtampa kaip prieš Kūčių vakarienę...'],
 good: ['Teisingai!', 'Taip! Krapai ore!', 'Bravo! Net kiaušinis pravirko!', 'Fantastika!', 'Genialu, dedu grietinės!'],
 bad: ['Oi, ne! Pro dubenį!', 'Neteisingai. Skauda net burokėliui.', 'Deja! Rūgštu, labai rūgštu.', 'Ne! Bet gražiai pasakyta.'],
 steal: ['Kas vagia? Kelkit rankas, greičiausias spauskit!', 'Vagių valanda! Kas pirmas?', 'Klausimas be šeimininko! Kas drįs?'],
 none: ['Niekas? Tai suvalgysiu pats.', 'Tyla kaip šaldytuve.'],
 thief: n => [`${n} sėlina prie pinigų! Atsakyk!`, `Oho, ${n}! Nepavyks, sumokėsi pusę!`],
 tip: a => [`Mano agurkas sako ${a}. Agurkas kartais meluoja.`, `Krapai linksta prie ${a}. Bet čia gal skersvėjis.`, `Rinkčiausi ${a}. Bet aš ir į mikrobangę kartą rinkausi lipti.`],
 end: n => [`Sveikinu! ${n} šiandien moka už bulves!`, `${n}! Dovanoju tau savo šaukštą. Simboliškai.`]
};
let sayT;
function say(t) {
 clearInterval(sayT); const s = $('.screen.on .bubble') || $('.bubble'); $$('.bubble').forEach(b => b.textContent = t); const h = $$('.hostbox,.cast .h'); h.forEach(e => e.classList.add('talk'));
 let n = Math.min(26, t.length / 3 | 0); sayT = setInterval(() => { if (n-- <= 0) { clearInterval(sayT); h.forEach(e => e.classList.remove('talk')); } else if (n % 5) Snd.blip(); }, 75);
}
function show(id) { $$('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }

/* ---------- pradžia ---------- */
function title() {
 run++; Q = null; show('title'); Stage.clear(); Stage.mood('blue'); Snd.music('theme'); const names = store.get('names') || NAMES, sv = store.get('game');
 $('#cast').innerHTML = [0, 1, 'h', 2, 3].map(i => i === 'h' ? `<div class="h">${HOST}<b>Ponas Šaltibarštis</b></div>` : `<div class="who happy">${hero(i)}<input id="name${i}" maxlength="12" aria-label="${i + 1} žaidėjo vardas" autocomplete="off" spellcheck="false" value="${esc(names[i])}"></div>`).join('');
 $$('#cast .who').forEach((e, i) => { if (i % 2) e.className = 'who neutral'; }); $('#resume').hidden = !sv;
}
function newGame() {
 const names = NAMES.map((n, i) => ($('#name' + i)?.value || G?.players[i].name || n).trim() || n); store.set('names', names); const seen = store.get('seen') || {};
 const cells = TOPICS.map((t, ti) => t.levels.map((l, li) => { const k = ti + '-' + li, v = k in seen ? (seen[k] + 1) % l.length : Math.random() * l.length | 0; seen[k] = v; return { v, by: null, used: false, dbl: false }; })); store.set('seen', seen);
 shuffle([...Array(28).keys()]).slice(0, 3).forEach(n => cells[n / 7 | 0][3 + n % 7].dbl = true);
 G = { players: names.map(name => ({ name, score: 0, life: [1, 1, 1] })), cells, turn: 0 }; begin();
}
const save = () => store.set('game', G);
async function begin() {
 const r = ++run; show('board'); Stage.clear(); Stage.mood('play'); Snd.music('board'); drawGrid(); drawPlayers(); $('#grid').classList.add('wait'); say(rnd(SAY.hello));
 for (const [i, c] of $$('.cell').entries()) { c.animate([{ opacity: 0, transform: 'rotateX(90deg) scale(.4)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: (i % 10) * 60 + (i / 10 | 0) * 90, fill: 'backwards', easing: 'ease-out' }); }
 await wait(2600); if (r !== run) return; G.turn = Math.random() * 4 | 0;
 for (let i = 0, n = 16 + G.turn; i <= n; i++) { $$('.pl').forEach((p, k) => p.classList.toggle('on', k === i % 4)); Snd.spin(i); await wait(55 + i * i * .9); if (r !== run) return; }
 Snd.coin(); save(); drawPlayers(); say(SAY.first(voc(G.players[G.turn].name))[0]); $('#grid').classList.remove('wait');
}

/* ---------- lenta ---------- */
const mood = i => { const s = G.players.map(p => p.score); return s[i] > 0 && s[i] === Math.max(...s) ? 'happy' : s[i] < 0 ? 'sad' : 'neutral'; };
function drawGrid(last) {
 $('#grid').innerHTML = TOPICS.map((t, ti) => `<div class="topic" style="--c:${t.color}"><h3>${EMBLEM[t.art]}<span>${t.name}</span></h3>${G.cells[ti].map((c, li) => { const v = (li + 1) * STEP; return `<button class="cell${c.used ? ' used' : ''}${last === ti + '-' + li ? ' last' : ''}" data-t="${ti}" data-l="${li}" ${c.used ? 'disabled' : ''} aria-label="${t.name}, ${eur(v)}"><span>${c.used ? (c.by == null ? '×' : hero(c.by)) : eur(v).slice(0, -2)}</span></button>`; }).join('')}</div>`).join('');
}
function drawPlayers() { $('#players').innerHTML = G.players.map((p, i) => `<div class="pl who ${mood(i)}${i === G.turn ? ' on' : ''}"><div class="pic">${hero(i)}</div><div class="tx"><b>${esc(p.name)}</b><span class="money">${eur(p.score)}</span></div></div>`).join(''); }
function board(last) {
 run++; Q = null; if (G.cells.flat().every(c => c.used)) return finish(); show('board'); $('#grid').classList.remove('wait'); Stage.mood('play'); Snd.music('board'); drawGrid(last); drawPlayers(); say(rnd(SAY.pick(voc(G.players[G.turn].name))));
}

/* ---------- klausimas ---------- */
async function open(t, l) {
 const r = ++run, c = G.cells[t][l], T = TOPICS[t], d = T.levels[l][c.v]; $('#grid').classList.add('wait'); Snd.music(null); Snd.open(); Stage.mood('hot');
 Q = { t, l, d, c, who: G.turn, owner: G.turn, worth: (l + 1) * STEP * (c.dbl ? 2 : 1), opts: shuffle([0, 1, 2, 3]), tried: [], bad: [], cut: [], sel: null, phase: 'intro', thief: false };
 const card = $('#card'); card.innerHTML = `<div>${EMBLEM[T.art]}<b>${eur((l + 1) * STEP)}</b><span>${T.name}</span></div>`; card.hidden = false; await wait(750); if (r !== run) return; Stage.flash('#fff', .7); Stage.sparks(.5, .5);
 if (c.dbl) { await wait(500); if (r !== run) return; card.firstChild.append(document.createElement('br'), el('<em>Dviguba suma!</em>')); Snd.dbl(); Stage.win(); say('Dviguba suma!'); await wait(1300); if (r !== run) return; }
 await wait(850); if (r !== run) return; card.hidden = true;
 show('quiz'); Stage.mood('play'); Snd.ask(); Snd.music('tense'); drawVisual(); drawSide();
 const q = $('#qtext'); q.textContent = d.q; q.className = d.q.length > 62 ? 'long' : ''; const A = $('#answers'); A.className = 'answers' + (d.pics ? ' pics' : '');
 A.innerHTML = [0, 1].map(p => `<div class="pair">${[0, 1].map(k => { const i = p * 2 + k, a = d.a[Q.opts[i]]; return `<button class="loz ans hid" data-i="${i}" ${d.pics ? `aria-label="Vėliava ${'ABCD'[i]}"` : ''}><div><i>${'ABCD'[i]}:</i>${d.pics ? `<span class="mini">${FLAGS[a]}</span>` : `<span>${esc(a)}</span>`}</div></button>`; }).join('')}</div>`).join('');
 say(rnd(l > 6 ? SAY.hard : SAY.ask)); await wait(1000);
 for (const [i, b] of $$('.ans').entries()) { if (r !== run) return; b.classList.remove('hid'); b.classList.add('in'); Snd.ans(i); await wait(420); }
 if (r === run) { Q.phase = 'answer'; drawSide(); }
}
function drawVisual(after) {
 const d = Q.d, f = d.flag || (after && d.after); $('#visual').innerHTML = (f ? `<div class="flag">${FLAGS[f]}</div>` : d.emoji ? `<div class="emo ${[...d.emoji].length > 3 ? 'l' : ''}">${d.emoji}</div>` : `<div class="emb">${EMBLEM[TOPICS[Q.t].art]}</div>`) + `<div class="worth">${eur(Q.worth)}</div>`;
}
const LIFE = [['50:50', '50:50'], ['Salės pagalba', '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4"/><path d="M5 20q0-6 7-6t7 6M4 11q-2-1-1-4M20 11q2-1 1-4"/></svg>'], ['Vedėjo patarimas', '<svg viewBox="0 0 24 24"><path d="M3 11h18q0 8-9 8t-9-8zM15 11l4-8M8 8q-1-2 0-4M12 8q-1-2 0-4"/></svg>']];
function drawSide(m) {
 const p = G.players[Q.who], s = $('#side'); m = m || (Q.phase === 'answer' ? 'think' : 'neutral');
 if (Q.phase === 'steal') { s.innerHTML = `<div class="thieves">${G.players.map((x, i) => Q.tried.includes(i) ? '' : `<button data-thief="${i}" class="who happy"><div class="pic">${hero(i)}</div><b>${esc(x.name)}</b></button>`).join('')}</div><button class="btn" id="nobody">Niekas nevagia</button>`; return; }
 const low = Q.phase === 'done' ? '<button class="btn gold" id="next">Toliau</button>' : Q.phase === 'answer' && Q.sel != null ? '<button class="btn gold" id="final">Galutinis!</button>' : Q.phase === 'answer' && !Q.thief ? `<div class="life">${LIFE.map((x, i) => `<button data-life="${i}" aria-label="${x[0]}" title="${x[0]}" ${p.life[i] ? '' : 'disabled'}>${x[1]}</button>`).join('')}</div>` : Q.phase === 'answer' ? `<b>Nepavykus: ${eur(-Q.worth / 2)}</b>` : '<div class="btn" style="visibility:hidden"></div>';
 s.innerHTML = `<div class="solo who ${m}"><div class="pic">${hero(Q.who)}</div><div><b>${esc(p.name)}</b><span class="money" id="cash">${eur(p.score)}</span></div></div>${low}`;
}
const A = i => $(`.ans[data-i="${i}"]`), right = () => Q.opts.indexOf(0);
function choose(i) {
 if (!Q || Q.phase !== 'answer' || Q.bad.includes(i) || Q.cut.includes(i)) return; if (Q.sel === i) return confirm_();
 Q.sel = i; $$('.ans').forEach((b, k) => { b.classList.remove('in'); b.classList.toggle('pick', k === i); }); Snd.lock(); Stage.mood('hot'); drawSide(); say(rnd(SAY.sure));
}
async function confirm_() {
 if (!Q || Q.phase !== 'answer' || Q.sel == null) return; const r = run, i = Q.sel, p = G.players[Q.who]; Q.phase = 'locked'; drawSide('think'); Snd.music('hot'); Snd.roll(2.3); say(rnd(SAY.roll)); await wait(2450); if (r !== run) return;
 Snd.music(null); A(i).classList.remove('pick'); const from = p.score;
 if (i === right()) {
  p.score += Q.worth; G.turn = Q.who; settle(Q.who); A(i).classList.add('ok'); Snd.win(from < 1e6 && p.score >= 1e6); Stage.mood('good'); Stage.flash('#7df08a', .6); Stage.win(); reveal('happy', rnd(SAY.good)); count(from, p.score);
  if (from < 1e6 && p.score >= 1e6) { Stage.mood('gold'); Stage.rain(5); say('MILIJONAS! Verdu iš laimės!'); }
 } else {
  Q.bad.push(i); Q.tried.push(Q.who); A(i).classList.add('bad'); if (Q.thief) p.score -= Q.worth / 2; save(); Snd.lose(); Stage.mood('bad'); Stage.flash('#ff2740', .5); $('#app').classList.remove('shake'); void $('#app').offsetWidth; $('#app').classList.add('shake'); Q.sel = null; drawSide('sad'); if (Q.thief) count(from, p.score); say(rnd(SAY.bad)); await wait(2100); if (r !== run) return;
  if (Q.tried.length < 4 && Q.bad.length < 3) stealing(); else nobody();
 }
}
function stealing() { Q.cut.forEach(k => A(k).classList.remove('cut')); Q.cut = []; Q.phase = 'steal'; Snd.steal(); Snd.music('hot'); Stage.mood('steal'); $('.bars')?.remove(); drawSide(); say(rnd(SAY.steal)); }
function thief(i) { if (Q?.phase !== 'steal') return; Q.who = i; Q.thief = true; Q.sel = null; Q.phase = 'answer'; Snd.lock(); Snd.music('tense'); Stage.mood('play'); drawSide(); say(rnd(SAY.thief(voc(G.players[i].name)))); }
function nobody() { G.turn = (Q.owner + 1) % 4; settle(null); A(right()).classList.add('ok'); Snd.music(null); Snd.ask(); Stage.mood('blue'); reveal('sad', rnd(SAY.none)); }
function settle(by) { Q.c.used = true; Q.c.by = by; save(); }
function reveal(m, line) { Q.phase = 'done'; $('.bars')?.remove(); drawVisual(true); drawSide(m); say(line + ' ' + Q.d.f); }
async function count(a, b) { const n = 18; for (let i = 1; i <= n; i++) { const c = $('#cash'); if (!c) return; c.textContent = eur(Math.round((a + (b - a) * i / n) / 100) * 100); if (i % 3 == 0) Snd.coin(); await wait(55); } const c = $('#cash'); if (c) c.textContent = eur(b); }
function life(k) {
 const p = G.players[Q.who]; if (Q.phase !== 'answer' || Q.thief || !p.life[k]) return; p.life[k] = 0; save(); Snd.dbl(); Stage.flash('#ffd166', .35); drawSide(); const open_ = [0, 1, 2, 3].filter(i => !Q.cut.includes(i)), ok = right(), wrong = open_.filter(i => i !== ok);
 if (k === 0) { Q.cut = shuffle(wrong).slice(0, 2); Q.cut.forEach(i => { A(i).classList.remove('in'); A(i).classList.add('cut'); }); say('Du atsakymus suvalgiau. Skanu!'); }
 if (k === 1) { const w = [0, 0, 0, 0], base = Math.max(34, 78 - Q.l * 5) + Math.random() * 12; let rest = 100 - Math.round(base); w[ok] = Math.round(base); wrong.forEach((i, n) => { const v = n === wrong.length - 1 ? rest : Math.round(rest * Math.random() * .7); w[i] = v; rest -= v; });
  $('#visual').innerHTML += `<div class="bars" style="position:absolute">${w.map((v, i) => `<div>${v}%<s></s>${'ABCD'[i]}</div>`).join('')}</div>`; requestAnimationFrame(() => requestAnimationFrame(() => $$('.bars s').forEach((s, i) => s.style.height = w[i] * .72 + '%'))); say('Salė balsavo! Žiūrovai netikri, bet labai protingi.'); if (Q.d.flag || Q.d.emoji) setTimeout(() => $('.bars')?.remove(), 7000); }
 if (k === 2) { const i = Math.random() < .75 ? ok : rnd(wrong); say(rnd(SAY.tip('ABCD'[i]))); }
}

/* ---------- pabaiga ---------- */
function finish() {
 run++; Q = null; show('end'); store.set('game', null); $('#card').hidden = true; const s = G.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score), top = s.filter(p => p.score === s[0].score), nm = top.map(p => p.name).join(', ').replace(/, (?=[^,]*$)/, ' ir ');
 $('#winner').textContent = top.length > 1 ? `Laimi ${nm}!` : `${nm} laimi!`; const rank = p => 1 + s.filter(q => q.score > p.score).length;
 $('#podium').innerHTML = [s[1], s[0], s[2], s[3]].map(p => { const k = rank(p); return `<div class="who ${k === 1 ? 'win happy' : k === 2 ? 'happy' : k === 3 ? 'neutral' : 'sad'}"><div class="pic">${hero(p.i)}</div><div class="step" style="height:calc(${[0, 13, 10, 8, 7][k]}*var(--u))">${esc(p.name)}<span class="money">${eur(p.score)}</span></div></div>`; }).join('');
 Stage.mood('gold'); Stage.flash('#ffd166', .8); Stage.win(); Stage.rain(14); Snd.win(true); Snd.music('theme'); say(rnd(SAY.end(top.length > 1 ? 'Jūs visi' : voc(nm))).replace('Jūs visi šiandien moka', 'Šiandien mokat').replace('Dovanoju tau', top.length > 1 ? 'Dovanoju jums' : 'Dovanoju tau'));
}

/* ---------- meniu ---------- */
const RULES = `<h2>Kaip žaisti</h2><ol><li>Šaukštas parenka, kas pradeda. Tas žaidėjas renkasi temą ir sumą.</li><li>Atsakei teisingai, gauni pinigus ir renkiesi toliau, kol suklysi.</li><li>Suklydai, nieko neprarandi, bet kiti gali <b>vogti</b>. Kas pirmas pakelia ranką, to veikėją ir spauskite.</li><li>Pavogei teisingai, gauni pinigus ir lenta tavo. Suklydai vogdamas, prarandi pusę sumos.</li><li>Niekas neatsakė? Renkasi kitas iš eilės.</li><li>Kiekvienas turi po tris pagalbas: 50:50, salę ir vedėjo patarimą. Vagims jos negalioja.</li><li>Po trimis langeliais slepiasi dviguba suma.</li></ol>`;
function panel(h) { $('.sheet').innerHTML = h; $('#panel').hidden = false; }
function menu() {
 const on = G && !$('#title').classList.contains('on') && !$('#end').classList.contains('on');
 panel(`<h2>Meniu</h2>${on ? `<p>Suklydo pirštas, ne galva? Pataisykite taškus:</p><div class="adj">${G.players.map((p, i) => `<span>${esc(p.name)}</span><button data-adj="${i},-1" aria-label="Atimti">−</button><span class="money" id="adj${i}">${eur(p.score)}</span><button data-adj="${i},1" aria-label="Pridėti">+</button>`).join('')}</div>` : ''}<div class="row"><button class="btn gold" data-m="close">Grįžti</button><button class="btn" data-m="rules">Kaip žaisti</button>${on ? '<button class="btn" data-m="end">Baigti ir skelbti nugalėtoją</button><button class="btn" data-m="title">Į pradžią</button>' : ''}</div>`);
}
function closePanel() { $('#panel').hidden = true; if (Q && $('#cash')) $('#cash').textContent = eur(G.players[Q.who].score); else if ($('#board').classList.contains('on') && !$('#grid').classList.contains('wait')) drawPlayers(); }
async function full() {
 const d = document, e = d.documentElement; try { if (d.fullscreenElement || d.webkitFullscreenElement) { await (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; } await (e.requestFullscreen || e.webkitRequestFullscreen).call(e); await screen.orientation?.lock?.('landscape'); } catch (x) {}
}
if (!document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen) $('#full').hidden = true;
let awake; async function keepAwake() { try { if (!awake || awake.released) awake = await navigator.wakeLock.request('screen'); } catch (e) {} }

document.addEventListener('pointerdown', () => { Snd.init(); }, { passive: true });
document.addEventListener('click', e => {
 Snd.init(); const b = e.target.closest('button'); if (!b) { if (e.target.id === 'panel') closePanel(); return; } if (b.disabled) return; const D = b.dataset;
 if (b.id === 'start') { Snd.tap(); keepAwake(); newGame(); } else if (b.id === 'resume') { keepAwake(); G = store.get('game'); board(); } else if (b.id === 'how') panel(RULES + '<div class="row"><button class="btn gold" data-m="close">Aišku!</button></div>');
 else if (b.id === 'again') title(); else if (b.id === 'menu') menu(); else if (b.id === 'full') full(); else if (b.id === 'snd') { Snd.mute(!Snd.muted); document.body.classList.toggle('muted', Snd.muted); }
 else if (b.classList.contains('cell')) { if (!Q) { const q = b.getBoundingClientRect(); Stage.sparks((q.x + q.width / 2) / innerWidth, (q.y + q.height / 2) / innerHeight); open(+D.t, +D.l); } }
 else if (b.classList.contains('ans')) choose(+D.i); else if (b.id === 'final') confirm_(); else if (b.id === 'next') { Stage.clear(); board(Q.t + '-' + Q.l); } else if (D.thief) thief(+D.thief); else if (b.id === 'nobody') { if (Q?.phase === 'steal') nobody(); } else if (D.life) life(+D.life);
 else if (D.adj) { const [i, s] = D.adj.split(',').map(Number); G.players[i].score += s * 5000; $('#adj' + i).textContent = eur(G.players[i].score); save(); Snd.coin(); }
 else if (D.m) { if (D.m === 'rules') panel(RULES + '<div class="row"><button class="btn gold" data-m="close">Aišku!</button></div>'); else { closePanel(); $('#card').hidden = $('#card').hidden || D.m !== 'close'; if (D.m === 'end') finish(); if (D.m === 'title') title(); } }
});
document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'Escape' && !$('#panel').hidden) return closePanel(); if (!Q || !$('#panel').hidden) return; const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && e.key.length === 1) choose(i); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { keepAwake(); Snd.init(); } });
$('#title').addEventListener('input', () => store.set('names', NAMES.map((n, i) => $('#name' + i).value.trim() || n)));
$$('.hostbox').forEach(h => h.innerHTML = HOST);
title();
