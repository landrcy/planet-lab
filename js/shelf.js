/* Planet Lab: the lab. Wooden planks; every creation sits on a straight brass peg rising from a round wooden base.
   Only visible items are drawn, textures are built a few milliseconds per frame, and the loop only runs while the lab is open. */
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
    if (PL.isStarlike(spec.type)) e = Math.max(e, spec.type === 'pulsar' ? 1.75 : 1.28);
    if (spec.type === 'black_hole') e = 2.2;
    if (spec.type === 'quasar') e = 2.35;
    if (spec.type === 'dyson_sphere') e = 1.75;
    if (spec.type === 'living_earth') e = 1.72;
    if (spec.type === 'supernova') e = 1.5;
    if (spec.type === 'comet') e = 2.2;
    if (spec.type === 'lava_world') e = Math.max(e, 1.15);
    return e;
  }
  // Fit body + peg + base into a w x h box whose base sits at (bx, by). Returns {x, y, r, len, baseR}.
  function fit(spec, w, bx, by, scale) {
    var tilt = spec.tilt * Math.PI / 180, ext = shelfExtent(spec), s = Math.abs(Math.sin(tilt)), c = Math.cos(tilt);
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
    this.filter = 'all';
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
    document.getElementById('labBack').addEventListener('click', function () { if (self.onTap) self.onTap(); self.close(); });
    this.io = ('IntersectionObserver' in root) ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target._view; if (!v) return; if (e.isIntersecting) self.visible.add(v); else self.visible.delete(v); });
    }, { root: this.root, rootMargin: '120px' }) : null;
    var resizeT = 0;
    root.addEventListener('resize', function () { if (!self.open) return; clearTimeout(resizeT); resizeT = setTimeout(function () { self.render(); }, 150); });
    // inspect
    this.ins = { root: document.getElementById('inspect'), canvas: document.getElementById('inspectCanvas'), raf: 0, body: null, item: null };
    document.getElementById('inspectClose').addEventListener('click', function () { if (self.onTap) self.onTap(); self.closeInspect(); });
    this.ins.root.addEventListener('pointerdown', function (e) { if (e.target === self.ins.root) self.closeInspect(); });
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
    if (this.filter === 'mine') return list.filter(function (x) { return x.visitor && x.visitor === self.visitor; });
    if (list.length < 5) {
      var starters = ['gas_giant', 'ocean_planet', 'star', 'black_hole', 'ice_giant', 'lava_world', 'galaxy'].slice(0, 7 - list.length);
      starters.forEach(function (t, i) {
        var spec = PL.presetSpec(t, 4100 + i * 37);
        list.push({ id: 'starter-' + t, n: -1, ts: 0, name: spec.name, author: 'planet lab', visitor: '', spec: spec, starter: true });
      });
    }
    return list;
  };

  S.render = function (loading) {
    var self = this, host = this.shelves;
    this.views.forEach(function (v) { if (self.io) self.io.unobserve(v.wrap); });
    this.views = []; this.visible.clear(); host.innerHTML = '';
    var list = this.list(), real = this.items.length, mine = this.items.filter(function (x) { return x.visitor && x.visitor === self.visitor; }).length;
    this.count.textContent = loading ? 'loading\u2026' : (this.filter === 'mine' ? mine + (mine === 1 ? ' creation' : ' creations') : real + (real === 1 ? ' creation' : ' creations'));
    if (!list.length) {
      host.appendChild(el('p', 'lab-empty', this.filter === 'mine' ? 'Nothing of yours on the shelf yet. Go make something!' : 'The shelf is empty.'));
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
        var prefix = it.badge === 'world_first' ? '\u2605 ' : (it.badge === 'secret' || (PL.TYPE[it.spec.type] && PL.TYPE[it.spec.type].secret)) ? '\u2726 ' : '';
        if (it.badge === 'world_first') sp.className = 'tag-gold';
        else if (it.badge === 'secret' || (PL.TYPE[it.spec.type] && PL.TYPE[it.spec.type].secret)) sp.className = 'tag-secret';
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
    // soft contact shadow on the plank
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
      if (self.ins.item) return; // inspect view has its own loop
      var t = now / 1000, deadline = performance.now() + 9;
      self.visible.forEach(function (v) { if (!v.body.ready() && performance.now() < deadline) v.body.work(deadline); });
      if (now - last < 30) return; // ~30fps is plenty for slow spins
      last = now;
      self.visible.forEach(function (v) { self.drawItem(v, t); });
    }
    this.raf = requestAnimationFrame(frame);
  };

  // ---------- inspect ----------
  S.inspect = function (it) {
    var I = this.ins, self = this;
    I.item = it; I.body = new PL.Body(it.spec, { hi: true });
    document.getElementById('inType').textContent = (PL.TYPE[it.spec.type] || {}).name || '';
    document.getElementById('inName').textContent = it.name;
    document.getElementById('inBy').textContent = 'by ' + it.author + (it.ts ? ' \u00b7 ' + ago(it.ts) : '');
    var chips = document.getElementById('inChips'); chips.innerHTML = '';
    if (it.badge === 'world_first') chips.appendChild(el('span', 'chip chip-gold', '\u2605 world first'));
    else if (it.badge === 'unique') chips.appendChild(el('span', 'chip chip-unique', '\u2727 original recipe'));
    if (PL.TYPE[it.spec.type] && PL.TYPE[it.spec.type].secret) chips.appendChild(el('span', 'chip chip-secret', '\u2726 secret discovery'));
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
    var f = fit(it.spec, size, size / 2, size - 72, 2.2), t0 = performance.now(), tilt = it.spec.tilt * Math.PI / 180;
    cancelAnimationFrame(I.raf);
    function frame(now) {
      if (!I.item) return;
      I.raf = requestAnimationFrame(frame);
      I.body.work(performance.now() + 10);
      var t = now / 1000, k = PL.E.back(PL.clamp((now - t0) / 550, 0, 1));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = 'rgba(31,35,41,0.10)'; ctx.beginPath(); ctx.ellipse(size / 2, size - 72 + f.baseR * 0.55, f.baseR * 1.05, f.baseR * 0.22, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(size / 2, size - 30); ctx.scale(k, k); ctx.translate(-size / 2, -(size - 30));
      PL.drawPeg(ctx, f.x, f.y, f.r, tilt, { len: f.len, baseR: f.baseR, lw: 5 });
      PL.drawBody(ctx, I.body, f.x, f.y, f.r, { t: t, rot: t * it.spec.spin, dpr: dpr, lw: 5.5, lazy: true });
      ctx.restore();
    }
    I.raf = requestAnimationFrame(frame);
  };
  S.closeInspect = function () { var I = this.ins; if (!I.item) return; I.item = null; I.body = null; cancelAnimationFrame(I.raf); I.root.hidden = true; };

  PL.Shelf = Shelf; PL.fitOnPeg = fit;
})(typeof window !== 'undefined' ? window : globalThis);
