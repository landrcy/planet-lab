/* Planet Lab v5: the beaker. A tactile 2D fluid toy with 20-scoop capacity, Undo Last Scoop,
   and physical lab apparatus effects: Bunsen burner (flame/superheat), Cryo frost rim,
   Gravity Press compression arcs, and Zero-Point Antimatter containment field.
   All geometry is normalised to beaker height = 1. */
(function (root) {
  'use strict';
  var PL = root.PL, INK = PL.INK, TAU = PL.TAU;

  function polyArea(p) { var a = 0; for (var i = 0, n = p.length; i < n; i++) { var q = p[i], s = p[(i + 1) % n]; a += q[0] * s[1] - s[0] * q[1]; } return Math.abs(a) / 2; }
  function clipHalf(poly, ux, uy, c) {
    var out = [], n = poly.length;
    for (var i = 0; i < n; i++) {
      var A = poly[i], B = poly[(i + 1) % n], ha = A[0] * ux + A[1] * uy - c, hb = B[0] * ux + B[1] * uy - c;
      if (ha <= 0) out.push(A);
      if ((ha <= 0) !== (hb <= 0)) { var t = ha / (ha - hb); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
    }
    return out;
  }

  function Beaker() {
    this.wi = 0.64; this.top = -0.4; this.bot = 0.44; this.rc = 0.11;
    var w = this.wi / 2, poly = [], i, a;
    poly.push([w, this.top]);
    for (i = 0; i <= 8; i++) { a = i / 8 * Math.PI / 2; poly.push([w - this.rc + Math.cos(a) * this.rc, this.bot - this.rc + Math.sin(a) * this.rc]); }
    for (i = 0; i <= 8; i++) { a = Math.PI / 2 + i / 8 * Math.PI / 2; poly.push([-w + this.rc + Math.cos(a) * this.rc, this.bot - this.rc + Math.sin(a) * this.rc]); }
    poly.push([-w, this.top]);
    this.poly = poly; this.area = polyArea(poly);
    this.unit = this.area * 0.039; this.max = 20;
    this.N = 46; this.h = new Float32Array(this.N); this.hv = new Float32Array(this.N);
    this.spout = [-w - 0.075, this.top - 0.05];
    this.reset();
  }
  var B = Beaker.prototype;

  B.reset = function () {
    this.volume = 0; this.layers = []; this.contents = []; this.omega = 0; this.spin = 0; this.swirl = 0;
    this.base = null; this.theta = 0; this.lastTheta = 0; this.bubbles = []; this.sparkles = []; this.drops = [];
    this.h.fill(0); this.hv.fill(0); this.pourMode = false; this.c = 0; this.glow = 0; this.bubbleAcc = 0; this.popCb = null;
  };

  B.wallHalf = function (y) {
    var w = this.wi / 2;
    if (y <= this.bot - this.rc) return w;
    var dy = y - (this.bot - this.rc);
    return w - this.rc + Math.sqrt(Math.max(0, this.rc * this.rc - dy * dy));
  };

  B.solveLevel = function () {
    var th = this.theta, ux = -Math.sin(th), uy = -Math.cos(th), lo = Infinity, hi = -Infinity, i;
    for (i = 0; i < this.poly.length; i++) { var h = this.poly[i][0] * ux + this.poly[i][1] * uy; lo = Math.min(lo, h); hi = Math.max(hi, h); }
    var target = Math.min(this.volume, this.area * 0.985);
    if (target <= 1e-6) { this.c = lo - 0.01; return; }
    for (i = 0; i < 26; i++) { var mid = (lo + hi) / 2; if (polyArea(clipHalf(this.poly, ux, uy, mid)) < target) lo = mid; else hi = mid; }
    this.c = (lo + hi) / 2;
  };
  B.surfY = function (x) { var th = this.theta; return -(this.c + x * Math.sin(th)) / Math.cos(th); };
  B.colX = function (i, wl) { return -wl + (2 * wl) * i / (this.N - 1); };
  B.surfAt = function (x) {
    var yl = this.surfY(0), wl = this.wallHalf(yl) - 0.004, f = (x + wl) / (2 * wl) * (this.N - 1), i = PL.clamp(Math.floor(f), 0, this.N - 2), t = PL.clamp(f - i, 0, 1);
    return this.surfY(x) + this.h[i] * (1 - t) + this.h[i + 1] * t;
  };
  B.levelY = function () { return this.surfY(0); };
  B.full = function () { return this.contents.length >= this.max; };

  B.mixAmount = function () {
    if (!this.contents.length) return 0;
    var m = 0, n = this.contents.length, live = this.layers.length;
    for (var i = 0; i < live; i++) m += this.layers[i].mix;
    return PL.clamp((m + (n - live)) / n, 0, 1);
  };

  B.target = function () { return PL.avgColor(this.contents.map(function (id) { return PL.ING_BY[id].color; })); };

  B.splashAt = function (x, col, strength) {
    var st = strength == null ? 0.55 : strength;
    this.solveLevel();
    var ys = this.volume > 1e-5 ? this.surfAt(x) : this.bot - 0.04;
    if (this.volume > 1e-5) {
      var wl = this.wallHalf(this.levelY());
      for (var k = 0; k < this.N; k++) { var dx = this.colX(k, wl) - x; this.hv[k] += -st * Math.exp(-dx * dx / 0.004); }
    }
    var cnt = Math.max(1, Math.round(st * 8));
    for (var j = 0; j < cnt; j++) {
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, sp = (0.32 + Math.random() * 0.45) * (0.65 + st * 0.6);
      this.drops.push({ x: x + (Math.random() - 0.5) * 0.035, y: ys - 0.01, vx: Math.cos(ang) * sp * 0.6, vy: Math.sin(ang) * sp, r: 0.007 + Math.random() * 0.01, c: Math.random() < 0.7 ? col : (this.base || col) });
    }
  };

  // Undo the most recently added scoop cleanly.
  B.popLast = function () {
    if (!this.contents.length) return null;
    var removed = this.contents.pop();
    if (!this.contents.length) {
      this.reset();
      return removed;
    }
    for (var i = this.layers.length - 1; i >= 0; i--) {
      if (this.layers[i].id === removed) { this.layers.splice(i, 1); break; }
    }
    this.volume = Math.max(this.area * 0.085, this.area * 0.085 + (this.contents.length - 1) * this.unit);
    this.base = this.target();
    this.solveLevel();
    for (var k = 0; k < this.N; k++) this.hv[k] += (Math.random() - 0.5) * 0.14;
    return removed;
  };

  B.add = function (id, x) {
    var g = PL.ING_BY[id]; if (!g || this.full()) return false;
    var first = !this.contents.length;
    this.contents.push(id);
    this.solveLevel();
    var addVol = first ? this.area * 0.085 : this.unit;
    var ys = first ? this.bot - 0.06 : this.surfAt(x), rr = Math.sqrt(addVol / Math.PI) * 0.96;
    if (first) this.base = g.color;
    else {
      var pts = [], n = 36;
      for (var i = 0; i < n; i++) { var a = i / n * TAU; pts.push(x + Math.cos(a) * rr * 1.15, ys + rr * 0.95 + Math.sin(a) * rr * 0.85); }
      this.layers.push({ id: id, color: g.color, rgb: PL.hexToRgb(g.color), pts: pts, mix: 0, buoy: g.buoy || 0 });
    }
    this.volume += addVol;
    this.solveLevel();
    var wl = this.wallHalf(this.levelY());
    for (var k = 0; k < this.N; k++) { var dx = this.colX(k, wl) - x; this.hv[k] += -0.55 * Math.exp(-dx * dx / 0.004); }
    var cnt = 6 + ((Math.random() * 4) | 0);
    for (k = 0; k < cnt; k++) {
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, sp = 0.45 + Math.random() * 0.55;
      this.drops.push({ x: x + (Math.random() - 0.5) * 0.04, y: ys - 0.01, vx: Math.cos(ang) * sp * 0.6, vy: Math.sin(ang) * sp, r: 0.008 + Math.random() * 0.011, c: Math.random() < 0.6 ? g.color : (this.base || g.color) });
    }
    if (g.sparkle) for (k = 0; k < 8; k++) this.sparkles.push({ x: x + (Math.random() - 0.5) * 0.2, y: ys + 0.05 + Math.random() * 0.2, p: Math.random() * TAU, s: 0.6 + Math.random() * 0.6 });
    if (this.sparkles.length > 44) this.sparkles.splice(0, this.sparkles.length - 44);
    for (k = 0; k < 3; k++) this.bubbles.push({ x: x + (Math.random() - 0.5) * 0.1, y: ys + 0.08 + Math.random() * 0.1, r: 0.008 + Math.random() * 0.011, vy: -0.25 - Math.random() * 0.15, w: Math.random() * TAU });
    return true;
  };

  B.update = function (dt, t, drive, env) {
    dt = Math.min(dt, 1 / 30);
    env = env || {};
    var temp = env.temp || 'ambient', press = env.pressure || 'normal';
    var hasLiquid = this.volume > 1e-5;
    if (drive && drive.active) this.omega += (drive.omega - this.omega) * Math.min(1, dt * 4.5);
    else this.omega *= Math.exp(-dt * 0.55);
    this.omega = PL.clamp(this.omega, -18, 18);
    var aw = Math.abs(this.omega);
    if (hasLiquid) { this.swirl += aw * dt * 0.05; this.spin += this.omega * dt; }
    var dth = (this.theta - this.lastTheta) / Math.max(dt, 1e-3); this.lastTheta = this.theta;
    this.solveLevel();
    if (!hasLiquid) { this.updateDrops(dt); return; }

    var N = this.N, h = this.h, hv = this.hv, wl = this.wallHalf(this.levelY()), w2 = this.wi / 2, mk = 0.00034 * this.omega * this.omega;
    var boilAmp = temp === 'superheat' ? 0.0085 : temp === 'flame' ? 0.004 : 0;
    var sub = 3, hdt = dt / sub;
    for (var s = 0; s < sub; s++) {
      for (var i = 0; i < N; i++) {
        var x = this.colX(i, wl), xn = x / w2;
        var target = -mk * (xn * xn - 1 / 3) + (0.0035 * Math.min(1, aw / 6) + boilAmp) * Math.sin(t * (temp === 'superheat' ? 9.5 : 2.1) + i * 0.65);
        var lap = (i > 0 ? h[i - 1] : h[i]) + (i < N - 1 ? h[i + 1] : h[i]) - 2 * h[i];
        hv[i] += ((target - h[i]) * 70 + lap * 1500 - hv[i] * 3.2 + (this.pourMode ? 0 : dth * x * 0.9)) * hdt;
      }
      var mean = 0;
      for (i = 0; i < N; i++) { h[i] += hv[i] * hdt; mean += h[i]; }
      mean /= N; for (i = 0; i < N; i++) h[i] = PL.clamp(h[i] - mean, -0.08, 0.08);
    }

    var tgt = this.target();
    this.base = PL.mixHex(this.base || tgt, tgt, PL.clamp(aw * dt * 0.045 + dt * 0.012, 0, 1));
    var glowN = 0; this.contents.forEach(function (id) { if (PL.ING_BY[id].glow) glowN++; });
    if (temp === 'superheat') glowN += 1.5;
    this.glow = PL.lerp(this.glow, Math.min(1, glowN / 3), dt * 2);

    if (!this.pourMode) this.advect(dt, t);

    // bubbles (heavily boosted by Bunsen burner, slowed by Cryo)
    var gasN = 0; this.contents.forEach(function (id) { if (PL.ING_BY[id].snd === 'fizz') gasN++; });
    var tempRate = temp === 'superheat' ? 8.5 : temp === 'flame' ? 3.5 : temp === 'cryo' ? 0.35 : 1.0;
    this.bubbleAcc += dt * (0.5 + gasN * 1.3 + aw * 0.25 + (press === 'crush' ? 1.2 : 0)) * tempRate;
    while (this.bubbleAcc > 1) {
      this.bubbleAcc -= 1;
      var bx = (Math.random() * 2 - 1) * (this.wallHalf(this.bot - 0.05) - 0.03);
      var vyMul = temp === 'superheat' ? 1.9 : temp === 'flame' ? 1.35 : temp === 'cryo' ? 0.55 : 1.0;
      this.bubbles.push({ x: bx, y: this.bot - 0.03, r: 0.006 + Math.random() * (temp === 'superheat' ? 0.017 : 0.013), vy: (-0.16 - Math.random() * 0.14) * vyMul, w: Math.random() * TAU });
    }
    var cy = (this.levelY() + this.bot) / 2;
    for (i = this.bubbles.length - 1; i >= 0; i--) {
      var b = this.bubbles[i];
      b.y += b.vy * dt; b.x += Math.sin(t * 3 + b.w) * 0.02 * dt;
      var ang = this.omega * dt * 0.6 / (1 + ((b.x * b.x + (b.y - cy) * (b.y - cy)) / 0.06)), ca = Math.cos(ang), sa = Math.sin(ang), dx = b.x, dy = b.y - cy;
      b.x = dx * ca - dy * sa; b.y = cy + dx * sa + dy * ca;
      var lim = this.wallHalf(b.y) - b.r - 0.01; b.x = PL.clamp(b.x, -lim, lim);
      if (b.y - b.r < this.surfAt(b.x)) { this.bubbles.splice(i, 1); if (this.popCb && Math.random() < 0.18) this.popCb(b); }
    }
    if (this.bubbles.length > 72) this.bubbles.splice(0, this.bubbles.length - 72);
    for (i = 0; i < this.sparkles.length; i++) {
      var sp = this.sparkles[i], dxs = sp.x, dys = sp.y - cy, a2 = (this.omega + 0.3) * dt / (1 + (dxs * dxs + dys * dys) / 0.06);
      sp.x = dxs * Math.cos(a2) - dys * Math.sin(a2); sp.y = cy + dxs * Math.sin(a2) + dys * Math.cos(a2);
      sp.y += Math.sin(t + sp.p) * 0.01 * dt;
      var l2 = this.wallHalf(sp.y) - 0.02; sp.x = PL.clamp(sp.x, -l2, l2); sp.y = PL.clamp(sp.y, this.surfAt(sp.x) + 0.02, this.bot - 0.02);
    }
    this.updateDrops(dt);
  };

  B.updateDrops = function (dt) {
    for (var i = this.drops.length - 1; i >= 0; i--) {
      var d = this.drops[i];
      d.vy += 2.6 * dt; d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.vy > 0 && Math.abs(d.x) < this.wallHalf(d.y) && this.volume > 0 && d.y > this.surfAt(d.x)) {
        var wl = this.wallHalf(this.levelY());
        for (var k = 0; k < this.N; k++) { var dx = this.colX(k, wl) - d.x; this.hv[k] -= 0.06 * Math.exp(-dx * dx / 0.002); }
        this.drops.splice(i, 1);
      } else if (d.y > 1.2) this.drops.splice(i, 1);
    }
  };

  B.advect = function (dt, t) {
    var cy = (this.levelY() + this.bot) / 2, om = this.omega + 0.22 * Math.sin(t * 0.21), calm = 1 - Math.min(1, Math.abs(this.omega) / 5);
    var aw = Math.abs(this.omega);
    for (var L = this.layers.length - 1; L >= 0; L--) {
      var ly = this.layers[L], p = ly.pts, n = p.length, i;
      for (i = 0; i < n; i += 2) {
        var x = p[i], y = p[i + 1], dx = x, dy = y - cy, r2 = dx * dx + dy * dy;
        var a = om * dt / (1 + r2 / 0.045), ca = Math.cos(a), sa = Math.sin(a);
        x = dx * ca - dy * sa; y = cy + dx * sa + dy * ca;
        y += ly.buoy * 0.05 * dt * calm;
        var lim = this.wallHalf(y) - 0.006; x = PL.clamp(x, -lim, lim);
        y = PL.clamp(y, this.surfAt(x) + 0.006, this.bot - 0.006);
        p[i] = x; p[i + 1] = y;
      }
      var out = [], maxSeg = 0.02, cap = 1400;
      for (i = 0; i < n; i += 2) {
        var x0 = p[i], y0 = p[i + 1], j = (i + 2) % n, x1 = p[j], y1 = p[j + 1];
        if (out.length >= 2) { var lx = out[out.length - 2], lyy = out[out.length - 1]; if ((x0 - lx) * (x0 - lx) + (y0 - lyy) * (y0 - lyy) < 0.000012) continue; }
        out.push(x0, y0);
        var dd = Math.hypot(x1 - x0, y1 - y0);
        if (dd > maxSeg && out.length < cap) { var k = Math.min(4, Math.ceil(dd / maxSeg)); for (var q = 1; q < k; q++) out.push(x0 + (x1 - x0) * q / k, y0 + (y1 - y0) * q / k); }
      }
      ly.pts = out;
      ly.mix = Math.min(1, ly.mix + aw * dt * 0.03 + dt * 0.003);
      if (ly.mix >= 0.985) this.layers.splice(L, 1);
    }
  };

  B.pourBands = function () {
    var self = this, base = this.base || '#ffffff', list = [];
    var byId = {}; this.layers.forEach(function (l) { byId[l.id] = byId[l.id] || []; byId[l.id].push(l); });
    var seen = {};
    this.contents.forEach(function (id, i) {
      var g = PL.ING_BY[id], ls = byId[id] || [], k = seen[id] || 0; seen[id] = k + 1;
      var m = ls[k] ? ls[k].mix : 1;
      if (i === 0) m = Math.max(m, self.mixAmount());
      list.push({ c: PL.mixHex(g.color, base, PL.clamp(m, 0, 1) * 0.92), b: g.buoy || 0, i: i });
    });
    list.sort(function (a, b) { return a.b - b.b || b.i - a.i; });
    var out = [];
    list.forEach(function (x) { if (!out.length || out[out.length - 1] !== x.c) out.push(x.c); });
    return out.slice(0, 14);
  };

  // ---------- drawing ----------
  B.liquidPath = function (ctx) {
    if (this.pourMode || Math.abs(this.theta) > 0.35) {
      var th = this.theta, P = clipHalf(this.poly, -Math.sin(th), -Math.cos(th), this.c);
      if (P.length < 3) return false;
      ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.closePath();
      return true;
    }
    var yl = this.levelY(), wl = this.wallHalf(yl) - 0.004, N = this.N;
    ctx.beginPath();
    for (i = 0; i < N; i++) { var x = this.colX(i, wl), y = this.surfY(x) + this.h[i]; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    for (i = 0; i < this.poly.length; i++) { var p = this.poly[i]; if (p[1] > this.surfY(p[0]) + 0.004) ctx.lineTo(p[0], p[1]); }
    ctx.closePath();
    return true;
  };

  B.outlinePath = function (ctx) {
    var w = this.wi / 2, top = this.top, rc = this.rc, bot = this.bot;
    ctx.beginPath();
    ctx.moveTo(this.spout[0], this.spout[1]);
    ctx.quadraticCurveTo(-w - 0.01, top - 0.03, -w, top + 0.04);
    ctx.lineTo(-w, bot - rc);
    ctx.arcTo(-w, bot, -w + rc, bot, rc);
    ctx.lineTo(w - rc, bot);
    ctx.arcTo(w, bot, w, bot - rc, rc);
    ctx.lineTo(w, top + 0.04);
    ctx.quadraticCurveTo(w + 0.005, top - 0.025, w + 0.045, top - 0.04);
  };

  // Draw Bunsen burner flame right under the beaker when flame or superheat is active.
  function drawBurner(ctx, cx, cy, H, t, isSuper) {
    ctx.save();
    ctx.translate(cx, cy + H * 0.485);
    ctx.scale(H, H);
    // warm/electric ambient glow under the beaker
    var g = ctx.createRadialGradient(0, -0.02, 0.02, 0, -0.02, isSuper ? 0.38 : 0.28);
    g.addColorStop(0, isSuper ? 'rgba(92,208,255,0.45)' : 'rgba(255,146,56,0.38)');
    g.addColorStop(1, 'rgba(255,146,56,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -0.02, isSuper ? 0.38 : 0.28, 0, TAU); ctx.fill();
    // 3 flickering charcoal-outlined flame tongues
    var tongues = isSuper ? [[-0.14, 0.09, 0.06], [0, 0.14, 0.085], [0.14, 0.09, 0.06]] : [[-0.11, 0.07, 0.05], [0, 0.11, 0.072], [0.11, 0.07, 0.05]];
    for (var i = 0; i < tongues.length; i++) {
      var tx = tongues[i][0], th = tongues[i][1] * (0.9 + 0.14 * Math.sin(t * (isSuper ? 18 : 11) + i * 2.1)), tw = tongues[i][2];
      var sw = Math.sin(t * 14 + i * 1.7) * 0.012;
      ctx.beginPath();
      ctx.moveTo(tx - tw, 0.03);
      ctx.quadraticCurveTo(tx - tw * 0.7, -th * 0.55, tx + sw, -th);
      ctx.quadraticCurveTo(tx + tw * 0.7, -th * 0.55, tx + tw, 0.03);
      ctx.closePath();
      ctx.fillStyle = isSuper ? '#45b8ff' : '#ff7b3b'; ctx.fill();
      ctx.lineWidth = 0.016; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      // inner hot core
      ctx.beginPath();
      ctx.moveTo(tx - tw * 0.45, 0.025);
      ctx.quadraticCurveTo(tx, -th * 0.52, tx + tw * 0.45, 0.025);
      ctx.closePath();
      ctx.fillStyle = isSuper ? '#fff7c2' : '#ffe066'; ctx.fill();
    }
    // sleek metal burner base bar
    roundRect(ctx, -0.22, 0.02, 0.44, 0.038, 0.018);
    ctx.fillStyle = '#474e59'; ctx.fill();
    ctx.lineWidth = 0.016; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }

  // Draw pulsing gravity compression arcs around the beaker when Gravity Press = crush.
  function drawGravityPress(ctx, cx, cy, H, t) {
    ctx.save();
    ctx.translate(cx, cy + H * 0.02);
    ctx.scale(H, H);
    for (var ring = 0; ring < 2; ring++) {
      var phase = (t * 0.85 + ring * 0.5) % 1;
      var rx = PL.lerp(0.56, 0.37, phase), al = Math.sin(phase * Math.PI) * 0.72;
      ctx.strokeStyle = PL.rgba('#6b63ff', al);
      ctx.lineWidth = 0.018 * (1.2 - phase * 0.4);
      ctx.lineCap = 'round';
      ctx.setLineDash([0.055, 0.045]);
      // Left & right inward squeeze brackets
      ctx.beginPath(); ctx.arc(0, 0, rx, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, rx, -Math.PI * 0.28, Math.PI * 0.28); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Draw crisp frosted ice crystals on the beaker rim & corners when temp = cryo.
  function drawCryoFrost(ctx, w, top, bot, t) {
    var crystals = [
      [-w + 0.04, top - 0.02, 0.06, -0.25], [w - 0.03, top - 0.025, 0.055, 0.2],
      [0.05, top - 0.01, 0.042, 0.05], [-w - 0.015, bot - 0.14, 0.048, -1.1], [w + 0.015, bot - 0.18, 0.045, 1.0]
    ];
    for (var i = 0; i < crystals.length; i++) {
      var c = crystals[i], s = c[2] * (0.95 + 0.05 * Math.sin(t * 2 + i));
      ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(c[3]);
      ctx.beginPath();
      ctx.moveTo(-s * 0.45, 0); ctx.lineTo(-s * 0.18, -s * 0.75); ctx.lineTo(0, -s * 0.4);
      ctx.lineTo(s * 0.2, -s * 0.95); ctx.lineTo(s * 0.48, 0); ctx.closePath();
      ctx.fillStyle = '#d9f4ff'; ctx.fill();
      ctx.lineWidth = 0.014; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.restore();
    }
  }

  B.draw = function (ctx, cx, cy, H, t, o) {
    o = o || {};
    var env = o.env || {};
    var temp = env.temp || 'ambient', press = env.pressure || 'normal', contained = !!o.contained;
    var upright = !this.pourMode && Math.abs(this.theta) < 0.28;

    // Gravity Press compression arcs behind/around beaker
    if (upright && press === 'crush') drawGravityPress(ctx, cx, cy, H, t);
    // Bunsen burner under beaker
    if (upright && (temp === 'flame' || temp === 'superheat')) drawBurner(ctx, cx, cy, H, t, temp === 'superheat');

    var w = this.wi / 2, lw = 0.027;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(this.theta); ctx.scale(H * (o.sx || 1), H * (o.sy || 1));
    // glass body (subtle cryo frost tint when chilled)
    ctx.save(); this.outlinePath(ctx); ctx.lineTo(this.spout[0], this.spout[1]); ctx.closePath();
    ctx.fillStyle = temp === 'cryo' ? 'rgba(195,232,255,0.68)' : 'rgba(226,238,248,0.55)'; ctx.fill(); ctx.restore();
    // rim back
    ctx.beginPath(); ctx.ellipse((this.spout[0] + w + 0.045) / 2, this.top - 0.045, (w + 0.045 - this.spout[0]) / 2, 0.032, 0, Math.PI, TAU);
    ctx.lineWidth = lw * 0.6; ctx.strokeStyle = PL.rgba(INK, 0.45); ctx.stroke();

    if (this.volume > 1e-5) {
      if (this.glow > 0.02) { ctx.save(); ctx.shadowColor = PL.rgba(this.base || '#fff', 0.8 * this.glow); ctx.shadowBlur = 40 * this.glow * (H / 400); this.liquidPath(ctx); ctx.fillStyle = this.base; ctx.fill(); ctx.restore(); }
      ctx.save();
      if (this.liquidPath(ctx)) {
        ctx.fillStyle = this.base || '#fff'; ctx.fill();
        ctx.clip();
        var base = PL.hexToRgb(this.base || '#ffffff');
        for (var L = 0; L < this.layers.length; L++) {
          var ly = this.layers[L], p = ly.pts;
          ctx.beginPath(); ctx.moveTo(p[0], p[1]);
          for (var i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
          ctx.closePath();
          ctx.fillStyle = PL.rgbToHex(PL.mix(ly.rgb, base, ly.mix));
          ctx.fill();
        }
        var aw = Math.abs(this.omega);
        if (aw > 0.6) {
          var cyv = (this.levelY() + this.bot) / 2, al = Math.min(0.45, aw / 18);
          ctx.strokeStyle = 'rgba(255,255,255,' + al + ')'; ctx.lineWidth = 0.012; ctx.lineCap = 'round';
          for (var k = 0; k < 3; k++) {
            ctx.beginPath();
            for (var s = 0; s <= 24; s++) { var f = s / 24, ang = this.spin * 0.8 + k * TAU / 3 + f * 3.2 * Math.sign(this.omega || 1), rr = 0.03 + f * 0.26; var px = Math.cos(ang) * rr, py = cyv + Math.sin(ang) * rr * 0.55; if (s) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
            ctx.stroke();
          }
        }
        // Zero-Point Containment Field shimmering hexagon inside beaker!
        if (contained) {
          var zcy = (this.levelY() + this.bot) / 2, zr = 0.17 + 0.015 * Math.sin(t * 5);
          ctx.save(); ctx.translate(0, zcy); ctx.rotate(t * 0.8);
          ctx.beginPath();
          for (var hx = 0; hx < 6; hx++) { var ha = hx * TAU / 6; ctx[hx ? 'lineTo' : 'moveTo'](Math.cos(ha) * zr, Math.sin(ha) * zr); }
          ctx.closePath();
          ctx.strokeStyle = 'rgba(110,247,255,0.88)'; ctx.lineWidth = 0.016; ctx.stroke();
          ctx.fillStyle = 'rgba(217,184,255,0.22)'; ctx.fill();
          ctx.restore();
        }
        for (i = 0; i < this.sparkles.length; i++) {
          var sp = this.sparkles[i], tw = 0.5 + 0.5 * Math.sin(t * 3 * sp.s + sp.p), sz = 0.012 * (0.5 + tw);
          ctx.fillStyle = tw > 0.6 ? '#ffffff' : '#fff1b0';
          ctx.beginPath(); ctx.moveTo(sp.x, sp.y - sz); ctx.quadraticCurveTo(sp.x, sp.y, sp.x + sz, sp.y); ctx.quadraticCurveTo(sp.x, sp.y, sp.x, sp.y + sz); ctx.quadraticCurveTo(sp.x, sp.y, sp.x - sz, sp.y); ctx.quadraticCurveTo(sp.x, sp.y, sp.x, sp.y - sz); ctx.fill();
        }
        ctx.lineWidth = 0.0065; ctx.strokeStyle = INK;
        for (i = 0; i < this.bubbles.length; i++) { var b = this.bubbles[i]; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill(); ctx.globalAlpha = 0.8; ctx.stroke(); ctx.globalAlpha = 1; }
      }
      ctx.restore();
      if (!this.pourMode && Math.abs(this.theta) <= 0.35) {
        var yl = this.levelY(), wl = this.wallHalf(yl) - 0.004;
        ctx.beginPath();
        for (i = 0; i < this.N; i++) { var x = this.colX(i, wl), y = this.surfY(x) + this.h[i]; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        ctx.lineWidth = 0.008; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
      }
    }
    // highlight + ticks
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    roundRect(ctx, -w + 0.045, this.top + 0.1, 0.034, (this.bot - this.top) * 0.5, 0.017); ctx.fill();
    roundRect(ctx, -w + 0.045, this.top + 0.1 + (this.bot - this.top) * 0.56, 0.034, 0.05, 0.017); ctx.fill();
    ctx.strokeStyle = PL.rgba(INK, 0.28); ctx.lineWidth = 0.009; ctx.lineCap = 'round';
    for (i = 0; i < 4; i++) { var ty = this.bot - 0.14 - i * 0.14; ctx.beginPath(); ctx.moveTo(w - 0.03, ty); ctx.lineTo(w - (i % 2 ? 0.07 : 0.1), ty); ctx.stroke(); }
    // outline + rim front
    this.outlinePath(ctx);
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse((this.spout[0] + w + 0.045) / 2, this.top - 0.045, (w + 0.045 - this.spout[0]) / 2, 0.032, 0, 0, Math.PI);
    ctx.lineWidth = lw * 0.85; ctx.stroke();
    if (temp === 'cryo') drawCryoFrost(ctx, w, this.top, this.bot, t);
    ctx.restore();

    // splash droplets
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(this.theta); ctx.scale(H, H);
    for (i = 0; i < this.drops.length; i++) { var d = this.drops[i]; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, TAU); ctx.fillStyle = d.c; ctx.fill(); ctx.lineWidth = 0.006; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.restore();
  };

  B.toWorld = function (lx, ly, cx, cy, H) {
    var c = Math.cos(this.theta), s = Math.sin(this.theta);
    return [cx + (lx * c - ly * s) * H, cy + (lx * s + ly * c) * H];
  };
  B.toLocal = function (wx, wy, cx, cy, H) {
    var dx = (wx - cx) / H, dy = (wy - cy) / H, c = Math.cos(-this.theta), s = Math.sin(-this.theta);
    return [dx * c - dy * s, dx * s + dy * c];
  };

  function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  PL.Beaker = Beaker; PL.roundRect = roundRect;
})(typeof window !== 'undefined' ? window : globalThis);
