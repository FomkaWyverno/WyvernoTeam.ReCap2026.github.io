'use strict';
// Усі звуки синтезуються в браузері (Web Audio), без жодних файлів.
(() => {
  let ctx, master, on = localStorage.getItem('wt-sound') !== 'off';
  const ready = () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = .35; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  };
  // нота: частота, затримка, тривалість, тембр, гучність, частота наприкінці
  function tone(f, at = 0, dur = .12, type = 'sine', vol = .5, to) {
    const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02);
  }
  function noise(at = 0, dur = .2, vol = .4, freq = 1200) {
    const t = ctx.currentTime + at, len = Math.ceil(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(master); s.start(t);
  }
  const chord = (notes, gap, dur, type, vol) => notes.forEach((n, i) => tone(n, i * gap, dur, type, vol));
  const LIB = {
    hover: () => tone(880, 0, .05, 'sine', .12),
    click: () => tone(520, 0, .08, 'triangle', .4, 780),
    open:  () => { noise(0, .25, .25, 900); tone(330, 0, .22, 'sine', .3, 660); },
    close: () => tone(600, 0, .14, 'sine', .3, 260),
    dragon:() => { tone(500, 0, .12, 'square', .18, 1100); tone(800, .12, .18, 'square', .18, 420); },
    tab:   () => chord([440, 660], .06, .1, 'triangle', .3),
    flip:  () => noise(0, .09, .35, 2600),
    good:  () => chord([660, 990], .06, .1, 'triangle', .4),
    bad:   () => tone(220, 0, .3, 'sawtooth', .35, 80),
    match: () => chord([523, 659, 784], .07, .16, 'triangle', .4),
    over:  () => chord([392, 330, 262, 196], .14, .24, 'square', .18),
    win:   () => { chord([523, 659, 784, 1047], .11, .22, 'triangle', .45); chord([1047, 1319, 1568], 0, .7, 'sine', .22); },
    party: () => [0, .22, .44].forEach(a => { tone(300, a, .18, 'sine', .25, 1200); noise(a + .16, .45, .5, 2200); }),
    alarm: () => { for (let i = 0; i < 4; i++) { tone(740, i * .34, .17, 'square', .22); tone(520, i * .34 + .17, .17, 'square', .22); } noise(0, .6, .5, 400); },
    file:  () => chord([587, 880, 1175], .06, .14, 'square', .2),
    start: () => chord([392, 523, 784], .08, .14, 'square', .2)
  };
  window.sfx = name => { if (on && ready()) LIB[name]?.(); };

  const btn = document.getElementById('soundBtn');
  const paint = () => { btn.textContent = on ? '🔊' : '🔇'; btn.setAttribute('aria-pressed', on); btn.title = on ? 'Вимкнути звуки' : 'Увімкнути звуки'; };
  btn.addEventListener('click', () => { on = !on; localStorage.setItem('wt-sound', on ? 'on' : 'off'); paint(); sfx('tab'); });
  paint();

  // браузер дозволяє звук лише після першого натискання
  addEventListener('pointerdown', () => { if (on) ready(); }, { once: true });

  // один клік — один звук: перше правило, що підійшло
  const CLICKS = [
    ['#soundBtn,#musicBtn', null], ['#heroDragon', 'dragon'], ['#modalClose,[data-close]', 'close'],
    ['.vid-card,.tile-game,.zoom', 'open'], ['.month-tabs button,.year-tabs button', 'tab'],
    ['#partyBtn', 'party'], ['.gm-card:not(.up)', 'flip'], ['#gmStart', 'start'], ['#evStart', 'alarm'],
    ['.ev-file,.gm-card,.qz-opt,#cdSave', null], ['button,a', 'click']
  ];
  document.addEventListener('click', e => {
    const rule = CLICKS.find(([sel]) => e.target.closest(sel));
    if (rule?.[1]) sfx(rule[1]);
    else if (e.target.id === 'modal') sfx('close');
  }, true);

  let lastHover = null;
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || !ctx) return;
    const el = e.target.closest('.tile,.vid-card,.ach,.post,.month-col,.navlinks a,.tl-covers img');
    if (el && el !== lastHover) sfx('hover');
    lastHover = el;
  });
})();
