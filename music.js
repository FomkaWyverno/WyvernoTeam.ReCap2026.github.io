'use strict';
// Власна весела фонова музика, синтезується в браузері: без файлів і чужої музики.
(() => {
  const btn = document.getElementById('musicBtn');
  const BPM = 116, STEP = 60 / BPM / 4;         // шістнадцята нота
  const VOL = .2, DUCK = .03;
  // C – G – Am – F (мажорний «радісний» хід)
  const CHORDS = [[523.3,659.3,784],[493.9,587.3,784],[523.3,659.3,880],[523.3,698.5,880]];
  const BASS = [130.8, 98, 110, 87.3];
  // мелодія на два такти для кожного акорду: 0 означає паузу
  const TUNE = [
    [1047,0,1319,0,1568,0,1319,1175, 1047,0,0,880,1047,0,0,0],
    [988,0,1175,0,1568,0,1175,0, 988,1175,0,1319,1175,0,0,0],
    [880,0,1047,0,1319,0,1568,1319, 1047,0,1175,0,1319,0,0,0],
    [1397,0,1319,0,1175,0,1047,0, 880,0,1047,1175,1319,0,1568,0]
  ];
  let ctx, master, tone, meter, noiseBuf, timer = null, next = 0, step = 0, wanted = true;   // музика увімкнена щоразу, як відкривають сайт

  function setup(){
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 6000;
    meter = ctx.createAnalyser();
    tone.connect(master); master.connect(meter); meter.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1;
    return true;
  }
  function env(t, peak, attack, dur){
    const g = ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    g.connect(tone); return g;
  }
  function note(f, t, dur, type, peak, attack = .01, to){
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    o.detune.value = Math.random()*6 - 3;
    o.connect(env(t, peak, attack, dur)); o.start(t); o.stop(t + dur + .05);
  }
  function hiss(t, dur, peak, type, freq){
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
    s.connect(f).connect(env(t, peak, .002, dur)); s.start(t, Math.random()*.5); s.stop(t + dur + .02);
  }
  function play(i, t){
    const s = i % 16, bar = Math.floor(i/16) % 4, round = Math.floor(i/64);
    if (s % 4 === 0) note(150, t, .18, 'sine', .85, .003, 50);                        // бочка на кожну долю
    if (s === 4 || s === 12) { hiss(t, .13, .3, 'bandpass', 1500); hiss(t + .012, .1, .2, 'bandpass', 2200); }  // хлопок
    if (s % 2 === 0) hiss(t, s % 4 === 2 ? .09 : .035, s % 4 === 2 ? .16 : .08, 'highpass', 8000);
    if (s % 2 === 0) note(BASS[bar] * (s % 4 === 2 ? 2 : 1), t, STEP*1.6, 'triangle', .42);  // стрибучий бас
    if (s % 4 === 2) CHORDS[bar].forEach(f => note(f, t, STEP*1.4, 'triangle', .1));           // акорди на слабку долю
    const m = TUNE[bar][s];
    if (m && round % 3 !== 0) note(m, t, STEP*1.7, 'square', .055, .008);            // кожне третє коло без мелодії
    else if (m && s % 4 === 0) note(m, t, STEP*2, 'sine', .12, .008);                // а тут лише «дзвіночки»
  }
  const otherSound = () => [...document.querySelectorAll('video,audio')].some(m => !m.paused && !m.muted) || window.wtVoice === true || window.wtTikTok === true;
  function tick(){
    const broken = document.documentElement.classList.contains('ev-broken');
    master.gain.setTargetAtTime(otherSound() ? DUCK : VOL, ctx.currentTime, .25);
    tone.frequency.setTargetAtTime(broken ? 500 : 6000, ctx.currentTime, .3);   // під час івенту біт «глухне»
    while (next < ctx.currentTime + .15) { play(step, next); next += STEP; step++; }
  }
  function start(){
    if (timer || !setup()) return;
    ctx.resume(); next = ctx.currentTime + .08; step = 0; timer = setInterval(tick, 30);
  }
  function stop(){
    clearInterval(timer); timer = null;
    if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, .08);
  }
  const playing = () => wanted && ctx?.state === 'running';
  function paint(){
    btn.classList.toggle('on', playing()); btn.setAttribute('aria-pressed', wanted);
    btn.title = playing() ? 'Вимкнути музику' : 'Увімкнути музику';
  }
  function go(){ start(); if (ctx) { ctx.onstatechange = paint; ctx.resume().then(paint, () => {}); } paint(); }
  // чи вже грала музика в мить натискання на кнопку: якщо ні, то клік має її увімкнути, а не вимкнути
  let wasPlaying = false;
  ['pointerdown','keydown'].forEach(t => btn.addEventListener(t, () => { wasPlaying = playing(); }));
  btn.addEventListener('click', () => {
    wanted = !wasPlaying; wasPlaying = wanted;
    if (wanted) go(); else { stop(); paint(); }
  });
  // браузер може не дозволити звук до першої дії людини, тоді музика стартує з нею
  ['pointerdown','keydown','touchend'].forEach(t => addEventListener(t, () => { if (wanted && !playing()) go(); }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (wanted) go(); });
  go();

  // до натискання кнопки на першому екрані далі не прокрутити: це натискання й дозволяє браузеру увімкнути музику
  const root = document.documentElement, enter = document.querySelector('.hero .btn');
  if (enter) {
    history.scrollRestoration = 'manual';
    scrollTo({top:0, behavior:'instant'});
    root.classList.add('gated');
    enter.addEventListener('click', () => { root.classList.remove('gated'); wanted = true; go(); });
    // запобіжник: якщо на дуже низькому екрані кнопка не влізла, не замикаємо людину на першому екрані
    const fit = () => { if (root.classList.contains('gated') && enter.getBoundingClientRect().bottom > innerHeight) root.classList.remove('gated'); };
    setTimeout(fit, 1600); addEventListener('resize', () => setTimeout(fit, 300));
    // посилання меню та інші переходи до розділів до того часу не працюють
    document.addEventListener('click', e => {
      if (root.classList.contains('gated') && e.target.closest('a[href^="#"]') && !enter.contains(e.target)) e.preventDefault();
    }, true);
  }
  window.wtMusic = { level(){ if (!meter) return 0; const a = new Float32Array(meter.fftSize); meter.getFloatTimeDomainData(a); return Math.max(...a.map(Math.abs)); } };
})();
