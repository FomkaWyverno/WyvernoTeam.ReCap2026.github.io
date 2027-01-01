'use strict';
(() => {
const q = s => document.querySelector(s);
const play = n => { if (window.sfx) sfx(n); };
const pic = n => `media/img/p${n}.webp`;

// ================= квіз =================
// a — правильна відповідь (перша в списку), порядок на екрані перемішується
const QUIZ = [
  {q:'З якої гри почалася вся історія Wyverno Team?', img:4, hide:true, o:['Doki Doki Literature Club Plus','Detroit: Become Human','Five Nights at Freddy’s','Stories Untold'], why:'Гру роздавали в Epic, і захотілося пограти українською.'},
  {q:'Скільки підписників було в каналі наприкінці 2026?', img:306, hide:true, o:['642','500','183','1027'], why:'Рік почали зі 183.'},
  {q:'З якої гри цей кадр?', img:43, o:['Detroit: Become Human','Beyond: Two Souls','Heavy Rain','Fears to Fathom'], why:'25 наших постів за рік були про неї.'},
  {q:'Що вигукують адміни в голосовому?', voice:'media/clip/voice1.mp3', o:['«O cholera, czy to Freddy Fazbear?»','«Віддай сало!»','«Wyverno Team will return»','«Патч готовий!»'], why:'Так почалася серія FNaF.'},
  {q:'Яка гра першою отримала повне наше озвучення?', img:298, hide:true, o:['Five Nights at Freddy’s','The Boba Teashop','Coffee Talk','Night Delivery'], why:'Реліз 21 серпня.'},
  {q:'Скільки горорів Chilla’s Art вийшло за 8–11 лютого?', img:112, o:['6','2','4','10'], why:'Пекельна шістка.'},
  {q:'Як звати андроїда, що вітала нас із Різдвом і Новим роком?', img:390, o:['Хлоя','Кара','Норт','Аліса'], why:'«Нехай Санта подарує вам Андроїда!»'},
  {q:'Куди команда виїхала наживо в червні?', img:258, hide:true, o:['FanCon у Києві','Gamescom','Comic Con у Варшаві','Фестиваль у Чернігові'], why:'6–7 червня.'},
  {q:'Скільки різних ролей у дубляжі Detroit?', img:44, o:['138','51','17','300'], why:'Записано 91, задіяно 51 актора.'},
  {q:'Що з цього написано правильно?', img:137, o:['брати участь','приймати участь','на протязі року','міроприємство'], why:'Віверна-редакторка схвалює.'}
];
const RANKS = [[10,'Почесна віверна'],[7,'Редактор зі стажем'],[4,'Свій у норі'],[0,'Новеньке вівернятко']];
const rank = s => RANKS.find(r => s >= r[0])[1];
const saved = () => { const v = localStorage.getItem('wt-quiz'); return v === null ? null : +v; };
const shuffle = a => { for (let i = a.length-1; i > 0; i--) { const j = Math.random()*(i+1)|0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const box = q('#qzBox');
let n = 0, score = 0, audio = null;

function intro(){
  const b = saved();
  box.innerHTML = `<img class="qz-logo" src="media/img/logo-winter.webp" alt=""><p>${QUIZ.length} запитань про наш рік. Набереш усі — станеш почесною віверною.</p>
    ${b === null ? '' : `<p class="lead">Твій рекорд: ${b}/${QUIZ.length}</p>`}<button class="btn" data-qz="start">Почати квіз</button>`;
}
function ask(){
  const c = QUIZ[n];
  box.innerHTML = `<div class="qz-top"><span>Запитання ${n+1} з ${QUIZ.length}</span><span>Правильно: <b>${score}</b></span></div>
    <div class="qz-track"><i style="width:${n/QUIZ.length*100}%"></i></div>
    ${c.hide ? '<div class="qz-img qz-secret">?<small>картинка відкриється після відповіді</small></div>' : c.img ? `<img class="qz-img" src="${pic(c.img)}" alt="">` : `<button class="qz-listen" data-qz="listen">▶ Послухати голосове</button>`}
    <h3>${c.q}</h3><div class="qz-opts">${shuffle(c.o.map((t,i) => `<button class="qz-opt" data-ok="${i === 0 ? 1 : 0}">${t}</button>`)).join('')}</div>
    <p class="qz-why" aria-live="polite"></p>`;
}
function end(){
  audio?.pause();
  if (saved() === null || score > saved()) localStorage.setItem('wt-quiz', score);
  box.innerHTML = `<img class="qz-logo" src="media/img/logo-winter.webp" alt=""><h3>${rank(score)}</h3><p class="qz-score">${score}/${QUIZ.length}</p>
    <p class="lead">Забери картку зі своїм званням нижче.</p>
    <div class="qz-row"><a class="btn" href="#card">Моя картка ↓</a><button class="qz-again" data-qz="start">Ще раз</button></div>`;
  play(score >= 7 ? 'win' : 'over');
  if (score >= 7 && typeof burst === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) [.3,.7].forEach(p => burst(innerWidth*p, innerHeight*.5, 80));
  draw();
}
box.addEventListener('click', e => {
  const act = e.target.closest('[data-qz]')?.dataset.qz;
  if (act === 'start') { n = 0; score = 0; return ask(); }
  if (act === 'next') { audio?.pause(); return ++n < QUIZ.length ? ask() : end(); }
  if (act === 'listen') { audio?.pause(); audio = new Audio(QUIZ[n].voice); audio.onplay = () => window.wtVoice = true; audio.onpause = audio.onended = () => window.wtVoice = false; return void audio.play().catch(()=>{}); }
  const o = e.target.closest('.qz-opt'); if (!o || o.disabled) return;
  const ok = o.dataset.ok === '1';
  if (ok) score++;
  play(ok ? 'good' : 'bad');
  box.querySelectorAll('.qz-opt').forEach(b => { b.disabled = true; if (b.dataset.ok === '1') b.classList.add('right'); });
  if (!ok) o.classList.add('wrong');
  const secret = box.querySelector('.qz-secret');
  if (secret) secret.outerHTML = `<img class="qz-img qz-reveal" src="${pic(QUIZ[n].img)}" alt="">`;
  box.querySelector('.qz-top b').textContent = score;
  box.querySelector('.qz-why').innerHTML = `${ok ? 'Так!' : 'Не зовсім.'} ${QUIZ[n].why}<br><button class="qz-again" data-qz="next">${n+1 < QUIZ.length ? 'Далі →' : 'Мій результат →'}</button>`;
});

// ================= картка підписника =================
const cv = q('#cdCanvas'), c = cv.getContext('2d'), nick = q('#cdNick');
const dragon = new Image();
// data URL, щоб картку можна було зберегти навіть при відкритті сайту з диска
dragon.src = window.CARD_DRAGON || 'media/img/logo-winter.webp';
const flakes = Array.from({length: 110}, (_, i) => [(i*397) % 1080, (i*733) % 1350, 1 + (i*13) % 4]);

function fit(text, size, weight, max){
  do { c.font = `${weight} ${size}px "Segoe UI", sans-serif`; size -= 2; } while (c.measureText(text).width > max && size > 20);
}
function draw(){
  const W = 1080, H = 1350;
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0,'#5b2896'); g.addColorStop(.5,'#1c0b33'); g.addColorStop(1,'#0e0919');
  c.fillStyle = g; c.fillRect(0,0,W,H);
  c.fillStyle = '#ffffff55'; for (const [x,y,r] of flakes) { c.beginPath(); c.arc(x,y,r,0,6.29); c.fill(); }
  c.strokeStyle = '#7df9ff'; c.lineWidth = 6; c.beginPath(); c.roundRect(36,36,W-72,H-72,48); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#7df9ff'; fit('Wyverno Team', 76, 900, 900); c.fillText('Wyverno Team', W/2, 135);
  c.fillStyle = '#fff'; fit('ПІДСУМОК 2026', 48, 300, 900); c.fillText('ПІДСУМОК 2026', W/2, 215);
  c.save(); c.shadowColor = '#c45cff'; c.shadowBlur = 80; c.fillStyle = '#fff'; c.beginPath(); c.arc(W/2, 555, 272, 0, 6.29); c.fill(); c.restore();
  c.save(); c.beginPath(); c.arc(W/2, 555, 270, 0, 6.29); c.clip();
  if (dragon.complete && dragon.naturalWidth) c.drawImage(dragon, W/2-272, 283, 544, 544);
  c.restore();
  const name = nick.value.trim() || 'Твій нік';
  c.fillStyle = '#fff'; fit(name, 92, 900, 920); c.fillText(name, W/2, 925);
  c.fillStyle = '#bcaed4'; fit('я з Wyverno Team', 40, 400, 900); c.fillText('я з Wyverno Team', W/2, 1005);
  const s = saved(), title = s === null ? 'Віверна зі зграї' : rank(s), sub = s === null ? 'одна з 642 причин робити далі' : `квіз: ${s} з ${QUIZ.length}`;
  const pill = c.createLinearGradient(190, 0, 890, 0); pill.addColorStop(0,'#c45cff'); pill.addColorStop(1,'#ff6ad5');
  c.fillStyle = pill; c.beginPath(); c.roundRect(150, 1065, 780, 110, 55); c.fill();
  c.fillStyle = '#17071f'; fit(title, 54, 900, 720); c.fillText(title, W/2, 1122);
  c.fillStyle = '#f4eefc'; fit(sub, 34, 400, 900); c.fillText(sub, W/2, 1225);
}
nick.value = localStorage.getItem('wt-nick') || '';
nick.addEventListener('input', () => { localStorage.setItem('wt-nick', nick.value); draw(); });
dragon.onload = draw;
q('#cdSave').addEventListener('click', () => {
  draw();
  const msg = q('#cdMsg');
  try {
    cv.toBlob(blob => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'wyverno-team-2026.png'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      msg.textContent = 'Картку збережено в завантаження.'; play('match');
    });
  } catch { msg.textContent = 'Браузер не дав зберегти. Натисни на картку правою кнопкою → «Зберегти зображення».'; }
});
intro(); draw();

// картка нахиляється за курсором (або пальцем) і відблискує
const stage = q('#cdStage');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    stage.classList.add('live');
    stage.style.setProperty('--ry', (x - .5) * 28 + 'deg'); stage.style.setProperty('--rx', (.5 - y) * 22 + 'deg');
    stage.style.setProperty('--mx', x * 100 + '%'); stage.style.setProperty('--my', y * 100 + '%');
  });
  const rest = () => { stage.classList.remove('live'); stage.style.removeProperty('--rx'); stage.style.removeProperty('--ry'); };
  ['pointerleave','pointerup','pointercancel'].forEach(t => stage.addEventListener(t, e => { if (t === 'pointerleave' || e.pointerType !== 'mouse') rest(); }));
}
})();
