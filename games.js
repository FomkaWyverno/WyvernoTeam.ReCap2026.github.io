'use strict';
(() => {
const q = s => document.querySelector(s);
const calmMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const best = {
  get: k => +localStorage.getItem('wt-' + k) || 0,
  set: (k, v) => localStorage.setItem('wt-' + k, v)
};
const party = () => { if (typeof burst === 'function' && !calmMotion) [.25,.5,.75].forEach((p,i) => setTimeout(() => burst(innerWidth*p, innerHeight*.5, 70), i*180)); };

// ================= гра 1: дракончик-редактор =================
const GOOD = ['брати участь','протягом року','наступний','збігатися','щодо','захід','будь-який','зрештою','колишній','отримувати','наразі','озвучення','українізатор','лаштунки'];
const BAD = {'приймати участь':'брати участь','на протязі року':'протягом року','слідуючий':'наступний','співпадати':'збігатися','на рахунок цього':'щодо цього','міроприємство':'захід','любий варіант':'будь-який варіант','в кінці кінців':'зрештою','бувший':'колишній','получати':'отримувати','вірне рішення':'правильне рішення'};
const cv = q('#gmCanvas'), c = cv.getContext('2d'), W = 640, H = 440;
const dragon = new Image(); dragon.src = 'media/img/logo-winter.webp';
let run = false, raf = 0, x = W/2, dir = 0, words = [], score = 0, lives = 3, caught = [], spawn = 0, last = 0, flash = null;

function hud(){ q('#gmScore').textContent = score; q('#gmLives').textContent = '💜'.repeat(lives) || '—'; q('#gmBest').textContent = best.get('words'); }
function draw(){
  c.clearRect(0,0,W,H);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 18px Segoe UI, sans-serif';
  for (const w of words) {
    const wid = c.measureText(w.t).width + 26;
    c.fillStyle = '#ffffff1f'; c.beginPath(); c.roundRect(w.x - wid/2, w.y - 18, wid, 36, 18); c.fill();
    c.fillStyle = '#f4eefc'; c.fillText(w.t, w.x, w.y);
  }
  c.save(); c.beginPath(); c.arc(x, H-46, 38, 0, 6.29); c.clip();
  if (dragon.complete && dragon.naturalWidth) c.drawImage(dragon, x-38, H-84, 76, 76);
  c.restore();
  if (flash && flash.n-- > 0) { c.fillStyle = flash.c; c.font = '800 22px Segoe UI, sans-serif'; c.fillText(flash.t, W/2, 30); }
}
function step(now){
  if (!run) return;
  const k = Math.min(2.5, (now - last) / 16.7); last = now;
  x = Math.max(40, Math.min(W-40, x + dir*8*k));
  if ((spawn -= k) <= 0) {
    const bad = Math.random() < .42, list = bad ? Object.keys(BAD) : GOOD;
    words.push({t: list[Math.random()*list.length|0], bad, x: 95 + Math.random()*(W-190), y: -20});
    spawn = Math.max(34, 70 - score*1.6);
  }
  const speed = 1.7 + Math.min(3.2, score*.09);
  words = words.filter(w => {
    w.y += speed*k;
    if (w.y > H-90 && w.y < H-30 && Math.abs(w.x - x) < 70) {
      if (w.bad) { sfx('bad'); lives--; caught.push(w.t); flash = {t: `«${w.t}» → «${BAD[w.t]}»`, c: '#ff8a8a', n: 110}; }
      else { sfx('good'); score++; flash = {t: '+1', c: '#8cf59a', n: 30}; }
      hud(); return false;
    }
    return w.y < H + 20;
  });
  draw();
  if (lives <= 0) return over();
  raf = requestAnimationFrame(step);
}
function over(){
  const record = score > best.get('words');
  run = false; dir = 0; setTimeout(() => sfx(record ? 'win' : 'over'), 150);
  if (record) { best.set('words', score); party(); }
  hud();
  const uniq = [...new Set(caught)];
  q('#gmOver').hidden = false;
  q('#gmOverText').innerHTML = `<b>${record ? 'Новий рекорд!' : 'Редактура завершена'}</b><br>Рахунок: ${score}` +
    (uniq.length ? `<small>${uniq.map(t => `${t} → ${BAD[t]}`).join('<br>')}</small>` : '');
  q('#gmStart').textContent = 'Ще раз';
}
q('#gmStart').onclick = () => {
  cancelAnimationFrame(raf);
  run = true; x = W/2; words = []; score = 0; lives = 3; caught = []; spawn = 0; flash = null; last = performance.now();
  q('#gmOver').hidden = true; hud(); cv.focus({preventScroll:true}); raf = requestAnimationFrame(step);
};
const point = e => { const r = cv.getBoundingClientRect(); x = Math.max(40, Math.min(W-40, (e.clientX - r.left) * W / r.width)); };
cv.addEventListener('pointermove', point); cv.addEventListener('pointerdown', point);
addEventListener('keydown', e => { if (!run) return; if (e.key === 'ArrowLeft') { dir = -1; e.preventDefault(); } if (e.key === 'ArrowRight') { dir = 1; e.preventDefault(); } });
addEventListener('keyup', e => { if ((e.key === 'ArrowLeft' && dir < 0) || (e.key === 'ArrowRight' && dir > 0)) dir = 0; });
new IntersectionObserver(es => {
  if (!run) return;
  if (es[0].isIntersecting) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step); }
  else cancelAnimationFrame(raf);
}).observe(cv);
dragon.onload = draw; hud();

// ================= гра 2: пари обкладинок =================
const PICS = [[142,'Detroit'],[291,'FNaF'],[130,'Coffee Talk'],[328,'Boba Teashop'],[150,'Midnight Scenes'],[264,'Night Delivery'],[311,'FNaF 4'],[85,'Aka Manto']];
let open = [], moves = 0, found = 0, lock = false;
function deal(){
  const deck = [...PICS, ...PICS];
  for (let i = deck.length-1; i > 0; i--) { const j = Math.random()*(i+1)|0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
  open = []; moves = 0; found = 0; lock = false;
  q('#gmPairs').innerHTML = deck.map(([n,t]) => `<button class="gm-card" data-n="${n}" aria-label="Закрита картка" data-t="${t}"><span class="gm-in"><span class="gm-back"><img src="media/img/logo-winter.webp" alt=""></span><span class="gm-face"><img src="media/img/p${n}.webp" alt=""><i>${t}</i></span></span></button>`).join('');
  mhud('');
}
function mhud(msg){ const b = best.get('pairs'); q('#gmMoves').textContent = moves; q('#gmPairBest').textContent = b || '—'; q('#gmPairMsg').textContent = msg; }
q('#gmPairs').addEventListener('click', e => {
  const b = e.target.closest('.gm-card'); if (!b || lock || b.classList.contains('up')) return;
  b.classList.add('up'); b.setAttribute('aria-label', b.dataset.t); open.push(b);
  if (open.length < 2) return;
  moves++; const [a, z] = open; open = [];
  if (a.dataset.n === z.dataset.n) {
    a.classList.add('ok'); z.classList.add('ok'); found++;
    if (found === PICS.length) { sfx('win'); if (!best.get('pairs') || moves < best.get('pairs')) best.set('pairs', moves); mhud(`Усі пари за ${moves} ходів 🎉`); party(); return; }
    sfx('match'); mhud('Є пара!');
  } else {
    lock = true; mhud('');
    setTimeout(() => { a.classList.remove('up'); z.classList.remove('up'); a.setAttribute('aria-label','Закрита картка'); z.setAttribute('aria-label','Закрита картка'); lock = false; }, 800);
  }
});
deal();

// перемішування: картки злітаються в колоду, тасуються й розлітаються по місцях
const grid = q('#gmPairs'), cards = () => [...grid.children];
const toCenter = el => { const g = grid.getBoundingClientRect(); return `${g.width/2 - el.offsetLeft + grid.offsetLeft - el.offsetWidth/2}px ${g.height/2 - el.offsetTop + grid.offsetTop - el.offsetHeight/2}px`; };
const tilt = () => `${Math.random()*50 - 25}deg`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const anim = (el, frames, opt) => el.animate(frames, {fill:'both', easing:'cubic-bezier(.3,1.2,.4,1)', ...opt});
let shuffling = false;
q('#gmDeal').onclick = async () => {
  if (shuffling) return;
  if (calmMotion) return deal();
  shuffling = true; lock = true; grid.classList.add('mixing');
  cards().forEach((el, i) => { el.classList.remove('up','ok'); anim(el, [{translate:'0 0', rotate:'0deg'}, {translate:toCenter(el), rotate:tilt()}], {duration:420, delay:i*18}); });
  await sleep(750);
  deal(); lock = true;
  const deck = cards().map(el => ({el, to: toCenter(el), r: tilt()}));
  deck.forEach(({el, to, r}) => anim(el, [{translate:to, rotate:r}, {translate:to, rotate:r}], {duration:1}));
  // кілька разів «тасуємо» колоду
  for (let k = 0; k < 3; k++) {
    sfx('flip');
    deck.forEach(({el, to, r}, i) => anim(el, [{translate:to, rotate:r}, {translate:`calc(${to.split(' ')[0]} + ${(i%2 ? 1 : -1)*(40 + Math.random()*50)}px) ${to.split(' ')[1]}`, rotate:tilt()}, {translate:to, rotate:r}], {duration:230, easing:'ease-in-out'}));
    await sleep(240);
  }
  deck.forEach(({el, to, r}, i) => { anim(el, [{translate:to, rotate:r}, {translate:'0 0', rotate:'0deg'}], {duration:450, delay:i*45}); setTimeout(() => sfx('flip'), i*45); });
  await sleep(450 + deck.length*45 + 50);
  cards().forEach(el => el.getAnimations().forEach(a => a.cancel()));
  grid.classList.remove('mixing'); lock = false; shuffling = false;
};

// картка нахиляється туди, де курсор
if (!calmMotion) {
  const calm = el => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); };
  grid.addEventListener('pointermove', e => {
    const el = e.target.closest('.gm-card'); if (!el || shuffling) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
    el.style.setProperty('--ry', x*70 + 'deg'); el.style.setProperty('--rx', -y*70 + 'deg');
    el.style.setProperty('--mx', (x+.5)*100 + '%'); el.style.setProperty('--my', (y+.5)*100 + '%');
  });
  grid.addEventListener('pointerout', e => { const el = e.target.closest('.gm-card'); if (el && !el.contains(e.relatedTarget)) calm(el); });
}

// ================= івент: українізатор злетів =================
const LAT = {а:'a',б:'b',в:'v',г:'h',ґ:'g',д:'d',е:'e',є:'je',ж:'ż',з:'z',и:'y',і:'i',ї:'ji',й:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'ch',ц:'c',ч:'cz',ш:'sz',щ:'szcz',ь:'’',ю:'ju',я:'ja'};
const latin = s => s.replace(/[а-щьюяєіїґ]/gi, ch => { const r = LAT[ch.toLowerCase()] ?? ch; return ch === ch.toLowerCase() ? r : r[0].toUpperCase() + r.slice(1); });
const TOTAL = 5, SPOTS = ['#overview','#favorites','#moments','#timeline','#thanks'];
let parts = [], got = 0, active = false;
function breakSite(){
  if (active) return; active = true; got = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n =>
    /[а-щьюяєіїґ]/i.test(n.nodeValue) && !n.parentElement.closest('#evHud,script,.modal') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  parts = Array.from({length: TOTAL}, () => []);
  for (let n, i = 0; (n = walker.nextNode()); i++) { const uk = n.nodeValue; n.nodeValue = latin(uk); parts[i % TOTAL].push([n, uk, n.nodeValue]); }
  document.documentElement.classList.add('ev-broken');
  SPOTS.forEach((sel, i) => {
    const b = document.createElement('button');
    b.className = 'ev-file'; b.dataset.i = i; b.innerHTML = '📦<small>.pak</small>'; b.setAttribute('aria-label', 'Файл перекладу ' + (i+1));
    b.style.left = (8 + Math.random()*78) + '%'; b.style.top = (25 + Math.random()*50) + '%';
    const host = q(sel); host.classList.add('ev-host'); host.append(b);
  });
  q('#evHud').hidden = false; evHud('UVAGA! Ukrajinizator zletiv. Znajdy 5 fajliv perekladu.');
}
function evHud(msg){ q('#evCount').textContent = `${got}/${TOTAL}`; q('#evBar').style.width = got/TOTAL*100 + '%'; q('#evMsg').textContent = msg; }
const restore = list => list.forEach(([n, uk, lat]) => { if (n.nodeValue === lat) n.nodeValue = uk; });
function finish(win){
  parts.forEach(restore); active = false;
  document.documentElement.classList.remove('ev-broken');
  document.querySelectorAll('.ev-file').forEach(b => b.remove());
  if (win) { q('#evMsg').textContent = 'Патч встановлено. Ми знову українською! 🇺🇦'; q('#evCount').textContent = '5/5'; party(); setTimeout(() => { if (!active) q('#evHud').hidden = true; }, 5000); }
  else q('#evHud').hidden = true;
}
document.addEventListener('click', e => {
  const f = e.target.closest('.ev-file'); if (!f) return;
  e.stopPropagation();
  restore(parts[+f.dataset.i]); f.remove(); got++; sfx(got === TOTAL ? 'win' : 'file');
  if (typeof burst === 'function' && !calmMotion) burst(e.clientX, e.clientY, 35);
  if (got === TOTAL) { q('#evBar').style.width = '100%'; finish(true); } else evHud(`Fajl vstanovleno! Lyszyloś: ${TOTAL - got}`);
}, true);
q('#evStart').onclick = breakSite;
q('#evHint').onclick = () => { const f = q('.ev-file'); if (f) f.scrollIntoView({block:'center', behavior:'smooth'}); };
q('#evStop').onclick = () => finish(false);
})();
