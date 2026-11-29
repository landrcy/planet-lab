/* Planet Lab: physical lab dispensers (mini beaker, glass dropper, lab scoop),
   bespoke rare unlock animations for secret recipes, and World-First / Original-Recipe celebration FX. */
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
    ctx.translate(x, y);
    ctx.scale(flipX, 1);
    ctx.rotate(th);
    ctx.scale(h, h);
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
    // soft glass tint
    ctx.save(); path(); ctx.lineTo(spoutX, spoutY); ctx.closePath();
    ctx.fillStyle = 'rgba(226,238,248,0.68)'; ctx.fill();
    // liquid kept roughly level in world space while tilted
    if (fill > 0.01) {
      ctx.clip();
      ctx.save();
      ctx.rotate(-th);
      var ly = lerp(bot, top + 0.08, fill);
      ctx.fillStyle = col;
      ctx.fillRect(-1.2, ly, 2.4, 2.4);
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillRect(-1.2, ly, 2.4, 0.028);
      ctx.restore();
    }
    ctx.restore();
    // glass highlight
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    PL.roundRect(ctx, -w + 0.06, top + 0.12, 0.055, (bot - top) * 0.46, 0.027); ctx.fill();
    // soft glow halo if luminous ingredient
    if (glow) {
      ctx.save();
      var mg = ctx.createRadialGradient(0, 0.08, 0.06, 0, 0.08, 0.68);
      mg.addColorStop(0, PL.rgba(col, 0.36)); mg.addColorStop(1, PL.rgba(col, 0));
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(0, 0.08, 0.68, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // thick charcoal outline + rim
    path();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse((spoutX + w + 0.045) / 2, top - 0.045, (w + 0.045 - spoutX) / 2, 0.042, 0, 0, TAU);
    ctx.lineWidth = lw * 0.78; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }

  function miniBeakerSpoutWorld(x, y, h, th, flipX) {
    var lx = -0.34 - 0.085, ly = -0.38 - 0.045;
    var c = Math.cos(th), s = Math.sin(th);
    var rx = (lx * c - ly * s) * h, ry = (lx * s + ly * c) * h;
    return [x + rx * flipX, y + ry];
  }

  function drawDropper(ctx, x, y, scale, ang, col, fill, squeeze, glow) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.scale(scale, scale);
    var lw = 3.2;
    if (glow) {
      var gg = ctx.createRadialGradient(0, 14, 4, 0, 14, 34);
      gg.addColorStop(0, PL.rgba(col, 0.35)); gg.addColorStop(1, PL.rgba(col, 0));
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 14, 34, 0, TAU); ctx.fill();
    }
    // tapered glass pipette tube (tip at y = +54)
    ctx.beginPath();
    ctx.moveTo(-10, -8); ctx.lineTo(-9, 26); ctx.quadraticCurveTo(-8.5, 36, -3.5, 48);
    ctx.lineTo(-2.5, 54); ctx.lineTo(2.5, 54); ctx.lineTo(3.5, 48);
    ctx.quadraticCurveTo(8.5, 36, 9, 26); ctx.lineTo(10, -8); ctx.closePath();
    ctx.fillStyle = 'rgba(232,243,252,0.85)'; ctx.fill();
    // colored liquid inside glass tube
    if (fill > 0.02) {
      ctx.save(); ctx.clip();
      var ly = lerp(52, 2, clamp(fill, 0, 1));
      ctx.fillStyle = col;
      ctx.fillRect(-14, ly, 28, 60);
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillRect(-14, ly, 28, 3);
      ctx.restore();
    }
    // specular highlight
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    PL.roundRect(ctx, -6, 0, 3.2, 26, 1.6); ctx.fill();
    // tube outline
    ctx.beginPath();
    ctx.moveTo(-10, -8); ctx.lineTo(-9, 26); ctx.quadraticCurveTo(-8.5, 36, -3.5, 48);
    ctx.lineTo(-2.5, 54); ctx.lineTo(2.5, 54); ctx.lineTo(3.5, 48);
    ctx.quadraticCurveTo(8.5, 36, 9, 26); ctx.lineTo(10, -8); ctx.closePath();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();

    // collar ring
    PL.roundRect(ctx, -14, -15, 28, 9, 4.5);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();

    // rubber squeeze bulb on top (squishes horizontally when squeezing!)
    var sx = 1 - squeeze * 0.28, sy = 1 + squeeze * 0.14;
    ctx.save();
    ctx.translate(0, -15);
    ctx.scale(sx, sy);
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.bezierCurveTo(-18, -10, -17, -36, 0, -39);
    ctx.bezierCurveTo(17, -36, 18, -10, 10, 0);
    ctx.closePath();
    ctx.fillStyle = '#363b45'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.ellipse(-5.5, -21, 3.5, 9, 0.25, 0, TAU); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function dropperTipWorld(x, y, scale, ang) {
    var lx = 0, ly = 54 * scale;
    return [x + lx * Math.cos(ang) - ly * Math.sin(ang), y + lx * Math.sin(ang) + ly * Math.cos(ang)];
  }

  function drawScoop(ctx, x, y, scale, th, flipX, col, kind, heap, glow) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX, 1);
    ctx.rotate(th);
    ctx.scale(scale, scale);
    var lw = 3.2;
    // ingredient mound sitting inside bowl (shrinks as it tips out)
    if (heap > 0.04) {
      ctx.save();
      ctx.translate(-22, -4);
      ctx.scale(heap, heap);
      if (kind === 'ice') {
        var cubes = [[-9, -11, 13, 0.15], [3, -13, 12, -0.22], [-2, -20, 11, 0.08]];
        cubes.forEach(function (c) {
          ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(c[3]);
          PL.roundRect(ctx, -c[2] / 2, -c[2] / 2, c[2], c[2], 3);
          ctx.fillStyle = col; ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.fillRect(-c[2] * 0.25, -c[2] * 0.35, c[2] * 0.35, c[2] * 0.22);
          ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
          ctx.restore();
        });
      } else if (kind === 'gem') {
        var gems = [[-8, -10, 9, -0.3], [6, -9, 8, 0.25], [0, -17, 9, 0.05]];
        gems.forEach(function (g2) {
          ctx.save(); ctx.translate(g2[0], g2[1]); ctx.rotate(g2[3]);
          ctx.beginPath(); ctx.moveTo(0, -g2[2]); ctx.lineTo(g2[2] * 0.85, 0); ctx.lineTo(0, g2[2] * 0.7); ctx.lineTo(-g2[2] * 0.85, 0); ctx.closePath();
          ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(0, -g2[2]); ctx.lineTo(g2[2] * 0.35, -g2[2] * 0.1); ctx.lineTo(-g2[2] * 0.4, -g2[2] * 0.1); ctx.closePath(); ctx.fill();
          ctx.restore();
        });
      } else {
        // rounded heap of stardust/gold/rock/sulfur
        ctx.beginPath(); ctx.moveTo(-18, 2); ctx.quadraticCurveTo(0, -28, 18, 2); ctx.closePath();
        ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.arc(-5, -10, 3, 0, TAU); ctx.arc(4, -6, 2.2, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    // handle (chunky wooden/brass grip)
    ctx.beginPath();
    ctx.moveTo(0, -2); ctx.lineTo(44, -6); ctx.arcTo(52, -6, 52, 2, 6);
    ctx.lineTo(52, 2); ctx.arcTo(52, 8, 44, 8, 6); ctx.lineTo(0, 6); ctx.closePath();
    ctx.fillStyle = '#d9a066'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // scoop bowl (rounded metallic spoon cup on the left)
    ctx.beginPath();
    ctx.moveTo(-42, -5);
    ctx.quadraticCurveTo(-40, 16, -20, 16);
    ctx.quadraticCurveTo(0, 16, 4, -2);
    ctx.closePath();
    ctx.fillStyle = '#d7dde6'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-26, 5, 8, 3, 0.2, 0, TAU); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  }

  function scoopBowlWorld(x, y, scale, th, flipX) {
    var lx = -28 * scale, ly = -4 * scale;
    var c = Math.cos(th), s = Math.sin(th);
    return [x + (lx * c - ly * s) * flipX, y + (lx * s + ly * c)];
  }

  function drawPiece(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    var r = p.r;
    if (p.kind === 'drop') {
      // glossy teardrop
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.45);
      ctx.bezierCurveTo(r * 0.9, -r * 0.3, r, r * 0.7, 0, r);
      ctx.bezierCurveTo(-r, r * 0.7, -r * 0.9, -r * 0.3, 0, -r * 1.45);
      ctx.closePath();
      ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(-r * 0.28, r * 0.1, r * 0.22, r * 0.34, -0.2, 0, TAU); ctx.fill();
    } else if (p.kind === 'ice') {
      PL.roundRect(ctx, -r, -r, r * 2, r * 2, 3.5);
      ctx.fillStyle = p.c; ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(-r * 0.5, -r * 0.6, r * 0.7, r * 0.35);
      ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
    } else if (p.kind === 'gem') {
      ctx.beginPath(); ctx.moveTo(0, -r * 1.2); ctx.lineTo(r * 0.9, 0); ctx.lineTo(0, r * 1.2); ctx.lineTo(-r * 0.9, 0); ctx.closePath();
      ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    } else if (p.kind === 'dust') {
      if (p.star) {
        sparklePath(ctx, 0, 0, r * 1.45);
        ctx.fillStyle = '#fff5c2'; ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
        ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.stroke();
      }
    } else {
      // rounded rock/metal chunk
      ctx.beginPath();
      ctx.moveTo(-r, -r * 0.2); ctx.quadraticCurveTo(-r * 0.8, -r, 0.2 * r, -r * 0.9);
      ctx.quadraticCurveTo(r, -r * 0.6, r * 0.9, r * 0.3);
      ctx.quadraticCurveTo(r * 0.4, r, -r * 0.5, r * 0.85);
      ctx.quadraticCurveTo(-r, r * 0.5, -r, -r * 0.2);
      ctx.closePath();
      ctx.fillStyle = p.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 2. RARE SECRET UNLOCK ANIMATIONS (behind + front of the forming body)
  // =========================================================================
  function RareFX() { this.active = null; }
  RareFX.prototype.start = function (kind, x, y, R, W, H, T, sfx, burst, ring) {
    var stars = [];
    for (var i = 0; i < 20; i++) {
      var a = (i / 20) * TAU + Math.random() * 0.35;
      var dist = R * (1.45 + Math.random() * 2.1);
      stars.push({ x: x + Math.cos(a) * dist, y: y + Math.sin(a) * dist * 0.72, p: Math.random() * TAU, sz: 6 + Math.random() * 7 });
    }
    this.active = { kind: kind, x: x, y: y, R: R, W: W, H: H, t0: T, dur: 2.55, flags: {}, stars: stars, sfx: sfx, burst: burst, ring: ring, shake: 0, flash: 0 };
  };
  RareFX.prototype.clear = function () { this.active = null; };
  RareFX.prototype.update = function (T, posX, posY, R) {
    var A = this.active; if (!A) return null;
    A.x = posX; A.y = posY; A.R = R;
    var m = T - A.t0;
    if (m > A.dur + 1.2) { this.active = null; return null; }
    var out = { shake: 0, flash: 0 };
    function once(k, fn) { if (!A.flags[k]) { A.flags[k] = 1; fn(); } }
    if (A.kind === 'dyson') {
      if (m > 0.32) once('r1', function () { A.sfx.play('clink', { vol: 0.65, rate: 0.85 }); A.ring(A.x, A.y, A.R * 1.1, A.R * 2.1, 0.55, 6); A.burst(A.x, A.y, ['#ffd55c', '#6ef2e8', '#ffffff'], 16, { speed: 520, size: 7, life: 0.9, star: true, g: 240 }); });
      if (m > 0.72) once('r2', function () { A.sfx.play('clink', { vol: 0.7, rate: 1.05 }); A.ring(A.x, A.y, A.R * 1.15, A.R * 2.35, 0.6, 6); A.burst(A.x, A.y, ['#d6a650', '#6ef2e8', '#fff2b0'], 18, { speed: 580, size: 7, life: 1.0, star: true, g: 200 }); });
      if (m > 1.12) once('r3', function () { A.sfx.play('clink', { vol: 0.75, rate: 1.28 }); A.sfx.play('chime', { vol: 0.55, delay: 0.08 }); out.flash = 0.45; A.ring(A.x, A.y, A.R * 1.2, A.R * 2.9, 0.85, 8); A.burst(A.x, A.y, ['#ffd55c', '#6ef2e8', '#ffffff', '#f29e2e'], 32, { speed: 700, size: 8, life: 1.3, star: true, g: 160 }); });
    } else if (A.kind === 'quasar') {
      if (m > 0.05) once('in', function () { A.sfx.play('whoosh', { vol: 0.5, rate: 0.65 }); });
      if (m > 0.72) once('jet', function () {
        A.sfx.play('boom', { vol: 0.72, rate: 1.05 }); A.sfx.play('whoosh', { vol: 0.55, rate: 1.3, delay: 0.06 }); A.sfx.play('chime', { vol: 0.5, delay: 0.16 });
        out.shake = 0.85; out.flash = 0.7;
        A.ring(A.x, A.y, A.R * 0.9, Math.max(A.W, A.H) * 0.55, 0.95, 9);
        A.burst(A.x, A.y, ['#b57bff', '#7de2ff', '#fff2b8', '#ff63c3', '#ffffff'], 46, { speed: 860, size: 8, life: 1.5, star: true, g: 100 });
      });
    } else if (A.kind === 'earth') {
      if (m > 0.25) once('e1', function () { A.sfx.play('chime', { vol: 0.45, rate: 0.95 }); A.ring(A.x, A.y, A.R * 1.0, A.R * 2.2, 0.85, 5); });
      if (m > 0.85) once('e2', function () { A.sfx.play('whoosh', { vol: 0.35, rate: 1.25 }); A.sfx.play('chime', { vol: 0.5, rate: 1.18, delay: 0.12 }); A.burst(A.x, A.y, ['#68c3f7', '#67c275', '#ffd966', '#ffffff', '#ff9ad0'], 36, { speed: 620, size: 7, life: 1.4, star: true, g: 240 }); });
    } else if (A.kind === 'supernova') {
      if (m > 0.05) once('s0', function () { A.sfx.play('whoosh', { vol: 0.5, rate: 0.7 }); });
      if (m > 0.58) once('s1', function () {
        A.sfx.play('boom', { vol: 0.8, rate: 1.0 }); A.sfx.play('firecracker', { vol: 0.32, delay: 0.08 });
        A.sfx.play('chime', { vol: 0.5, rate: 1.0, delay: 0.18 }); A.sfx.play('chime', { vol: 0.45, rate: 1.25, delay: 0.34 });
        out.shake = 0.95; out.flash = 0.85;
        A.ring(A.x, A.y, A.R * 0.8, Math.max(A.W, A.H) * 0.65, 1.15, 10);
        A.ring(A.x, A.y, A.R * 0.6, Math.max(A.W, A.H) * 0.48, 0.85, 7);
        A.burst(A.x, A.y, ['#ff7fb0', '#7de2ff', '#ffd966', '#b88aff', '#ffffff'], 68, { speed: 920, size: 9, life: 1.8, star: true, g: 80 });
      });
    } else if (A.kind === 'cosmos') {
      if (m > 0.2) once('c1', function () { A.sfx.play('whoosh', { vol: 0.4, rate: 0.85 }); });
      if (m > 0.55) once('c2', function () { A.sfx.play('chime', { vol: 0.48, rate: 0.9 }); });
      if (m > 1.0) once('c3', function () { A.sfx.play('chime', { vol: 0.52, rate: 1.12 }); A.ring(A.x, A.y, A.R * 1.0, A.R * 2.8, 1.0, 7); });
      if (m > 1.45) once('c4', function () { A.sfx.play('chime', { vol: 0.56, rate: 1.33 }); out.flash = 0.42; A.burst(A.x, A.y, ['#fff1b8', '#a98bf0', '#70d6ff', '#ff9ad0', '#7be3a0'], 46, { speed: 680, size: 8, life: 1.6, star: true, g: 90 }); });
    }
    return out;
  };
  RareFX.prototype.drawBehind = function (ctx, T, W, H) {
    var A = this.active; if (!A) return;
    var m = T - A.t0; if (m < 0 || m > A.dur + 1.0) return;
    var fadeOut = 1 - seg(m, A.dur - 0.55, A.dur + 0.55);
    ctx.save();
    if (A.kind === 'quasar') {
      var bgA = E.out(seg(m, 0, 0.35)) * (1 - seg(m, 1.85, 2.55)) * 0.84;
      if (bgA > 0.01) { ctx.fillStyle = 'rgba(15,13,34,' + bgA.toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
      // inward gravity pull streaks before eruption
      if (m < 0.8) {
        var ip = seg(m, 0.05, 0.75);
        ctx.strokeStyle = 'rgba(255,242,184,' + (0.7 * (1 - ip)).toFixed(3) + ')'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        for (var i = 0; i < 16; i++) {
          var a = i / 16 * TAU + m * 1.4, r1 = A.R * lerp(3.2, 1.1, ip), r2 = r1 + 36 * (1 - ip);
          ctx.beginPath(); ctx.moveTo(A.x + Math.cos(a) * r1, A.y + Math.sin(a) * r1); ctx.lineTo(A.x + Math.cos(a) * r2, A.y + Math.sin(a) * r2); ctx.stroke();
        }
      } else {
        // towering full-screen relativistic jets!
        var jp = E.out(seg(m, 0.72, 1.05)), ja = (1 - seg(m, 1.65, 2.45));
        if (ja > 0.01) {
          var jw = A.R * (0.45 + 0.35 * (1 - jp)) * ja;
          ctx.save(); ctx.globalAlpha = ja;
          var jg = ctx.createLinearGradient(A.x - jw * 2, 0, A.x + jw * 2, 0);
          jg.addColorStop(0, 'rgba(181,123,255,0)'); jg.addColorStop(0.32, 'rgba(125,226,255,0.75)');
          jg.addColorStop(0.5, '#ffffff'); jg.addColorStop(0.68, 'rgba(125,226,255,0.75)'); jg.addColorStop(1, 'rgba(181,123,255,0)');
          ctx.fillStyle = jg;
          var span = H * jp;
          ctx.fillRect(A.x - jw * 2, A.y - span, jw * 4, span * 2);
          ctx.restore();
        }
      }
    } else if (A.kind === 'cosmos') {
      var bgC = E.out(seg(m, 0, 0.45)) * (1 - seg(m, 1.95, 2.65)) * 0.86;
      if (bgC > 0.01) { ctx.fillStyle = 'rgba(13,17,42,' + bgC.toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
      // animated golden constellation threads drawing themselves around the cosmic marble
      var cProg = seg(m, 0.35, 1.75), cAlpha = E.out(seg(m, 0.25, 0.6)) * (1 - seg(m, 2.0, 2.65));
      if (cAlpha > 0.01) {
        ctx.save(); ctx.globalAlpha = cAlpha;
        var st = A.stars, links = Math.floor(cProg * st.length);
        ctx.strokeStyle = 'rgba(255,241,184,0.65)'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (var k = 0; k < links; k++) {
          var s1 = st[k], s2 = st[(k + 1) % st.length];
          ctx.moveTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y);
        }
        ctx.stroke();
        for (var j = 0; j < Math.min(st.length, links + 2); j++) {
          var s0 = st[j], tw = 0.65 + 0.35 * Math.sin(T * 4 + s0.p);
          ctx.fillStyle = '#fff5c8'; sparklePath(ctx, s0.x, s0.y, s0.sz * tw); ctx.fill();
        }
        ctx.restore();
      }
    } else if (A.kind === 'dyson') {
      var da = E.out(seg(m, 0, 0.35)) * fadeOut;
      if (da > 0.01) {
        ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(T * 0.22); ctx.globalAlpha = da * 0.32;
        for (var r2 = 0; r2 < 12; r2++) {
          ctx.rotate(TAU / 12);
          ctx.fillStyle = r2 % 2 ? '#ffd55c' : '#6ef2e8';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-A.R * 0.14, -A.R * 3.1); ctx.lineTo(A.R * 0.14, -A.R * 3.1); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
    } else if (A.kind === 'earth') {
      var ea = E.out(seg(m, 0, 0.4)) * fadeOut;
      if (ea > 0.01) {
        ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(T * 0.15); ctx.globalAlpha = ea * 0.25;
        for (var r3 = 0; r3 < 10; r3++) {
          ctx.rotate(TAU / 10);
          ctx.fillStyle = r3 % 2 ? '#ffd966' : '#7dd3fc';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-A.R * 0.16, -A.R * 2.8); ctx.lineTo(A.R * 0.16, -A.R * 2.8); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
    } else if (A.kind === 'supernova') {
      // multi-colored expanding shockwave rings!
      if (m > 0.56) {
        var sp = seg(m, 0.56, 2.35), cols = ['#ff7fb0', '#7de2ff', '#ffd966', '#b88aff'];
        for (var c = 0; c < cols.length; c++) {
          var cp = clamp(sp * 1.25 - c * 0.12, 0, 1);
          if (cp <= 0 || cp >= 1) continue;
          ctx.beginPath(); ctx.arc(A.x, A.y, lerp(A.R * 0.5, Math.max(W, H) * 0.62, E.out(cp)), 0, TAU);
          ctx.lineWidth = (18 - c * 3) * (1 - cp) + 2; ctx.strokeStyle = PL.rgba(cols[c], 0.72 * (1 - cp)); ctx.stroke();
        }
      }
    }
    ctx.restore();
  };
  RareFX.prototype.drawFront = function (ctx, T) {
    var A = this.active; if (!A) return;
    var m = T - A.t0; if (m < 0 || m > A.dur) return;
    if (A.kind === 'dyson') {
      // 3 sweeping blueprint snap-in rings converging onto the star
      var timings = [[0.0, 0.34, 0.38, '#d6a650'], [0.36, 0.74, -0.52, '#8c94a3'], [0.76, 1.14, 1.18, '#6ef2e8']];
      timings.forEach(function (tm) {
        if (m < tm[0] || m > tm[1] + 0.12) return;
        var k = E.out(seg(m, tm[0], tm[1])), al = 1 - seg(m, tm[1] - 0.04, tm[1] + 0.12);
        var rad = lerp(A.R * 3.1, A.R * 1.45, k);
        ctx.save(); ctx.translate(A.x, A.y); ctx.rotate(tm[2]); ctx.globalAlpha = al;
        ctx.beginPath(); ctx.ellipse(0, 0, rad, rad * 0.34, 0, 0, TAU);
        ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
        ctx.lineWidth = 4; ctx.strokeStyle = tm[3]; ctx.stroke();
        ctx.restore();
      });
    }
  };

  // =========================================================================
  // 3. "NO ONE HAS EVER MADE THIS BEFORE!" WORLD-FIRST / ORIGINAL CELEBRATION
  // =========================================================================
  function Celebration() { this.cur = null; }
  Celebration.prototype.start = function (info, T) {
    if (!info || !info.kind) { this.cur = null; return; }
    this.cur = Object.assign({ t0: T }, info);
  };
  Celebration.prototype.clear = function () { this.cur = null; };
  Celebration.prototype.drawBehind = function (ctx, T, x, y, R, W, H) {
    var C = this.cur; if (!C) return;
    var m = T - C.t0, k = E.out(seg(m, 0, 0.7));
    ctx.save();
    if (C.kind === 'world_first' || C.kind === 'secret_world_first') {
      // Warm golden spotlight beam from top of lab + slowly rotating golden sunburst + dotted laurel ring
      var beamG = ctx.createLinearGradient(x, 0, x, y + R * 1.8);
      beamG.addColorStop(0, 'rgba(255, 218, 92, ' + (0.28 * k).toFixed(3) + ')');
      beamG.addColorStop(0.7, 'rgba(255, 226, 130, ' + (0.12 * k).toFixed(3) + ')');
      beamG.addColorStop(1, 'rgba(255, 226, 130, 0)');
      ctx.fillStyle = beamG;
      ctx.beginPath();
      ctx.moveTo(x - R * 0.55, 0); ctx.lineTo(x + R * 0.55, 0);
      ctx.lineTo(x + R * 2.15, y + R * 1.8); ctx.lineTo(x - R * 2.15, y + R * 1.8);
      ctx.closePath(); ctx.fill();

      // Rotating soft golden sunburst behind the planet
      ctx.save(); ctx.translate(x, y); ctx.rotate(T * 0.18); ctx.globalAlpha = 0.22 * k;
      for (var i = 0; i < 12; i++) {
        ctx.rotate(TAU / 12);
        ctx.fillStyle = (C.kind === 'secret_world_first' && i % 2) ? '#c9a7ff' : '#ffd55c';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.14, -R * 2.45 * k); ctx.lineTo(R * 0.14, -R * 2.45 * k); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Animated golden orbital badge ring with orbiting 4-point stars
      var ringR = R * 1.52 * E.back(seg(m, 0.05, 0.75));
      ctx.save(); ctx.translate(x, y);
      ctx.setLineDash([10, 10]); ctx.lineDashOffset = -T * 18;
      ctx.beginPath(); ctx.arc(0, 0, ringR, 0, TAU);
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(242, 182, 48, ' + (0.55 * k).toFixed(3) + ')'; ctx.stroke();
      ctx.setLineDash([]);
      for (var s = 0; s < 6; s++) {
        var sa = T * 0.55 + s * TAU / 6, sz = (7 + 3 * Math.sin(T * 3 + s)) * k;
        ctx.fillStyle = '#f5b82e'; sparklePath(ctx, Math.cos(sa) * ringR, Math.sin(sa) * ringR, sz); ctx.fill();
        ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.restore();
    } else if (C.kind === 'unique' || C.kind === 'secret') {
      // Iridescent pastel halo + gently orbiting stars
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
