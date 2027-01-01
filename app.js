'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const img = n => `media/img/p${n}.webp`;
const MON = ['Січ','Лют','Бер','Кві','Тра','Чер','Лип','Сер','Вер','Жов','Лис','Гру'];

// ---------- дані, пораховані з експорту каналу ----------
const FULL = ['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
const POSTS = [8,29,20,37,14,20,34,33,29,27,33,35];
const OWN = [5,21,11,22,5,14,24,20,22,22,30,27];
const REACT = [176,340,327,336,170,160,457,310,302,237,370,502];
const NOTES = [
  'Ми пообіцяли: Detroit не зупиняємо. Почали викладати переклади в LBK Launcher.',
  'Пекельний лютий: шість горорів Chilla’s Art за чотири дні та Coffee Talk Episode 2.',
  'Велике оновлення локалізації Detroit: Become Human та анонс ексклюзивності в LBK.',
  'Midnight Scenes, Plants vs. Zombies від друзів, демо розробки Detroit і власний TikTok.',
  'Road 96 у роботі, а ще підготовка до FanCon.',
  'FanCon 2026: вперше наживо!',
  'Night Delivery, старт серії FNaF і перші голосові від адмінів.',
  'FNaF 1 з повним озвученням. Перший збір на дубляж закрито!',
  '500 людей, FNaF 4 та FNaF 2, дубльоване інтро Detroit.',
  '500+ підписників, The Boba Teashop, Creepy Shift, Silent Wounds.',
  'FNaF 3 та 141 роль, розіслана акторам Detroit.',
  'Найтепліший місяць за реакціями: 17 розділів Detroit у дубляжі та Різдво з Хлоєю.'
];

// ---------- плитки ----------
const statTiles = [
  {html:`<h3 class="tile-head"><span>Wyverno Team:</span><br>ПІДСУМОК <b>2026</b></h3>
    <div><div class="tile-num" data-count="319">0</div><div class="tile-cap">постів за рік<small>▲ на 233 більше, ніж торік</small></div></div>
    <div class="tile-subs"><div><b data-count="223">0</b><small>Власні</small></div><div><b data-count="285">0</b><small>Фото</small></div><div><b data-count="50">0</b><small>Відео</small></div></div>`},
  {html:`<div class="skew"><div class="tile-num" data-count="3687">0</div><div class="tile-cap">реакцій від вас за рік.<br>У 3,5 раза більше, ніж торік.</div></div>
    <div class="tile-subs"><div><b data-count="1731">0</b><small>❤ сердечок</small></div><div><b data-count="486">0</b><small>🔥 вогників</small></div></div>`},
  {html:`<div class="skew"><div class="tile-num" data-count="642">0</div><div class="tile-cap">підписників на кінець року.<br>+459 із січня.</div></div>
    <div class="tile-subs"><div><b data-count="175">0</b><small>днів із постами</small></div><div><b data-count="12">0</b><small>найдовша серія днів</small></div></div>`}
];

const games = [
  {key:'detroit', title:'Detroit: Become Human', cover:142, a:'25', al:'Постів', b:'459', bl:'Реакцій', color:'#5fd0ff',
   tag:'Андроїди заговорили українською.', months:[2,2,2,2,0,0,2,0,0,2,5,8],
   stats:[['17','розділів дублюються одночасно'],['91','роль записана'],['51','актор задіяний'],['138','різних ролей']],
   note:'Оновлення плануємо на січень–лютий 2027, а повне — до кінця літа.', shots:[390,142,43,44,45]},
  {key:'fnaf', title:'Five Nights at Freddy’s', cover:291, a:'27', al:'Постів', b:'293', bl:'Реакцій', color:'#ffb347',
   tag:'Пʼять ночей, і кожна українською.', months:[0,0,0,0,0,0,2,8,8,6,1,2],
   stats:[['4','частини перекладено'],['2410 ₴','зібрано на дубляж FNaF 2'],['1350 ₴','зібрано на дубляж FNaF 3'],['5-та','Sister Location уже в роботі']],
   note:'Перші наші проєкти з повним озвученням. Ви закривали збори швидше, ніж ми встигали дякувати.', shots:[298,299,300,361,362,363,314,311,351]},
  {key:'horror', title:'Інді-горори', cover:110, a:'16', al:'Постів', b:'173', bl:'Реакцій', color:'#ff5b5b',
   tag:'Там моторошно. Але зрозуміло.', months:[0,8,0,1,0,0,2,0,1,2,2,0],
   stats:[['6','горорів Chilla’s Art за 4 дні'],['8','постів у самому лютому'],['28.10','день двох релізів']],
   note:'The Bathhouse, Night Security, The Caregiver, Inunaki Tunnel, The Closing Shift, Parasocial, Night Delivery, Creepy Shift, Silent Wounds.', shots:[110,111,112,113,114,116,264,330,331]}
];

$('#statTiles').innerHTML = statTiles.map((t,i) => `<div class="tile reveal"><img class="tile-pet pet-${i}" src="${img([339,360,137][i])}" alt="">${t.html}</div>`).join('');
$('#gameTiles').innerHTML = games.map((g,i) => `<div class="tile tile-game reveal" data-game="${i}" tabindex="0" role="button">
  <img src="${img(g.tile||g.cover)}" alt=""><h3>${g.title}</h3>
  <div class="tile-subs"><div><b>${g.a}</b><small>${g.al}</small></div><div><b>${g.b}</b><small>${g.bl}</small></div></div></div>`).join('');

const bars = (arr) => { const max = Math.max(...arr,1); return `<div class="fav-bars">${arr.map((v,i) =>
  `<div class="fav-col">${v||''}<i style="--h:${v/max*80}%"></i>${MON[i]}</div>`).join('')}</div>`; };

$('#favList').innerHTML = games.map(g => `<article class="fav reveal" id="fav-${g.key}">
  <img class="fav-bg" src="${img(g.cover)}" alt="" loading="lazy">
  <div class="wrap"><h3>${g.title}</h3><p class="fav-tag">${g.tag}</p>
  <div class="fav-stats">${g.stats.map(s=>`<div><b>${s[0]}</b><small>${s[1]}</small></div>`).join('')}</div>
  <p class="lead" style="text-align:left">Коли ми про це писали</p>${bars(g.months)}
  <p style="margin-top:18px;max-width:640px">${g.note}</p>
  <div class="shots">${g.shots.map(n=>`<img class="zoom" src="${img(n)}" alt="${g.title}" loading="lazy">`).join('')}</div></div></article>`).join('');

// ---------- порівняння ----------
const cmp = [['Постів',319,86],['Реакцій',3687,1046],['Фото',285,86],['Відео',50,8],['Хвилин відео',79,25],['Днів із постами',175,60],['Найдовша серія днів',12,5],['Підписників',642,200,'торік: 200 у травні 2025']];
$('#compare').innerHTML = cmp.map(([n,a,b,extra]) => { const max = Math.max(a,b)*1.12; return `<div class="cmp-item">
  <div class="cmp-label"><span>${n}: ${a}</span><em>×${(a/b).toFixed(1).replace('.',',')}</em></div>
  <div class="cmp-bar"><div class="cmp-fill" style="--w:${a/max*100}%"></div><div class="cmp-mark" style="--m:${b/max*100}%"></div></div>
  <div class="cmp-prev">${extra||'2025: '+b}</div></div>`; }).join('');

// ---------- бублик ----------
const donut = [['Власні пости Wyverno',223,'var(--a)'],['Little Bit (LBK Launcher)',34,'var(--a3)'],['Інші друзі та репости',62,'var(--a2)']];
const C = 2*Math.PI*45; let off = 0;
$('#donut').innerHTML = donut.map(([n,v,c]) => { const len = v/319*C; const s = `<circle cx="60" cy="60" r="45" style="stroke:${c}" stroke-dasharray="0 ${C}" data-len="${len}" stroke-dashoffset="${-off}"/>`; off += len; return s; }).join('');
$('#donutLegend').innerHTML = donut.map(([n,v,c]) => `<li><i style="background:${c}"></i>${n} — <b>${Math.round(v/319*100)}%</b></li>`).join('');

const emo = [['❤️',1731],['🔥',486],['🫡',332],['👍',185],['🤯',174],['🥰',145],['😱',143],['🎄',124],['🕊',113],['🤩',107]];
$('#emojis').innerHTML = emo.map(([e,v]) => `<div class="emo-row"><span>${e}</span><div><i style="--w:${Math.max(6,v/1731*100)}%"></i></div><b>${v}</b></div>`).join('');

// ---------- павутинна діаграма ----------
const axes = [['FNaF',27],['Detroit',25],['Друзі з LBK',27],['Горори',16],['ЗСУ та збори',15]];
const pt = (i,r) => { const a = -Math.PI/2 + i*2*Math.PI/axes.length; return [110+Math.cos(a)*r, 110+Math.sin(a)*r]; };
const poly = rs => rs.map((r,i)=>pt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ');
$('#radar').innerHTML = [30,60,90].map(r=>`<polygon class="grid" points="${poly(axes.map(()=>r))}"/>`).join('')
  + `<polygon class="shape" points="${poly(axes.map(a=>a[1]/27*90))}"/>`
  + axes.map((a,i)=>{ const [x,y]=pt(i,104); const anchor = x>125?'start':x<95?'end':'middle'; return `<text x="${x}" y="${y}" text-anchor="${anchor}">${a[0]} · ${a[1]}</text>`; }).join('');

$('#numbers').innerHTML = [['Повідомлень у каналі',460],['Фотографій',285],['Відео',50],['Голосових від адмінів',2],['Днів із постами',175],['Реакцій на пост у середньому','11,6'],['Найреакційніший місяць','грудень'],['Улюблені години постів','17:00 і 21:00']]
  .map(([n,v]) => `<li><span>${n}</span><i></i><b>${v}</b></li>`).join('');

// ---------- місяці ----------
const monthSets = [
  {name:'Пости', data:POSTS, split:true},
  {name:'Реакції', data:REACT}
];
$('#monthTabs').innerHTML = monthSets.map((s,i)=>`<button data-set="${i}" class="${i?'':'on'}">${s.name}</button>`).join('');
const chart = $('#monthChart');
chart.innerHTML = MON.map((m,i)=>`<div class="month-col" data-m="${i}"><b></b><div class="month-stack"><i></i><i></i></div>${m}</div>`).join('');
let curSet = 0;
function drawMonths(k){
  curSet = k;
  const s = monthSets[k], max = Math.max(...s.data);
  $$('.month-col').forEach((col,i) => {
    col.querySelector('b').textContent = s.data[i];
    const st = col.querySelector('.month-stack'); st.style.setProperty('--h', s.data[i]/max*82+'%');
    const [top,bot] = st.children; const own = s.split ? OWN[i]/POSTS[i]*100 : 100;
    top.style.setProperty('--p', (100-own)+'%'); bot.style.setProperty('--p', own+'%');
    // зверху репости, знизу власні
    bot.style.background = 'var(--a)'; bot.style.opacity = 1; top.style.background = 'var(--a3)'; top.style.opacity = .65;
  });
}
function monthNote(i){ $('#monthNote').innerHTML = `<b>${FULL[i]}:</b> ${NOTES[i]}<br><small style="color:var(--dim)">${POSTS[i]} постів (${OWN[i]} власних), ${REACT[i]} реакцій</small>`; }
drawMonths(0); monthNote(11);
$('#monthTabs').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; $$('#monthTabs button').forEach(x=>x.classList.toggle('on',x===b)); drawMonths(+b.dataset.set); });
chart.addEventListener('mouseover', e => { const c = e.target.closest('.month-col'); if(c) monthNote(+c.dataset.m); });
chart.addEventListener('click', e => { const c = e.target.closest('.month-col'); if(c) monthNote(+c.dataset.m); });

// ---------- кліпи ----------
const CLIPS = window.CLIPS_DATA || [];
$('#vidGrid').innerHTML = CLIPS.map((c,i)=>`<figure class="vid-card reveal" data-clip="${i}" tabindex="0" role="button">
  <video muted loop playsinline preload="none" poster="media/clip/${c.f}.jpg" src="media/clip/${c.f}.mp4" width="${c.w}" height="${c.h}"></video>
  <span class="vid-play">▶</span><figcaption class="vid-text"><b>${c.t}</b><small>${c.d}</small></figcaption></figure>`).join('');

const VOICES = window.VOICE_DATA || [];
$('#voices').innerHTML = VOICES.map((v,i)=>`<div class="voice"><div class="voice-top"><button data-voice="${i}" aria-label="Слухати">▶</button>
  <div class="voice-wave">${Array.from({length:28},(_,k)=>`<i style="--h:${8+Math.abs(Math.sin(k*1.7+i*3))*24}px;--d:${k*-.07}s"></i>`).join('')}</div></div>
  <p><b>${v.t}</b><br>${v.q}</p><audio preload="none" src="media/clip/${v.f}"></audio></div>`).join('');
$('#voices').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  const box = b.closest('.voice'), a = box.querySelector('audio');
  if(a.paused){ $$('.voice audio').forEach(x=>x.pause()); a.play(); } else a.pause();
});
$$('.voice audio').forEach(a => { const box = a.closest('.voice'), b = box.querySelector('button');
  a.onplay = () => { box.classList.add('playing'); b.textContent='❚❚'; };
  a.onpause = a.onended = () => { box.classList.remove('playing'); b.textContent='▶'; };
});

// ---------- досягнення ----------
const ach = [
  ['<img src="media/img/logo-winter.webp" alt="">','Півтисячі вівернят','500 людей у спільноті, а на кінець року вже 642'],
  ['🎙','Заговорили голосом','Перша гра з повним нашим озвученням: FNaF 1, 21 серпня'],
  ['🐻','Нічна зміна ×4','Переклали FNaF 1, 2, 3 та 4'],
  ['👻','Пекельна шістка','6 горорів Chilla’s Art за 8–11 лютого'],
  ['🤖','Я живий','Велике оновлення локалізації Detroit, 21 березня'],
  ['🎭','141 роль','Кожному з 50 акторів Detroit надіслали завдання'],
  ['🎪','Вийшли в люди','Побували на FanCon 2026 у Києві'],
  ['☕','Бариста','Coffee Talk Episode 2 та The Boba Teashop'],
  ['💰','Збір закрито','FNaF 2: 2410 ₴ за 12 днів']
];
$('#achievements').innerHTML = ach.map(([e,t,d])=>`<div class="ach reveal"><div class="ach-ico">${e}</div><div><b>${t}</b><small>${d}</small></div></div>`).join('');

// ---------- топ-пости ----------
const topList = [
  [44,'29 грудня','Підсумок по Detroit: 17 розділів у дубляжі, 91 записана роль','32 реакції'],
  [364,'25 грудня','Хлоя вітає з Різдвом у нашому дубляжі','31 реакція',`media/clip/chloe-xmas.jpg`],
  [142,'21 березня','«Чекаєте?) 🥹» — за три години вийшло оновлення','31 реакція'],
  [272,'21 липня','Сторінки майбутніх релізів у LBK Launcher','28 реакцій'],
  [370,'11 грудня','«Відьмак 4» отримає українське озвучення','27 реакцій'],
  [306,'1 вересня','Нас уже 500!','22 реакції']
];
$('#topPosts').innerHTML = topList.map(([n,d,t,r,alt])=>`<article class="post reveal"><img class="zoom" src="${alt||img(n)}" alt="" loading="lazy"><div><small>${d}</small><b>${t}</b><span>${r}</span></div></article>`).join('');

// ---------- FanCon ----------
const fan = [204,258,232,229,206,227,218,217,207,222];
$('#fanconStrip').innerHTML = [...fan,...fan].map(n=>`<img class="zoom" src="${img(n)}" alt="FanCon 2026" loading="lazy">`).join('');

// ---------- хронологія ----------
const TL = [
  ['Січень',[],'Новий рік із Хлоєю. Обіцяємо не зупиняти Detroit. Починаємо викладати переклади на lbklauncher.'],
  ['Лютий',[110,111,112,113,114,116,130],'The Bathhouse, Night Security, The Caregiver, Inunaki Tunnel, The Closing Shift, Parasocial, Coffee Talk Ep.2'],
  ['Березень',[143,4,137],'Оновлення Detroit (текст і дубляж глав), Doki Doki Literature Club Plus у лаунчері, анонс ексклюзивності Detroit в LBK'],
  ['Квітень',[150,174],'Midnight Scenes: From the Woods, демо розробки Detroit, TikTok команди'],
  ['Травень',[],'Road 96 у перекладі, демо розробки тривають'],
  ['Червень',[204,258,232],'FanCon 2026'],
  ['Липень',[264],'Night Delivery, беремося за FNaF, шлях до майбутніх релізів'],
  ['Серпень',[291,277],'Five Nights at Freddy’s з повним озвученням, збір на дубляж FNaF 2'],
  ['Вересень',[311,314,306],'FNaF 4, FNaF 2, дубльоване інтро Detroit, 500 людей'],
  ['Жовтень',[328,330,331],'The Boba Teashop, Creepy Shift: Roadside Diner, Silent Wounds: The Doll'],
  ['Листопад',[351],'Five Nights at Freddy’s 3, актори отримали 18 розділів Detroit'],
  ['Грудень',[390,391,88],'17 розділів у дубляжі, міні-патч FNaF 2, Різдво та Новий рік']
];
$('#tl').insertAdjacentHTML('beforeend', TL.map(([m,c,t])=>`<div class="tl-month reveal"><h3>${m}</h3>${c.length?`<div class="tl-covers">${c.map(n=>`<img class="zoom" src="${img(n)}" alt="" loading="lazy">`).join('')}</div>`:''}<p>${t}</p></div>`).join(''));

// ---------- інші роки ----------
const YEARS = {
  '2026':{nums:[[319,'постів'],[3687,'реакцій'],[642,'підписників'],[175,'днів із постами']], text:'Рік дубляжу, FanCon і великої спільноти. Ви зараз тут.', covers:[[142,'Detroit'],[291,'FNaF'],[130,'Coffee Talk 2'],[328,'Boba Teashop'],[264,'Night Delivery'],[150,'Midnight Scenes']]},
  '2025':{nums:[[86,'постів'],[1046,'реакцій'],[200,'підписників у травні'],[60,'днів із постами']], text:'Старт локалізації Detroit, офіційні локалізації та багато японських горорів.', covers:[[31,'Stories Untold'],[40,'Голодне ягня'],[57,'Hellcard'],[59,'Last Report'],[60,'Who’s at the Door'],[62,'Jisatsu'],[85,'Aka Manto'],[86,'Onryo'],[89,'The Ghost Train'],[142,'Detroit: старт'],[71,'The ABC Murders'],[76,'Bendy (портування)']]},
  '2024':{nums:[[22,'пости'],[148,'реакцій'],[4,'роки дружби попереду'],[12,'днів із постами']], text:'Усе почалося з Doki Doki Literature Club Plus, яку роздавали в Epic. Тоді ми ще не знали, чим це закінчиться.', covers:[[4,'Doki Doki LC+'],[7,'Fears to Fathom'],[12,'Fears to Fathom 5'],[14,'Corpse Factory'],[9,'Home Alone']]}
};
YEARS['2024'].nums[2] = [5,'епізодів Fears to Fathom'];
$('#yearTabs').innerHTML = Object.keys(YEARS).sort().reverse().map(y=>`<button data-y="${y}" class="${y==='2026'?'on':''}">${y}</button>`).join('');
function showYear(y){
  const d = YEARS[y];
  document.documentElement.dataset.year = y;
  $$('#yearTabs button').forEach(b=>b.classList.toggle('on',b.dataset.y===y));
  $('#yearBody').innerHTML = `<div class="year-nums">${d.nums.map(n=>`<div><b>${n[0]}</b><small>${n[1]}</small></div>`).join('')}</div><p class="lead">${d.text}</p>
    <div class="year-body-grid">${d.covers.map(([n,t],i)=>`<figure style="animation-delay:${i*60}ms"><img class="zoom" src="${img(n)}" alt="${t}">${t}</figure>`).join('')}</div>`;
}
showYear('2026');
$('#yearTabs').addEventListener('click', e => { const b = e.target.closest('button'); if(b) showYear(b.dataset.y); });

// ---------- стіна обкладинок у шапці ----------
const wall = [142,110,130,291,328,330,150,264,311,314,85,86,57,40,14,31];
$('#heroWall').innerHTML = [0,1,2,3].map(r=>{ const row = wall.slice(r*4).concat(wall.slice(0,r*4)); return `<div class="wall-row">${[...row,...row].map(n=>`<img src="${img(n)}" alt="">`).join('')}</div>`; }).join('');

// ---------- модальне вікно ----------
const modal = $('#modal');
function openModal(html){ $('#modalBody').innerHTML = html; modal.hidden = false; document.body.style.overflow='hidden';
  $$('#vidGrid video').forEach(v=>v.pause()); const v = modal.querySelector('video'); if(v) v.play().catch(()=>{}); }
function closeModal(){ modal.hidden = true; $('#modalBody').innerHTML=''; document.body.style.overflow='';
  $$('#vidGrid video').filter(v=>v.dataset.seen).forEach(v=>v.play().catch(()=>{})); }
$('#modalClose').onclick = closeModal;
modal.addEventListener('click', e => { if(e.target===modal) closeModal(); });
function activate(el){
  const z = el.closest('.zoom'), clip = el.closest('.vid-card'), game = el.closest('.tile-game');
  if(clip){ const c = CLIPS[+clip.dataset.clip]; openModal(`<video controls autoplay playsinline src="media/clip/${c.f}.mp4" poster="media/clip/${c.f}.jpg"></video><p class="modal-title"><b>${c.t}</b></p>`); }
  else if(game){ const g = games[+game.dataset.game]; openModal(`<div class="in" style="width:min(640px,82vw);padding:10px"><h2>${g.title}</h2><p class="lead">${g.tag}</p>
    <div class="fav-stats">${g.stats.map(s=>`<div><b>${s[0]}</b><small>${s[1]}</small></div>`).join('')}</div>${bars(g.months)}<p class="center" style="margin-top:16px"><a class="btn" href="#fav-${g.key}" data-close>Детальніше ↓</a></p></div>`); }
  else if(z){ openModal(`<div><img src="${z.getAttribute('src')}" alt=""></div>`); }
}
document.addEventListener('click', e => { if(e.target.closest('[data-close]')) return closeModal(); if(!e.target.closest('.modal')) activate(e.target); });
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && !modal.hidden) closeModal();
  if((e.key==='Enter'||e.key===' ') && e.target.matches('.vid-card,.tile-game')){ e.preventDefault(); activate(e.target); }
});

// ---------- поява при прокрутці, лічильники, відео ----------
function countUp(el){
  const end = +el.dataset.count, t0 = performance.now();
  const step = t => { const k = Math.min(1,(t-t0)/1600); el.textContent = Math.round(end*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
  setTimeout(()=>{ el.textContent = end; }, 1900); // якщо вкладка у фоні
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(countUp);
  e.target.querySelectorAll('#donut circle').forEach(c => c.setAttribute('stroke-dasharray', `${c.dataset.len} ${C}`));
  io.unobserve(e.target);
}), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
// великі секції мають малий поріг, інакше вони ніколи не «зʼявляться» на телефоні
$$('.reveal').forEach(el => io.observe(el));

const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if(e.isIntersecting){ v.dataset.seen='1'; if(modal.hidden) v.play().catch(()=>{}); } else { delete v.dataset.seen; v.pause(); }
}), {threshold:.5});
$$('#vidGrid video').forEach(v => vio.observe(v));

// ---------- нахил плиток, прокрутка ----------
$$('.tile').forEach(t => {
  t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); const x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
    t.style.transform = `perspective(700px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.03)`;
    t.style.setProperty('--mx', (x+.5)*100+'%'); t.style.setProperty('--my', (y+.5)*100+'%'); });
  t.addEventListener('pointerleave', () => t.style.transform='');
});
function onScroll(){
  const h = document.documentElement;
  $('#scrollbar').style.transform = `scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`;
  const tl = $('#tl').getBoundingClientRect();
  const reach = Math.max(0, Math.min(tl.height, innerHeight*.7 - tl.top));
  $('#tlFill').style.height = reach+'px';
  // місяць «загоряється», коли лінія дійшла до його кульки
  $$('.tl-month').forEach(m => m.classList.toggle('lit', reach >= m.offsetTop + 16));
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();

// ---------- іскри та конфеті ----------
const cv = $('#sparks'), ctx = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let bits = [];
const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
addEventListener('resize', size); size();
function burst(x,y,n){
  const cols = ['#c45cff','#ff6ad5','#7df9ff','#ffd36a','#ffffff'];
  for(let i=0;i<n;i++){ const a = Math.random()*6.28, s = 3+Math.random()*9;
    bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-5,g:.22,life:110,r:3+Math.random()*5,c:cols[i%5],rot:Math.random()*6}); }
}
function tick(){
  ctx.clearRect(0,0,cv.width,cv.height);
  if(!calm && bits.length<60 && Math.random()<.08) bits.push({x:Math.random()*cv.width,y:cv.height+5,vx:(Math.random()-.5)*.4,vy:-.5-Math.random(),g:0,life:420,r:1.5+Math.random()*2,c:'#c79bff'});
  bits = bits.filter(b => b.life-- > 0 && b.y < cv.height+20);
  for(const b of bits){ b.vy += b.g; b.x += b.vx; b.y += b.vy; if(b.g) b.vx *= .98;
    ctx.globalAlpha = Math.min(1,b.life/60)*(b.g?1:.6); ctx.fillStyle = b.c;
    if(b.g){ b.rot += .15; ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.rot); ctx.fillRect(-b.r,-b.r/2,b.r*2,b.r); ctx.restore(); }
    else { ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,6.28); ctx.fill(); } }
  requestAnimationFrame(tick);
}
tick();
$('#partyBtn').onclick = () => { if(calm) return; [.2,.5,.8].forEach((p,i)=>setTimeout(()=>burst(innerWidth*p, innerHeight*.5, 90), i*220)); };
new IntersectionObserver((es,o)=>{ if(es[0].isIntersecting && !calm){ burst(innerWidth/2, innerHeight*.6, 140); o.disconnect(); } },{threshold:.4}).observe($('#thanks'));
$('#heroDragon').onclick = e => { const d = e.target; d.classList.remove('spin'); void d.offsetWidth; d.classList.add('spin'); burst(e.clientX,e.clientY,50); };

// меню-бургер на вузьких екранах
(() => {
  const nav = document.querySelector('.topnav'), btn = document.getElementById('menuBtn');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  // закриваємо після вибору розділу, кліком повз меню та клавішею Esc
  document.addEventListener('click', e => { if (!e.target.closest('#menuBtn') && (!nav.contains(e.target) || e.target.closest('.navlinks a'))) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();
