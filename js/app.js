/* Planet Lab: the bench. Title, lab dispensers, swirling, pouring, forming, secret unlock FX, world-first celebrations, pegging, and the trip to the lab. */
(function () {
  'use strict';
  const PL = window.PL, E = PL.E, INK = PL.INK, TAU = PL.TAU, sfx = PL.sfx, FX = PL.fx;
  const clamp = PL.clamp, lerp = PL.lerp, seg = PL.seg;
  const $ = (id) => document.getElementById(id);
  const body = document.body;
  const cv = $('stage'), ctx = cv.getContext('2d');
  const store = PL.openStore();
  const shelf = new PL.Shelf({ visitor: store.visitor });
  const beaker = new PL.Beaker();
  const rareFx = new FX.RareFX();
  const celeb = new FX.Celebration();

  let W = 0, H = 0, DPR = 1, T = performance.now() / 1000, lastT = T;
  let mode = 'title', mt0 = T;
  const mt = () => T - mt0;
  function setMode(m) { mode = m; mt0 = T; }

  // ---------------------------------------------------------------- layout
  const L = {};
  function layout() {
    const mob = W <= 820;
    const shortMob = mob && H <= 700;
    L.title = {
      x: W / 2,
      y: mob ? H * 0.50 : H * 0.655,
      h: mob ? Math.max(135, Math.min(H * 0.27, W * 0.44, 200)) : Math.max(150, Math.min(H * 0.3, 270, W * 0.26)),
      th: 0
    };
    const topSafe = mob ? 86 : 84;
    const botSafe = mob ? (shortMob ? 248 : 272) : 266;
    const availH = Math.max(165, H - topSafe - botSafe);
    const bh = mob
      ? Math.max(142, Math.min(255, availH * 0.84, W * 0.52))
      : Math.max(205, Math.min(400, (H - 358) / 0.95, W * 0.34));
    L.bench = { x: W / 2, y: topSafe + availH / 2 + (mob ? 4 : 0), h: bh, th: 0 };
    L.away = { x: W * 0.5, y: H + bh * 0.95, h: bh * 0.85, th: 0.25 };
    L.R0 = mob ? Math.max(58, Math.min(H * 0.135, W * 0.2, 102)) : Math.max(80, Math.min(H * 0.17, W * 0.12, 165));
    L.pourH = Math.min(bh * 0.82, H * 0.28);
  }
  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    layout();
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------------------------------------------------------------- beaker pose + springs
  const pose = Object.assign({}, L.title);
  let ret = null; // tween back to the bench
  const thS = new PL.Spring(0, 150, 7);     // beaker tilt jiggle
  const sq = new PL.Spring(0, 320, 10);     // beaker squash
  const wob = { x: 0, y: 0, th: 0 };
  let drain = null;
  function lerpPose(a, b, k) { return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), h: lerp(a.h, b.h, k), th: lerp(a.th, b.th, k) }; }
  function setPose(p) { pose.x = p.x; pose.y = p.y; pose.h = p.h; pose.th = p.th; }
  function vortexWorld() { return beaker.toWorld(0, (beaker.levelY() + beaker.bot) / 2, pose.x + wob.x, pose.y + wob.y, pose.h); }
  function startDrain(dur, then) { drain = { t0: T, v0: beaker.volume, dur: dur, then: then }; }

  // ---------------------------------------------------------------- particles & fx
  const parts = [], rings = [], blobs = [], dispensers = [], pieces = [];
  let flash = 0, shake = 0;
  function burst(x, y, cols, n, o) {
    o = o || {};
    for (let i = 0; i < n; i++) {
      const a = o.up ? -Math.PI / 2 + (Math.random() - 0.5) * (o.spread || 2.2) : Math.random() * TAU;
      const sp = (o.speed || 500) * (0.35 + Math.random() * 0.75);
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: (o.size || 9) * (0.5 + Math.random() * 0.8), c: cols[(Math.random() * cols.length) | 0], life: (o.life || 1.1) * (0.6 + Math.random() * 0.6), max: 0, g: o.g == null ? 900 : o.g, star: o.star && Math.random() < 0.6, drag: o.drag || 0.6 });
      parts[parts.length - 1].max = parts[parts.length - 1].life;
    }
  }
  function ring(x, y, r0, r1, dur, lw) { rings.push({ x: x, y: y, r0: r0, r1: r1, t0: T, dur: dur, lw: lw || 5 }); }
  function sparkle(c, x, y, s) { FX.sparklePath(c, x, y, s); }

  // ---------------------------------------------------------------- audio
  sfx.init();
  function kickAudio() { sfx.init(); }
  document.addEventListener('pointerdown', kickAudio, true);
  document.addEventListener('keydown', kickAudio, true);
  let lastPop = 0;
  function popCb() {
    if (shelf.open || (mode !== 'bench' && mode !== 'title')) return;
    if (T - lastPop < 0.11) return; lastPop = T;
    sfx.play('pop', { vol: (mode === 'title' ? 0.03 : 0.06) + Math.random() * 0.05, rate: 1.45 + Math.random() * 0.6, jitter: 0 });
  }
  const tap = () => sfx.play('tap', { vol: 0.4 });

  // ---------------------------------------------------------------- discovery book
  const BOOK_KEY = 'planetlab:book';
  let found;
  try { found = new Set((JSON.parse(localStorage.getItem(BOOK_KEY)) || []).filter((t) => PL.TYPE[t])); } catch (e) { found = new Set(); }
  function saveBook() { try { localStorage.setItem(BOOK_KEY, JSON.stringify([...found])); } catch (e) {} }
  function badge(bump) {
    const b = $('bookCount'); b.textContent = found.size;
    if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }
  function discover(t) { if (found.has(t)) return false; found.add(t); saveBook(); badge(true); return true; }
  badge(false);

  // ---------------------------------------------------------------- shared lab cache (preloaded for instant world-first & global index!)
  let cachedItems = null, cachedCounts = {}, cachedMode = 'local';
  function computeGlobalIndex(items, extraCounts) {
    const counts = {}, firstBy = {}, sampleBy = {};
    let totalCreations = 0;
    const sorted = (items || []).slice().sort((a, b) => (a.n - b.n) || (a.ts - b.ts));
    sorted.forEach((it) => {
      const tid = it && it.spec && it.spec.type;
      if (!tid || !PL.TYPE[tid]) return;
      counts[tid] = (counts[tid] || 0) + 1;
      totalCreations++;
      if (!firstBy[tid]) firstBy[tid] = it;
      sampleBy[tid] = it;
    });
    const ec = extraCounts || {};
    Object.keys(ec).forEach((tid) => {
      if (!PL.TYPE[tid]) return;
      const v = Math.max(0, Math.round(+ec[tid] || 0));
      if (tid === 'annihilation') {
        counts[tid] = Math.max(counts[tid] || 0, v);
      } else if (v > (counts[tid] || 0)) {
        counts[tid] = v;
      }
    });
    const foundTypes = PL.TYPES.filter((t) => (counts[t.id] || 0) > 0).length;
    return { counts: counts, totalCreations: totalCreations, foundTypes: foundTypes, firstBy: firstBy, sampleBy: sampleBy };
  }
  function updateGlobalBadge() {
    const b = $('globalCount');
    if (!b) return;
    const g = computeGlobalIndex(cachedItems, cachedCounts);
    b.textContent = g.foundTypes;
  }
  function applyStoreResult(r) {
    if (!r) return;
    if (Array.isArray(r.items)) cachedItems = r.items;
    else if (Array.isArray(r.all)) cachedItems = r.all;
    if (r.counts && typeof r.counts === 'object') cachedCounts = r.counts;
    if (r.mode) cachedMode = r.mode;
    updateGlobalBadge();
  }
  store.listWithMode().then((r) => { applyStoreResult(r); }).catch(() => {});

  // ---------------------------------------------------------------- title
  const titleWord = $('titleWord'), logo = $('logo'), titleEl = $('title');
  const chars = [];
  'planet lab'.split('').forEach((c) => {
    if (c === ' ') { const s = document.createElement('span'); s.className = 'sp'; titleWord.appendChild(s); return; }
    const s = document.createElement('span'); s.className = 'ch'; s.textContent = c;
    const o = { el: s, i: chars.length, y: new PL.Spring(-H * 0.75, 110, 8.5), q: new PL.Spring(0, 300, 9), r: new PL.Spring(0, 200, 8), delay: 0.15 + chars.length * 0.075 };
    s.addEventListener('pointerenter', () => poke(o, 1));
    s.addEventListener('pointerdown', () => poke(o, 1.8));
    titleWord.appendChild(s); chars.push(o);
  });
  function poke(o, k) {
    if (mode !== 'title') return;
    o.q.kick(3.2 * k); o.r.kick((Math.random() < 0.5 ? -1 : 1) * 80 * k); o.y.kick(-260 * k);
    sfx.play('pop', { vol: 0.32, rate: 0.82 + o.i * 0.07, jitter: 0.02 });
  }
  let flip = null;
  function updateChars(dt) {
    const settle = mode === 'title' ? 1 : Math.max(0, 1 - mt() * 3);
    chars.forEach((o) => {
      if (T - mt0Load > o.delay) o.y.target = 0;
      o.y.step(dt); o.q.step(dt); o.r.step(dt);
      const bob = Math.sin(T * 1.7 + o.i * 0.62) * 5 * settle, rr = Math.sin(T * 1.3 + o.i) * 1.2 * settle;
      o.el.style.transform = 'translateY(' + (o.y.x + bob).toFixed(1) + 'px) rotate(' + (o.r.x + rr).toFixed(2) + 'deg) scale(' + (1 + o.q.x).toFixed(3) + ',' + (1 - o.q.x).toFixed(3) + ')';
    });
    if (flip) {
      const k = E.inOut(seg(mt(), 0, 0.8)), kb = E.back(seg(mt(), 0, 0.8));
      const s = lerp(1, flip.s, k);
      titleWord.style.transform = 'translate(' + (flip.dx * kb).toFixed(1) + 'px,' + (flip.dy * k).toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
      titleWord.style.opacity = String(1 - seg(mt(), 0.62, 0.85));
    }
  }
  const mt0Load = T;

  // Orbiting models on the title screen.
  const orbiters = [
    { type: 'gas_giant', seed: 4321, r: 36, a0: 0.3 },
    { type: 'star', seed: 991, r: 28, a0: 1.9 },
    { type: 'black_hole', seed: 77, r: 20, a0: 3.4 },
    { type: 'ocean_planet', seed: 5150, r: 25, a0: 4.6 }
  ].map((o) => Object.assign(o, { body: new PL.Body(PL.presetSpec(o.type, o.seed)) }));
  function orbitPos(o) {
    const out = mode === 'intro' ? E.in(seg(mt(), 0, 0.6)) : 0;
    const a = o.a0 + (T - mt0Load) * 0.16, rx = Math.min(W * 0.38, Math.max(pose.h * 1.35, 330)) * (1 + out * 1.4), ry = pose.h * 0.36 * (1 + out);
    const d = Math.sin(a);
    return { x: pose.x + Math.cos(a) * rx, y: pose.y - pose.h * 0.06 + d * ry, s: 0.82 + 0.22 * d, front: d > 0, alpha: 1 - out };
  }
  function drawOrbiters(front) {
    if (mode !== 'title' && mode !== 'intro') return;
    orbiters.forEach((o) => {
      const p = orbitPos(o); if (p.front !== front || p.alpha <= 0.01) return;
      PL.drawBody(ctx, o.body, p.x, p.y, o.r * p.s, { t: T, dpr: DPR, lw: 3, halo: 0.8, alpha: p.alpha, lazy: true });
    });
  }

  // Title beaker: a few colours, swirling on their own, with an occasional fresh scoop dropped in.
  ['plasma', 'nebula', 'methane', 'light'].forEach((id, i) => beaker.add(id, [-0.1, 0.09, -0.03, 0.12][i]));
  beaker.drops.length = 0;
  let titleDropT = T + 2.2;
  const TITLE_POOL = PL.ING.filter((g) => g.id !== 'antimatter').map((g) => g.id);

  function startIntro() {
    if (mode !== 'title') return;
    const a = titleWord.getBoundingClientRect(), b = logo.getBoundingClientRect();
    const tf = parseFloat(getComputedStyle(titleWord).fontSize), lf = parseFloat(getComputedStyle(logo).fontSize);
    const s = lf / tf;
    flip = { s: s, dx: b.left - a.left + 2, dy: b.top + b.height / 2 - a.height * s / 2 - a.top };
    setMode('intro');
    body.classList.remove('is-title');
    sfx.play('whoosh', { vol: 0.4 });
    if (beaker.volume > 0) { startDrain(0.75, null); sfx.play('drain', { vol: 0.35, duration: 1.1, rate: 1.15 }); }
    blobs.length = 0; dispensers.length = 0; pieces.length = 0;
  }

  // ---------------------------------------------------------------- HUD & Lab Apparatus
  const tabsEl = $('tabs'), swEl = $('swatches'), factEl = $('fact'), scoopsEl = $('scoops'), listEl = $('contentsList'), scoopCountEl = $('scoopCount');
  const swirlFill = $('swirlFill'), pourBtn = $('pourBtn'), emptyBtn = $('emptyBtn'), swirlBtn = $('swirlBtn'), hintEl = $('hint');
  const mobScoopCountEl = $('mobScoopCount'), mobDotsEl = $('mobDots'), mobSwirlFill = $('mobSwirlFill'), mobStatusEl = $('mobStatus');
  const mobSwirlBtn = $('mobSwirlBtn'), mobPourBtn = $('mobPourBtn'), mobUndoBtn = $('mobUndoBtn'), mobEmptyBtn = $('mobEmptyBtn');
  const appStateEl = $('appState'), turboBtn = $('turboBtn'), undoBtn = $('undoBtn'), fieldTagEl = $('fieldTag');
  const env = { temp: 'ambient', pressure: 'normal' };
  let turboSwirl = false;

  function syncApparatusUi() {
    $('tempSeg').querySelectorAll('.app-btn').forEach((b) => b.classList.toggle('on', b.dataset.temp === env.temp));
    $('pressSeg').querySelectorAll('.app-btn').forEach((b) => b.classList.toggle('on', b.dataset.press === env.pressure));
    if (turboBtn) turboBtn.classList.toggle('on', turboSwirl);
    const tLbl = env.temp === 'ambient' ? 'room' : env.temp === 'superheat' ? 'super' : env.temp;
    const pLbl = env.pressure === 'crush' ? 'crush' : '1G';
    if (appStateEl) appStateEl.textContent = tLbl + ' \u00b7 ' + pLbl;
    const hasZp = beaker.contents.indexOf('zeropoint') >= 0;
    if (fieldTagEl) fieldTagEl.hidden = !hasZp;
    const canUndo = mode === 'bench' && beaker.contents.length > 0 && !inflight();
    if (undoBtn) undoBtn.disabled = !canUndo;
    if (mobUndoBtn) mobUndoBtn.disabled = !canUndo;
  }
  function setEnv(next, silent) {
    if (next && next.temp) env.temp = next.temp;
    if (next && next.pressure) env.pressure = next.pressure;
    syncApparatusUi();
    if (!silent) {
      sq.kick(0.7);
      if (next && next.temp === 'cryo') sfx.play('ice', { vol: 0.45 });
      else if (next && (next.temp === 'flame' || next.temp === 'superheat')) sfx.play('fizz', { vol: 0.28, duration: 0.9, fadeIn: 0.05 });
      else if (next && next.pressure === 'crush') sfx.play('clink', { vol: 0.45, rate: 0.85 });
      else tap();
    }
  }
  $('tempSeg').querySelectorAll('.app-btn').forEach((b) => {
    b.addEventListener('click', () => { lastInteract = T; setEnv({ temp: b.dataset.temp }); });
  });
  $('pressSeg').querySelectorAll('.app-btn').forEach((b) => {
    b.addEventListener('click', () => { lastInteract = T; setEnv({ pressure: b.dataset.press }); });
  });
  if (turboBtn) {
    turboBtn.addEventListener('click', () => {
      tap(); turboSwirl = !turboSwirl; syncApparatusUi();
      toast(turboSwirl ? 'turbo swirl on (2\u00d7 speed)' : 'normal swirl speed', 1600);
    });
  }
  function doUndo() {
    if (mode !== 'bench' || !beaker.contents.length || inflight()) return;
    const removed = beaker.popLast();
    if (removed) {
      sfx.play('pop', { vol: 0.45, rate: 0.85 });
      sq.kick(-0.9);
      refreshHud();
    }
  }
  if (undoBtn) undoBtn.addEventListener('click', doUndo);
  if (mobUndoBtn) mobUndoBtn.addEventListener('click', doUndo);
  if (mobStatusEl) {
    mobStatusEl.addEventListener('click', () => {
      if (!beaker.contents.length) { toast('tap ingredients below to fill the beaker', 1800); return; }
      const cnt = PL.counts(beaker.contents);
      const summary = Object.keys(cnt).map((id) => PL.ING_BY[id].name + (cnt[id] > 1 ? ' \u00d7' + cnt[id] : '')).join(' \u00b7 ');
      toast('in beaker: ' + summary, 2600);
    });
  }

  let tab = 'basics';
  const TAB_SHORT = { basics: 'basics', ices: 'ices', rock: 'rock', exotic: 'exotic', catalysts: 'catalysts' };
  PL.TABS.forEach((t) => {
    const b = document.createElement('button'); b.className = 'tab' + (t.id === tab ? ' on' : ''); b.dataset.tab = t.id;
    const full = document.createElement('span'); full.className = 'lbl-full'; full.textContent = t.name;
    const sh = document.createElement('span'); sh.className = 'lbl-short'; sh.textContent = TAB_SHORT[t.id] || t.name;
    b.appendChild(full); b.appendChild(sh);
    b.addEventListener('click', () => { if (tab === t.id) return; tab = t.id; tap(); tabsEl.querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === b)); buildSwatches(); });
    tabsEl.appendChild(b);
  });
  function buildSwatches() {
    swEl.innerHTML = '';
    PL.ING.filter((g) => g.tab === tab).forEach((g, i) => {
      const b = document.createElement('button'); b.className = 'sw in'; b.style.animationDelay = (i * 0.035) + 's'; b.dataset.id = g.id;
      const box = document.createElement('div'); box.className = 'sw-box';
      const fill = document.createElement('div'); fill.className = 'sw-fill'; fill.style.background = g.css;
      box.appendChild(fill); b.appendChild(box);
      const n = document.createElement('div'); n.className = 'sw-name'; n.textContent = g.name; b.appendChild(n);
      b.addEventListener('click', () => addIngredient(g.id, b));
      b.addEventListener('pointerenter', () => { factEl.textContent = g.fact; });
      b.addEventListener('pointerleave', () => { factEl.textContent = ''; });
      b.addEventListener('animationend', () => b.classList.remove('in'), { once: true });
      swEl.appendChild(b);
    });
  }
  buildSwatches();
  for (let i = 0; i < beaker.max; i++) scoopsEl.appendChild(document.createElement('i'));

  const adm = { unlimited: false, forceRings: false, forceFirst: false };
  const inflight = () => dispensers.filter((d) => !d.added).length + blobs.filter((b) => !b.title).length;
  function refreshHud() {
    const pendingIds = dispensers.filter((d) => !d.added).map((d) => d.id).concat(blobs.filter((b) => !b.title).map((b) => b.id));
    const ids = beaker.contents.concat(pendingIds);
    if (scoopCountEl) scoopCountEl.textContent = ids.length + ' / ' + (adm.unlimited ? '\u221e' : beaker.max);
    if (mobScoopCountEl) mobScoopCountEl.textContent = ids.length + '/' + (adm.unlimited ? '\u221e' : beaker.max);
    [...scoopsEl.children].forEach((d, i) => {
      const id = ids[i];
      d.style.background = id ? PL.ING_BY[id].color : '#fff';
      d.classList.toggle('full', !!id);
    });
    listEl.innerHTML = '';
    if (!beaker.contents.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = 'empty'; listEl.appendChild(li); }
    const cnt = PL.counts(beaker.contents);
    Object.keys(cnt).forEach((id) => {
      const g = PL.ING_BY[id], li = document.createElement('li'), sw = document.createElement('i');
      sw.style.background = g.css; li.appendChild(sw); li.appendChild(document.createTextNode(g.name));
      if (cnt[id] > 1) { const bb = document.createElement('b'); bb.textContent = '\u00d7' + cnt[id]; li.appendChild(bb); }
      listEl.appendChild(li);
    });
    if (mobDotsEl) {
      mobDotsEl.innerHTML = '';
      const hasZp = beaker.contents.indexOf('zeropoint') >= 0;
      if (hasZp) {
        const zp = document.createElement('span'); zp.className = 'ms-zp'; zp.textContent = '\u2756'; mobDotsEl.appendChild(zp);
      }
      if (!ids.length) {
        const em = document.createElement('span'); em.className = 'ms-empty'; em.textContent = 'tap ingredients below'; mobDotsEl.appendChild(em);
      } else {
        const mCnt = PL.counts(ids);
        Object.keys(mCnt).forEach((id) => {
          const g = PL.ING_BY[id]; if (!g) return;
          const dot = document.createElement('span'); dot.className = 'ms-dot';
          dot.style.background = g.css; dot.title = g.name;
          if (mCnt[id] > 1) dot.textContent = mCnt[id];
          mobDotsEl.appendChild(dot);
        });
      }
    }
    const can = mode === 'bench' && beaker.contents.length > 0 && !inflight();
    pourBtn.disabled = !can; emptyBtn.disabled = !can;
    if (mobPourBtn) mobPourBtn.disabled = !can;
    if (mobEmptyBtn) mobEmptyBtn.disabled = !can;
    syncApparatusUi();
  }
  let readyOn = false, hintText = '', hintOn = false, lastInteract = T;
  function hudFrame() {
    const swPct = (clamp(beaker.swirl / 1.4, 0, 1) * 100).toFixed(1) + '%';
    swirlFill.style.width = swPct;
    if (mobSwirlFill) mobSwirlFill.style.width = swPct;
    const ready = mode === 'bench' && beaker.contents.length >= 2 && beaker.swirl >= 0.5 && !inflight();
    if (ready !== readyOn) {
      readyOn = ready;
      pourBtn.classList.toggle('ready', ready);
      if (mobPourBtn) mobPourBtn.classList.toggle('ready', ready);
    }
    let h = '';
    if (mode === 'bench' && !inflight() && T - lastInteract > 1.2) {
      if (!beaker.contents.length) h = W <= 820 ? 'tap ingredients below to mix \u00b7 try flame or crush!' : 'tap an ingredient to pour or drop it in \u00b7 try the burner or gravity press!';
      else if (beaker.contents.length >= 2 && beaker.swirl < 0.15 && !drag.on) h = W <= 820 ? 'drag around the beaker or hold swirl, then tap pour' : 'drag in circles around the beaker to swirl (or hold space)';
    }
    if (h && h !== hintText) { hintText = h; hintEl.textContent = h; }
    if (!!h !== hintOn) { hintOn = !!h; hintEl.classList.toggle('show', hintOn); }
  }

  function toast(msg, ms) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), ms || 2400);
  }

  // ---------------------------------------------------------------- lab dispensers (mini beaker / dropper / scoop)
  let lastSide = -1, lastDispT = -9;
  function addIngredient(id, srcEl) {
    if (mode !== 'bench') return;
    lastInteract = T;
    const g = PL.ING_BY[id];
    if (!g) return;
    if (beaker.contents.length + inflight() >= beaker.max) {
      thS.kick(1.6); sq.kick(-1); sfx.play('tap', { vol: 0.5 });
      toast('the beaker is full (' + beaker.max + ' / ' + beaker.max + '). swirl it and pour!');
      return;
    }
    sfx.play('pop', { vol: 0.42, rate: 1.08 });
    if (srcEl) { srcEl.classList.remove('wiggle'); void srcEl.offsetWidth; srcEl.classList.add('wiggle'); }
    let side = 1;
    if (srcEl) {
      const r = srcEl.querySelector('.sw-box').getBoundingClientRect();
      side = (r.left + r.width / 2) < W / 2 ? -1 : 1;
    }
    if (T - lastDispT < 0.75 && side === lastSide) side = -lastSide;
    lastSide = side; lastDispT = T;
    const xl = clamp(side * (0.04 + Math.random() * 0.1) + (Math.random() - 0.5) * 0.06, -0.18, 0.18);
    dispensers.push({
      id: id, g: g, tool: g.tool || 'beaker', side: side, xl: xl,
      t0: T, dur: 0.92, added: false, pouredSnd: false, splashAcc: 0, squeezed: 0, tipped: false
    });
    refreshHud();
  }

  function commitIngredient(id, g, xl) {
    if (mode !== 'bench') return;
    const hadAnti = beaker.contents.indexOf('antimatter') >= 0;
    const hadMatter = beaker.contents.some((x) => x !== 'antimatter');
    const hadZeroPoint = beaker.contents.indexOf('zeropoint') >= 0;
    beaker.add(id, xl);
    sq.kick(1.25); thS.kick((Math.random() - 0.5) * 0.75);
    const pan = clamp((pose.x / W) * 2 - 1, -1, 1) * 0.3;
    sfx.play('plop', { vol: 0.65, pan: pan });
    if (g.snd === 'fizz') sfx.play('fizz', { vol: 0.24, delay: 0.06, duration: 1.2, fadeIn: 0.05 });
    else if (g.snd === 'ice') sfx.play('ice', { vol: 0.52, delay: 0.02 });
    else if (g.snd === 'metal') sfx.play('clink', { vol: 0.4, delay: 0.03 });
    if (g.sparkle) sfx.play('chime', { vol: 0.08, rate: 1.5, delay: 0.05 });
    if ((id === 'antimatter' && hadMatter) || (id !== 'antimatter' && hadAnti)) {
      const antiCount = PL.counts(beaker.contents).antimatter || 0;
      if (hadZeroPoint && antiCount <= 4) {
        const vw = vortexWorld();
        ring(vw[0], vw[1], 18, 120, 0.55, 5);
        sfx.play('clink', { vol: 0.5, rate: 1.35 });
        sfx.play('chime', { vol: 0.28, rate: 1.4, delay: 0.06 });
        toast('\u2756 zero-point field contained the antimatter!', 2600);
      } else {
        boom(); return;
      }
    }
    refreshHud();
  }

  function beakerSurfWorld(xl) {
    const bx = pose.x + wob.x, by = pose.y + wob.y;
    const ly = beaker.volume > 1e-5 ? beaker.surfAt(xl) : beaker.bot - 0.04;
    return beaker.toWorld(xl, ly, bx, by, pose.h);
  }
  function beakerRimWorld(xl) {
    return beaker.toWorld(xl, beaker.top, pose.x + wob.x, pose.y + wob.y, pose.h);
  }

  function dispenserGeom(d, u) {
    const rim = beakerRimWorld(d.xl), side = d.side;
    const enter = E.back(seg(u, 0, 0.23)), exit = E.in(seg(u, 0.68, 1.0));
    const alpha = clamp(seg(u, 0, 0.12), 0, 1) * (1 - seg(u, 0.78, 1.0));
    if (d.tool === 'beaker') {
      const mh = clamp(pose.h * 0.34, 88, 128);
      const tilt = -1.18 * E.inOut(seg(u, 0.22, 0.34)) * (1 - E.inOut(seg(u, 0.60, 0.76)));
      const spX = rim[0] + side * pose.h * 0.02, spY = Math.max(114, rim[1] - 40);
      const off = FX.miniBeakerSpoutWorld(0, 0, mh, tilt, side);
      const tx = spX - off[0], ty = spY - off[1];
      const homeX = tx + side * 145, homeY = ty - 44;
      const x = lerp(lerp(homeX, tx, enter), homeX, exit), y = lerp(lerp(homeY, ty, enter), homeY - 18, exit);
      const fill = lerp(0.82, 0.05, E.inOut(seg(u, 0.27, 0.64)));
      const spout = FX.miniBeakerSpoutWorld(x, y, mh, tilt, side);
      return { x: x, y: y, mh: mh, tilt: tilt, fill: fill, spout: spout, alpha: alpha, pouring: u >= 0.26 && u <= 0.65 };
    }
    if (d.tool === 'dropper') {
      const sc = clamp(pose.h / 340, 0.78, 1.12), ang = side * 0.14;
      const tipX = rim[0], tipY = Math.max(158, rim[1] - 26);
      const off = FX.dropperTipWorld(0, 0, sc, ang);
      const tx = tipX - off[0], ty = tipY - off[1];
      const homeX = tx + side * 95, homeY = ty - 85;
      const x = lerp(lerp(homeX, tx, enter), homeX, exit), y = lerp(lerp(homeY, ty, enter), homeY - 20, exit);
      // 3 distinct squeezes
      let sqz = 0;
      [0.25, 0.39, 0.53].forEach((s0) => {
        if (u >= s0 && u <= s0 + 0.11) sqz = Math.max(sqz, Math.sin(seg(u, s0, s0 + 0.11) * Math.PI));
      });
      const fill = lerp(0.86, 0.08, seg(u, 0.25, 0.62));
      const tip = FX.dropperTipWorld(x, y, sc, ang);
      return { x: x, y: y, sc: sc, ang: ang, sqz: sqz, fill: fill, tip: tip, alpha: alpha };
    }
    // scoop
    const sc = clamp(pose.h / 330, 0.82, 1.14);
    const tilt = -1.16 * E.back(seg(u, 0.22, 0.44)) * (1 - E.inOut(seg(u, 0.56, 0.76)));
    const bx = rim[0], by = Math.max(106, rim[1] - 58);
    const off = FX.scoopBowlWorld(0, 0, sc, 0, side);
    const tx = bx - off[0], ty = by - off[1];
    const homeX = tx + side * 135, homeY = ty - 38;
    const x = lerp(lerp(homeX, tx, enter), homeX, exit), y = lerp(lerp(homeY, ty, enter), homeY - 16, exit);
    const heap = 1 - E.inOut(seg(u, 0.28, 0.48));
    const bowl = FX.scoopBowlWorld(x, y, sc, tilt, side);
    return { x: x, y: y, sc: sc, tilt: tilt, heap: heap, bowl: bowl, alpha: alpha };
  }

  function updateDispensers(dt) {
    for (let i = dispensers.length - 1; i >= 0; i--) {
      const d = dispensers[i], u = (T - d.t0) / d.dur;
      if (u >= 1) {
        if (!d.added) { d.added = true; commitIngredient(d.id, d.g, d.xl); }
        dispensers.splice(i, 1);
        continue;
      }
      const gm = dispenserGeom(d, u);
      if (d.tool === 'beaker') {
        if (u >= 0.28 && !d.pouredSnd) { d.pouredSnd = true; sfx.play('pour', { vol: 0.22, duration: 0.52, fadeIn: 0.06, rate: 1.18 }); }
        if (gm.pouring) {
          d.splashAcc += dt;
          if (d.splashAcc > 0.065) { d.splashAcc = 0; beaker.splashAt(d.xl, d.g.color, 0.22); }
        }
        if (u >= 0.46 && !d.added) { d.added = true; commitIngredient(d.id, d.g, d.xl); }
      } else if (d.tool === 'dropper') {
        const marks = [0.27, 0.41, 0.55];
        while (d.squeezed < marks.length && u >= marks[d.squeezed]) {
          const idx = d.squeezed++;
          sfx.play('pop', { vol: 0.22, rate: 1.55 + idx * 0.1 });
          pieces.push({
            x: gm.tip[0], y: gm.tip[1] + 4, vx: (Math.random() - 0.5) * 16, vy: 80,
            r: 8.5, c: d.g.color, kind: 'drop', rot: 0, vr: 0, xl: d.xl,
            commit: idx === 1 ? d : null
          });
        }
      } else {
        // scoop tips solid chunks/crystals/dust
        if (u >= 0.30 && !d.tipped) {
          d.tipped = true;
          const kind = d.g.kind || 'chunk';
          for (let k = 0; k < 6; k++) {
            pieces.push({
              x: gm.bowl[0] + (Math.random() - 0.5) * 18, y: gm.bowl[1] + (Math.random() - 0.5) * 10,
              vx: -d.side * (25 + Math.random() * 55) + (Math.random() - 0.5) * 28,
              vy: -30 + Math.random() * 65,
              r: kind === 'dust' ? (4.5 + Math.random() * 3.5) : (6.5 + Math.random() * 3.5),
              c: d.g.color, kind: kind, star: kind === 'dust' && k % 2 === 0,
              rot: Math.random() * TAU, vr: (Math.random() - 0.5) * 8, xl: d.xl,
              commit: k === 2 ? d : null
            });
          }
        }
      }
    }
    // Falling droplets & chunks from dropper / scoop
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.vy += 1750 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const surf = beakerSurfWorld(p.xl);
      if (p.y >= surf[1]) {
        if (p.commit && !p.commit.added) { p.commit.added = true; commitIngredient(p.commit.id, p.commit.g, p.commit.xl); }
        else { beaker.splashAt(p.xl, p.c, 0.28); sfx.play('plop', { vol: 0.2, rate: 1.25 + Math.random() * 0.2 }); }
        pieces.splice(i, 1);
      } else if (p.y > H + 60) {
        if (p.commit && !p.commit.added) { p.commit.added = true; commitIngredient(p.commit.id, p.commit.g, p.commit.xl); }
        pieces.splice(i, 1);
      }
    }
  }

  function drawDispensers() {
    dispensers.forEach((d) => {
      const u = clamp((T - d.t0) / d.dur, 0, 1);
      const gm = dispenserGeom(d, u);
      if (gm.alpha <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= gm.alpha;
      if (d.tool === 'beaker') {
        // Pouring liquid stream from mini-beaker spout down into main beaker!
        if (gm.pouring) {
          const sp = gm.spout, surf = beakerSurfWorld(d.xl);
          const headK = E.out(seg(u, 0.26, 0.34)), tailK = seg(u, 0.60, 0.65);
          const y0 = lerp(sp[1], surf[1] + 4, tailK), y1 = lerp(sp[1], surf[1] + 4, headK);
          if (y1 > y0 + 2) {
            const w = 10 * (0.9 + 0.1 * Math.sin(T * 28));
            const pt = (y) => {
              const f = clamp((y - sp[1]) / Math.max(1, surf[1] - sp[1]), 0, 1);
              return lerp(sp[0], surf[0], f) - d.side * 12 * Math.sin(f * Math.PI) * (1 - f);
            };
            ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            const path = () => { ctx.beginPath(); for (let s = 0; s <= 12; s++) { const yy = lerp(y0, y1, s / 12); ctx[s ? 'lineTo' : 'moveTo'](pt(yy), yy); } };
            path(); ctx.lineWidth = w + 6; ctx.strokeStyle = INK; ctx.stroke();
            path(); ctx.lineWidth = w; ctx.strokeStyle = d.g.color; ctx.stroke();
            ctx.beginPath(); for (let s = 0; s <= 12; s++) { const yy = lerp(y0, y1, s / 12); ctx[s ? 'lineTo' : 'moveTo'](pt(yy) - 2.2, yy); }
            ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.stroke();
            ctx.restore();
          }
        }
        FX.drawMiniBeaker(ctx, gm.x, gm.y, gm.mh, gm.tilt, d.side, d.g.color, gm.fill, d.g.glow);
      } else if (d.tool === 'dropper') {
        FX.drawDropper(ctx, gm.x, gm.y, gm.sc, gm.ang, d.g.color, gm.fill, gm.sqz, d.g.glow);
      } else {
        FX.drawScoop(ctx, gm.x, gm.y, gm.sc, gm.tilt, d.side, d.g.color, d.g.kind || 'chunk', gm.heap, d.g.glow);
      }
      ctx.restore();
    });
  }

  function drawPieces() {
    pieces.forEach((p) => FX.drawPiece(ctx, p));
  }

  // Title idle blobs
  function dropTitleBlob() {
    const id = TITLE_POOL[(Math.random() * TITLE_POOL.length) | 0], g = PL.ING_BY[id];
    const xl = (Math.random() - 0.5) * 0.26, p = beaker.toWorld(xl, beaker.top, pose.x, pose.y, pose.h);
    blobs.push({ id: id, g: g, x0: p[0] + (Math.random() - 0.5) * 60, y0: -40, t0: T, dur: 0.85, xl: xl, r: 12, px: 0, py: 0, title: true, fall: true });
  }
  function blobPos(b, u) {
    const end = beaker.toWorld(b.xl, beaker.top - 0.02, pose.x + wob.x, pose.y + wob.y, pose.h);
    if (b.fall) return [lerp(b.x0, end[0], u), lerp(b.y0, end[1], u * u)];
    const dist = Math.hypot(end[0] - b.x0, end[1] - b.y0), arc = Math.min(240, 80 + dist * 0.45);
    const k = E.inOut(u) * 0.35 + u * 0.65;
    return [lerp(b.x0, end[0], k), lerp(b.y0, end[1], k) - arc * 4 * u * (1 - u)];
  }
  function arriveBlob(b) {
    if (b.title) {
      if (beaker.full()) return;
      beaker.add(b.id, b.xl); sq.kick(0.6);
      sfx.play('plop', { vol: 0.16 });
      return;
    }
    commitIngredient(b.id, b.g, b.xl);
  }

  // ---------------------------------------------------------------- swirling + interactive planet playground
  const drag = { on: false, kind: 'swirl', lastA: 0, lastT: 0, lastX: 0, moved: 0, om: 0, lastMove: -9 };
  let holdSwirl = false;
  cv.addEventListener('pointerdown', (e) => {
    if (mode === 'result' && P && P.formed) {
      const dist = Math.hypot(e.clientX - P.pos.x, e.clientY - P.pos.y);
      if (dist <= P.R * 2.15) {
        drag.on = true; drag.kind = 'spin'; drag.lastX = e.clientX; drag.moved = 0;
        try { cv.setPointerCapture(e.pointerId); } catch (err) {}
        cv.classList.add('grabbing');
      }
      return;
    }
    if (mode !== 'bench' || !beaker.contents.length) return;
    drag.on = true; drag.kind = 'swirl'; lastInteract = T;
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    const c = vortexWorld();
    drag.lastA = Math.atan2(e.clientY - c[1], e.clientX - c[0]); drag.lastT = e.timeStamp; drag.om = 0;
    cv.classList.add('grabbing');
  });
  cv.addEventListener('pointermove', (e) => {
    const canGrab = (mode === 'bench' && beaker.contents.length > 0) || (mode === 'result' && P && P.formed && Math.hypot(e.clientX - P.pos.x, e.clientY - P.pos.y) <= P.R * 2.15);
    cv.classList.toggle('grab', canGrab);
    if (!drag.on) return;
    if (drag.kind === 'spin' && P) {
      const dx = e.clientX - drag.lastX; drag.lastX = e.clientX; drag.moved += Math.abs(dx);
      P.spinOff = (P.spinOff || 0) + dx * 0.0038;
      P.spinVel = clamp(dx * 0.14, -4.5, 4.5);
      return;
    }
    const c = vortexWorld(), dx = e.clientX - c[0], dy = e.clientY - c[1], a = Math.atan2(dy, dx);
    let da = a - drag.lastA; da -= Math.round(da / TAU) * TAU;
    const dt = Math.max(1 / 240, (e.timeStamp - drag.lastT) / 1000);
    if (Math.hypot(dx, dy) > 18) { drag.om = lerp(drag.om, da / dt, Math.min(1, dt * 10)); drag.lastMove = T; }
    drag.lastA = a; drag.lastT = e.timeStamp; lastInteract = T;
    thS.kick(clamp(e.movementX || 0, -40, 40) * 0.0035);
  });
  function endDrag() {
    if (drag.on && drag.kind === 'spin' && drag.moved < 8 && P && mode === 'result') {
      P.bsq.kick(3.4);
      sfx.play('pop', { vol: 0.35, rate: 1.12 });
      burst(P.pos.x, P.pos.y, ['#ffffff'].concat(P.spec.pal.slice(0, 3)), 8, { speed: 320, size: 5, life: 0.65, star: true, g: 160 });
    }
    drag.on = false; cv.classList.remove('grabbing');
  }
  cv.addEventListener('pointerup', endDrag);
  cv.addEventListener('pointercancel', endDrag);
  function swirlOn() { if (mode !== 'bench' || !beaker.contents.length) return; holdSwirl = true; swirlBtn.classList.add('on'); if (mobSwirlBtn) mobSwirlBtn.classList.add('on'); lastInteract = T; }
  function swirlOff() { holdSwirl = false; swirlBtn.classList.remove('on'); if (mobSwirlBtn) mobSwirlBtn.classList.remove('on'); }
  [swirlBtn, mobSwirlBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); swirlOn(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, swirlOff));
  });
  if (mobPourBtn) mobPourBtn.addEventListener('click', () => { tap(); startPour(); });
  if (mobEmptyBtn) mobEmptyBtn.addEventListener('click', () => { tap(); emptyBeaker(); });

  // ---------------------------------------------------------------- empty / boom
  function emptyBeaker() {
    if (mode !== 'bench' || !beaker.contents.length) return;
    setMode('drain'); body.classList.add('is-busy'); swirlOff();
    dispensers.length = 0; pieces.length = 0;
    sfx.play('drain', { vol: 0.5, duration: 1.4 });
    startDrain(1.0, () => { refreshHud(); setMode('bench'); body.classList.remove('is-busy'); refreshHud(); });
  }
  function boom() {
    setMode('boom'); body.classList.add('is-busy'); swirlOff(); endDrag();
    const c = vortexWorld(), cols = beaker.contents.map((id) => PL.ING_BY[id].color).concat(['#ffffff', '#ff3fb4', '#fff3b8']);
    flash = 1; shake = 1;
    sfx.play('boom', { vol: 0.85, jitter: 0 }); sfx.play('firecracker', { vol: 0.3, delay: 0.1 });
    burst(c[0], c[1], cols, 56, { speed: 1000, size: 12, life: 1.4 });
    ring(c[0], c[1], 20, Math.max(W, H) * 0.6, 0.9, 10); ring(c[0], c[1], 10, 260, 0.6, 6);
    beaker.reset(); blobs.length = 0; dispensers.length = 0; pieces.length = 0; refreshHud();
    const isNew = discover('annihilation'), t = PL.TYPE.annihilation;
    store.recordCount('annihilation').then((r) => { applyStoreResult(r); }).catch(() => {});
    setTimeout(() => {
      if (isNew) sfx.play('chime', { vol: 0.45 });
      showCard({ kicker: isNew ? 'new discovery!' : '', type: t.name, desc: t.desc, actions: [['clean up', true, () => { hideCard(); toBench(); }]] });
      setMode('boomcard');
    }, 1100);
  }

  // ---------------------------------------------------------------- celebration banner helpers
  const celebBanner = $('celebBanner'), celebTitle = $('celebTitle'), celebSub = $('celebSub');
  function showCelebBanner(info) {
    if (!info || !info.title) { hideCelebBanner(); return; }
    celebBanner.className = 'is-' + info.kind;
    celebTitle.innerHTML = '';
    info.title.split('').forEach((c, idx) => {
      const s = document.createElement('span');
      if (c === ' ') { s.className = 'sp'; }
      else { s.className = 'ch'; s.textContent = c; s.style.animationDelay = (idx * 0.025) + 's'; }
      celebTitle.appendChild(s);
    });
    celebSub.textContent = info.sub || '';
    celebSub.hidden = !info.sub;
    celebBanner.hidden = false;
  }
  function hideCelebBanner() { celebBanner.hidden = true; celeb.clear(); }

  function evalNovelty(spec, lab) {
    const items = (lab && lab.items) ? lab.items.filter((x) => !x.starter && x.n >= 0) : [];
    const isRemote = adm.forceFirst || !!(lab && lab.mode === 'remote');
    const tDef = PL.TYPE[spec.type] || {};
    const isMythic = !!tDef.mythic;
    const isSecret = !!tDef.secret;
    const key = PL.recipeKey(spec.ing, spec.env);
    const typeSeen = adm.forceFirst ? false : items.some((x) => x.spec && x.spec.type === spec.type);
    const ringedSeen = adm.forceFirst ? false : (spec.rings && items.some((x) => x.spec && x.spec.type === spec.type && x.spec.rings));
    const recipeSeen = adm.forceFirst ? false : items.some((x) => x.spec && PL.recipeKey(x.spec.ing, x.spec.env) === key);
    const label = typeLabel(spec);
    const art = /^[aeiou]/i.test(label) ? 'an ' : 'a ';

    if (isMythic && isRemote && !typeSeen) {
      return { kind: 'mythic_world_first', badge: 'world_first', kickerClass: 'k-mythic', kicker: '\u2756 mythic \u00b7 world first!', title: '\u2756 MYTHIC \u00b7 WORLD FIRST! \u2756', sub: 'unbelievable \u2014 you are the very first chemist to forge ' + art + label + '!' };
    }
    if (isMythic) {
      return { kind: 'mythic', badge: 'mythic', kickerClass: 'k-mythic', kicker: '\u2756 mythic anomaly!', title: '\u2756 MYTHIC UNLOCKED! \u2756', sub: 'an ultra-rare cosmic anomaly forged under extreme lab conditions!' };
    }
    if (isSecret && isRemote && !typeSeen) {
      return { kind: 'secret_world_first', badge: 'world_first', kickerClass: 'k-gold', kicker: '\u2726 secret \u00b7 world first!', title: '\u2726 SECRET \u00b7 WORLD FIRST! \u2726', sub: 'nobody in the lab has ever discovered ' + art + label + ' before!' };
    }
    if (isRemote && !typeSeen) {
      return { kind: 'world_first', badge: 'world_first', kickerClass: 'k-gold', kicker: '\u2605 world first!', title: '\u2605 WORLD FIRST! \u2605', sub: 'no one in the lab has ever made ' + art + label + ' before!' };
    }
    if (isSecret) {
      return { kind: 'secret', badge: 'secret', kickerClass: 'k-secret', kicker: '\u2726 secret discovery!', title: '\u2726 SECRET UNLOCKED! \u2726', sub: (isRemote && !recipeSeen) ? 'super-secret combo \u2014 and no one mixed it your exact way!' : 'you uncovered a super-secret cosmic recipe!' };
    }
    if (isRemote && !recipeSeen) {
      return { kind: 'unique', badge: 'unique', kickerClass: 'k-unique', kicker: '\u2727 never mixed before!', title: '\u2727 NEVER MADE BEFORE! \u2727', sub: (spec.rings && !ringedSeen) ? 'first ringed ' + tDef.name + ' in the lab \u2014 and an original recipe!' : 'no one in the lab has ever mixed this exact combination!' };
    }
    if (!isRemote && !typeSeen) {
      return { kind: 'local_first', badge: '', kickerClass: '', kicker: 'new discovery!', title: '\u2605 FIRST OF ITS KIND! \u2605', sub: 'first ' + label + ' ever made in your lab!' };
    }
    return null;
  }

  // ---------------------------------------------------------------- pour
  let P = null;
  function posForSpout(SP, h, th) {
    const c = Math.cos(th), s = Math.sin(th), lx = beaker.spout[0], ly = beaker.spout[1];
    return { x: SP.x - (lx * c - ly * s) * h, y: SP.y - (lx * s + ly * c) * h, h: h, th: th };
  }
  function minY(p) { const c = Math.cos(p.th), s = Math.sin(p.th); let m = Infinity; beaker.poly.forEach((q) => { m = Math.min(m, p.y + (q[0] * s + q[1] * c) * p.h); }); return m; }
  function areaToHeight(f) {
    if (f <= 0) return 0; if (f >= 1) return 1;
    let lo = 0, hi = 1;
    for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2, d = 1 - 2 * m, a = (Math.acos(d) - d * Math.sqrt(1 - d * d)) / Math.PI; if (a < f) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function startPour() {
    if (mode !== 'bench' || !beaker.contents.length || inflight()) return;
    swirlOff(); endDrag();
    dispensers.length = 0; pieces.length = 0;
    const list = beaker.contents.slice(), bands = beaker.pourBands();
    const spec = PL.makeSpec(list, beaker.swirl, beaker.mixAmount(), bands, null, env);
    if (spec.type === 'annihilation') { boom(); return; }
    const noRing = { black_hole: 1, quasar: 1, white_hole: 1, dyson_sphere: 1, ringworld: 1, comet: 1, supernova: 1, kilonova: 1, binary_stars: 1, shattered_planet: 1, ouroboros_singularity: 1, time_crystal_star: 1, antimatter_heart: 1, hypernova_crown: 1, omega_architect: 1 };
    const v6NoRing = PL.V6_BY && PL.V6_BY[spec.type] && PL.V6_BY[spec.type].noRing;
    if (adm.forceRings && !spec.rings && !noRing[spec.type] && !v6NoRing) {
      spec.rings = { inner: 1.34, outer: 1.98, cols: ['#e9dcc5', '#cdb89a', '#f3eadb'] };
    }
    const ext = PL.bodyExtent ? PL.bodyExtent(spec) : 1.4;
    let R = L.R0 * (0.6 + 0.45 * spec.size);
    if (W <= 820) {
      const maxR = Math.min((W * 0.44) / Math.max(1.15, ext), (H * 0.21) / Math.max(1.05, ext * 0.72));
      R = Math.min(R, Math.max(46, maxR));
    }
    const h = L.pourH;
    const S = { x: W <= 820 ? W * 0.48 : W * 0.44, y: W <= 820 ? H * 0.5 : H * 0.58 }, SP = { x: S.x + R * 0.08, y: S.y - R - Math.max(58, R * 0.55) };
    const top = Math.min(minY(posForSpout(SP, h, -1.45)), minY(posForSpout(SP, h, -1.85)));
    if (top < 24) { S.y += 24 - top; SP.y += 24 - top; }
    const tDef = PL.TYPE[spec.type] || {};
    const isRare = !!(tDef.secret || tDef.mythic);
    P = {
      spec: spec, body: new PL.Body(spec, { hi: true }), bands: bands.length ? bands : [beaker.base || '#ffffff'], list: list,
      R: R, S: S, SP: SP, h: h, from: Object.assign({}, pose), V0: beaker.volume, fh: 0, pos: { x: S.x, y: S.y }, tilt: 0, ringScale: 0, halo: 0,
      bsq: new PL.Spring(0, 220, 8), formed: false, formT: 0, rot: 0, spinOff: 0, spinVel: 0, scale: 1, alpha: 1, peg: null, pegged: false, len: Math.max(R * 0.55, 26),
      flags: {}, isSecret: isRare, isMythic: !!tDef.mythic, labResult: { items: cachedItems || [], mode: cachedMode }, badge: ''
    };
    store.listWithMode().then((r) => { cachedItems = r.items; cachedMode = r.mode; if (P) P.labResult = r; }).catch(() => {});
    beaker.pourMode = true;
    setMode('pour'); body.classList.add('is-busy');
    sfx.play('whoosh', { vol: 0.25, rate: 0.9 });
  }
  function once(key, fn) { if (!P.flags[key]) { P.flags[key] = 1; fn(); } }

  function updatePour(dt) {
    const m = mt();
    if (m < 1.0) {
      const k = E.inOut(seg(m, 0, 1.0)), th = lerp(P.from.th, -1.45, k), h = lerp(P.from.h, P.h, k), tgt = posForSpout(P.SP, h, th);
      setPose({ x: lerp(P.from.x, tgt.x, k), y: lerp(P.from.y, tgt.y, k), h: h, th: th });
    } else if (m < 4.4) {
      const f = seg(m, 1.0, 4.4);
      setPose(posForSpout(P.SP, P.h, lerp(-1.45, -1.85, E.inOut(f))));
      beaker.volume = P.V0 * (1 - f);
      P.fh = areaToHeight(f);
      once('pour', () => sfx.play('pour', { vol: 0.55, duration: 3.5, fadeIn: 0.12 }));
      if (m < 4.3 && Math.random() < dt * 22) {
        const sy = P.S.y + P.R - 2 * P.R * P.fh, col = P.bands[Math.min(P.bands.length - 1, Math.floor(P.fh * P.bands.length))];
        burst(P.SP.x, sy, [col], 1, { up: true, spread: 1.6, speed: 260, size: 5, life: 0.5, g: 1400 });
      }
    } else {
      once('form', () => {
        P.fh = 1; P.formed = true; P.formT = T; beaker.volume = 0;
        P.endPose = Object.assign({}, pose);
        P.body.ensure();
        P.bsq.kick(4.5);
        ring(P.S.x, P.S.y, P.R * 1.02, P.R * 1.7, 0.6, 6);
        sfx.play('cork', { vol: 0.6 });
        burst(P.S.x, P.S.y - P.R * 0.6, ['#ffffff'].concat(P.spec.pal.slice(0, 3)), 14, { up: true, speed: 420, size: 6, life: 0.7, star: true });
        if (P.isSecret && PL.TYPE[P.spec.type].rareAnim) {
          rareFx.start(PL.TYPE[P.spec.type].rareAnim, P.S.x, P.S.y, P.R, W, H, T, sfx, burst, ring);
        }
      });
      once('reset', () => { beaker.reset(); });
      const k = E.inOut(seg(m, 4.45, 5.4));
      setPose(lerpPose(P.endPose, L.away, k));
      const km = E.inOut(seg(m, 4.6, 5.6));
      const targetY = W <= 820 ? Math.max(218, Math.min(H * 0.41, H - 295)) : Math.min(H * 0.42, H - 340);
      P.pos.x = lerp(P.S.x, W / 2, km); P.pos.y = lerp(P.S.y, targetY, km);
      P.ringScale = E.elastic(seg(m, 4.7, 6.3));
      P.halo = E.out(seg(m, 4.5, 5.5));
      if (m > 4.7) once('whoosh', () => { if (P.spec.rings || P.isSecret || P.spec.type === 'black_hole' || P.spec.type === 'comet' || PL.isStarlike(P.spec.type)) sfx.play('whoosh', { vol: 0.35 }); });
      const rOut = rareFx.update(T, P.pos.x, P.pos.y, P.R);
      if (rOut) { if (rOut.shake) shake = Math.max(shake, rOut.shake); if (rOut.flash) flash = Math.max(flash, rOut.flash); }
      const revealAt = P.isMythic ? 7.25 : P.isSecret ? 6.8 : 5.9;
      if (m > revealAt) showResult(false);
    }
  }

  // ---------------------------------------------------------------- result / peg / name / save / toss
  const card = $('card'), nameCard = $('nameCard');
  function showCard(o) {
    const ck = $('cardKicker');
    ck.textContent = o.kicker || '';
    ck.className = 'card-kicker' + (o.kickerClass ? ' ' + o.kickerClass : '');
    $('cardType').textContent = o.type;
    const cn = $('cardName'); cn.textContent = o.name || ''; cn.hidden = !o.name;
    const st = $('cardStats');
    if (st) {
      st.innerHTML = '';
      if (o.spec && PL.telemetry) {
        const tel = PL.telemetry(o.spec);
        [['mass', tel.mass], ['temp', tel.temp], ['gravity', tel.grav]].forEach((pair) => {
          const sp = document.createElement('span'); sp.className = 'stat-pill';
          const sm = document.createElement('small'); sm.textContent = pair[0];
          const bb = document.createElement('b'); bb.textContent = pair[1];
          sp.appendChild(sm); sp.appendChild(bb); st.appendChild(sp);
        });
      }
    }
    const tip = $('cardTip');
    if (tip) tip.hidden = !o.spec;
    $('cardDesc').textContent = o.desc || '';
    const acts = $('cardActions'); acts.innerHTML = '';
    o.actions.forEach((a) => {
      const b = document.createElement('button'); b.className = 'pill' + (a[1] ? ' pill-dark' : ''); b.textContent = a[0];
      b.addEventListener('click', () => { tap(); a[2](); });
      acts.appendChild(b);
    });
    card.hidden = false; card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  }
  function hideCard() { card.hidden = true; }
  function typeLabel(spec) {
    const t = PL.TYPE[spec.type];
    if (spec.type === 'star' && spec.variant) return spec.variant + ' star';
    return t.name + (spec.rings ? ' with rings' : '');
  }
  function showResult(again) {
    setMode('result');
    const isNew = !again && discover(P.spec.type);
    if (!again) {
      P.novelty = evalNovelty(P.spec, P.labResult);
      P.badge = P.novelty ? P.novelty.badge : '';
      if (P.novelty) {
        celeb.start(P.novelty, T);
        showCelebBanner(P.novelty);
        if (P.novelty.kind === 'mythic' || P.novelty.kind === 'mythic_world_first') {
          sfx.play('chime', { vol: 0.52, rate: 0.9 });
          sfx.play('chime', { vol: 0.54, rate: 1.12, delay: 0.14 });
          sfx.play('chime', { vol: 0.56, rate: 1.34, delay: 0.28 });
          sfx.play('chime', { vol: 0.58, rate: 1.56, delay: 0.42 });
          burst(P.pos.x, P.pos.y - P.R * 0.4, ['#ff8ac4', '#6ef7ff', '#ffd85c', '#b88aff', '#7be3a0', '#ffffff'], 64, { up: true, spread: 3.0, speed: 860, size: 9, life: 1.85, star: true });
        } else if (P.novelty.kind === 'world_first' || P.novelty.kind === 'secret_world_first') {
          sfx.play('chime', { vol: 0.5, rate: 0.96 });
          sfx.play('chime', { vol: 0.52, rate: 1.18, delay: 0.14 });
          sfx.play('chime', { vol: 0.56, rate: 1.42, delay: 0.28 });
          burst(P.pos.x, P.pos.y - P.R * 0.4, ['#ffd55c', '#fff2b0', '#ff9ad0', '#c9a7ff', '#7dd3fc'], 48, { up: true, spread: 2.8, speed: 780, size: 8, life: 1.6, star: true });
        } else {
          sfx.play('chime', { vol: 0.48, rate: 1.05 });
          sfx.play('chime', { vol: 0.46, rate: 1.28, delay: 0.16 });
          burst(P.pos.x, P.pos.y - P.R * 0.4, ['#7dd3fc', '#c9a7ff', '#ffd55c', '#ff9ad0', '#7be3a0'], 36, { up: true, spread: 2.6, speed: 700, size: 7, life: 1.45, star: true });
        }
      } else if (isNew) {
        sfx.play('chime', { vol: 0.45 });
        burst(P.pos.x, P.pos.y - P.R * 0.4, ['#ffd55c', '#ff9ad0', '#8fd3ff', '#7be3a0', '#c9a7ff'], 30, { up: true, spread: 2.6, speed: 700, size: 7, life: 1.4, star: true });
      }
    } else if (P.novelty) {
      celeb.start(P.novelty, T);
      showCelebBanner(P.novelty);
    }
    const kicker = P.novelty ? P.novelty.kicker : (isNew ? 'new discovery!' : '');
    const kickerClass = P.novelty ? P.novelty.kickerClass : '';
    showCard({
      kicker: kicker, kickerClass: kickerClass, type: typeLabel(P.spec), name: P.spec.name, desc: PL.TYPE[P.spec.type].desc, spec: P.spec,
      actions: [['toss it', false, toss], [P.pegged ? 'name it' : 'put it on a peg', true, () => { hideCard(); hideCelebBanner(); if (P.pegged) showName(); else startPeg(); }]]
    });
  }
  function pegTarget() {
    const tilt = P.spec.tilt * Math.PI / 180, d = P.R + P.len, baseR = clamp(P.R * 0.7, 30, 70);
    const by = Math.min(H * 0.38 + Math.cos(tilt) * d, H - 300 - baseR * 0.6);
    return { x: W / 2 + Math.sin(tilt) * d, y: by - Math.cos(tilt) * d, tilt: tilt };
  }
  function startPeg() { P.pegFrom = { x: P.pos.x, y: P.pos.y }; P.pegTo = pegTarget(); P.pegged = true; P.peg = { grow: 0, drop: H }; setMode('peg'); sfx.play('whoosh', { vol: 0.2, rate: 1.2 }); }
  function updatePeg() {
    const m = mt(), k = E.inOut(seg(m, 0, 0.7));
    P.pos.x = lerp(P.pegFrom.x, P.pegTo.x, k); P.pos.y = lerp(P.pegFrom.y, P.pegTo.y, k);
    P.tilt = lerp(0, P.pegTo.tilt, E.inOut(seg(m, 0.2, 1.0)));
    P.peg.drop = (1 - E.back(seg(m, 0.35, 0.95))) * H * 0.7;
    P.peg.grow = E.out(seg(m, 0.95, 1.3));
    if (m > 0.86) once('knock', () => sfx.play('knock', { vol: 0.6 }));
    if (m > 1.28) once('clink', () => { sfx.play('clink', { vol: 0.5 }); P.bsq.kick(2.6); });
    if (m > 1.8) showName();
  }
  function showName() {
    setMode('name');
    $('planetName').value = P.spec.name;
    let a = ''; try { a = localStorage.getItem('planetlab:author') || ''; } catch (e) {}
    $('authorName').value = a;
    nameCard.hidden = false; nameCard.style.animation = 'none'; void nameCard.offsetWidth; nameCard.style.animation = '';
    $('nameSave').disabled = false;
    setTimeout(() => { const i = $('planetName'); i.focus(); i.select(); }, 80);
  }
  function clean(s, n) { return String(s || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, n); }
  $('nameBack').addEventListener('click', () => { tap(); nameCard.hidden = true; showResult(true); });
  $('nameSave').addEventListener('click', () => { tap(); save(); });
  async function save() {
    if (mode !== 'name') return;
    const name = clean($('planetName').value, 24) || P.spec.name, author = clean($('authorName').value, 20) || 'someone';
    try { localStorage.setItem('planetlab:author', author === 'someone' ? '' : author); } catch (e) {}
    $('nameSave').disabled = true; nameCard.hidden = true;
    const spec = Object.assign({}, P.spec, { name: name }), itemBadge = P.badge || '';
    const lb = $('labBtn').getBoundingClientRect();
    P.flyFrom = { x: P.pos.x, y: P.pos.y }; P.flyTo = { x: lb.left + lb.width / 2, y: lb.top + lb.height / 2 };
    setMode('fly');
    sfx.play('whoosh', { vol: 0.45 });
    const wait = new Promise((r) => setTimeout(r, 900));
    let res;
    try { res = await store.add({ name: name, author: author, badge: itemBadge, spec: spec }); } catch (e) { res = { ok: false }; }
    await wait;
    $('labBtn').classList.remove('jig'); void $('labBtn').offsetWidth; $('labBtn').classList.add('jig');
    sfx.play('knock', { vol: 0.4 });
    P = null; toBench(true);
    if (res && res.ok) {
      applyStoreResult(res);
      openLab(res.all, res.item.id);
      toast(res.mode === 'remote' ? 'it\u2019s in the lab for everyone to see' : 'saved on this device (couldn\u2019t reach the shared lab)', 3200);
    } else toast('couldn\u2019t save that one, sorry');
  }
  function updateFly() {
    const k = seg(mt(), 0, 0.75), e = E.in(k);
    P.pos.x = lerp(P.flyFrom.x, P.flyTo.x, e); P.pos.y = lerp(P.flyFrom.y, P.flyTo.y, e) - Math.sin(k * Math.PI) * 60;
    P.scale = lerp(1, 0.06, E.inOut(k)); P.alpha = 1 - seg(k, 0.85, 1);
  }
  function toss() {
    hideCard(); hideCelebBanner(); rareFx.clear(); setMode('toss');
  }
  function updateToss() {
    const k = seg(mt(), 0, 0.42);
    P.scale = Math.max(0, 1 + 0.2 * Math.sin(Math.min(k, 0.35) / 0.35 * Math.PI / 2) - E.in(k) * 1.2);
    if (k >= 1) once('pop', () => {
      sfx.play('pop', { vol: 0.7, rate: 0.8 });
      burst(P.pos.x, P.pos.y, P.spec.pal.slice(0, 4).concat(['#ffffff']), 26, { speed: 600, size: 9, life: 0.9 });
      P = null; toBench();
    });
  }
  function toBench(instant) {
    hideCard(); hideCelebBanner(); rareFx.clear(); nameCard.hidden = true;
    beaker.reset(); blobs.length = 0; dispensers.length = 0; pieces.length = 0;
    ret = instant ? null : { from: Object.assign({}, pose), t0: T };
    if (instant) setPose(L.bench);
    setMode('bench'); body.classList.remove('is-busy'); lastInteract = T;
    refreshHud();
  }

  // ---------------------------------------------------------------- book & global index (Standard + Secret + Mythic + Chemist Rank!)
  const bookEl = $('book'), bookGrid = $('bookGrid'), secretGrid = $('secretGrid'), mythicGrid = $('mythicGrid');
  const bookHeading = $('bookHeading'), bookFilterBar = $('bookFilterBar'), bookRefreshBtn = $('bookRefresh'), bookLiveTag = $('bookLiveTag'), bookRankEl = $('bookRank');
  const stdSec = $('stdSec'), secSec = $('secSec'), mythSec = $('mythSec');
  let bookRaf = 0, bookViews = [], bookMode = 'global', bookFilter = 'all', bookTier = 'all';

  function syncBookTabs() {
    $('bookModeSeg').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('on', b.dataset.bmode === bookMode));
    $('bookFilterSeg').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('on', b.dataset.bfilter === bookFilter));
    $('bookTierSeg').querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('on', b.dataset.btier === bookTier));
    bookHeading.textContent = bookMode === 'global' ? 'global index' : 'my discovery book';
    $('bookFilterSeg').hidden = bookMode !== 'global';
    bookLiveTag.hidden = bookMode !== 'global';
    bookRefreshBtn.hidden = bookMode !== 'global';
    if (bookRankEl) {
      bookRankEl.hidden = bookMode !== 'mine';
      bookRankEl.textContent = PL.rankFor ? PL.rankFor(found.size) : '';
    }
    stdSec.hidden = bookTier !== 'all' && bookTier !== 'standard' && bookTier !== 'easter';
    secSec.hidden = bookTier !== 'all' && bookTier !== 'secret' && bookTier !== 'easter';
    mythSec.hidden = bookTier !== 'all' && bookTier !== 'mythic' && bookTier !== 'easter';
  }

  let bookVisible = new Set();
  const bookIo = ('IntersectionObserver' in window) ? new IntersectionObserver((es) => {
    es.forEach((e) => {
      const v = e.target._bview; if (!v) return;
      if (e.isIntersecting) bookVisible.add(v); else bookVisible.delete(v);
    });
  }, { root: bookEl.querySelector('.sheet'), rootMargin: '160px' }) : null;

  function renderBookContents(loadingGlobal) {
    bookViews.forEach((v) => { if (bookIo && v.el) bookIo.unobserve(v.el); });
    bookVisible.clear();
    bookGrid.innerHTML = ''; secretGrid.innerHTML = ''; mythicGrid.innerHTML = ''; bookViews = [];
    const isGlobal = bookMode === 'global';
    const g = isGlobal ? computeGlobalIndex(cachedItems, cachedCounts) : null;
    const onlyEaster = bookTier === 'easter';
    const normals = PL.TYPES.filter((t) => !t.secret && !t.mythic && (!onlyEaster || t.easter));
    const secrets = PL.TYPES.filter((t) => t.secret && (!onlyEaster || t.easter));
    const mythics = PL.TYPES.filter((t) => t.mythic && (!onlyEaster || t.easter));

    const hasType = (t) => isGlobal ? ((g.counts[t.id] || 0) > 0) : found.has(t.id);
    const totalFound = isGlobal ? g.foundTypes : found.size;
    const stdFound = normals.filter(hasType).length;
    const secFound = secrets.filter(hasType).length;
    const mythFound = mythics.filter(hasType).length;

    if (isGlobal) {
      $('bookSub').textContent = loadingGlobal
        ? 'loading global index\u2026'
        : (totalFound + ' / ' + PL.TYPES.length + ' types discovered \u00b7 ' + g.totalCreations + ' total made');
      bookLiveTag.textContent = loadingGlobal
        ? 'syncing\u2026'
        : (cachedMode === 'remote' ? '\u25cf live global shelf' : '\u25cb local cache');
      bookLiveTag.className = 'book-live-tag' + (cachedMode === 'remote' ? ' is-live' : '');
    } else {
      $('bookSub').textContent = totalFound + ' / ' + PL.TYPES.length + ' found';
      if (bookRankEl && PL.rankFor) bookRankEl.textContent = PL.rankFor(found.size);
    }
    $('stdSub').textContent = stdFound + ' / ' + normals.length + ' found';
    $('secretSub').textContent = secFound + ' / ' + secrets.length + ' found';
    $('mythicSub').textContent = mythFound + ' / ' + mythics.length + ' found';

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    function addEntries(list, target) {
      const filtered = isGlobal
        ? list.filter((t) => bookFilter === 'all' ? true : (bookFilter === 'found' ? hasType(t) : !hasType(t)))
        : list;
      if (!filtered.length) {
        const empty = document.createElement('p');
        empty.className = 'book-empty';
        empty.textContent = bookFilter === 'found' ? 'none discovered yet in this tier' : 'all types in this tier have been found!';
        target.appendChild(empty);
        return;
      }
      filtered.forEach((t, i) => {
        const has = hasType(t);
        const cnt = isGlobal ? (g.counts[t.id] || 0) : 0;
        const e = document.createElement('div');
        e.className = 'entry' + (has ? '' : ' locked') + (t.mythic ? ' mythic' : t.secret ? ' secret' : '') + (t.easter && has ? ' easter' : '') + (isGlobal && has && g.sampleBy[t.id] ? ' is-clickable' : '');
        e.style.animationDelay = Math.min(0.4, i * 0.01) + 's';

        if (isGlobal) {
          const pill = document.createElement('span');
          pill.className = 'entry-count' + (cnt > 0 ? ' is-found' : '');
          pill.textContent = cnt > 0 ? ('\u00d7' + cnt + ' found') : '0 found';
          e.appendChild(pill);
        }

        const c = document.createElement('canvas'); c.width = 120 * dpr; c.height = 120 * dpr; e.appendChild(c);
        const b = document.createElement('b');
        b.textContent = has
          ? (t.mythic ? '\u2756 ' + t.name : t.secret ? '\u2726 ' + t.name : t.name)
          : (t.mythic ? '\u2756 ??? \u2756' : t.secret ? '\u2726 ??? \u2726' : '???');
        e.appendChild(b);

        const s = document.createElement('small');
        if (isGlobal) {
          if (has) {
            const first = g.firstBy[t.id];
            s.textContent = first ? ('first by ' + first.author + ' \u00b7 ' + t.desc) : t.desc;
          } else {
            s.textContent = '???';
          }
        } else {
          s.textContent = has ? t.desc : t.hint;
        }
        e.appendChild(s);

        if (isGlobal && has && g.sampleBy[t.id]) {
          e.title = 'Click to inspect a real global ' + t.name;
          e.addEventListener('click', () => { tap(); shelf.inspect(g.sampleBy[t.id]); });
        }

        target.appendChild(e);
        const v = { el: e, t: t, has: has, c: c, x: c.getContext('2d'), dpr: dpr };
        e._bview = v;
        if (has && t.id !== 'annihilation') {
          v.spec = (isGlobal && g.sampleBy[t.id] && g.sampleBy[t.id].spec) ? g.sampleBy[t.id].spec : PL.presetSpec(t.id);
          v.body = new PL.Body(v.spec);
          const ext = PL.bodyExtent(v.spec);
          v.r = Math.min(40 * (0.75 + v.spec.size * 0.25), 54 / ext);
        }
        bookViews.push(v);
        if (bookIo) bookIo.observe(e); else bookVisible.add(v);
        drawEntry(v, 0);
      });
    }
    if (!stdSec.hidden) addEntries(normals, bookGrid);
    if (!secSec.hidden) addEntries(secrets, secretGrid);
    if (!mythSec.hidden) addEntries(mythics, mythicGrid);

    let last = 0;
    const loop = (now) => {
      if (bookEl.hidden) return;
      bookRaf = requestAnimationFrame(loop);
      const dl = performance.now() + 14;
      bookVisible.forEach((v) => { if (v.body && !v.body.ready() && performance.now() < dl) v.body.work(dl); });
      if (now - last < 33) return; last = now;
      bookVisible.forEach((v) => { if (v.body) drawEntry(v, now / 1000); });
    };
    cancelAnimationFrame(bookRaf); bookRaf = requestAnimationFrame(loop);
  }

  function openBook(targetMode) {
    tap();
    if (targetMode === 'global' || targetMode === 'mine') bookMode = targetMode;
    bookEl.hidden = false;
    syncBookTabs();
    renderBookContents(bookMode === 'global' && !cachedItems);
    if (bookMode === 'global') {
      store.listWithMode().then((r) => {
        applyStoreResult(r);
        if (!bookEl.hidden && bookMode === 'global') renderBookContents(false);
      }).catch(() => {});
    }
  }
  function openGlobalIndex() { openBook('global'); }

  function drawEntry(v, t) {
    const c = v.x; c.setTransform(v.dpr, 0, 0, v.dpr, 0, 0); c.clearRect(0, 0, 120, 120);
    if (!v.has) {
      c.beginPath(); c.arc(60, 60, 38, 0, TAU);
      c.fillStyle = v.t.mythic ? '#f3e8ff' : v.t.secret ? '#fff7db' : '#f2f4f7'; c.fill();
      c.setLineDash([7, 7]); c.lineWidth = 3;
      c.strokeStyle = v.t.mythic ? 'rgba(124,77,255,0.65)' : v.t.secret ? 'rgba(218,160,36,0.65)' : 'rgba(31,35,41,0.22)';
      c.stroke(); c.setLineDash([]);
      c.fillStyle = v.t.mythic ? '#7c4dff' : v.t.secret ? '#d49a24' : '#c3c8d0';
      c.font = '700 38px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(v.t.mythic ? '\u2756' : v.t.secret ? '\u2726' : '?', 60, 62);
      return;
    }
    if (!v.body) {
      c.save(); c.translate(60, 60);
      c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = i % 2 ? 22 : 46; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath();
      c.fillStyle = '#ff9ad8'; c.fill(); c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
      c.beginPath(); c.arc(0, 0, 14, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.stroke();
      c.restore(); return;
    }
    PL.drawBody(c, v.body, 60, 60, v.r, { t: t, dpr: v.dpr, lw: 3, halo: 0.75, lazy: true });
  }
  function closeBook() { bookEl.hidden = true; cancelAnimationFrame(bookRaf); }
  $('bookBtn').addEventListener('click', () => openBook('mine'));
  $('globalBtn').addEventListener('click', openGlobalIndex);
  $('titleGlobalBtn').addEventListener('click', openGlobalIndex);
  $('labGlobalBtn').addEventListener('click', openGlobalIndex);
  $('bookClose').addEventListener('click', () => { tap(); closeBook(); });
  bookRefreshBtn.addEventListener('click', () => {
    tap();
    bookLiveTag.textContent = 'syncing\u2026';
    store.listWithMode().then((r) => {
      applyStoreResult(r);
      if (!bookEl.hidden && bookMode === 'global') renderBookContents(false);
    }).catch(() => {});
  });
  $('bookModeSeg').querySelectorAll('.seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      tap();
      bookMode = b.dataset.bmode;
      syncBookTabs();
      renderBookContents(false);
      if (bookMode === 'global') {
        store.listWithMode().then((r) => {
          applyStoreResult(r);
          if (!bookEl.hidden && bookMode === 'global') renderBookContents(false);
        }).catch(() => {});
      }
    });
  });
  $('bookFilterSeg').querySelectorAll('.seg-btn').forEach((b) => {
    b.addEventListener('click', () => { tap(); bookFilter = b.dataset.bfilter; syncBookTabs(); renderBookContents(false); });
  });
  $('bookTierSeg').querySelectorAll('.seg-btn').forEach((b) => {
    b.addEventListener('click', () => { tap(); bookTier = b.dataset.btier; syncBookTabs(); renderBookContents(false); });
  });
  bookEl.addEventListener('pointerdown', (e) => { if (e.target === bookEl) closeBook(); });

  // ---------------------------------------------------------------- lab
  shelf.onTap = tap;
  function openLab(items, highlightId) {
    swirlOff(); endDrag(); hideCelebBanner();
    if (items) { shelf.show(items, { highlightId: highlightId }); return; }
    tap();
    shelf.show(cachedItems || [], { loading: !cachedItems });
    store.listWithMode().then((r) => { applyStoreResult(r); if (shelf.open) shelf.setItems(r.items); }).catch(() => {});
  }
  $('labBtn').addEventListener('click', () => openLab());
  $('titleLabBtn').addEventListener('click', () => openLab());
  $('startBtn').addEventListener('click', () => { tap(); startIntro(); });
  $('pourBtn').addEventListener('click', () => { tap(); startPour(); });
  $('emptyBtn').addEventListener('click', () => { tap(); emptyBeaker(); });
  // ---------------------------------------------------------------- secret code vault (5 rapid taps on "planet lab" logo or title — passcode 4242!)
  const VAULT_KEY = 'planetlab:vault';
  const VAULT_CODES = ['4242', 'cosmos', '160', '210', '250'];
  const vaultQuickBtn = $('vaultQuickBtn'), vaultGateEl = $('vaultGate'), vaultEl = $('vault'), vaultGridEl = $('vaultGrid');
  const vaultInspectEl = $('vaultInspect'), gateDotsEl = $('gateDots'), gateErrEl = $('gateErr');
  let vaultUnlocked = false;
  try { vaultUnlocked = localStorage.getItem(VAULT_KEY) === '1'; } catch (e) {}
  function syncVaultDot() { if (vaultQuickBtn) vaultQuickBtn.hidden = !vaultUnlocked; }
  syncVaultDot();

  let secretTaps = [];
  function registerSecretTap() {
    const nowMs = Date.now();
    secretTaps = secretTaps.filter((ts) => nowMs - ts < 4000);
    secretTaps.push(nowMs);
    if (secretTaps.length >= 5) {
      secretTaps = [];
      openVaultTrigger();
    }
  }
  logo.addEventListener('click', () => {
    logo.classList.remove('jig'); void logo.offsetWidth; logo.classList.add('jig');
    sfx.play('pop', { vol: 0.4, rate: 0.9 + Math.min(4, secretTaps.length) * 0.08 });
    registerSecretTap();
  });
  titleWord.addEventListener('click', () => {
    if (mode !== 'title') return;
    registerSecretTap();
  });
  if (vaultQuickBtn) {
    vaultQuickBtn.addEventListener('click', () => { tap(); openVault(); });
  }

  let gateCode = '';
  function syncGateDots() {
    if (!gateDotsEl) return;
    [...gateDotsEl.children].forEach((dot, i) => dot.classList.toggle('on', i < gateCode.length));
  }
  function openVaultGate() {
    gateCode = '';
    if (gateErrEl) gateErrEl.textContent = '';
    syncGateDots();
    vaultGateEl.hidden = false;
    sfx.play('pop', { vol: 0.35, rate: 1.2 });
  }
  function closeVaultGate() { vaultGateEl.hidden = true; gateCode = ''; }
  function unlockVault(silent) {
    vaultUnlocked = true;
    try { localStorage.setItem(VAULT_KEY, '1'); } catch (e) {}
    syncVaultDot();
    closeVaultGate();
    if (!silent) {
      sfx.play('chime', { vol: 0.55, rate: 1.05 });
      sfx.play('chime', { vol: 0.55, rate: 1.32, delay: 0.14 });
    }
    openVault();
  }
  function submitGateCode() {
    const cleanCode = gateCode.trim().toLowerCase();
    if (VAULT_CODES.indexOf(cleanCode) >= 0) {
      unlockVault(false);
    } else {
      sfx.play('knock', { vol: 0.45, rate: 0.72 });
      if (gateErrEl) gateErrEl.textContent = 'wrong code \u2014 try again';
      if (gateDotsEl) { gateDotsEl.classList.remove('shake'); void gateDotsEl.offsetWidth; gateDotsEl.classList.add('shake'); }
      gateCode = '';
      syncGateDots();
    }
  }
  function handleGateKey(k) {
    if (gateErrEl) gateErrEl.textContent = '';
    if (k === 'back') {
      gateCode = gateCode.slice(0, -1); tap(); syncGateDots(); return;
    }
    if (k === 'ok') { submitGateCode(); return; }
    if (gateCode.length >= 6) return;
    gateCode += k;
    sfx.play('pop', { vol: 0.3, rate: 1.0 + gateCode.length * 0.08 });
    syncGateDots();
    if (gateCode.length === 4 && /^\d{4}$/.test(gateCode)) {
      setTimeout(() => { if (!vaultGateEl.hidden && gateCode.length === 4) submitGateCode(); }, 160);
    }
  }
  $('gatePad').querySelectorAll('.gate-key').forEach((b) => {
    b.addEventListener('click', () => handleGateKey(b.dataset.k));
  });
  $('gateClose').addEventListener('click', () => { tap(); closeVaultGate(); });
  vaultGateEl.addEventListener('pointerdown', (e) => { if (e.target === vaultGateEl) closeVaultGate(); });

  function openVaultTrigger() {
    if (vaultUnlocked) openVault();
    else openVaultGate();
  }

  // Cosmic Vault Gallery (ALL 160 unlocked with lazy IntersectionObserver rendering!)
  let vaultFilter = 'all', vaultQuery = '', vaultViews = [], vaultVisible = new Set(), vaultRaf = 0, vaultFilteredList = [];
  const vaultIo = ('IntersectionObserver' in window) ? new IntersectionObserver((es) => {
    es.forEach((e) => {
      const v = e.target._vview; if (!v) return;
      if (e.isIntersecting) vaultVisible.add(v); else vaultVisible.delete(v);
    });
  }, { root: vaultEl.querySelector('.sheet'), rootMargin: '180px' }) : null;

  function vaultList() {
    const q = vaultQuery;
    return PL.TYPES.filter((t) => {
      if (vaultFilter === 'standard' && (t.secret || t.mythic)) return false;
      if (vaultFilter === 'secret' && !t.secret) return false;
      if (vaultFilter === 'mythic' && !t.mythic) return false;
      if (vaultFilter === 'easter' && !t.easter) return false;
      if (q) {
        const hay = (t.name + ' ' + t.desc + ' ' + (t.origin || '') + ' ' + (t.hint || '')).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }

  function renderVault() {
    vaultViews.forEach((v) => { if (vaultIo && v.el) vaultIo.unobserve(v.el); });
    vaultVisible.clear();
    vaultViews = [];
    vaultGridEl.innerHTML = '';
    const list = vaultList();
    vaultFilteredList = list;
    $('vaultCount').textContent = list.length + ' / ' + PL.TYPES.length + ' worlds';
    if (!list.length) {
      const emp = document.createElement('p'); emp.className = 'book-empty'; emp.textContent = 'no cosmic bodies match that search';
      vaultGridEl.appendChild(emp);
      return;
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    list.forEach((t, idx) => {
      const e = document.createElement('div');
      e.className = 'entry is-clickable' + (t.mythic ? ' mythic' : t.secret ? ' secret' : '') + (t.easter ? ' easter' : '');
      e.style.animationDelay = Math.min(0.32, idx * 0.006) + 's';
      const c = document.createElement('canvas'); c.width = 120 * dpr; c.height = 120 * dpr; e.appendChild(c);
      const b = document.createElement('b');
      b.textContent = t.mythic ? '\u2756 ' + t.name : t.secret ? '\u2726 ' + t.name : t.name;
      e.appendChild(b);
      const row = document.createElement('div'); row.className = 'entry-tag-row';
      if (t.mythic) { const p = document.createElement('span'); p.className = 'v-pill is-mythic'; p.textContent = '\u2756 mythic'; row.appendChild(p); }
      else if (t.secret) { const p = document.createElement('span'); p.className = 'v-pill is-secret'; p.textContent = '\u2726 secret'; row.appendChild(p); }
      if (t.easter) { const p = document.createElement('span'); p.className = 'v-pill is-easter'; p.textContent = '\u2605 easter egg'; row.appendChild(p); }
      if (row.children.length) e.appendChild(row);
      const sm = document.createElement('small'); sm.textContent = t.desc; e.appendChild(sm);
      e.addEventListener('click', () => { tap(); openVaultInspect(t.id); });
      vaultGridEl.appendChild(e);

      const v = { el: e, t: t, has: true, c: c, x: c.getContext('2d'), dpr: dpr };
      e._vview = v;
      if (t.id !== 'annihilation') {
        v.spec = PL.presetSpec(t.id);
        v.body = new PL.Body(v.spec);
        const ext = PL.bodyExtent(v.spec);
        v.r = Math.min(40 * (0.75 + v.spec.size * 0.25), 52 / ext);
      }
      vaultViews.push(v);
      if (vaultIo) vaultIo.observe(e); else vaultVisible.add(v);
      drawEntry(v, 0);
    });

    let last = 0;
    const loop = (now) => {
      if (vaultEl.hidden) return;
      vaultRaf = requestAnimationFrame(loop);
      if (!vaultInspectEl.hidden) return;
      const dl = performance.now() + 14;
      vaultVisible.forEach((v) => { if (v.body && !v.body.ready() && performance.now() < dl) v.body.work(dl); });
      if (now - last < 33) return; last = now;
      vaultVisible.forEach((v) => { if (v.body) drawEntry(v, now / 1000); });
    };
    cancelAnimationFrame(vaultRaf); vaultRaf = requestAnimationFrame(loop);
  }

  function openVault() {
    if (!bookEl.hidden) closeBook();
    vaultEl.hidden = false;
    renderVault();
  }
  function closeVault() {
    vaultEl.hidden = true;
    cancelAnimationFrame(vaultRaf);
    closeVaultInspect();
  }
  $('vaultClose').addEventListener('click', () => { tap(); closeVault(); });
  $('vaultLock').addEventListener('click', () => {
    tap();
    vaultUnlocked = false;
    try { localStorage.removeItem(VAULT_KEY); } catch (e) {}
    syncVaultDot();
    closeVault();
    toast('cosmic vault locked & hidden');
  });
  vaultEl.addEventListener('pointerdown', (e) => { if (e.target === vaultEl) closeVault(); });
  $('vaultFilterSeg').querySelectorAll('.seg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      tap(); vaultFilter = b.dataset.vfilter;
      $('vaultFilterSeg').querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('on', x === b));
      renderVault();
    });
  });
  $('vaultSearch').addEventListener('input', () => {
    vaultQuery = ($('vaultSearch').value || '').trim().toLowerCase();
    renderVault();
  });

  // Cosmic Vault Interactive Specimen Inspector (drag-to-spin, tap-to-bounce, full recipe, prev/next, load/spawn!)
  const vi = { typeId: null, body: null, spec: null, raf: 0, spinOff: 0, spinVel: 0, sq: new PL.Spring(0, 260, 9), drag: false, lastX: 0, moved: 0 };
  const viCanvas = $('viCanvas');
  viCanvas.addEventListener('pointerdown', (e) => {
    if (!vi.typeId) return;
    vi.drag = true; vi.lastX = e.clientX; vi.moved = 0;
    try { viCanvas.setPointerCapture(e.pointerId); } catch (err) {}
  });
  viCanvas.addEventListener('pointermove', (e) => {
    if (!vi.drag) return;
    const dx = e.clientX - vi.lastX; vi.lastX = e.clientX; vi.moved += Math.abs(dx);
    vi.spinOff += dx * 0.004; vi.spinVel = clamp(dx * 0.14, -4, 4);
  });
  function endViDrag() {
    if (!vi.drag) return;
    vi.drag = false;
    if (vi.moved < 8) { vi.sq.kick(3.4); sfx.play('pop', { vol: 0.35, rate: 1.15 }); }
  }
  viCanvas.addEventListener('pointerup', endViDrag);
  viCanvas.addEventListener('pointercancel', endViDrag);

  function openVaultInspect(typeId) {
    const tDef = PL.TYPE[typeId]; if (!tDef) return;
    vi.typeId = typeId;
    vi.spinOff = 0; vi.spinVel = 0; vi.sq.x = 0; vi.sq.v = 0;
    vi.spec = typeId === 'annihilation' ? null : PL.presetSpec(typeId);
    vi.body = vi.spec ? new PL.Body(vi.spec, { hi: true }) : null;

    // Badges
    const badgesEl = $('viBadges'); badgesEl.innerHTML = '';
    const tierChip = document.createElement('span');
    tierChip.className = 'chip ' + (tDef.mythic ? 'chip-mythic' : tDef.secret ? 'chip-secret' : 'chip-plain');
    tierChip.textContent = tDef.mythic ? '\u2756 mythic' : tDef.secret ? '\u2726 secret' : 'standard';
    badgesEl.appendChild(tierChip);
    if (tDef.easter) {
      const ep = document.createElement('span'); ep.className = 'chip chip-easter'; ep.textContent = '\u2605 easter egg';
      badgesEl.appendChild(ep);
    }
    if (tDef.origin) {
      const op = document.createElement('span'); op.className = 'chip chip-env'; op.textContent = tDef.origin;
      badgesEl.appendChild(op);
    }

    $('viName').textContent = tDef.name;
    $('viDesc').textContent = tDef.desc;

    // Telemetry
    const stEl = $('viStats'); stEl.innerHTML = '';
    if (vi.spec && PL.telemetry) {
      const tel = PL.telemetry(vi.spec);
      [['mass', tel.mass], ['temp', tel.temp], ['gravity', tel.grav]].forEach((pair) => {
        const sp = document.createElement('span'); sp.className = 'stat-pill';
        const sm = document.createElement('small'); sm.textContent = pair[0];
        const bb = document.createElement('b'); bb.textContent = pair[1];
        sp.appendChild(sm); sp.appendChild(bb); stEl.appendChild(sp);
      });
    }

    // Exact Recipe chips!
    const recEl = $('viRecipe'); recEl.innerHTML = '';
    const preset = PL.PRESETS[typeId];
    if (typeId === 'annihilation') {
      const ch = document.createElement('span'); ch.className = 'chip chip-plain'; ch.textContent = 'any matter + uncontained antimatter';
      recEl.appendChild(ch);
    } else if (preset) {
      const envP = PL.cleanEnv(preset[2]);
      if (envP.temp !== 'ambient') {
        const ec = document.createElement('span'); ec.className = 'chip chip-env'; ec.textContent = 'temp: ' + envP.temp;
        recEl.appendChild(ec);
      }
      if (envP.pressure === 'crush') {
        const pc = document.createElement('span'); pc.className = 'chip chip-env'; pc.textContent = 'gravity: crush';
        recEl.appendChild(pc);
      }
      const swChip = document.createElement('span'); swChip.className = 'chip chip-env';
      swChip.textContent = preset[1] <= 0.35 ? 'swirl: gentle' : preset[1] >= 1.1 ? 'swirl: high' : 'swirl: medium';
      recEl.appendChild(swChip);
      const cnt = PL.counts(preset[0]);
      Object.keys(cnt).forEach((id) => {
        const g = PL.ING_BY[id]; if (!g) return;
        const ch = document.createElement('span'); ch.className = 'chip';
        const dot = document.createElement('i'); dot.style.background = g.css;
        ch.appendChild(dot); ch.appendChild(document.createTextNode(g.name + (cnt[id] > 1 ? ' \u00d7' + cnt[id] : '')));
        recEl.appendChild(ch);
      });
    }

    $('viLoad').disabled = typeId === 'annihilation';
    vaultInspectEl.hidden = false;

    const dpr = Math.min(2, window.devicePixelRatio || 1), size = 360;
    viCanvas.width = size * dpr; viCanvas.height = size * dpr;
    const vctx = viCanvas.getContext('2d');
    const ext = vi.spec ? PL.bodyExtent(vi.spec) : 1.2;
    const rr = vi.spec ? Math.min(115 * (0.72 + vi.spec.size * 0.28), 160 / ext) : 95;
    let last = performance.now();
    cancelAnimationFrame(vi.raf);
    function frame(now) {
      if (vaultInspectEl.hidden) return;
      vi.raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      vi.sq.step(dt);
      if (!vi.drag) { vi.spinOff += vi.spinVel * dt; vi.spinVel *= Math.exp(-dt * 2.6); }
      if (vi.body && !vi.body.ready()) vi.body.work(performance.now() + 10);
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vctx.clearRect(0, 0, size, size);
      if (!vi.body) {
        vctx.save(); vctx.translate(size / 2, size / 2);
        vctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r2 = i % 2 ? 48 : 110; vctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); } vctx.closePath();
        vctx.fillStyle = '#ff9ad8'; vctx.fill(); vctx.lineWidth = 5; vctx.lineJoin = 'round'; vctx.strokeStyle = INK; vctx.stroke();
        vctx.beginPath(); vctx.arc(0, 0, 32, 0, TAU); vctx.fillStyle = '#fff'; vctx.fill(); vctx.stroke();
        vctx.restore();
        return;
      }
      PL.drawBody(vctx, vi.body, size / 2, size / 2, rr, {
        t: now / 1000, rot: (now / 1000) * vi.spec.spin + vi.spinOff,
        sx: 1 + vi.sq.x * 0.08, sy: 1 - vi.sq.x * 0.08, dpr: dpr, lw: 4.5, halo: 0.9, lazy: true
      });
    }
    vi.raf = requestAnimationFrame(frame);
  }
  function closeVaultInspect() { vaultInspectEl.hidden = true; vi.typeId = null; cancelAnimationFrame(vi.raf); }
  function stepVaultInspect(dir) {
    const list = vaultFilteredList.length ? vaultFilteredList : PL.TYPES;
    const idx = list.findIndex((t) => t.id === vi.typeId);
    if (idx < 0) return;
    const next = list[(idx + dir + list.length) % list.length];
    tap(); openVaultInspect(next.id);
  }
  $('viPrev').addEventListener('click', () => stepVaultInspect(-1));
  $('viNext').addEventListener('click', () => stepVaultInspect(1));
  $('viClose').addEventListener('click', () => { tap(); closeVaultInspect(); });
  vaultInspectEl.addEventListener('pointerdown', (e) => { if (e.target === vaultInspectEl) closeVaultInspect(); });
  $('viLoad').addEventListener('click', () => {
    const id = vi.typeId; if (!id || id === 'annihilation') return;
    tap(); closeVault();
    if (loadPresetIntoBeaker(id)) toast('loaded recipe for ' + PL.TYPE[id].name + '!');
  });
  $('viSpawn').addEventListener('click', () => {
    const id = vi.typeId; if (!id) return;
    tap(); closeVault();
    if (id === 'annihilation') { ensureBenchNow(); beaker.add('hydrogen', -0.05); beaker.add('antimatter', 0.05); boom(); return; }
    if (loadPresetIntoBeaker(id)) startPour();
  });

  // ---------------------------------------------------------------- admin panel (press 1 — or L — to toggle & spawn any of the 160 bodies!)
  const adminEl = $('admin'), admType = $('admType'), admSpawnGrid = $('admSpawnGrid'), admShelfList = $('admShelfList'), admShelfCount = $('admShelfCount'), admClearBtn = $('admClearShelf');
  let clearConfirmT = 0, admClickMode = 'pour', admTier = 'all';
  if ($('admOpenVault')) {
    $('admOpenVault').addEventListener('click', () => { tap(); toggleAdmin(false); unlockVault(true); });
  }

  function spawnAdminType(typeId) {
    tap();
    if (typeId === 'annihilation') {
      ensureBenchNow(); beaker.add('hydrogen', -0.05); beaker.add('antimatter', 0.05); boom();
      return;
    }
    if (!PL.PRESETS[typeId]) return;
    admType.value = typeId;
    if (admClickMode === 'pour') {
      if (loadPresetIntoBeaker(typeId)) startPour();
    } else {
      if (loadPresetIntoBeaker(typeId)) toast('filled beaker for ' + PL.TYPE[typeId].name);
    }
  }

  function renderAdminSpawnGrid() {
    if (!admSpawnGrid) return;
    admSpawnGrid.innerHTML = '';
    const ordered = PL.TYPES.filter((t) => t.mythic).concat(PL.TYPES.filter((t) => t.secret)).concat(PL.TYPES.filter((t) => !t.mythic && !t.secret));
    ordered.filter((t) => admTier === 'all' ? true : admTier === 'easter' ? !!t.easter : (t.tier === admTier)).forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'adm-spawn-chip' + (t.mythic ? ' is-mythic' : t.secret ? ' is-secret' : '') + (t.id === 'annihilation' ? ' is-boom' : '');
      btn.dataset.spawnType = t.id;
      btn.textContent = t.mythic ? ('\u2756 ' + t.name) : t.secret ? ('\u2726 ' + t.name) : (t.id === 'annihilation' ? '\uD83D\uDCA5 annihilation' : t.name);
      btn.title = 'Spawn ' + t.name;
      btn.addEventListener('click', () => spawnAdminType(t.id));
      admSpawnGrid.appendChild(btn);
    });
  }

  (function initAdminControls() {
    const gMyth = document.createElement('optgroup'); gMyth.label = '\u2756 mythic anomalies';
    const gSec = document.createElement('optgroup'); gSec.label = '\u2726 secret recipes';
    const gStd = document.createElement('optgroup'); gStd.label = 'standard bodies';
    const ordered = PL.TYPES.filter((t) => t.mythic).concat(PL.TYPES.filter((t) => t.secret)).concat(PL.TYPES.filter((t) => !t.mythic && !t.secret));
    ordered.forEach((t) => {
      if (t.id !== 'annihilation' && PL.PRESETS[t.id]) {
        const opt = document.createElement('option'); opt.value = t.id;
        opt.textContent = (t.mythic ? '\u2756 ' : t.secret ? '\u2726 ' : '') + t.name;
        (t.mythic ? gMyth : t.secret ? gSec : gStd).appendChild(opt);
      }
    });
    admType.appendChild(gMyth); admType.appendChild(gSec); admType.appendChild(gStd);
    renderAdminSpawnGrid();

    const tp = $('admTierPills');
    if (tp) {
      tp.querySelectorAll('.adm-mini').forEach((b) => {
        b.addEventListener('click', () => {
          tap(); admTier = b.dataset.atier;
          tp.querySelectorAll('.adm-mini').forEach((x) => x.classList.toggle('on', x === b));
          renderAdminSpawnGrid();
        });
      });
    }
    const mPour = $('admModePour'), mFill = $('admModeFill');
    if (mPour && mFill) {
      mPour.addEventListener('click', () => { tap(); admClickMode = 'pour'; mPour.classList.add('on'); mFill.classList.remove('on'); });
      mFill.addEventListener('click', () => { tap(); admClickMode = 'fill'; mFill.classList.add('on'); mPour.classList.remove('on'); });
    }
  })();

  function ensureBenchNow() {
    if (shelf.open) shelf.close();
    if (!bookEl.hidden) closeBook();
    if (!vaultEl.hidden) closeVault();
    if (!vaultGateEl.hidden) closeVaultGate();
    if (mode === 'title' || mode === 'intro') {
      body.classList.remove('is-title'); body.classList.add('is-bench'); titleEl.classList.add('gone'); flip = null; drain = null;
    }
    P = null;
    toBench(true);
  }

  function loadPresetIntoBeaker(typeId) {
    const p = PL.PRESETS[typeId]; if (!p) return false;
    ensureBenchNow();
    const targetEnv = PL.cleanEnv(p[2]);
    setEnv(targetEnv, true);
    p[0].forEach((id, i) => beaker.add(id, ((i % 5) - 2) * 0.06));
    beaker.swirl = p[1];
    beaker.omega = p[1] > 0.2 ? 6.5 : 0;
    refreshHud();
    return true;
  }

  function renderAdminShelf(items) {
    const list = (items || []).slice().sort((a, b) => (b.n - a.n) || (b.ts - a.ts));
    admShelfCount.textContent = '(' + list.length + ')';
    admShelfList.innerHTML = '';
    if (!list.length) {
      const li = document.createElement('li'); li.className = 'adm-empty'; li.textContent = 'no player creations on shelf';
      admShelfList.appendChild(li); return;
    }
    list.forEach((it) => {
      const li = document.createElement('li');
      const info = document.createElement('div'); info.className = 'adm-it';
      const b = document.createElement('b'); b.textContent = (it.badge === 'world_first' ? '\u2605 ' : it.badge === 'mythic' ? '\u2756 ' : '') + it.name;
      const sm = document.createElement('small'); sm.textContent = ((PL.TYPE[it.spec.type] || {}).name || it.spec.type) + ' \u00b7 by ' + it.author;
      info.appendChild(b); info.appendChild(sm);
      const del = document.createElement('button'); del.className = 'adm-del'; del.textContent = '\u00d7'; del.title = 'Delete from shelf';
      del.addEventListener('click', async () => {
        tap(); del.disabled = true;
        const r = await store.remove(it.id);
        if (r && r.ok) {
          applyStoreResult(r);
          if (shelf.open) shelf.setItems(r.all);
          if (!bookEl.hidden && bookMode === 'global') renderBookContents(false);
          renderAdminShelf(r.all);
          toast('removed ' + it.name + ' from shelf');
        } else { del.disabled = false; toast('could not remove item'); }
      });
      li.appendChild(info); li.appendChild(del);
      admShelfList.appendChild(li);
    });
  }

  function refreshAdminShelf() {
    admShelfCount.textContent = '(\u2026)';
    store.listWithMode().then((r) => {
      applyStoreResult(r);
      if (shelf.open) shelf.setItems(r.items);
      if (!bookEl.hidden && bookMode === 'global') renderBookContents(false);
      renderAdminShelf(r.items);
    }).catch(() => renderAdminShelf(cachedItems || []));
  }

  function toggleAdmin(force) {
    const show = force != null ? !!force : adminEl.hidden;
    adminEl.hidden = !show;
    if (show) {
      adminEl.style.animation = 'none'; void adminEl.offsetWidth; adminEl.style.animation = '';
      sfx.play('pop', { vol: 0.28, rate: 1.35 });
      refreshAdminShelf();
    } else {
      tap();
    }
  }

  $('admClose').addEventListener('click', () => toggleAdmin(false));
  $('admFill').addEventListener('click', () => { tap(); if (loadPresetIntoBeaker(admType.value)) toast('filled beaker for ' + PL.TYPE[admType.value].name); });
  $('admPour').addEventListener('click', () => { tap(); if (loadPresetIntoBeaker(admType.value)) startPour(); });
  $('admBoom').addEventListener('click', () => { tap(); ensureBenchNow(); beaker.add('hydrogen', -0.05); beaker.add('antimatter', 0.05); boom(); });
  $('admUnlim').addEventListener('click', (e) => {
    tap(); adm.unlimited = !adm.unlimited;
    beaker.max = adm.unlimited ? 64 : 20;
    e.currentTarget.classList.toggle('on', adm.unlimited);
    refreshHud(); toast(adm.unlimited ? 'unlimited scoops on' : 'back to 20 scoops');
  });
  $('admRings').addEventListener('click', (e) => {
    tap(); adm.forceRings = !adm.forceRings;
    e.currentTarget.classList.toggle('on', adm.forceRings);
    toast(adm.forceRings ? 'next pour will have rings' : 'normal rings');
  });
  $('admFirst').addEventListener('click', (e) => {
    tap(); adm.forceFirst = !adm.forceFirst;
    e.currentTarget.classList.toggle('on', adm.forceFirst);
    toast(adm.forceFirst ? 'world-first animation forced on' : 'normal world-first check');
  });
  $('admSwirl').addEventListener('click', () => {
    tap(); if (!beaker.contents.length) { toast('add an ingredient first'); return; }
    beaker.swirl = Math.max(beaker.swirl, 1.6); beaker.omega = 14; sq.kick(1.2);
    toast('swirl maxed!');
  });
  $('admUnlock').addEventListener('click', () => {
    tap(); PL.TYPES.forEach((t) => found.add(t.id)); saveBook(); badge(true);
    if (!bookEl.hidden) renderBookContents(false);
    sfx.play('chime', { vol: 0.45 });
    toast('all ' + PL.TYPES.length + ' discoveries unlocked!');
  });
  $('admResetBook').addEventListener('click', () => {
    tap(); found.clear(); saveBook(); badge(true);
    if (!bookEl.hidden) renderBookContents(false);
    toast('discovery book reset');
  });
  $('admRefresh').addEventListener('click', () => { tap(); refreshAdminShelf(); });
  admClearBtn.addEventListener('click', async () => {
    tap();
    if (T - clearConfirmT > 3.0) {
      clearConfirmT = T; admClearBtn.textContent = 'click again to wipe shelf';
      setTimeout(() => { if (T - clearConfirmT >= 2.9) admClearBtn.textContent = 'clear shelf'; }, 3100);
      return;
    }
    clearConfirmT = 0; admClearBtn.textContent = 'clearing\u2026'; admClearBtn.disabled = true;
    const r = await store.clear();
    admClearBtn.disabled = false; admClearBtn.textContent = 'clear shelf';
    if (r && r.ok) {
      cachedItems = []; cachedCounts = {}; cachedMode = r.mode;
      updateGlobalBadge();
      if (shelf.open) shelf.setItems([]);
      if (!bookEl.hidden && bookMode === 'global') renderBookContents(false);
      renderAdminShelf([]);
      toast('shelf cleared');
    }
  });

  // ---------------------------------------------------------------- keyboard
  document.addEventListener('keydown', (e) => {
    const typing = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT' || e.target.isContentEditable);
    if (typing) {
      if (e.key === 'Enter' && mode === 'name') { e.preventDefault(); save(); }
      if (e.key === 'Escape' && mode === 'name') { nameCard.hidden = true; showResult(true); }
      return;
    }
    // Keyboard entry while Secret Passcode Gate is open (supports 4242, cosmos, 160!)
    if (!vaultGateEl.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeVaultGate(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); handleGateKey('back'); return; }
      if (e.key === 'Enter') { e.preventDefault(); handleGateKey('ok'); return; }
      if (/^[0-9a-zA-Z]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault(); handleGateKey(e.key.toLowerCase()); return;
      }
      return;
    }
    if (!vaultInspectEl.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeVaultInspect(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepVaultInspect(-1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepVaultInspect(1); return; }
      return;
    }
    if ((e.key === '1' || e.code === 'Digit1' || e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat) {
      e.preventDefault(); toggleAdmin(); return;
    }
    if (e.key === 'Escape') {
      if (!adminEl.hidden) toggleAdmin(false);
      else if (!vaultEl.hidden) closeVault();
      else if (!$('inspect').hidden) shelf.closeInspect(); else if (shelf.open) shelf.close(); else if (!bookEl.hidden) closeBook();
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat && mode === 'bench' && !shelf.open && bookEl.hidden && vaultEl.hidden) swirlOn();
      if (mode === 'title' && !e.repeat && vaultEl.hidden) startIntro();
    }
    if (e.key === 'Enter' && mode === 'bench' && !pourBtn.disabled && !shelf.open && bookEl.hidden && vaultEl.hidden) startPour();
  });
  document.addEventListener('keyup', (e) => { if (e.code === 'Space') { swirlOff(); if (!(e.target && e.target.tagName === 'INPUT')) e.preventDefault(); } });
  window.addEventListener('blur', () => { swirlOff(); endDrag(); });

  // ---------------------------------------------------------------- update
  function update(dt) {
    thS.step(dt); sq.step(dt);
    if (P) P.bsq.step(dt);
    if (mode === 'title' || mode === 'intro') updateChars(dt);

    if (mode === 'title') setPose(L.title);
    else if (mode === 'intro') {
      setPose(lerpPose(L.title, L.bench, E.inOut(seg(mt(), 0.12, 1.0))));
      if (mt() > 0.7 && !body.classList.contains('is-bench')) body.classList.add('is-bench');
      if (mt() > 0.86 && !titleEl.classList.contains('gone')) { titleEl.classList.add('gone'); flip = null; }
      if (mt() > 1.05) { setMode('bench'); lastInteract = T; refreshHud(); }
    } else if (mode === 'pour') updatePour(dt);
    else if (P && (mode === 'result' || mode === 'peg' || mode === 'name' || mode === 'fly' || mode === 'toss')) {
      setPose(L.away);
      if (mode === 'peg') updatePeg(); else if (mode === 'fly') updateFly(); else if (mode === 'toss') updateToss();
    } else {
      if (ret) { const k = seg(T - ret.t0, 0, 0.85); setPose(lerpPose(ret.from, L.bench, E.back(k))); if (k >= 1) ret = null; }
      else setPose(L.bench);
    }
    if (P && P.formed) {
      if (!(drag.on && drag.kind === 'spin')) {
        P.spinOff = (P.spinOff || 0) + (P.spinVel || 0) * dt;
        P.spinVel = (P.spinVel || 0) * Math.exp(-dt * 2.5);
      }
      P.rot = (T - P.formT) * P.spec.spin + (P.spinOff || 0);
      const rOut = rareFx.update(T, P.pos.x, P.pos.y, P.R);
      if (rOut) { if (rOut.shake) shake = Math.max(shake, rOut.shake); if (rOut.flash) flash = Math.max(flash, rOut.flash); }
    }

    // swirl drive
    let drive = { active: false, omega: 0 };
    if (mode === 'title' || mode === 'intro') drive = { active: true, omega: 2.3 + 0.9 * Math.sin(T * 0.37) };
    else if (mode === 'bench' && beaker.contents.length) {
      if (holdSwirl) drive = { active: true, omega: turboSwirl ? 14.5 : 7.5 };
      else if (drag.on && drag.kind === 'swirl' && T - drag.lastMove < 0.15) drive = { active: true, omega: clamp(drag.om * (turboSwirl ? 1.8 : 1.25), -17, 17) };
    }
    const aw = Math.min(1, Math.abs(beaker.omega) / 9);
    const still = mode === 'pour' || mode === 'intro';
    wob.x = still ? 0 : Math.cos(beaker.spin) * 7 * aw; wob.y = still ? 0 : Math.sin(beaker.spin) * 3 * aw; wob.th = still ? 0 : Math.sin(beaker.spin) * 0.04 * aw;
    beaker.theta = pose.th + wob.th + thS.x;
    if (drain) {
      const k = seg(T - drain.t0, 0, drain.dur);
      beaker.volume = drain.v0 * (1 - E.inOut(k));
      if (k >= 1) { const then = drain.then; drain = null; beaker.reset(); if (then) then(); }
    }
    beaker.popCb = popCb;
    beaker.update(dt, T, drive, mode === 'bench' ? env : null);

    if (mode === 'title' && T > titleDropT && !drain) {
      if (beaker.contents.length >= 9) { startDrain(1.4, null); titleDropT = T + 2.4; }
      else { dropTitleBlob(); titleDropT = T + 2.6 + Math.random() * 1.4; }
    }

    if (dispensers.length || pieces.length) updateDispensers(dt);

    for (let i = blobs.length - 1; i >= 0; i--) {
      const b = blobs[i], u = (T - b.t0) / b.dur;
      if (u >= 1) { blobs.splice(i, 1); arriveBlob(b); continue; }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vx *= Math.exp(-dt * p.drag); p.vy *= Math.exp(-dt * p.drag * 0.4); p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    }
    for (let i = rings.length - 1; i >= 0; i--) if (T - rings[i].t0 > rings[i].dur) rings.splice(i, 1);
    flash = Math.max(0, flash - dt * 1.6); shake = Math.max(0, shake - dt * 1.7);

    if (P && !P.body.ready()) P.body.work(performance.now() + 7);
    orbiters.forEach((o) => { if (!o.body.ready()) o.body.work(performance.now() + 3); });

    hudFrame();

    const live = !shelf.open && (mode === 'bench' || mode === 'title' || mode === 'intro');
    const wv = Math.abs(beaker.omega);
    const boilBoost = mode === 'bench' && (env.temp === 'flame' ? 0.06 : env.temp === 'superheat' ? 0.14 : 0);
    sfx.loop('stir', live && beaker.volume > 0 ? Math.min(0.5, wv / 12 * 0.5) * (mode === 'bench' ? 1 : 0.35) : 0, 0.85 + Math.min(wv, 15) / 30);
    sfx.loop('bubbles', live && beaker.volume > 0 ? (mode === 'bench' ? 0.05 + 0.08 * aw + boilBoost : 0.025) : 0);
  }

  // ---------------------------------------------------------------- render
  function drawShadow(x, y, rx, ry, a) { ctx.fillStyle = 'rgba(15,23,42,' + a + ')'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); }

  function drawFill() {
    const S = P.S, R = P.R, nb = P.bands.length, fh = P.fh, m = mt();
    const ga = seg(m, 0.45, 1.0) * (P.formed ? 1 - seg(T - P.formT, 0, 0.45) : 1);
    if (ga <= 0) return;
    ctx.save(); ctx.globalAlpha = ga;
    const sx = 1 + P.bsq.x, sy = 1 - P.bsq.x;
    ctx.translate(S.x, S.y); ctx.scale(sx, sy); ctx.translate(-S.x, -S.y);
    ctx.beginPath(); ctx.arc(S.x, S.y, R, 0, TAU); ctx.fillStyle = 'rgba(31,35,41,0.035)'; ctx.fill();
    const surf = S.y + R - 2 * R * fh, sxp = P.SP.x;
    const waveA = R * 0.03 * (1 - fh * 0.5) * (P.formed ? 0 : 1);
    function surfY(x) { return surf + Math.sin(x * 0.055 + T * 7.5) * waveA + Math.sin(x * 0.021 - T * 3.1) * waveA * 0.8 + R * 0.05 * Math.exp(-Math.pow((x - sxp) / (R * 0.14), 2)) * (P.formed ? 0 : 1); }
    if (fh > 0.002) {
      ctx.save(); ctx.beginPath(); ctx.arc(S.x, S.y, R, 0, TAU); ctx.clip();
      const cur = Math.min(nb - 1, Math.floor(fh * nb));
      const x0 = S.x - R - 4, x1 = S.x + R + 4, bot = S.y + R + 4;
      const region = (yf, col) => { ctx.beginPath(); ctx.moveTo(x0, bot); for (let x = x0; x <= x1 + 0.1; x += 6) ctx.lineTo(x, yf(x)); ctx.lineTo(x1, bot); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
      region(surfY, P.bands[cur]);
      for (let i = cur - 1; i >= 0; i--) {
        const by = S.y + R - 2 * R * (i + 1) / nb;
        region((x) => by + Math.sin(x * 0.034 + i * 1.7 + T * 0.6) * R * 0.035, P.bands[i]);
      }
      if (!P.formed) { ctx.beginPath(); for (let x = x0; x <= x1; x += 6) ctx[x === x0 ? 'moveTo' : 'lineTo'](x, surfY(x)); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.stroke(); }
      ctx.restore();
    }
    ctx.save(); ctx.setLineDash([12, 11]); ctx.lineDashOffset = -T * 24; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(31,35,41,0.3)';
    ctx.beginPath(); ctx.arc(S.x, S.y, R, 0, TAU); ctx.stroke(); ctx.restore();
    if (fh > 0.002) {
      ctx.save(); ctx.beginPath(); ctx.rect(S.x - R - 10, surf - (P.formed ? R * 3 : 0), R * 2 + 20, R * 4); ctx.clip();
      ctx.beginPath(); ctx.arc(S.x, S.y, R, 0, TAU); ctx.lineWidth = clamp(R * 0.045, 3, 6); ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    }
    const ha = seg(fh, 0.6, 1);
    if (ha > 0) { ctx.save(); ctx.globalAlpha *= ha * 0.85; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(S.x - R * 0.42, S.y - R * 0.44, R * 0.17, R * 0.09, -0.75, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }

  function drawStream() {
    const m = mt(); if (m < 1.0 || m > 4.55) return;
    const S = P.S, R = P.R, SP = P.SP, surf = S.y + R - 2 * R * P.fh;
    const g = 2600, head = SP.y + 220 * (m - 1.0) + 0.5 * g * (m - 1.0) * (m - 1.0);
    const tail = m < 4.3 ? SP.y : SP.y + 220 * (m - 4.3) + 0.5 * g * (m - 4.3) * (m - 4.3);
    const yEnd = Math.min(head, surf + 6);
    if (tail >= yEnd) return;
    const cur = Math.min(P.bands.length - 1, Math.floor(P.fh * P.bands.length)), col = P.bands[cur];
    const w = clamp(P.h * 0.05, 9, 18) * (0.92 + 0.08 * Math.sin(T * 23)) * (m < 1.12 ? seg(m, 1.0, 1.12) : 1);
    const pt = (y) => { const f = clamp((y - SP.y) / Math.max(1, surf - SP.y), 0, 1); return SP.x - 14 * Math.sin(f * Math.PI) * (1 - f) - 4 * f; };
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); for (let i = 0; i <= 16; i++) { const y = lerp(tail, yEnd, i / 16); ctx[i ? 'lineTo' : 'moveTo'](pt(y), y); } };
    path(); ctx.lineWidth = w + 7; ctx.strokeStyle = INK; ctx.stroke();
    path(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    ctx.beginPath(); for (let i = 0; i <= 16; i++) { const y = lerp(tail, yEnd, i / 16); ctx[i ? 'lineTo' : 'moveTo'](pt(y) - w * 0.22, y); } ctx.lineWidth = Math.max(2, w * 0.18); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.stroke();
    ctx.restore();
  }

  function drawCreation() {
    if (!P || !P.formed) return;
    const s = P.scale, R = P.R, x = P.pos.x, y = P.pos.y;
    if (s <= 0.001) return;
    ctx.save(); ctx.globalAlpha = P.alpha;
    if (s !== 1) { ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); }
    if (P.peg) {
      const baseR = clamp(R * 0.7, 30, 70), bx = x - Math.sin(P.tilt) * (R + P.len), by = y + Math.cos(P.tilt) * (R + P.len) + P.peg.drop;
      drawShadow(bx, by + baseR * 0.26 + baseR * 0.22, baseR * 1.15, baseR * 0.25, 0.09 * (1 - clamp(P.peg.drop / 200, 0, 1)));
      PL.drawPeg(ctx, x, y, R, P.tilt, { len: P.len, grow: P.peg.grow, baseDrop: P.peg.drop, lw: clamp(R * 0.04, 3, 5) });
    } else if (mode !== 'pour' || P.formed) {
      drawShadow(x, Math.min(H - 40, y + R * 1.55), R * 0.7 * P.halo, R * 0.12 * P.halo, 0.06);
    }
    PL.drawBody(ctx, P.body, x, y, R, { t: T, rot: P.rot, dpr: DPR, tilt: P.tilt, ringScale: P.ringScale, halo: P.halo, sx: 1 + P.bsq.x, sy: 1 - P.bsq.x, lw: clamp(R * 0.045, 3, 6) });
    ctx.restore();
  }

  function drawBlobs() {
    blobs.forEach((b) => {
      const u = clamp((T - b.t0) / b.dur, 0, 1), p = blobPos(b, u), q = blobPos(b, Math.max(0, u - 0.02));
      const vx = p[0] - q[0], vy = p[1] - q[1], sp = Math.hypot(vx, vy), st = clamp(1 + sp * 0.025, 1, 1.55), ang = Math.atan2(vy, vx);
      const r = b.r * (u > 0.85 ? lerp(1, 0.55, seg(u, 0.85, 1)) : 1) * (u < 0.12 ? E.back(u / 0.12) : 1);
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang);
      if (b.g.glow) { const gg = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 2.2); gg.addColorStop(0, PL.rgba(b.g.color, 0.45)); gg.addColorStop(1, PL.rgba(b.g.color, 0)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, r * 2.2, 0, TAU); ctx.fill(); }
      ctx.beginPath(); ctx.ellipse(0, 0, r * st, r / st, 0, 0, TAU);
      ctx.fillStyle = b.g.color; ctx.fill(); ctx.lineWidth = b.title ? 2.5 : 3.2; ctx.strokeStyle = INK; ctx.stroke();
      ctx.rotate(-ang);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.38, r * 0.28, r * 0.15, -0.7, 0, TAU); ctx.fill();
      if (b.g.sparkle) { ctx.fillStyle = '#fff'; sparkle(ctx, r * 0.95, -r * 0.9, r * 0.45); ctx.fill(); }
      ctx.restore();
    });
  }

  function drawParts() {
    parts.forEach((p) => {
      const a = clamp(p.life / (p.max * 0.35), 0, 1);
      ctx.globalAlpha = a; ctx.fillStyle = p.c;
      if (p.star) { sparkle(ctx, p.x, p.y, p.r * 1.3); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); if (p.r > 3) { ctx.lineWidth = Math.min(3, p.r * 0.35); ctx.strokeStyle = INK; ctx.stroke(); } }
    });
    ctx.globalAlpha = 1;
    rings.forEach((r) => {
      const k = seg(T - r.t0, 0, r.dur), e = E.out(k);
      ctx.beginPath(); ctx.arc(r.x, r.y, lerp(r.r0, r.r1, e), 0, TAU);
      ctx.lineWidth = r.lw * (1 - k) + 0.5; ctx.strokeStyle = PL.rgba(INK, 0.45 * (1 - k)); ctx.stroke();
    });
  }

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (shake > 0) ctx.translate((Math.random() - 0.5) * 26 * shake * shake, (Math.random() - 0.5) * 26 * shake * shake);
    rareFx.drawBehind(ctx, T, W, H);
    if (P && mode === 'result') celeb.drawBehind(ctx, T, P.pos.x, P.pos.y, P.R, W, H);

    const bx = pose.x + wob.x, by = pose.y + wob.y;
    const upright = 1 - clamp(Math.abs(pose.th) / 0.5, 0, 1);
    if (upright > 0 && by - pose.h < H) drawShadow(pose.x, pose.y + pose.h * 0.475, pose.h * 0.27 * (1 - Math.abs(wob.x) / 60), pose.h * 0.035, 0.07 * upright);
    drawOrbiters(false);
    const contained = mode === 'bench' && beaker.contents.indexOf('zeropoint') >= 0 && beaker.contents.indexOf('antimatter') >= 0;
    if (by - pose.h * 0.6 < H) beaker.draw(ctx, bx, by, pose.h, T, { sx: 1 + sq.x, sy: 1 - sq.x, env: mode === 'bench' ? env : null, contained: contained });
    if (P && mode === 'pour') { drawFill(); drawStream(); }
    drawCreation();
    rareFx.drawFront(ctx, T);
    drawPieces();
    drawDispensers();
    drawBlobs();
    drawOrbiters(true);
    drawParts();
    if (flash > 0) { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, flash * 1.2) + ')'; ctx.fillRect(0, 0, W, H); }
  }

  function frame(nowMs) {
    requestAnimationFrame(frame);
    T = nowMs / 1000;
    const dt = Math.min(0.05, Math.max(0, T - lastT)); lastT = T;
    update(dt);
    if (!shelf.open) render();
  }
  refreshHud();
  requestAnimationFrame(frame);

  // Small hooks for automated checks.
  window.PLAPP = {
    beaker: beaker, get mode() { return mode; }, get P() { return P; }, get env() { return env; },
    start: startIntro,
    add: (id) => { const el = swEl.querySelector('[data-id="' + id + '"]'); addIngredient(id, el); },
    addNow: (id) => { if (!beaker.full()) { beaker.add(id, (Math.random() - 0.5) * 0.25); refreshHud(); } },
    undo: () => { const rem = beaker.popLast(); refreshHud(); return rem; },
    setEnv: (e) => setEnv(e, true),
    swirl: (v) => { beaker.swirl = v; },
    pour: startPour,
    peg: () => { if (mode === 'result') { hideCard(); hideCelebBanner(); startPeg(); } },
    toss: toss,
    book: openBook,
    lab: () => openLab(),
    toggleAdmin: toggleAdmin,
    loadPreset: loadPresetIntoBeaker,
    setTab: (t) => { const b = tabsEl.querySelector('[data-tab="' + t + '"]'); if (b) b.click(); },
    openVaultGate: openVaultGate,
    openVault: openVault,
    unlockVault: () => unlockVault(true),
    inspectVault: openVaultInspect
  };
})();

