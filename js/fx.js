/* Planet Lab v5: physical lab dispensers (mini beaker, glass dropper, lab scoop),
   bespoke rare unlock animations for all 14 Secret & 10 Mythic recipes (real Foley audio only),
   and World-First / Mythic / Secret / Original-Recipe celebration FX. */
(function (root) {
  'use strict';
  var PL = root.PL, E = PL.E, INK = PL.INK, TAU = PL.TAU;
  var clamp = PL.clamp, lerp = PL.lerp, seg = PL.seg;

  function sparklePath(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.closePath();
  }

  // =========================================================================
  // 1. LAB DISPENSERS: mini beaker pour, glass eye-dropper, brass/steel scoop
  // =========================================================================
  function drawMiniBeaker(ctx, x, y, h, th, flipX, col, fill, glow) {
    var w = 0.34, top = -0.38, bot = 0.42, rc = 0.11, lw = 0.048;
    var spoutX = -w - 0.085, spoutY = top - 0.045;
    ctx.save();
    ctx.translate(x, y); ctx.scale(flipX, 1); ctx.rotate(th); ctx.scale(h, h);
    function path() {
      ctx.beginPath();
      ctx.moveTo(spoutX, spoutY);
      ctx.quadraticCurveTo(-w - 0.01, top - 0.03, -w, top + 0.04);
      ctx.lineTo(-w, bot - rc);
      ctx.arcTo(-w, bot, -w + rc, bot, rc);
      ctx.lineTo(w - rc, bot);
      ctx.arcTo(w, bot, w, bot - rc, rc);
      ctx.lineTo(w, top + 0.04);
      ctx.quadraticCurveTo(w + 0.005, top - 0.025, w + 0.045, top - 0.04);
    }
    ctx.save(); path(); ctx.lineTo(spoutX, spoutY); ctx.closePath();
    ctx.fillStyle = 'rgba(226,238,248,0.68)'; ctx.fill();
    if (fill > 0.01) {
      ctx.clip(); ctx.save(); ctx.rotate(-th);
      var ly = lerp(bot, top + 0.08, fill);
      ctx.fillStyle = col; ctx.fillRect(-1.2, ly, 2.4, 2.4);
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-1.2, ly, 2.4, 0.028);
      ctx.restore();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    PL.roundRect(ctx, -w + 0.06, top + 0.12, 0.055, (bot - top) * 0.46, 0.027); ctx.fill();
    if (glow) {
      ctx.save();
      var mg = ctx.createRadialGradient(0, 0.08, 0.06, 0, 0.08, 0.68);
      mg.addColorStop(0, PL.rgba(col, 0.36)); mg.addColorStop(1, PL.rgba(col, 0));
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(0, 0.08, 0.68, 0, TAU); ctx.fill();
      ctx.restore();
    }
    path();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse((spoutX + w + 0.045) / 2, top - 0.045, (w + 0.045 - spoutX) / 2, 0.042, 0, 0, TAU);
    ctx.lineWidth = lw * 0.78; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }

  function miniBeakerSpoutWorld(x, y, h, th, flipX) {
    var lx = -0.34 - 0.085, ly = -0.38 - 0.045, c = Math.cos(th), s = Math.sin(th);
    return [x + (lx * c - ly * s) * h * flipX, y + (lx * s + ly * c) * h];
  }

  function drawDropper(ctx, x, y, scale, ang, col, fill, squeeze, glow) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(scale, scale);
    var lw = 3.2;
    if (glow) {
      var gg = ctx.createRadialGradient(0, 14, 4, 0, 14, 34);
      gg.addColorStop(0, PL.rgba(col, 0.35)); gg.addColorStop(1, PL.rgba(col, 0));
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 14, 34, 0, TAU); ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(-10, -8); ctx.lineTo(-9, 26); ctx.quadraticCurveTo(-8.5, 36, -3.5, 48);
    ctx.lineTo(-2.5, 54); ctx.lineTo(2.5, 54); ctx.lineTo(3.5, 48);
    ctx.quadraticCurveTo(8.5, 36, 9, 26); ctx.lineTo(10, -8); ctx.closePath();
    ctx.fillStyle = 'rgba(232,243,252,0.85)'; ctx.fill();
    if (fill > 0.02) {
      ctx.save(); ctx.clip();
      var ly = lerp(52, 2, clamp(fill, 0, 1));
      ctx.fillStyle = col; ctx.fillRect(-14, ly, 28, 60);
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-14, ly, 28, 3);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; PL.roundRect(ctx, -6, 0, 3.2, 26, 1.6); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -8); ctx.lineTo(-9, 26); ctx.quadraticCurveTo(-8.5, 36, -3.5, 48);
    ctx.lineTo(-2.5, 54); ctx.lineTo(2.5, 54); ctx.lineTo(3.5, 48);
    ctx.quadraticCurveTo(8.5, 36, 9, 26); ctx.lineTo(10, -8); ctx.closePath();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    PL.roundRect(ctx, -14, -15, 28, 9, 4.5);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    var sx = 1 - squeeze * 0.28, sy = 1 + squeeze * 0.14;
    ctx.save(); ctx.translate(0, -15); ctx.scale(sx, sy);
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.bezierCurveTo(-18, -10, -17, -36, 0, -39); ctx.bezierCurveTo(17, -36, 18, -10, 10, 0); ctx.closePath();
    ctx.fillStyle = '#363b45'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(-5.5, -21, 3.5, 9, 0.25, 0, TAU); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore(); ctx.restore();
  }

  function dropperTipWorld(x, y, scale, ang) {
    var ly = 54 * scale;
    return [x - ly * Math.sin(ang), y + ly * Math.cos(ang)];
  }

  function drawScoop(ctx, x, y, scale, th, flipX, col, kind, heap) {
    ctx.save(); ctx.translate(x, y); ctx.scale(flipX, 1); ctx.rotate(th); ctx.scale(scale, scale);
    var lw = 3.2;
    if (heap > 0.04) {
      ctx.save(); ctx.translate(-22, -4); ctx.scale(heap, heap);
      if (kind === 'ice') {
        [[-9, -11, 13, 0.15], [3, -13, 12, -0.22], [-2, -20, 11, 0.08]].forEach(function (c) {
          ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(c[3]);
          PL.roundRect(ctx, -c[2] / 2, -c[2] / 2, c[2], c[2], 3);
          ctx.fillStyle = col; ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(-c[2] * 0.25, -c[2] * 0.35, c[2] * 0.35, c[2] * 0.22);
          ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        });
      } else if (kind === 'gem') {
        [[-8, -10, 9, -0.3], [6, -9, 8, 0.25], [0, -17, 9, 0.05]].forEach(function (g2) {
          ctx.save(); ctx.translate(g2[0], g2[1]); ctx.rotate(g2[3]);
          ctx.beginPath(); ctx.moveTo(0, -g2[2]); ctx.lineTo(g2[2] * 0.85, 0); ctx.lineTo(0, g2[2] * 0.7); ctx.lineTo(-g2[2] * 0.85, 0); ctx.closePath();
          ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(0, -g2[2]); ctx.lineTo(g2[2] * 0.35, -g2[2] * 0.1); ctx.lineTo(-g2[2] * 0.4, -g2[2] * 0.1); ctx.closePath(); ctx.fill();
          ctx.restore();
        });
      } else {
        ctx.beginPath(); ctx.moveTo(-18, 2); ctx.quadraticCurveTo(0, -28, 18, 2); ctx.closePath();
        ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(-5, -10, 3, 0, TAU); ctx.arc(4, -6, 2.2, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(44, -6); ctx.arcTo(52, -6, 52, 2, 6); ctx.lineTo(52, 2); ctx.arcTo(52, 8, 44, 8, 6); ctx.lineTo(0, 6); ctx.closePath();
    ctx.fillStyle = '#d9a066'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-42, -5); ctx.quadraticCurveTo(-40, 16, -20, 16); ctx.quadraticCurveTo(0, 16, 4, -2); ctx.closePath();
    ctx.fillStyle = '#d7dde6'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-26, 5, 8, 3, 0.2, 0, TAU); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  }

  function scoopBowlWorld(x, y, scale, th, flipX) {
    var lx = -28 * scale, ly = -4 * scale, c = Math.cos(th), s = Math.sin(th);
    return [x + (lx * c - ly * s) * flipX, y + (lx * s + ly * c)];
  }

  function drawPiece(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    var r = p.r;
    if (p.kind === 'drop') {
      ctx.beginPath(); ctx.moveTo(0, -r * 1.45); ctx.bezierCurveTo(r * 0.9, -r * 0.3, r, r * 0.7, 0, r); ctx.bezierCurveTo(-r, r * 0.7, -r * 0.9, -r * 0.3, 0, -r * 1.45); ctx.closePath();
      ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(-r * 0.28, r * 0.1, r * 0.22, r * 0.34, -0.2, 0, TAU); ctx.fill();
    } else if (p.kind === 'ice') {
      PL.roundRect(ctx, -r, -r, r * 2, r * 2, 3.5); ctx.fillStyle = p.c; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(-r * 0.5, -r * 0.6, r * 0.7, r * 0.35);
      ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
    } else if (p.kind === 'gem') {
      ctx.beginPath(); ctx.moveTo(0, -r * 1.2); ctx.lineTo(r * 0.9, 0); ctx.lineTo(0, r * 1.2); ctx.lineTo(-r * 0.9, 0); ctx.closePath();
      ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    } else if (p.kind === 'dust') {
      if (p.star) { sparklePath(ctx, 0, 0, r * 1.45); ctx.fillStyle = '#fff5c2'; ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.stroke(); }
    } else {
      ctx.beginPath(); ctx.moveTo(-r, -r * 0.2); ctx.quadraticCurveTo(-r * 0.8, -r, 0.2 * r, -r * 0.9); ctx.quadraticCurveTo(r, -r * 0.6, r * 0.9, r * 0.3);
      ctx.quadraticCurveTo(r * 0.4, r, -r * 0.5, r * 0.85); ctx.quadraticCurveTo(-r, r * 0.5, -r, -r * 0.2); ctx.closePath();
      ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 2. RARE SECRET & MYTHIC UNLOCK ANIMATIONS (24 total!)
  // =========================================================================
  var MYTHIC_ANIMS = { ouroboros: 1, chrono: 1, abyss: 1, singularity: 1, web: 1, eden: 1, bose: 1, grb: 1, multiverse: 1, bigbang: 1, tardis: 1 };

  function RareFX() { this.active = null; }
  RareFX.prototype.start = function (kind, x, y, R, W, H, T, sfx, burst, ring) {
    var stars = [];
    for (var i = 0; i < 24; i++) {
      var a = (i / 24) * TAU + Math.random() * 0.35;
      var dist = R * (1.45 + Math.random() * 2.2);
      stars.push({ x: x + Math.cos(a) * dist, y: y + Math.sin(a) * dist * 0.72, p: Math.random() * TAU, sz: 6 + Math.random() * 8 });
    }
    var dur = MYTHIC_ANIMS[kind] ? 3.1 : 2.55;
    this.active = { kind: kind, mythic: !!MYTHIC_ANIMS[kind], x: x, y: y, R: R, W: W, H: H, t0: T, dur: dur, flags: {}, stars: stars, sfx: sfx, burst: burst, ring: ring };
  };
  RareFX.prototype.clear = function () { this.active = null; };
  RareFX.prototype.update = function (T, posX, posY, R) {
    var A = this.active; if (!A) return null;
    A.x = posX; A.y = posY; A.R = R;
    var m = T - A.t0;
    if (m > A.dur + 1.2) { this.active = null; return null; }
    var out = { shake: 0, flash: 0 };
    function once(k, fn) { if (!A.flags[k]) { A.flags[k] = 1; fn(); } }
    var k = A.kind;

    if (k === 'deathstar' || k === 'borg') {
      if (m > 0.1) once('ds1', function () { A.sfx.play('clink', { vol: 0.65, rate: 0.85 }); A.ring(A.x, A.y, A.R * 1.0, A.R * 2.2, 0.6, 6); });
      if (m > 0.65) once('ds2', function () {
        A.sfx.play('boom', { vol: 0.82, rate: 1.05 }); A.sfx.play('chime', { vol: 0.55, rate: 1.2, delay: 0.14 });
        out.shake = 0.85; out.flash = 0.7;
        A.ring(A.x, A.y, A.R * 0.8, Math.max(A.W, A.H) * 0.55, 0.95, 9);
        A.burst(A.x, A.y, ['#6bff5e', '#b8ff9e', '#ffffff', '#6ef7ff'], 52, { speed: 840, size: 8, life: 1.5, star: true, g: 90 });
      });
    } else if (k === 'tardis') {
      if (m > 0.08) once('td1', function () { A.sfx.play('whoosh', { vol: 0.65, rate: 0.72 }); });
      if (m > 0.68) once('td2', function () { A.sfx.play('whoosh', { vol: 0.65, rate: 0.96 }); A.sfx.play('chime', { vol: 0.52, rate: 1.05, delay: 0.1 }); A.ring(A.x, A.y, A.R * 0.9, A.R * 3.0, 0.9, 8); });
      if (m > 1.32) once('td3', function () {
        A.sfx.play('chime', { vol: 0.62, rate: 1.32 }); out.flash = 0.72;
        A.burst(A.x, A.y, ['#3585e8', '#6ef7ff', '#ffffff', '#ffd85c'], 62, { speed: 780, size: 9, life: 1.7, star: true, g: 70 });
      });
    } else if (k === 'dyson' || k === 'ringworld') {
      if (m > 0.3) once('r1', function () { A.sfx.play('clink', { vol: 0.65, rate: 0.85 }); A.ring(A.x, A.y, A.R * 1.1, A.R * 2.1, 0.55, 6); A.burst(A.x, A.y, ['#ffd55c', '#6ef2e8', '#ffffff'], 18, { speed: 520, size: 7, life: 0.9, star: true, g: 240 }); });
      if (m > 0.72) once('r2', function () { A.sfx.play('clink', { vol: 0.7, rate: 1.05 }); A.ring(A.x, A.y, A.R * 1.15, A.R * 2.4, 0.6, 6); A.burst(A.x, A.y, ['#d6a650', '#67c275', '#fff2b0'], 20, { speed: 580, size: 7, life: 1.0, star: true, g: 200 }); });
      if (m > 1.14) once('r3', function () { A.sfx.play('clink', { vol: 0.75, rate: 1.28 }); A.sfx.play('chime', { vol: 0.55, delay: 0.08 }); out.flash = 0.45; A.ring(A.x, A.y, A.R * 1.2, A.R * 2.9, 0.85, 8); A.burst(A.x, A.y, ['#ffd55c', '#6ef2e8', '#ffffff', '#67c275'], 34, { speed: 700, size: 8, life: 1.3, star: true, g: 160 }); });
    } else if (k === 'quasar' || k === 'grb') {
      if (m > 0.05) once('in', function () { A.sfx.play('whoosh', { vol: 0.55, rate: 0.65 }); });
      if (m > 0.7) once('jet', function () {
        A.sfx.play('boom', { vol: 0.8, rate: 1.05 }); A.sfx.play('whoosh', { vol: 0.6, rate: 1.35, delay: 0.06 }); A.sfx.play('chime', { vol: 0.55, delay: 0.16 });
        if (k === 'grb') { A.sfx.play('firecracker', { vol: 0.35, delay: 0.1 }); A.sfx.play('chime', { vol: 0.5, rate: 1.35, delay: 0.35 }); }
        out.shake = k === 'grb' ? 1.0 : 0.85; out.flash = k === 'grb' ? 0.9 : 0.7;
        A.ring(A.x, A.y, A.R * 0.9, Math.max(A.W, A.H) * 0.6, 0.95, 9);
        A.burst(A.x, A.y, k === 'grb' ? ['#6ef7ff', '#ffd85c', '#ff6bc9', '#8ef05a', '#ffffff'] : ['#b57bff', '#7de2ff', '#fff2b8', '#ff63c3', '#ffffff'], k === 'grb' ? 68 : 46, { speed: 920, size: 8, life: 1.6, star: true, g: 100 });
      });
    } else if (k === 'earth' || k === 'ark' || k === 'eden') {
      if (m > 0.25) once('e1', function () { A.sfx.play('chime', { vol: 0.48, rate: 0.92 }); A.ring(A.x, A.y, A.R * 1.0, A.R * 2.4, 0.85, 5); });
      if (m > 0.8) once('e2', function () { A.sfx.play('whoosh', { vol: 0.38, rate: 1.25 }); A.sfx.play('chime', { vol: 0.52, rate: 1.15, delay: 0.12 }); A.burst(A.x, A.y, ['#5ef2b3', '#68d4f7', '#ffd86b', '#ffffff', '#ff9ad0'], k === 'eden' ? 54 : 36, { speed: 650, size: 8, life: 1.5, star: true, g: 200 }); });
      if (k === 'eden' && m > 1.45) once('e3', function () { A.sfx.play('chime', { vol: 0.58, rate: 1.38 }); out.flash = 0.45; A.ring(A.x, A.y, A.R * 1.1, A.R * 3.2, 1.0, 7); });
    } else if (k === 'supernova' || k === 'kilonova' || k === 'shatter') {
      if (m > 0.05) once('s0', function () { A.sfx.play('whoosh', { vol: 0.5, rate: 0.72 }); });
      if (m > 0.56) once('s1', function () {
        A.sfx.play('boom', { vol: 0.82, rate: 1.0 }); A.sfx.play('firecracker', { vol: 0.34, delay: 0.08 });
        A.sfx.play('chime', { vol: 0.5, rate: 1.0, delay: 0.18 }); A.sfx.play('chime', { vol: 0.48, rate: 1.25, delay: 0.34 });
        out.shake = 0.95; out.flash = 0.85;
        A.ring(A.x, A.y, A.R * 0.8, Math.max(A.W, A.H) * 0.65, 1.15, 10);
        var cols = k === 'kilonova' ? ['#ffd54a', '#ff6bc9', '#fff5cc', '#9d7bff', '#ffffff'] : k === 'shatter' ? ['#ff9b3d', '#ffe066', '#8ef05a', '#5a5054'] : ['#ff7fb0', '#7de2ff', '#ffd966', '#b88aff', '#ffffff'];
        A.burst(A.x, A.y, cols, 64, { speed: 900, size: 9, life: 1.7, star: true, g: 90 });
      });
    } else if (k === 'crystal' || k === 'bose' || k === 'chrono') {
      if (m > 0.18) once('cr1', function () { A.sfx.play('ice', { vol: 0.65, rate: 0.95 }); A.sfx.play('clink', { vol: 0.55, rate: 1.3, delay: 0.12 }); A.ring(A.x, A.y, A.R * 1.0, A.R * 2.5, 0.75, 6); });
      if (m > 0.75) once('cr2', function () { A.sfx.play('chime', { vol: 0.52, rate: 1.15 }); A.sfx.play('ice', { vol: 0.5, rate: 1.25, delay: 0.1 }); A.burst(A.x, A.y, ['#7cf5ff', '#f0c4ff', '#ffd85c', '#ffffff'], 42, { speed: 680, size: 8, life: 1.5, star: true, g: 120 }); });
      if ((k === 'chrono' || k === 'bose') && m > 1.35) once('cr3', function () { A.sfx.play('chime', { vol: 0.58, rate: 1.42 }); out.flash = 0.5; A.ring(A.x, A.y, A.R * 0.9, Math.max(A.W, A.H) * 0.55, 1.0, 8); });
    } else if (k === 'ouroboros' || k === 'abyss' || k === 'singularity') {
      if (m > 0.1) once('m1', function () { A.sfx.play('whoosh', { vol: 0.6, rate: 0.6 }); });
      if (m > 0.75) once('m2', function () {
        A.sfx.play('boom', { vol: 0.78, rate: 0.88 }); A.sfx.play('clink', { vol: 0.65, rate: 1.15, delay: 0.1 });
        out.shake = 0.9; out.flash = 0.72;
        A.ring(A.x, A.y, A.R * 0.8, Math.max(A.W, A.H) * 0.58, 1.0, 9);
        A.burst(A.x, A.y, k === 'singularity' ? ['#ff3fb4', '#6ef7ff', '#d9b8ff', '#ffffff'] : ['#ff8c42', '#b875ff', '#ffd86b', '#6ef7ff'], 58, { speed: 820, size: 9, life: 1.6, star: true, g: 80 });
      });
      if (m > 1.5) once('m3', function () { A.sfx.play('chime', { vol: 0.55, rate: 1.05 }); A.sfx.play('chime', { vol: 0.55, rate: 1.32, delay: 0.18 }); });
    } else if (k === 'bigbang') {
      if (m > 0.05) once('bb0', function () { A.sfx.play('whoosh', { vol: 0.65, rate: 0.55 }); });
      if (m > 0.65) once('bb1', function () {
        A.sfx.play('boom', { vol: 0.92, rate: 0.95 }); A.sfx.play('firecracker', { vol: 0.42, delay: 0.08 });
        A.sfx.play('chime', { vol: 0.55, rate: 0.92, delay: 0.18 }); A.sfx.play('chime', { vol: 0.55, rate: 1.16, delay: 0.36 }); A.sfx.play('chime', { vol: 0.6, rate: 1.44, delay: 0.54 });
        out.shake = 1.0; out.flash = 1.0;
        A.ring(A.x, A.y, A.R * 0.5, Math.max(A.W, A.H) * 0.75, 1.35, 12);
        A.ring(A.x, A.y, A.R * 0.8, Math.max(A.W, A.H) * 0.52, 0.95, 8);
        A.burst(A.x, A.y, ['#ffffff', '#fff0a6', '#ff8ac4', '#70d6ff', '#b88aff', '#7be3a0'], 86, { speed: 980, size: 10, life: 2.0, star: true, g: 60 });
      });
    } else {
      // cosmos, web, multiverse, binary, whitehole, storm, pillars
      if (m > 0.2) once('c1', function () { A.sfx.play('whoosh', { vol: 0.45, rate: 0.85 }); });
      if (m > 0.58) once('c2', function () { A.sfx.play('chime', { vol: 0.5, rate: 0.92 }); A.ring(A.x, A.y, A.R * 1.0, A.R * 2.8, 0.9, 7); });
      if (m > 1.1) once('c3', function () {
        A.sfx.play('chime', { vol: 0.56, rate: 1.22 });
        if (A.mythic) A.sfx.play('chime', { vol: 0.58, rate: 1.48, delay: 0.18 });
        out.flash = A.mythic ? 0.62 : 0.45;
        A.burst(A.x, A.y, ['#fff1b8', '#a98bf0', '#70d6ff', '#ff9ad0', '#7be3a0'], A.mythic ? 60 : 44, { speed: 740, size: 8, life: 1.65, star: true, g: 90 });
      });
    }
    return out;
  };

  RareFX.prototype.drawBehind = function (ctx, T, W, H) {
    var A = this.active; if (!A) return;
    var m = T - A.t0; if (m < 0 || m > A.dur + 1.0) return;
    var fadeOut = 1 - seg(m, A.dur - 0.55, A.dur + 0.55);
    var k = A.kind;
    ctx.save();

    // Dark velvet cosmos curtain for deep-space & mythic spectacles
    if (k === 'quasar' || k === 'cosmos' || k === 'pillars' || k === 'ouroboros' || k === 'abyss' || k === 'web' || k === 'multiverse' || k === 'grb' || k === 'singularity' || k === 'bigbang' || k === 'deathstar' || k === 'borg' || k === 'tardis') {
      var bgA = E.out(seg(m, 0, 0.35)) * (1 - seg(m, A.dur - 0.65, A.dur + 0.15)) * (A.mythic ? 0.88 : 0.82);
      if (bgA > 0.01) {
        ctx.fillStyle = k === 'singularity' ? 'rgba(22,8,34,' + bgA.toFixed(3) + ')'
          : (k === 'deathstar' || k === 'borg') ? 'rgba(10,24,18,' + bgA.toFixed(3) + ')'
          : k === 'tardis' ? 'rgba(10,22,52,' + bgA.toFixed(3) + ')'
          : 'rgba(13,16,38,' + bgA.toFixed(3) + ')';
        ctx.fillRect(0, 0, W, H);
      }
    }

    if (k === 'deathstar' || k === 'borg') {
      var ga = E.out(seg(m, 0.1, 0.4)) * fadeOut;
      if (ga > 0.01) {
        ctx.save(); ctx.globalAlpha = ga;
        if (k === 'deathstar' && m > 0.6) {
          var lp = E.out(seg(m, 0.6, 0.95));
          ctx.strokeStyle = 'rgba(107,255,94,0.85)'; ctx.lineWidth = A.R * 0.32 * (1 - lp * 0.3); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A.x + W * lp, A.y - H * 0.45 * lp); ctx.stroke();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = A.R * 0.1; ctx.stroke();
        } else {
          // Isometric emerald Borg scan rings
          for (var bi = 0; bi < 4; bi++) {
            var bp = ((m * 0.65 + bi * 0.25) % 1), br = lerp(A.R * 0.7, A.R * 3.1, bp);
            ctx.strokeStyle = 'rgba(94,255,104,' + (0.65 * (1 - bp)).toFixed(3) + ')'; ctx.lineWidth = 3;
            ctx.strokeRect(A.x - br, A.y - br, br * 2, br * 2);
          }
        }
        ctx.restore();
      }
    } else if (k === 'tardis') {
      var ta = E.out(seg(m, 0.05, 0.35)) * fadeOut;
      if (ta > 0.01) {
        ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(T * 1.4); ctx.globalAlpha = ta * 0.85;
        for (var ti = 0; ti < 6; ti++) {
          ctx.rotate(TAU / 6);
          ctx.beginPath(); ctx.arc(0, 0, A.R * (1.2 + ti * 0.36), 0, Math.PI * 1.25);
          ctx.lineWidth = 10 - ti; ctx.strokeStyle = ti % 2 ? '#6ef7ff' : '#3585e8'; ctx.lineCap = 'round'; ctx.stroke();
        }
        ctx.restore();
      }
    } else if (k === 'quasar' || k === 'grb') {
      if (m < 0.75) {
        var ip = seg(m, 0.05, 0.72);
        ctx.strokeStyle = 'rgba(255,242,184,' + (0.75 * (1 - ip)).toFixed(3) + ')'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        for (var i = 0; i < 16; i++) {
          var a = i / 16 * TAU + m * 1.5, r1 = A.R * lerp(3.4, 1.05, ip), r2 = r1 + 40 * (1 - ip);
          ctx.beginPath(); ctx.moveTo(A.x + Math.cos(a) * r1, A.y + Math.sin(a) * r1); ctx.lineTo(A.x + Math.cos(a) * r2, A.y + Math.sin(a) * r2); ctx.stroke();
        }
      } else {
        var jp = E.out(seg(m, 0.7, 1.05)), ja = 1 - seg(m, A.dur - 0.8, A.dur);
        if (ja > 0.01) {
          var jw = A.R * (0.48 + 0.36 * (1 - jp)) * ja;
          ctx.save(); ctx.globalAlpha = ja;
          var jg = ctx.createLinearGradient(A.x - jw * 2, 0, A.x + jw * 2, 0);
          jg.addColorStop(0, 'rgba(181,123,255,0)'); jg.addColorStop(0.32, k === 'grb' ? 'rgba(110,247,255,0.85)' : 'rgba(125,226,255,0.75)');
          jg.addColorStop(0.5, '#ffffff'); jg.addColorStop(0.68, k === 'grb' ? 'rgba(255,216,92,0.8)' : 'rgba(125,226,255,0.75)'); jg.addColorStop(1, 'rgba(181,123,255,0)');
          ctx.fillStyle = jg; var span = H * jp; ctx.fillRect(A.x - jw * 2, A.y - span, jw * 4, span * 2);
          ctx.restore();
        }
      }
    } else if (k === 'cosmos' || k === 'web' || k === 'multiverse' || k === 'pillars' || k === 'abyss') {
      var cProg = seg(m, 0.25, 1.75), cAlpha = E.out(seg(m, 0.2, 0.55)) * fadeOut;
      if (cAlpha > 0.01) {
        ctx.save(); ctx.globalAlpha = cAlpha;
        var st = A.stars, links = Math.floor(cProg * st.length);
        ctx.strokeStyle = k === 'abyss' ? 'rgba(255,112,198,0.55)' : 'rgba(255,241,184,0.65)'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (var kk = 0; kk < links; kk++) { var s1 = st[kk], s2 = st[(kk + 1) % st.length]; ctx.moveTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y); }
        ctx.stroke();
        for (var j = 0; j < Math.min(st.length, links + 2); j++) {
          var s0 = st[j], tw = 0.65 + 0.35 * Math.sin(T * 4 + s0.p);
          ctx.fillStyle = k === 'abyss' ? '#ffd86b' : '#fff5c8'; sparklePath(ctx, s0.x, s0.y, s0.sz * tw); ctx.fill();
        }
        ctx.restore();
      }
    } else if (k === 'supernova' || k === 'kilonova' || k === 'shatter' || k === 'bigbang' || k === 'ouroboros') {
      if (m > 0.52) {
        var sp = seg(m, 0.52, A.dur), cols = k === 'bigbang' ? ['#fff0a6', '#ff8ac4', '#70d6ff', '#b88aff', '#7be3a0'] : k === 'ouroboros' ? ['#ff8c42', '#b875ff', '#ffe078', '#6ef7ff'] : ['#ff7fb0', '#7de2ff', '#ffd966', '#b88aff'];
        for (var c = 0; c < cols.length; c++) {
          var cp = clamp(sp * 1.25 - c * 0.1, 0, 1);
          if (cp <= 0 || cp >= 1) continue;
          ctx.beginPath(); ctx.arc(A.x, A.y, lerp(A.R * 0.5, Math.max(W, H) * 0.68, E.out(cp)), 0, TAU);
          ctx.lineWidth = (20 - c * 3) * (1 - cp) + 2; ctx.strokeStyle = PL.rgba(cols[c], 0.78 * (1 - cp)); ctx.stroke();
        }
      }
    } else {
      // Sunburst / prismatic rays for dyson, ringworld, earth, ark, eden, chrono, bose, crystal, binary, whitehole, storm, singularity
      var da = E.out(seg(m, 0, 0.35)) * fadeOut;
      if (da > 0.01) {
        ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(T * 0.24); ctx.globalAlpha = da * (A.mythic ? 0.38 : 0.28);
        var rayCols = k === 'chrono' || k === 'bose' ? ['#7cf5ff', '#f0c4ff', '#ffd85c'] : k === 'eden' || k === 'ark' ? ['#5ef2b3', '#ffd86b', '#7dd3fc'] : k === 'singularity' ? ['#ff3fb4', '#6ef7ff', '#d9b8ff'] : ['#ffd55c', '#6ef2e8', '#c9a7ff'];
        for (var r2 = 0; r2 < 12; r2++) {
          ctx.rotate(TAU / 12);
          ctx.fillStyle = rayCols[r2 % rayCols.length];
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-A.R * 0.15, -A.R * 3.3); ctx.lineTo(A.R * 0.15, -A.R * 3.3); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
    }
    ctx.restore();
  };

  RareFX.prototype.drawFront = function (ctx, T) {
    var A = this.active; if (!A) return;
    var m = T - A.t0; if (m < 0 || m > A.dur) return;
    if (A.kind === 'dyson' || A.kind === 'chrono' || A.kind === 'singularity' || A.kind === 'ringworld') {
      var timings = [[0.0, 0.34, 0.38, '#d6a650'], [0.36, 0.74, -0.52, '#6ef7ff'], [0.76, 1.14, 1.18, '#f0c4ff']];
      timings.forEach(function (tm) {
        if (m < tm[0] || m > tm[1] + 0.14) return;
        var k = E.out(seg(m, tm[0], tm[1])), al = 1 - seg(m, tm[1] - 0.04, tm[1] + 0.14);
        var rad = lerp(A.R * 3.2, A.R * 1.45, k);
        ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(tm[2]); ctx.globalAlpha = al;
        ctx.beginPath(); ctx.ellipse(0, 0, rad, rad * 0.36, 0, 0, TAU);
        ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
        ctx.lineWidth = 4; ctx.strokeStyle = tm[3]; ctx.stroke();
        ctx.restore();
      });
    }
  };

  // =========================================================================
  // 3. CELEBRATION FX (Mythic / World-First / Secret / Original Recipe)
  // =========================================================================
  function Celebration() { this.cur = null; }
  Celebration.prototype.start = function (info, T) {
    if (!info || !info.kind) { this.cur = null; return; }
    this.cur = Object.assign({ t0: T }, info);
  };
  Celebration.prototype.clear = function () { this.cur = null; };
  Celebration.prototype.drawBehind = function (ctx, T, x, y, R) {
    var C = this.cur; if (!C) return;
    var m = T - C.t0, k = E.out(seg(m, 0, 0.7));
    ctx.save();
    if (C.kind === 'mythic' || C.kind === 'mythic_world_first') {
      // Prismatic rainbow-gold spotlight beam + double counter-rotating orbital star crowns!
      var beamG = ctx.createLinearGradient(x, 0, x, y + R * 2.0);
      beamG.addColorStop(0, 'rgba(255, 198, 240, ' + (0.34 * k).toFixed(3) + ')');
      beamG.addColorStop(0.45, 'rgba(132, 232, 255, ' + (0.22 * k).toFixed(3) + ')');
      beamG.addColorStop(0.8, 'rgba(255, 224, 114, ' + (0.14 * k).toFixed(3) + ')');
      beamG.addColorStop(1, 'rgba(255, 224, 114, 0)');
      ctx.fillStyle = beamG;
      ctx.beginPath(); ctx.moveTo(x - R * 0.65, 0); ctx.lineTo(x + R * 0.65, 0); ctx.lineTo(x + R * 2.4, y + R * 2.0); ctx.lineTo(x - R * 2.4, y + R * 2.0); ctx.closePath(); ctx.fill();

      ctx.save(); ctx.translate(x, y); ctx.rotate(T * 0.22); ctx.globalAlpha = 0.28 * k;
      var pCols = ['#ff8ac4', '#ffd85c', '#6ef7ff', '#b88aff', '#7be3a0'];
      for (var i = 0; i < 15; i++) {
        ctx.rotate(TAU / 15);
        ctx.fillStyle = pCols[i % pCols.length];
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.13, -R * 2.75 * k); ctx.lineTo(R * 0.13, -R * 2.75 * k); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      var ringR = R * 1.62 * E.back(seg(m, 0.05, 0.75));
      ctx.save(); ctx.translate(x, y);
      ctx.setLineDash([12, 9]); ctx.lineDashOffset = -T * 24;
      ctx.beginPath(); ctx.arc(0, 0, ringR, 0, TAU);
      ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(184, 138, 255, ' + (0.65 * k).toFixed(3) + ')'; ctx.stroke();
      ctx.setLineDash([]);
      for (var s = 0; s < 8; s++) {
        var sa = T * 0.65 + s * TAU / 8, sz = (8 + 3 * Math.sin(T * 3.5 + s)) * k;
        ctx.fillStyle = pCols[s % pCols.length]; sparklePath(ctx, Math.cos(sa) * ringR, Math.sin(sa) * ringR, sz); ctx.fill();
        ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.restore();
    } else if (C.kind === 'world_first' || C.kind === 'secret_world_first') {
      var beamG2 = ctx.createLinearGradient(x, 0, x, y + R * 1.8);
      beamG2.addColorStop(0, 'rgba(255, 218, 92, ' + (0.28 * k).toFixed(3) + ')');
      beamG2.addColorStop(0.7, 'rgba(255, 226, 130, ' + (0.12 * k).toFixed(3) + ')');
      beamG2.addColorStop(1, 'rgba(255, 226, 130, 0)');
      ctx.fillStyle = beamG2;
      ctx.beginPath(); ctx.moveTo(x - R * 0.55, 0); ctx.lineTo(x + R * 0.55, 0); ctx.lineTo(x + R * 2.15, y + R * 1.8); ctx.lineTo(x - R * 2.15, y + R * 1.8); ctx.closePath(); ctx.fill();

      ctx.save(); ctx.translate(x, y); ctx.rotate(T * 0.18); ctx.globalAlpha = 0.22 * k;
      for (var i2 = 0; i2 < 12; i2++) {
        ctx.rotate(TAU / 12);
        ctx.fillStyle = (C.kind === 'secret_world_first' && i2 % 2) ? '#c9a7ff' : '#ffd55c';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.14, -R * 2.45 * k); ctx.lineTo(R * 0.14, -R * 2.45 * k); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      var ringR2 = R * 1.52 * E.back(seg(m, 0.05, 0.75));
      ctx.save(); ctx.translate(x, y);
      ctx.setLineDash([10, 10]); ctx.lineDashOffset = -T * 18;
      ctx.beginPath(); ctx.arc(0, 0, ringR2, 0, TAU);
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(242, 182, 48, ' + (0.55 * k).toFixed(3) + ')'; ctx.stroke();
      ctx.setLineDash([]);
      for (var s2 = 0; s2 < 6; s2++) {
        var sa2 = T * 0.55 + s2 * TAU / 6, sz2 = (7 + 3 * Math.sin(T * 3 + s2)) * k;
        ctx.fillStyle = '#f5b82e'; sparklePath(ctx, Math.cos(sa2) * ringR2, Math.sin(sa2) * ringR2, sz2); ctx.fill();
        ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.restore();
    } else if (C.kind === 'unique' || C.kind === 'secret') {
      var isSec = C.kind === 'secret';
      var haloR = R * 1.65 * E.back(seg(m, 0.05, 0.7));
      var g = ctx.createRadialGradient(x, y, R * 0.7, x, y, haloR * 1.25);
      g.addColorStop(0, isSec ? 'rgba(181,123,255,' + (0.26 * k).toFixed(3) + ')' : 'rgba(125,211,252,' + (0.24 * k).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, haloR * 1.25, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(x, y);
      for (var u = 0; u < 5; u++) {
        var ua = -T * 0.48 + u * TAU / 5, usz = (6 + 2.5 * Math.sin(T * 3.4 + u)) * k;
        ctx.fillStyle = isSec ? (u % 2 ? '#c9a7ff' : '#ffd55c') : (u % 2 ? '#7dd3fc' : '#f4a8b8');
        sparklePath(ctx, Math.cos(ua) * haloR, Math.sin(ua) * haloR, usz); ctx.fill();
        ctx.lineWidth = 1.6; ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  };

  PL.fx = {
    drawMiniBeaker: drawMiniBeaker,
    miniBeakerSpoutWorld: miniBeakerSpoutWorld,
    drawDropper: drawDropper,
    dropperTipWorld: dropperTipWorld,
    drawScoop: drawScoop,
    scoopBowlWorld: scoopBowlWorld,
    drawPiece: drawPiece,
    sparklePath: sparklePath,
    RareFX: RareFX,
    Celebration: Celebration
  };
})(typeof window !== 'undefined' ? window : globalThis);
