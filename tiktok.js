'use strict';
// Розділ про TikTok. Цифри — знімок профілю @wyvernoteam на 1 січня 2027.
(() => {
  const USER = 'wyvernoteam';
  // [id відео, перегляди, назва]
  const LIST = [
    ['7700196895628528903', 41200, 'Розмова з Гевіном: демонстрація дубляжу'],
    ['7711868293379869960', 11800, 'Ще один мемчик із Конором'],
    ['7709630390692105480', 11700, 'Діалог з Генком: демонстрація дубляжу'],
    ['7710367898606341394', 8815, 'Допит андроїда: демонстрація дубляжу'],
    ['7710714067077434630', 4093, 'Мемчик: коли батько взяв на роботу'],
    ['7709250814212115730', 2794, 'Діалог з Тоддом: демонстрація дубляжу'],
    ['7707388337010658566', 1275, 'Презентуємо переклад FNaF 3'],
    ['7633110927533034770', 1109, 'Розділ «Втікачки»'],
    ['7723008886914944263', 1044, 'Щасливих і спокійних свят!'],
    ['7704007031698623752', 1002, '«Твої очі ліхтарики»'],
    ['7679870122487532807', 928, 'Локалізація FNaF 1 вже доступна'],
    ['7637502849353567506', 897, 'Розділ «Художник»'],
    ['7634099903165156626', 829, '«Художник»: ще фрагмент'],
    ['7687632219782810898', 632, 'Вступ Minecraft: Story Mode українською'],
    ['7635033477339024658', 599, '«Втікачки»: ще фрагмент'],
    ['7719115598449495303', 559, 'Віддай сало!'],
    ['7634100314467093768', 533, '«Втікачки»: продовження'],
    ['7632379339807526162', 432, '«Художник»: перший фрагмент'],
    ['7721071745763118343', 250, 'Відлік пішов: Avengers'],
    ['7632041472568642824', 195, 'Перші кадри Detroit українською']
  ];
  const FIRST = 8;
  const short = v => v >= 10000 ? (v/1000).toFixed(1).replace('.', ',') + ' тис.' : v.toLocaleString('uk-UA');
  // дата публікації зашита в самому id відео
  const date = id => new Date(Number(BigInt(id) >> 32n) * 1000).toLocaleDateString('uk-UA', {day:'numeric', month:'long'});
  const total = LIST.reduce((s, x) => s + x[1], 0);
  const grid = document.getElementById('ttGrid'), more = document.getElementById('ttMore');

  document.getElementById('ttStats').innerHTML = [[short(total), 'переглядів'], ['11,2 тис.', 'уподобайок'], ['252', 'слідкувачі'], [LIST.length, 'відео']]
    .map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('');

  const face = ([id, views, title], i) => `<img src="media/tiktok/${id}.webp" alt="" loading="lazy">
    ${i < 3 ? `<i class="tt-rank r${i+1}">TOP ${i+1}</i>` : ''}<i class="tt-play">▶</i>
    <span class="tt-info"><b>${title}</b><small>👁 ${short(views)} · ${date(id)}</small></span>`;
  grid.innerHTML = LIST.map((x, i) => `<div class="tt-card${i >= FIRST ? ' tt-extra' : ''}" data-i="${i}" role="button" tabindex="0">${face(x, i)}</div>`).join('');

  // велике вікно перегляду з гортанням; офіційний плеєр TikTok підвантажується лише тут
  const view = document.createElement('div');
  view.id = 'ttView'; view.hidden = true;
  view.setAttribute('role', 'dialog'); view.setAttribute('aria-label', 'Перегляд TikTok');
  view.innerHTML = `<button type="button" class="tt-close" aria-label="Закрити"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
    <button type="button" class="tt-nav tt-prev" aria-label="Попереднє відео"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <figure><div class="tt-screen"></div><figcaption></figcaption></figure>
    <button type="button" class="tt-nav tt-next" aria-label="Наступне відео"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
  document.body.append(view);
  const screen = view.querySelector('.tt-screen'), caption = view.querySelector('figcaption');
  let cur = 0, opener = null;
  function show(i){
    cur = (i + LIST.length) % LIST.length;
    const [id, views, title] = LIST[cur];
    screen.innerHTML = `<iframe src="https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0&description=0&music_info=0" title="${title}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;
    caption.innerHTML = `<b>${title}</b><span>👁 ${short(views)} · ${date(id)} · ${cur + 1} з ${LIST.length}</span>`;
  }
  function open(i){
    opener = document.activeElement; window.wtTikTok = true;
    view.hidden = false; document.documentElement.classList.add('tt-lock');
    show(i); view.querySelector('.tt-close').focus();
  }
  function close(){
    if (view.hidden) return;
    window.wtTikTok = false; screen.innerHTML = ''; view.hidden = true;
    document.documentElement.classList.remove('tt-lock'); opener?.focus({preventScroll:true});
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.tt-card'); if (c) open(+c.dataset.i); });
  grid.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.tt-card')) { e.preventDefault(); open(+e.target.dataset.i); } });
  view.addEventListener('click', e => {
    if (e.target === view || e.target.closest('.tt-close')) close();
    else if (e.target.closest('.tt-prev')) show(cur - 1);
    else if (e.target.closest('.tt-next')) show(cur + 1);
  });
  addEventListener('keydown', e => {
    if (view.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  // свайп убік по краях вікна (всередині самого плеєра дотики забирає TikTok)
  let x0 = null;
  view.addEventListener('touchstart', e => x0 = e.touches[0].clientX, {passive:true});
  view.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (x0 !== null && Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); x0 = null; });
  // плеєр повідомляє про свій стан: вмикаємо звук, а коли відео скінчилось, переходимо далі
  addEventListener('message', e => {
    const frame = screen.querySelector('iframe');
    if (e.origin !== 'https://www.tiktok.com' || !frame || e.source !== frame.contentWindow) return;
    // звук просимо, щойно відео пішло, і лише раз, щоб не заважати, якщо людина сама його вимкне
    if (e.data?.type === 'onStateChange' && e.data.value === 1 && !frame.dataset.sound) {
      frame.dataset.sound = '1';
      frame.contentWindow.postMessage({type:'unMute', 'x-tiktok-player':true}, 'https://www.tiktok.com');
    }
    if (e.data?.type === 'onStateChange' && e.data.value === 0) show(cur + 1);
  });

  more.textContent = `Показати всі ${LIST.length}`;
  more.addEventListener('click', () => {
    const all = grid.classList.toggle('all');
    more.textContent = all ? 'Згорнути' : `Показати всі ${LIST.length}`;
    if (!all) document.getElementById('tiktok').scrollIntoView();
  });
  document.getElementById('ttLink').href = `https://www.tiktok.com/@${USER}`;
})();
