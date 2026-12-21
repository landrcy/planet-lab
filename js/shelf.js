/* Planet Lab v5: the lab shelf. Wooden planks, brass pegs, search + tier/badge filters,
   prismatic Mythic tags, telemetry display, and interactive drag-to-spin + squish in Inspect. */
(function (root) {
  'use strict';
  var PL = root.PL, TAU = PL.TAU;
  var ITEM_W = 170, ITEM_H = 210, GAP = 6, BASE_Y = 176;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function ago(ts) {
    var s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + 'm ago'; if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    var d = Math.floor(s / 86400); return d < 30 ? d + 'd ago' : new Date(ts).toLocaleDateString();
  }
  function shelfExtent(spec) {
    var e = 1.08;
    if (spec.rings) e = Math.max(e, spec.rings.outer + 0.04);
    if (PL.isStarlike(spec.type)) e = Math.max(e, spec.type === 'pulsar' ? 1.8 : spec.type === 'magnetar' ? 1.75 : spec.type === 'blue_hypergiant' ? 1.65 : 1.28);
    switch (spec.type) {
      case 'black_hole': case 'white_hole': case 'ouroboros_singularity': e = 2.2; break;
      case 'quasar': case 'hypernova_crown': e = 2.38; break;
      case 'dyson_sphere': case 'time_crystal_star': case 'antimatter_heart': e = 1.8; break;
      case 'living_earth': case 'biosphere_ark': case 'primordial_eden': e = Math.max(e, 1.82); break;
      case 'supernova': case 'kilonova': case 'shattered_planet': e = 1.65; break;
      case 'ringworld': case 'binary_stars': case 'omega_architect': e = 1.95; break;
      case 'comet': e = 2.2; break;
      case 'hot_jupiter': e = Math.max(e, 1.85); break;
      case 'cryo_moon': case 'aurora_world': case 'crystal_citadel': case 'bose_nova': e = Math.max(e, 1.48); break;
      case 'lava_world': case 'radioactive_world': e = Math.max(e, 1.18); break;
      default: if (PL.V6_EXTENT && PL.V6_EXTENT[spec.type]) e = Math.min(2.35, PL.V6_EXTENT[spec.type]); break;
    }
    return e;
  }

  function fit(spec, w, bx, by, scale) {
    var tilt = spec.tilt * Math.PI / 180, ext = shelfExtent(spec), c = Math.cos(tilt);
    var r = 42 * (0.62 + spec.size * 0.48) * (scale || 1);
    for (var i = 0; i < 40; i++) {
      var len = Math.max(r * 0.55, 22 * (scale || 1)), d = r + len;
      var x = bx + Math.sin(tilt) * d, y = by - c * d;
      var okW = Math.abs(x - bx) + r * ext <= w / 2 - 3, okH = y - r * Math.max(1.08, ext * (spec.rings ? 0.5 : 1)) >= 6 * (scale || 1);
      if (okW && okH) return { x: x, y: y, r: r, len: len, baseR: PL.clamp(r * 0.72, 24, 40) * (scale || 1) };
      r *= 0.95;
    }
    return { x: bx, y: by - r * 2, r: r, len: r * 0.55, baseR: 24 };
  }

  function Shelf(opts) {
    this.root = document.getElementById('lab');
    this.shelves = document.getElementById('shelves');
    this.count = document.getElementById('labCount');
    this.searchInput = document.getElementById('labSearch');
    this.filter = 'all';
    this.query = '';
    this.items = []; this.views = []; this.visible = new Set();
    this.raf = 0; this.open = false; this.visitor = opts && opts.visitor;
    this.onClose = null; this.onTap = null;
    var self = this;
    this.root.querySelectorAll('.seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        self.filter = b.dataset.filter;
        self.root.querySelectorAll('.seg-btn').forEach(function (x) { x.classList.toggle('on', x === b); });
        if (self.onTap) self.onTap();
        self.render();
      });
    });
    if (this.searchInput) {
      this.searchInput.addEventListener('input', function () {
        self.query = (self.searchInput.value || '').trim().toLowerCase();
        self.render();
      });
    }
    document.getElementById('labBack').addEventListener('click', function () { if (self.onTap) self.onTap(); self.close(); });
    this.io = ('IntersectionObserver' in root) ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target._view; if (!v) return; if (e.isIntersecting) self.visible.add(v); else self.visible.delete(v); });
    }, { root: this.root, rootMargin: '120px' }) : null;
    var resizeT = 0;
    root.addEventListener('resize', function () { if (!self.open) return; clearTimeout(resizeT); resizeT = setTimeout(function () { self.render(); }, 150); });

    // Interactive inspect modal (drag-to-spin + click-to-squish!)
    this.ins = {
      root: document.getElementById('inspect'), canvas: document.getElementById('inspectCanvas'),
      raf: 0, body: null, item: null, spinOff: 0, spinVel: 0, sq: new PL.Spring(0, 260, 9), drag: false, lastX: 0, moved: 0
    };
    document.getElementById('inspectClose').addEventListener('click', function () { if (self.onTap) self.onTap(); self.closeInspect(); });
    this.ins.root.addEventListener('pointerdown', function (e) { if (e.target === self.ins.root) self.closeInspect(); });
    this.ins.canvas.addEventListener('pointerdown', function (e) {
      if (!self.ins.item) return;
      self.ins.drag = true; self.ins.lastX = e.clientX; self.ins.moved = 0;
      try { self.ins.canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    this.ins.canvas.addEventListener('pointermove', function (e) {
      if (!self.ins.drag) return;
      var dx = e.clientX - self.ins.lastX; self.ins.lastX = e.clientX; self.ins.moved += Math.abs(dx);
      self.ins.spinOff += dx * 0.004;
      self.ins.spinVel = PL.clamp(dx * 0.14, -4, 4);
    });
    function endInsDrag() {
      if (!self.ins.drag) return;
      self.ins.drag = false;
      if (self.ins.moved < 8) {
        self.ins.sq.kick(3.4);
        if (PL.sfx) PL.sfx.play('pop', { vol: 0.35, rate: 1.15 });
      }
    }
    this.ins.canvas.addEventListener('pointerup', endInsDrag);
    this.ins.canvas.addEventListener('pointercancel', endInsDrag);
  }
  var S = Shelf.prototype;

  S.show = function (items, o) {
    o = o || {};
    this.items = items || [];
    this.highlight = o.highlightId || null;
    this.root.hidden = false; this.open = true;
    this.root.scrollTop = 0;
    this.render(o.loading);
    this.loop();
  };
  S.setItems = function (items, o) { this.items = items || []; if (o && o.highlightId) this.highlight = o.highlightId; if (this.open) this.render(); };
  S.close = function () {
    if (!this.open) return;
    this.open = false; this.root.hidden = true; cancelAnimationFrame(this.raf); this.raf = 0;
    this.closeInspect();
    if (this.onClose) this.onClose();
  };

  S.list = function () {
    var self = this, list = this.items.slice().sort(function (a, b) { return (b.n - a.n) || (b.ts - a.ts); });
    if (this.filter === 'mine') list = list.filter(function (x) { return x.visitor && x.visitor === self.visitor; });
    else if (this.filter === 'world_first') list = list.filter(function (x) { return x.badge === 'world_first'; });
    else if (this.filter === 'mythic') list = list.filter(function (x) { return x.badge === 'mythic' || (PL.TYPE[x.spec.type] && PL.TYPE[x.spec.type].mythic); });
    else if (this.filter === 'secret') list = list.filter(function (x) { return x.badge === 'secret' || (PL.TYPE[x.spec.type] && PL.TYPE[x.spec.type].secret); });
    else if (list.length < 5 && !this.query) {
      var starters = ['gas_giant', 'ocean_planet', 'star', 'black_hole', 'aurora_world', 'lava_world', 'galaxy'].slice(0, 7 - list.length);
      starters.forEach(function (t, i) {
        var spec = PL.presetSpec(t, 4100 + i * 37);
        list.push({ id: 'starter-' + t, n: -1, ts: 0, name: spec.name, author: 'planet lab', visitor: '', spec: spec, starter: true });
      });
    }
    if (this.query) {
      var q = this.query;
      list = list.filter(function (x) {
        var tName = (PL.TYPE[x.spec.type] && PL.TYPE[x.spec.type].name) || '';
        return (x.name || '').toLowerCase().indexOf(q) >= 0 || (x.author || '').toLowerCase().indexOf(q) >= 0 || tName.toLowerCase().indexOf(q) >= 0;
      });
    }
    return list;
  };

  S.render = function (loading) {
    var self = this, host = this.shelves;
    this.views.forEach(function (v) { if (self.io) self.io.unobserve(v.wrap); });
    this.views = []; this.visible.clear(); host.innerHTML = '';
    var list = this.list(), real = this.items.length;
    this.count.textContent = loading ? 'loading\u2026' : (this.filter === 'all' && !this.query
      ? real + (real === 1 ? ' creation' : ' creations')
      : list.length + (list.length === 1 ? ' shown' : ' shown'));
    if (!list.length) {
      var msg = this.query ? 'No matching creations on the shelf.' : this.filter === 'mine' ? 'Nothing of yours on the shelf yet. Go make something!' : 'No creations in this filter yet.';
      host.appendChild(el('p', 'lab-empty', msg));
      return;
    }
    var width = Math.min(this.root.clientWidth, 1240) - 60, per = Math.max(2, Math.floor((width - 60 + GAP) / (ITEM_W + GAP)));
    var dpr = Math.min(2, root.devicePixelRatio || 1), freshView = null;
    for (var i = 0; i < list.length; i += per) {
      var row = el('div', 'shelf'), items = el('div', 'shelf-items'), plank = el('div', 'plank'), tags = el('div', 'tags');
      list.slice(i, i + per).forEach(function (it) {
        var wrap = el('div', 'item'), c = el('canvas');
        c.width = ITEM_W * dpr; c.height = ITEM_H * dpr;
        wrap.appendChild(c); wrap.title = it.name + ' by ' + it.author;
        var v = { item: it, wrap: wrap, canvas: c, ctx: c.getContext('2d'), body: new PL.Body(it.spec), dpr: dpr, phase: (PL.hashStr(it.id) % 1000) / 1000, drawn: false };
        v.fit = fit(it.spec, ITEM_W, ITEM_W / 2, BASE_Y);
        wrap._view = v;
        wrap.addEventListener('click', function () { if (self.onTap) self.onTap(); self.inspect(it); });
        if (self.highlight && it.id === self.highlight) { wrap.classList.add('fresh'); freshView = v; }
        items.appendChild(wrap);
        var tag = el('div', 'tag'), sp = el('span');
        var tDef = PL.TYPE[it.spec.type] || {};
        var isMythic = it.badge === 'mythic' || !!tDef.mythic;
        var isSecret = it.badge === 'secret' || !!tDef.secret;
        var prefix = it.badge === 'world_first' ? '\u2605 ' : isMythic ? '\u2756 ' : isSecret ? '\u2726 ' : '';
        if (isMythic) sp.className = 'tag-mythic';
        else if (it.badge === 'world_first') sp.className = 'tag-gold';
        else if (isSecret) sp.className = 'tag-secret';
        sp.appendChild(el('b', null, prefix + it.name)); sp.appendChild(el('small', null, 'by ' + it.author));
        tag.appendChild(sp); tags.appendChild(tag);
        self.views.push(v);
        if (self.io) self.io.observe(wrap); else self.visible.add(v);
      });
      plank.appendChild(tags);
      row.appendChild(items); row.appendChild(plank);
      host.appendChild(row);
    }
    if (freshView) { freshView.body.ensure(); setTimeout(function () { freshView.wrap.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60); }
  };

  S.drawItem = function (v, t) {
    var c = v.ctx, f = v.fit, spec = v.item.spec, tilt = spec.tilt * Math.PI / 180;
    c.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
    c.clearRect(0, 0, ITEM_W, ITEM_H);
    c.fillStyle = 'rgba(31,35,41,0.10)'; c.beginPath(); c.ellipse(ITEM_W / 2, BASE_Y + f.baseR * 0.55, f.baseR * 1.05, f.baseR * 0.22, 0, 0, TAU); c.fill();
    PL.drawPeg(c, f.x, f.y, f.r, tilt, { len: f.len, baseR: f.baseR, lw: 3 });
    PL.drawBody(c, v.body, f.x, f.y, f.r, { t: t + v.phase * 10, rot: (t * spec.spin * 0.8) + v.phase, dpr: v.dpr, lw: 3.2, halo: 0.75, lazy: true });
    v.drawn = true;
  };

  S.loop = function () {
    var self = this, last = 0;
    cancelAnimationFrame(this.raf);
    function frame(now) {
      if (!self.open) return;
      self.raf = requestAnimationFrame(frame);
      if (self.ins.item) return;
      var t = now / 1000, deadline = performance.now() + 9;
      self.visible.forEach(function (v) { if (!v.body.ready() && performance.now() < deadline) v.body.work(deadline); });
      if (now - last < 30) return;
      last = now;
      self.visible.forEach(function (v) { self.drawItem(v, t); });
    }
    this.raf = requestAnimationFrame(frame);
  };

  // ---------- inspect (with Telemetry + Drag-to-Spin & Squish) ----------
  S.inspect = function (it) {
    var I = this.ins;
    I.item = it; I.body = new PL.Body(it.spec, { hi: true });
    I.spinOff = 0; I.spinVel = 0; I.sq.x = 0; I.sq.v = 0;
    var tDef = PL.TYPE[it.spec.type] || {};
    document.getElementById('inType').textContent = tDef.name || '';
    document.getElementById('inName').textContent = it.name;
    document.getElementById('inBy').textContent = 'by ' + it.author + (it.ts ? ' \u00b7 ' + ago(it.ts) : '');

    // Telemetry strip
    var statsEl = document.getElementById('inStats');
    if (statsEl && PL.telemetry) {
      var tel = PL.telemetry(it.spec);
      statsEl.innerHTML = '';
      [['mass', tel.mass], ['temp', tel.temp], ['gravity', tel.grav]].forEach(function (pair) {
        var box = el('span', 'stat-pill');
        box.appendChild(el('small', null, pair[0]));
        box.appendChild(el('b', null, pair[1]));
        statsEl.appendChild(box);
      });
    }

    var chips = document.getElementById('inChips'); chips.innerHTML = '';
    if (it.badge === 'world_first') chips.appendChild(el('span', 'chip chip-gold', '\u2605 world first'));
    else if (it.badge === 'unique') chips.appendChild(el('span', 'chip chip-unique', '\u2727 original recipe'));
    if (tDef.mythic) chips.appendChild(el('span', 'chip chip-mythic', '\u2756 mythic discovery'));
    else if (tDef.secret) chips.appendChild(el('span', 'chip chip-secret', '\u2726 secret discovery'));
    if (it.spec.env) {
      if (it.spec.env.temp && it.spec.env.temp !== 'ambient') chips.appendChild(el('span', 'chip chip-env', it.spec.env.temp));
      if (it.spec.env.pressure === 'crush') chips.appendChild(el('span', 'chip chip-env', 'gravity crush'));
    }
    var cnt = PL.counts(it.spec.ing || []);
    Object.keys(cnt).forEach(function (id) {
      var g = PL.ING_BY[id]; if (!g) return;
      var ch = el('span', 'chip'), dot = el('i'); dot.style.background = g.css;
      ch.appendChild(dot); ch.appendChild(document.createTextNode(g.name + (cnt[id] > 1 ? ' \u00d7' + cnt[id] : '')));
      chips.appendChild(ch);
    });
    if (it.spec.rings) chips.appendChild(el('span', 'chip chip-plain', 'rings'));

    I.root.hidden = false;
    var dpr = Math.min(2, root.devicePixelRatio || 1), size = 360, cv = I.canvas, ctx = cv.getContext('2d');
    cv.width = size * dpr; cv.height = size * dpr;
    var f = fit(it.spec, size, size / 2, size - 72, 2.2), t0 = performance.now(), last = t0, tilt = it.spec.tilt * Math.PI / 180;
    cancelAnimationFrame(I.raf);
    function frame(now) {
      if (!I.item) return;
      I.raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      I.body.work(performance.now() + 10);
      I.sq.step(dt);
      if (!I.drag) { I.spinOff += I.spinVel * dt; I.spinVel *= Math.exp(-dt * 2.6); }
      var t = now / 1000, k = PL.E.back(PL.clamp((now - t0) / 550, 0, 1));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = 'rgba(31,35,41,0.10)'; ctx.beginPath(); ctx.ellipse(size / 2, size - 72 + f.baseR * 0.55, f.baseR * 1.05, f.baseR * 0.22, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(size / 2, size - 30); ctx.scale(k, k); ctx.translate(-size / 2, -(size - 30));
      PL.drawPeg(ctx, f.x, f.y, f.r, tilt, { len: f.len, baseR: f.baseR, lw: 5 });
      PL.drawBody(ctx, I.body, f.x, f.y, f.r, { t: t, rot: t * it.spec.spin + I.spinOff, sx: 1 + I.sq.x * 0.08, sy: 1 - I.sq.x * 0.08, dpr: dpr, lw: 5.5, lazy: true });
      ctx.restore();
    }
    I.raf = requestAnimationFrame(frame);
  };
  S.closeInspect = function () { var I = this.ins; if (!I.item) return; I.item = null; I.body = null; cancelAnimationFrame(I.raf); I.root.hidden = true; };

  PL.Shelf = Shelf; PL.fitOnPeg = fit;
})(typeof window !== 'undefined' ? window : globalThis);
