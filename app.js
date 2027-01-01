(() => {
const C = window.EVENT, $ = id => document.getElementById(id), n = x => Math.round(x).toLocaleString('en-US');
const ic = k => `<i data-lucide="${k}"></i>`;
const MENU = C.menu;
let S, timers = [], run = 0;
const fresh = () => ({ pass: false, joining: 0, sheet: '', net: 'cell', zone: 'gate', tab: 'home', view: innerWidth < 900 ? 'phone' : 'map', thr: C.threshold, ad: C.adoption, order: null, toast: '', log: [], dev: false, g: 0, surge: '', outage: '', zones: C.zones.map(z => ({ ...z })) });
const later = (f, ms) => { const r = run; timers.push(setTimeout(() => r === run && f(), ms)); };
const Z = id => S.zones.find(z => z.id === id);

/* One rule drives the phone, the map and the team view. */
const calc = z => {
  const want = Math.round(z.people * S.ad / 100), room = Math.floor(z.cap * S.thr / 100);
  const on = Math.min(want, room);
  return { want, on, held: want - on, pct: z.cap ? Math.round(on / z.cap * 100) : 0, st: !z.cap ? 'down' : want > room ? 'full' : 'ok' };
};
function log(t, api) { S.log.unshift({ t, api }); S.log.length = Math.min(S.log.length, 6); }
function toast(t) { S.toast = t; later(() => { if (S.toast === t) { S.toast = ''; draw(); } }, 3200); }

function decide(why) {
  if (!S.pass) return;
  const z = Z(S.zone), st = calc(z).st, next = st === 'ok' ? 'wifi' : 'cell', was = S.net;
  S.net = next;
  if (next === 'wifi' && was !== 'wifi') { toast('You’re on venue Wi-Fi'); log(`${z.name}: the phone joined venue Wi-Fi on its own. No password, no login page.`, 'Phone signs in with its pass. Your app makes no call.'); }
  else if (next === 'cell' && was === 'wifi') { toast('Switched to cellular'); log(st === 'down' ? `${z.name}: Wi-Fi is down, so the phone went back to cellular.` : `${z.name}: Wi-Fi is too full, so the phone went back to cellular.`, 'Decision made by the network, not by your app.'); }
  else if (why === 'walk') log(next === 'wifi' ? `Walked to ${z.name} and stayed on Wi-Fi.` : `Walked to ${z.name}. Wi-Fi ${st === 'down' ? 'is down' : 'is full'}, so the phone stays on cellular.`);
}
const act = {
  ask() { S.sheet = 'allow'; S.tab = 'home'; },
  deny() { S.sheet = ''; log('The fan said no. Nothing was installed and the app still works on cellular.'); },
  allow() {
    if (S.pass || S.joining) return;
    S.sheet = ''; S.joining = 1; log('The fan said yes to automatic Wi-Fi.', 'POST /preset/profile/generate/');
    later(() => { if (S.joining) { S.joining = 2; draw(); } }, 800); later(() => { if (S.joining) { S.joining = 3; draw(); } }, 1600);
    later(finishJoin, 2400);
  },
  off() { S.sheet = 'off'; },
  keep() { S.sheet = ''; },
  remove() { S.sheet = ''; S.pass = false; S.net = 'cell'; S.joining = 0; toast('Automatic Wi-Fi is off'); log('The fan turned it off. The pass was cancelled.', 'DELETE /partners/{partner_id}/users/{subscriber_id}/'); },
  tab(v) { S.tab = v; },
  order(v) {
    if (S.order && S.order.st === 'sending') return;
    const fast = S.net === 'wifi', o = S.order = { i: +v, st: 'sending', fast };
    later(() => { if (S.order === o) { o.st = 'done'; log(`Ordered a ${MENU[o.i][0].toLowerCase()} over ${fast ? 'Wi-Fi' : 'cellular'}. Sample order, nothing charged.`); draw(); } }, fast ? 700 : 3500);
  },
  walk(v) { if (v === S.zone) return; S.zone = v; if (S.pass) decide('walk'); else log(`Walked to ${Z(v).name}. Still on cellular, because automatic Wi-Fi is off.`); },
  surge() {
    const z = Z(C.surge.zone), b = C.zones.find(q => q.id === z.id);
    if (S.surge) { S.surge = ''; z.people = b.people; z.cap = b.cap; log(`The crowd at ${z.name} cleared.`); }
    else { S.surge = 'open'; z.people = C.surge.people; log(`Headliner starts. ${n(z.people)} people move to ${z.name}.`); }
    decide();
  },
  outage() {
    const z = Z(C.outage.zone), b = C.zones.find(q => q.id === z.id);
    if (S.outage) { S.outage = ''; z.cap = b.cap; log(`${z.name} Wi-Fi is back to normal.`); }
    else { S.outage = 'open'; z.cap = 0; log(`${z.name} Wi-Fi lost power.`); }
    decide();
  },
  approve(v) { S[v] = 'fixed'; const z = Z(C[v].zone); z.cap = C[v].fixCap; log(v === 'surge' ? `Approved by the venue team: two portable Wi-Fi units switched on at ${z.name}.` : `Approved by the venue team: nearby units now cover ${z.name} while a technician is sent.`); decide(); },
  dismiss(v) { S[v] = 'dismissed'; log('The venue team declined the suggestion. Nothing changed.'); },
  view(v) { S.view = v; }
};
function finishJoin() { if (!S.joining) return; S.joining = 0; S.pass = true; decide(); if (S.net === 'cell') log('Pass installed. The phone will join when an area has room.'); draw(); }

/* Guided demo: each step sets up whatever it needs, so clicking around never breaks it. */
const ensurePass = () => { if (!S.pass) { S.sheet = ''; S.joining = 0; S.pass = true; decide(); } };
const need = (k, on) => { if (on ? S[k] !== 'open' : S[k]) { act[k](); if (on && S[k] !== 'open') act[k](); } };
const G = [
  ['A fan walks in on slow, crowded cellular. They open EventPulse.', 'Turn on Wi-Fi', () => { if (!S.pass && !S.joining) act.ask(); S.view = 'phone'; S.tab = 'home'; }],
  ['EventPulse asks once. The phone shows its own permission box.', 'Tap Allow', () => { if (!S.pass) act.allow(); S.view = 'phone'; }],
  ['That was the only setup. From now on the phone joins on its own.', 'Walk to Food Row', () => { ensurePass(); act.walk('food'); S.view = 'map'; }],
  ['The fan moved areas and stayed connected. Now they order food.', 'Order brisket', () => { ensurePass(); S.tab = 'order'; S.order = null; act.order(0); S.view = 'phone'; }],
  ['The order goes through fast. Next, the headliner starts and 2,400 people crowd in.', 'Start the concert', () => { ensurePass(); need('surge', true); act.walk('concert'); S.tab = 'home'; S.view = 'map'; }],
  ['Concert Wi-Fi is full, so the phone keeps its cellular signal. The venue team gets a suggestion.', 'See the suggestion', () => { need('surge', true); S.view = 'team'; }],
  ['The AI agent suggests a fix. A person decides.', 'Approve the fix', () => { need('surge', true); act.approve('surge'); S.view = innerWidth < 900 ? 'phone' : 'team'; }],
  ['There is room again, so the fan’s phone is back on Wi-Fi. That is the whole story.', 'Play it again', () => reset()]
];
function guide() { const i = S.g, f = G[i][2]; f(); if (i < G.length - 1) S.g = i + 1; draw(); }

function phone() {
  const wifi = S.net === 'wifi', z = Z(S.zone), st = calc(z).st;
  $('status').innerHTML = `<span>7:42</span><span>${wifi ? ic('wifi') + 'Wi-Fi' : ic('signal') + '5G, busy'}</span>`;
  let net;
  if (S.joining) net = `<div class="net"><h3>Connecting you</h3><ul class="steps" style="padding:0;margin:0">${['Making a pass for this phone', 'Adding it to your Wi-Fi settings', 'Finding venue Wi-Fi'].map((t, i) => `<li class="${i + 1 < S.joining ? 'done' : i + 1 === S.joining ? 'now' : ''}">${ic(i + 1 < S.joining ? 'check' : i + 1 === S.joining ? 'loader-circle' : 'circle')}${t}</li>`).join('')}</ul></div>`;
  else if (!S.pass) net = `<div class="net wait"><h3>${ic('signal')}Cellular is crowded here</h3><p>Join venue Wi-Fi automatically, here and in every area. Set up once, no password.</p><button class="btn" data-a="ask">Turn on automatic Wi-Fi</button></div>`;
  else if (wifi) net = `<div class="net ok"><h3>${ic('wifi')}On venue Wi-Fi</h3><p>${z.name}. You’ll stay connected as you move around.</p><button class="btn ghost" data-a="off">Turn off</button></div>`;
  else net = `<div class="net wait"><h3>${ic('signal')}On cellular for now</h3><p>${st === 'down' ? `Wi-Fi at ${z.name} is down.` : `Wi-Fi at ${z.name} is full.`} You’ll rejoin on your own when there’s room.</p><button class="btn ghost" data-a="off">Turn off</button></div>`;
  let h;
  if (S.tab === 'home') h = `<div class="hero"><div><h2>${C.name.replace('&', '&amp;')}</h2><p class="muted">${C.place}</p></div></div><div class="in">${net}<div class="cam ${wifi ? '' : 'low'}"><i class="pic"></i><p>${wifi ? 'Pit camera, sharp on Wi-Fi (sample image)' : 'Pit camera is waiting for a better signal'}</p></div></div>`;
  else {
    const o = S.order;
    h = `<div class="in"><h2>Order from Food Row</h2>${o ? `<div class="net ${o.st === 'done' ? 'ok' : 'wait'}" role="status"><h3>${ic(o.st === 'done' ? 'check' : 'loader-circle')}${o.st === 'done' ? 'Order placed' : 'Sending your order'}</h3><p>${MENU[o.i][0]}. ${o.st === 'done' ? 'Pickup in 8 minutes. Sample order, nothing charged.' : o.fast ? 'Sending over Wi-Fi.' : 'Cellular is slow right now.'}</p></div>` : ''}${MENU.map((m, i) => `<div class="item"><div><p>${m[0]}</p><p>$${m[1]}</p></div><button class="btn ghost" data-a="order" data-v="${i}" ${o && o.st === 'sending' ? 'disabled' : ''} aria-label="Order ${m[0]}">Order</button></div>`).join('')}</div>`;
  }
  $('screen').innerHTML = h;
  $('pnav').innerHTML = [['home', 'house', 'Home'], ['order', 'utensils', 'Order']].map(t => `<button data-a="tab" data-v="${t[0]}" ${S.tab === t[0] ? 'aria-current="page"' : ''}>${ic(t[1])}${t[2]}</button>`).join('');
  $('sheet').innerHTML = (S.toast ? `<div class="toast" role="status">${S.toast}</div>` : '') + (S.sheet === 'allow' ? `<div class="sheet" role="dialog" aria-labelledby="shH"><div><h3 id="shH">Let EventPulse add a Wi-Fi pass?</h3><p>Your phone will join this venue’s Wi-Fi on its own. You can turn it off any time.</p><button class="btn" data-a="allow">Allow</button><button class="btn ghost" data-a="deny">Not now</button><small>Simulated. Your real device is not changed.</small></div></div>` : S.sheet === 'off' ? `<div class="sheet" role="dialog" aria-labelledby="shH"><div><h3 id="shH">Turn off automatic Wi-Fi?</h3><p>Your pass will be cancelled and this phone will use cellular.</p><button class="btn" data-a="remove">Turn off</button><button class="btn ghost" data-a="keep">Keep it on</button></div></div>` : '');
}
function map() {
  $('plan').innerHTML = S.zones.map(z => { const c = calc(z); return `<button class="z ${c.st} ${z.id === S.zone ? 'here' : ''}" data-a="walk" data-v="${z.id}" ${z.id === S.zone ? 'aria-current="location"' : ''} style="left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.h}%"><b>${z.name}</b><span><span class="s">${c.st === 'down' ? 'Wi-Fi down' : c.st === 'full' ? 'Wi-Fi full' : c.pct + '% full'}</span><span class="bar" style="display:block"><i style="width:${c.pct}%"></i></span></span></button>`; }).join('');
  const z = Z(S.zone); let me = $('me');
  if (!me) { me = document.createElement('div'); me.id = 'me'; me.className = 'me'; }
  const pos = [me.style.left, me.style.top]; me.innerHTML = ic(S.net === 'wifi' ? 'wifi' : 'signal') + 'Fan'; $('planWrap').append(me);
  const to = [z.x + z.w / 2 + '%', z.y + z.h * .55 + '%'];
  if (pos[0] !== to[0] || pos[1] !== to[1]) { me.style.left = to[0]; me.style.top = to[1]; }
  $('surge').textContent = S.surge ? 'Clear the concert crowd' : 'Concert crowd arrives'; $('outage').textContent = S.outage ? 'Restore Expo Wi-Fi' : 'Expo Wi-Fi loses power';
  $('log').innerHTML = S.log.length ? S.log.map(l => `<li>${l.t}${S.dev && l.api ? `<code>${l.api}</code>` : ''}</li>`).join('') : '<li class="muted">Nothing yet. Turn on automatic Wi-Fi on the phone, or tap an area.</li>';
}
function team() {
  const r = S.zones.map(z => ({ z, c: calc(z) })), sum = f => r.reduce((a, x) => a + f(x), 0);
  $('tCrowd').textContent = n(sum(x => x.z.people)); $('nOn').textContent = n(sum(x => x.c.on)); $('nHeld').textContent = n(sum(x => x.c.held)); $('nBad').textContent = r.filter(x => x.c.st !== 'ok').length;
  $('rows').innerHTML = r.map(({ z, c }) => `<tr><td>${z.name}</td><td class="n">${n(z.people)}</td><td class="n">${n(c.on)}</td><td class="n">${n(c.held)}</td><td class="n">${c.st === 'down' ? 'Down' : c.pct + '%'}</td></tr>`).join('');
  const A = [];
  if (S.surge === 'open') { const c = calc(Z(C.surge.zone)); A.push(['surge', c.held ? `Concert Stage is full. ${n(c.held)} fans are on cellular.` : 'Concert Stage is getting crowded.', 'Suggestion: switch on two portable Wi-Fi units already on site.']); }
  if (S.outage === 'open') A.push(['outage', 'Expo Floor Wi-Fi is down.', 'Suggestion: cover it from nearby units at reduced speed and send a technician.']);
  const done = ['surge', 'outage'].filter(k => S[k] === 'fixed').length;
  $('agent').innerHTML = A.length ? A.map(a => `<div class="ag act"><h3>${ic('triangle-alert')}${a[1]}</h3><p>${a[2]}</p><div class="row"><button class="btn" data-a="approve" data-v="${a[0]}">Approve</button><button class="btn ghost" data-a="dismiss" data-v="${a[0]}">Decline</button></div><p class="muted">AI network agent, simulated. It acts only after approval.</p></div>`).join('') : `<div class="ag"><h3>${ic('check')}${done ? 'Fix applied. Nothing else needs you.' : 'Nothing needs a decision.'}</h3><p class="muted">AI network agent, simulated. Problems appear here with a suggested fix.</p></div>`;
  $('oThr').textContent = S.thr + '%'; $('oAd').textContent = S.ad + '%'; $('rThr').value = S.thr; $('rAd').value = S.ad;
}
function money() {
  const v = k => Math.max(0, +$(k).value || 0), s = Math.min(100, v('cS')), out = v('cV') * s / 100 * v('cG') * v('cR');
  $('cOut').textContent = '$' + n(out); $('cMath').textContent = `= ${n(v('cV'))} visitors × ${s}% × ${v('cG')} GB × $${v('cR').toFixed(2)}`;
}
function draw() {
  const a = document.activeElement, key = a && a.dataset && a.dataset.a ? `[data-a="${a.dataset.a}"]${a.dataset.v ? `[data-v="${a.dataset.v}"]` : ''}` : '', sc = $('screen').scrollTop, hadSheet = !!document.querySelector('.sheet');
  phone(); map(); team(); $('screen').scrollTop = sc;
  const wide = innerWidth >= 900; if (wide && S.view === 'phone') S.view = 'map';
  document.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== S.view && !(wide && p.dataset.pane === 'phone'));
  document.querySelectorAll('[data-tab]').forEach(t => t.setAttribute('aria-selected', t.dataset.tab === S.view));
  $('gStep').textContent = `Guided demo, step ${S.g + 1} of ${G.length}`; $('gCap').textContent = G[S.g][0]; $('gNext').textContent = G[S.g][1];
  lucide.createIcons();
  const el = (S.sheet && !hadSheet && a && a.closest('.phone')) ? document.querySelector('.sheet .btn') : key && document.querySelector(key); if (el) el.focus({ preventScroll: true });
}
function reset() { run++; timers.forEach(clearTimeout); timers = []; S = fresh(); $('dev').checked = false; for (const k in C.calc) $('c' + k).value = C.calc[k]; money(); draw(); }

$('plan').outerHTML = '<div class="plan" id="planWrap"><div id="plan"></div></div>';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) { act[b.dataset.a](b.dataset.v); return draw(); }
  const t = e.target.closest('[data-tab]'); if (t) { S.view = t.dataset.tab; draw(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.sheet) { S.sheet = ''; draw(); } });
$('gNext').onclick = guide; $('reset').onclick = reset; $('surge').onclick = () => { act.surge(); draw(); }; $('outage').onclick = () => { act.outage(); draw(); };
$('dev').onchange = e => { S.dev = e.target.checked; draw(); };
$('rThr').oninput = e => { S.thr = +e.target.value; decide(); draw(); }; $('rAd').oninput = e => { S.ad = +e.target.value; decide(); draw(); };
['cV', 'cS', 'cG', 'cR'].forEach(k => $(k).oninput = money);
let w = innerWidth; addEventListener('resize', () => { if ((w < 900) !== (innerWidth < 900)) draw(); w = innerWidth; });
reset();
})();
