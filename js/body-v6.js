/* Planet Lab v6: 100 bespoke, zero-recolor vector & composite renderers for every v6 cosmic body.
   Preserves Planet Lab's signature studio aesthetic: thick #1f2329 charcoal ink outlines,
   clean cel-shaded crescents, glossy highlights, and lively gentle animations. */
(function (root) {
  'use strict';
  var PL = root.PL, INK = PL.INK, TAU = PL.TAU;
  var D = {}, E = {};

  function halo(ctx, r, col, k, a) {
    var g = ctx.createRadialGradient(0, 0, r * 0.72, 0, 0, r * k);
    g.addColorStop(0, PL.rgba(col, a));
    g.addColorStop(0.5, PL.rgba(col, a * 0.35));
    g.addColorStop(1, PL.rgba(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.fill();
  }
  function outline(ctx, r, lw) {
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  }
  function shine(ctx, r, a) {
    ctx.save(); ctx.globalAlpha *= (a == null ? 0.85 : a); ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(-r * 0.42, -r * 0.44, r * 0.17, r * 0.085, -0.75, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-r * 0.61, -r * 0.18, r * 0.045, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function crescentShadow(ctx, r, alpha) {
    ctx.save();
    ctx.fillStyle = 'rgba(20,24,34,' + (alpha == null ? 0.22 : alpha) + ')';
    ctx.beginPath();
    ctx.arc(r * 0.46, r * 0.46, r * 1.04, 0, TAU);
    ctx.arc(r * 0.06, r * 0.06, r * 0.96, 0, TAU, true);
    ctx.fill('evenodd');
    ctx.restore();
  }
  function inSphere(ctx, r, bg, lw, fn, opts) {
    opts = opts || {};
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = bg; ctx.fill(); ctx.clip();
    if (fn) fn();
    if (!opts.noShadow) crescentShadow(ctx, r, opts.shadowA);
    ctx.restore();
    if (!opts.noShine) shine(ctx, r, opts.shineA == null ? 0.78 : opts.shineA);
    if (!opts.noOutline) outline(ctx, r, lw);
  }
  function glassOrb(ctx, r, bg, lw, fn, haloCol) {
    if (haloCol) halo(ctx, r, haloCol, 1.38, 0.36);
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = bg; ctx.fill(); ctx.clip();
    if (fn) fn();
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= 0.58; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, r * 0.065);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.81, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke(); ctx.restore();
    shine(ctx, r, 0.48);
    outline(ctx, r, lw);
  }
  function star4(ctx, x, y, sz) {
    ctx.beginPath();
    ctx.moveTo(x, y - sz); ctx.quadraticCurveTo(x, y, x + sz, y);
    ctx.quadraticCurveTo(x, y, x, y + sz); ctx.quadraticCurveTo(x, y, x - sz, y);
    ctx.quadraticCurveTo(x, y, x, y - sz); ctx.closePath();
  }
  function star6(ctx, x, y, sz) {
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI / 3;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(a) * sz, y - Math.sin(a) * sz);
      ctx.lineTo(x + Math.cos(a) * sz, y + Math.sin(a) * sz);
      ctx.stroke();
    }
  }
  function ringSlice(ctx, r, ri, ro, ky, cols, front, lw, ang) {
    if (ro <= ri) return;
    ctx.save();
    if (ang) ctx.rotate(ang);
    ctx.beginPath();
    if (front) ctx.rect(-ro * 1.3, 0, ro * 2.6, ro * 1.3);
    else ctx.rect(-ro * 1.3, -ro * 1.3, ro * 2.6, ro * 1.3 + 1.4);
    ctx.clip();
    var n = cols.length, w = (ro - ri) / n;
    for (var i = 0; i < n; i++) {
      var a = ro - w * i, b = ro - w * (i + 1);
      ctx.beginPath(); ctx.ellipse(0, 0, a, a * ky, 0, 0, TAU);
      ctx.moveTo(b, 0); ctx.ellipse(0, 0, b, b * ky, 0, 0, TAU, true);
      ctx.fillStyle = cols[i]; ctx.fill('evenodd');
    }
    ctx.lineWidth = lw * 0.78; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * ky, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * ky, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  function tinyMoon(ctx, x, y, mr, col, lw) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, mr, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(x - mr * 0.28, y - mr * 0.28, mr * 0.3, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(1.5, lw * 0.62); ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(x, y, mr, 0, TAU); ctx.stroke();
  }
  function orbDots(ctx, body, r, t, n) {
    var dots = body.dots || [];
    for (var i = 0; i < Math.min(n || 16, dots.length); i++) {
      var d = dots[i], tw = 0.45 + 0.55 * Math.sin(t * 2.2 * d.s + d.p);
      ctx.fillStyle = PL.rgba('#ffffff', 0.35 + tw * 0.65);
      ctx.beginPath(); ctx.arc(d.x * r * 0.84, d.y * r * 0.84, Math.max(1, r * 0.014 * (1 + d.s)), 0, TAU); ctx.fill();
    }
  }

  // =========================================================================
  // FAMILY A: Real Solar System & Weird Exoplanets (18)
  // =========================================================================

  // 1. Haumea: fast-spinning football-shaped icy dwarf planet + icy ring + 2 moons!
  E.haumea = 1.9;
  D.haumea = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ringSlice(ctx, r, r * 1.48 * sk, r * 1.78 * sk, 0.28, ['#dceeff', '#b6d8f5'], false, lw);
    // Elongated rugby-ball dwarf body
    var rx = r * 1.18, ry = r * 0.62;
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
    // Spinning reddish mineral spot (real feature on Haumea!)
    var sx = Math.sin(t * 2.4 + rot * 4) * rx * 0.58;
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.ellipse(sx, -ry * 0.06, rx * 0.28, ry * 0.42, 0.2, 0, TAU); ctx.fill();
    // Icy shading crescent
    ctx.fillStyle = PL.rgba(P[1], 0.45);
    ctx.beginPath(); ctx.ellipse(rx * 0.22, ry * 0.45, rx, ry * 0.72, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath(); ctx.ellipse(-rx * 0.36, -ry * 0.42, rx * 0.2, ry * 0.14, -0.35, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ringSlice(ctx, r, r * 1.48 * sk, r * 1.78 * sk, 0.28, ['#dceeff', '#b6d8f5'], true, lw);
    // Two tiny moons (Hi'iaka & Namaka)
    var m1 = t * 1.1, m2 = -t * 1.5 + 2.1;
    tinyMoon(ctx, Math.cos(m1) * r * 1.55 * sk, Math.sin(m1) * r * 0.55 * sk - r * 0.25, r * 0.13, P[3], lw);
    tinyMoon(ctx, Math.cos(m2) * r * 1.15 * sk, Math.sin(m2) * r * 0.65 * sk + r * 0.28, r * 0.09, P[1], lw);
  };

  // 2. Mimas: giant concave Herschel impact crater with central rebound peak!
  E.mimas_crater = 1.12;
  D.mimas_crater = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r, P[0], lw, function () {
      var ox = Math.sin(rot * 3 + t * 0.35) * r * 0.18;
      // Minor dimples
      var pts = [[-0.55, 0.42, 0.12], [-0.4, -0.52, 0.1], [0.5, 0.48, 0.11], [-0.15, 0.66, 0.09]];
      pts.forEach(function (q) {
        ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(q[0] * r + ox * 0.4, q[1] * r, q[2] * r, 0, TAU); ctx.fill();
      });
      // Colossal Herschel crater (1/3 width of the whole moon!)
      var cx = r * 0.2 + ox, cy = -r * 0.12, cr = r * 0.46;
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(cx, cy, cr * 1.09, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, TAU); ctx.fill();
      // Deep inner shadow crescent inside basin
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, cr, 0, TAU); ctx.clip();
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(cx - cr * 0.28, cy - cr * 0.22, cr * 0.92, 0, TAU); ctx.fill();
      ctx.restore();
      // Sharp central rebound mountain peak
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(cx + cr * 0.04, cy + cr * 0.04, cr * 0.2, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, TAU); ctx.stroke();
    });
  };

  // 3. Pluto & Charon: reddish-tan dwarf with Tombaugh Regio pale heart + orbiting twin moon!
  E.pluto_heart = 1.82;
  D.pluto_heart = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var ma = t * 0.95 + rot * 2;
    var mx = Math.cos(ma) * r * 1.48 * sk, my = Math.sin(ma) * r * 0.48 * sk;
    if (Math.sin(ma) < 0) tinyMoon(ctx, mx, my, r * 0.34, P[3], lw);
    inSphere(ctx, r, P[0], lw, function () {
      // Dark reddish Cthulhu band along equator
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.25, r * 0.38, r * 0.85, r * 0.36, -0.15, 0, TAU); ctx.fill();
      // Iconic pale nitrogen-ice HEART!
      var hx = r * 0.08 + Math.sin(t * 0.4 + rot * 3) * r * 0.14, hy = -r * 0.04, hs = r * 0.42;
      ctx.fillStyle = P[2];
      ctx.beginPath();
      ctx.moveTo(hx, hy + hs * 0.78);
      ctx.bezierCurveTo(hx - hs * 1.05, hy + hs * 0.15, hx - hs * 0.95, hy - hs * 0.78, hx, hy - hs * 0.25);
      ctx.bezierCurveTo(hx + hs * 0.95, hy - hs * 0.78, hx + hs * 1.05, hy + hs * 0.15, hx, hy + hs * 0.78);
      ctx.closePath(); ctx.fill();
      ctx.lineWidth = Math.max(1.4, lw * 0.45); ctx.strokeStyle = PL.rgba(INK, 0.55); ctx.stroke();
    });
    if (Math.sin(ma) >= 0) tinyMoon(ctx, mx, my, r * 0.34, P[3], lw);
  };

  // 4. Io: mottled sulfur pizza-moon erupting 4 umbrella volcanic plumes!
  E.io_volcano = 1.65;
  D.io_volcano = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // 4 towering umbrella volcanic plumes!
    var plumes = [-0.85, 0.35, 1.85, -2.3];
    for (var i = 0; i < plumes.length; i++) {
      var a = plumes[i] + rot * 0.5, ph = r * (0.48 + 0.1 * Math.sin(t * 3.8 + i * 1.7)) * sk;
      ctx.save(); ctx.rotate(a);
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(2.5, r * 0.11); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(0, -r - ph * 0.72); ctx.stroke();
      // Umbrella canopy
      ctx.beginPath(); ctx.arc(0, -r - ph * 0.42, ph * 0.58, Math.PI * 1.15, Math.PI * 1.85);
      ctx.lineWidth = Math.max(3, r * 0.12); ctx.strokeStyle = PL.rgba(P[2], 0.8); ctx.stroke();
      ctx.lineWidth = Math.max(1.5, r * 0.05); ctx.strokeStyle = '#fff3b0'; ctx.stroke();
      ctx.restore();
    }
    inSphere(ctx, r, P[0], lw, function () {
      var spots = [[-0.36, -0.22, 0.28, P[1]], [0.34, 0.25, 0.3, P[1]], [0.22, -0.45, 0.2, P[2]], [-0.28, 0.42, 0.22, P[2]], [0, 0.05, 0.18, P[3]]];
      spots.forEach(function (s) {
        ctx.fillStyle = s[3]; ctx.beginPath(); ctx.arc(s[0] * r, s[1] * r, s[2] * r, 0, TAU); ctx.fill();
        if (s[3] === P[2] || s[3] === P[3]) {
          ctx.fillStyle = '#fff2a6'; ctx.beginPath(); ctx.arc(s[0] * r, s[1] * r, s[2] * r * 0.32, 0, TAU); ctx.fill();
        }
      });
    });
  };

  // 5. Enceladus: blinding white ice moon with 4 glowing blue south-pole tiger stripes spraying jets!
  E.enceladus_jets = 1.72;
  D.enceladus_jets = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Dramatic south-pole ice-geyser spray fans!
    for (var i = -1.5; i <= 1.5; i += 1) {
      var len = r * (0.72 + 0.14 * Math.sin(t * 4.2 + i * 2.1)) * sk;
      var sx = i * r * 0.16;
      var gg = ctx.createLinearGradient(sx, r * 0.85, sx + i * r * 0.35, r + len);
      gg.addColorStop(0, PL.rgba(P[2], 0.9)); gg.addColorStop(0.6, PL.rgba('#bfeaff', 0.5)); gg.addColorStop(1, 'rgba(191,234,255,0)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.moveTo(sx - r * 0.04, r * 0.85);
      ctx.lineTo(sx + i * r * 0.32 - r * 0.15, r + len);
      ctx.lineTo(sx + i * r * 0.32 + r * 0.15, r + len);
      ctx.lineTo(sx + r * 0.04, r * 0.85);
      ctx.closePath(); ctx.fill();
    }
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(0, -r * 0.42, r * 0.85, r * 0.32, 0, 0, TAU); ctx.fill();
      // 4 glowing cyan parallel "tiger stripe" fractures at south pole
      for (var k = -1.5; k <= 1.5; k += 1) {
        ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(2, r * 0.075); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(k * r * 0.22 - r * 0.12, r * 0.36);
        ctx.quadraticCurveTo(k * r * 0.2, r * 0.62, k * r * 0.18 + r * 0.08, r * 0.86);
        ctx.stroke();
      }
    });
  };

  // 6. Saturn Hex-Pole: ringed cream-gold giant tilted to showcase its rotating turquoise north-pole hexagon!
  E.saturn_hex = 2.02;
  D.saturn_hex = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ringSlice(ctx, r, r * 1.28 * sk, r * 1.92 * sk, 0.36, [P[3], P[0], P[1]], false, lw);
    inSphere(ctx, r, P[0], lw, function () {
      // Soft golden latitude stripes
      ctx.fillStyle = P[1];
      ctx.fillRect(-r, r * 0.12, r * 2, r * 0.22);
      ctx.fillStyle = P[3];
      ctx.fillRect(-r, -r * 0.18, r * 2, r * 0.16);
      // Iconic crisp rotating North-Pole HEXAGON storm!
      ctx.save(); ctx.translate(0, -r * 0.46); ctx.scale(1, 0.56); ctx.rotate(t * 0.55);
      ctx.beginPath();
      for (var h = 0; h < 6; h++) {
        var ha = h * TAU / 6;
        ctx[h ? 'lineTo' : 'moveTo'](Math.cos(ha) * r * 0.52, Math.sin(ha) * r * 0.52);
      }
      ctx.closePath();
      ctx.fillStyle = P[2]; ctx.fill();
      ctx.lineWidth = Math.max(2, lw * 0.72); ctx.strokeStyle = INK; ctx.stroke();
      // Inner golden eye
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, TAU); ctx.fill();
      ctx.restore();
    });
    ringSlice(ctx, r, r * 1.28 * sk, r * 1.92 * sk, 0.36, [P[3], P[0], P[1]], true, lw);
  };

  // 7. Titan Haze: orange moon wrapped in translucent double smog halo hiding dark polar methane seas!
  E.titan_haze = 1.38;
  D.titan_haze = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[3], 1.42 * hk, 0.48);
    inSphere(ctx, r, P[0], lw, function () {
      // Dark polar Kraken Mare methane lakes
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.ellipse(-r * 0.16, -r * 0.62, r * 0.32, r * 0.15, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.28, -r * 0.54, r * 0.18, r * 0.1, 0.25, 0, TAU); ctx.fill();
      // Swirling golden smog clouds
      ctx.fillStyle = PL.rgba(P[3], 0.48);
      for (var i = 0; i < 3; i++) {
        var cx = Math.sin(t * 0.6 + i * 2.1) * r * 0.28;
        ctx.beginPath(); ctx.ellipse(cx, (-0.1 + i * 0.32) * r, r * 0.85, r * 0.18, 0, 0, TAU); ctx.fill();
      }
    });
    // Outer translucent orange atmospheric haze shell
    ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, TAU);
    ctx.lineWidth = Math.max(2.5, lw * 0.85); ctx.strokeStyle = PL.rgba(P[0], 0.65); ctx.stroke();
  };

  // 8. Miranda Patchwork: jigsaw chevron plates + jutting Verona Rupes ice cliff!
  E.miranda_patch = 1.32;
  D.miranda_patch = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Protruding 20km Verona Rupes cliff silhouette jutting off upper-right rim!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(r * 0.52, -r * 0.72);
    ctx.lineTo(r * 1.16, -r * 0.68);
    ctx.lineTo(r * 1.08, -r * 0.28);
    ctx.lineTo(r * 0.82, -r * 0.18);
    ctx.closePath();
    ctx.fillStyle = P[2]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
    inSphere(ctx, r, P[0], lw, function () {
      // Stitched patchwork coronae + bright chevron groove
      ctx.fillStyle = P[1];
      ctx.fillRect(-r, -r, r * 1.05, r * 0.92);
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.moveTo(-r * 0.1, -r * 0.55); ctx.lineTo(r * 0.45, -r * 0.05); ctx.lineTo(r * 0.05, r * 0.42); ctx.lineTo(-r * 0.2, r * 0.2); ctx.lineTo(r * 0.12, -r * 0.05); ctx.lineTo(-r * 0.28, -r * 0.35); ctx.closePath(); ctx.fill();
      // Bold jigsaw stitch seams
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(1.8, lw * 0.55);
      ctx.beginPath(); ctx.moveTo(-r, -r * 0.08); ctx.lineTo(r * 0.06, -r * 0.08); ctx.lineTo(r * 0.06, -r); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.28); ctx.lineTo(r * 0.8, r * 0.44); ctx.stroke();
    });
  };

  // 9. Contact Binary (67P / Arrokoth): two snowman lobes fused at a frosty neck!
  E.contact_binary = 1.48;
  D.contact_binary = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(Math.sin(t * 0.7) * 0.22 + rot * 1.4);
    // Faint icy outgassing puff from neck
    ctx.fillStyle = PL.rgba(P[2], 0.42);
    ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 0.3, r * 0.45, 0, 0, TAU); ctx.fill();
    // Draw union silhouette of two fused lobes
    function lobePath() {
      ctx.beginPath();
      ctx.arc(-r * 0.46, r * 0.06, r * 0.68, 0.35, TAU - 0.35);
      ctx.quadraticCurveTo(0.06 * r, -r * 0.22, r * 0.25, -r * 0.32);
      ctx.arc(r * 0.62, -r * 0.08, r * 0.48, Math.PI + 0.55, Math.PI - 0.55);
      ctx.quadraticCurveTo(0.08 * r, r * 0.28, -r * 0.46 + Math.cos(0.35) * r * 0.68, r * 0.06 + Math.sin(0.35) * r * 0.68);
      ctx.closePath();
    }
    lobePath(); ctx.fillStyle = P[0]; ctx.fill();
    ctx.save(); ctx.clip();
    // Shadow side & craters
    ctx.fillStyle = P[1]; ctx.fillRect(-r * 1.3, r * 0.16, r * 2.6, r * 0.9);
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(-r * 0.62, -r * 0.15, r * 0.18, 0, TAU); ctx.fill();
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(r * 0.68, -r * 0.12, r * 0.14, 0, TAU); ctx.fill();
    // Bright frost collar at the fused neck!
    ctx.strokeStyle = P[2]; ctx.lineWidth = r * 0.14; ctx.beginPath(); ctx.moveTo(r * 0.12, -r * 0.35); ctx.lineTo(r * 0.16, r * 0.32); ctx.stroke();
    ctx.restore();
    lobePath(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  };

  // 10. Oumuamua: long tumbling faceted reddish interstellar cigar shard + faint starlight trail!
  E.oumuamua = 1.65;
  D.oumuamua = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var ang = Math.sin(t * 0.9) * 0.35 - 0.35;
    ctx.save(); ctx.rotate(ang);
    // Faint cyan speed-wake lines
    ctx.strokeStyle = PL.rgba(P[3], 0.65); ctx.lineWidth = Math.max(1.5, lw * 0.5); ctx.lineCap = 'round';
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(r * 1.18, i * r * 0.22); ctx.lineTo(r * (1.52 + (i === 0 ? 0.18 : 0)), i * r * 0.22); ctx.stroke();
    }
    // Faceted elongated cigar body
    ctx.beginPath();
    ctx.moveTo(-r * 1.32, 0);
    ctx.lineTo(-r * 0.85, -r * 0.32);
    ctx.lineTo(r * 0.68, -r * 0.28);
    ctx.lineTo(r * 1.24, -r * 0.04);
    ctx.lineTo(r * 0.78, r * 0.3);
    ctx.lineTo(-r * 0.72, r * 0.26);
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = P[2]; ctx.fillRect(-r * 1.4, -r * 0.35, r * 2.8, r * 0.26);
    ctx.fillStyle = P[1]; ctx.fillRect(-r * 1.4, r * 0.06, r * 2.8, r * 0.32);
    ctx.restore();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  };

  // 11. Iron-Rain World (WASP-76b): split scorching dayside / indigo nightside + falling silver iron streaks!
  E.iron_rain_world = 1.25;
  D.iron_rain_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.26 * hk, 0.34);
    inSphere(ctx, r, P[1], lw, function () {
      // Blazing molten orange dayside on left half
      var g = ctx.createLinearGradient(-r, 0, r * 0.35, 0);
      g.addColorStop(0, P[3]); g.addColorStop(0.55, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
      // Falling metallic silver iron rain streaks along the twilight terminator!
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(1.8, r * 0.055); ctx.lineCap = 'round';
      for (var i = 0; i < 9; i++) {
        var rx = (-0.08 + (i % 3) * 0.24) * r;
        var ry = (((t * 1.3 + i * 0.37) % 1) * 1.8 - 0.9) * r;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + r * 0.16, ry + r * 0.18); ctx.stroke();
      }
    });
  };

  // 12. Cotton-Candy Super-Puff (Kepler-51): scalloped fluffy cloud-puff silhouette!
  E.cotton_candy_planet = 1.28;
  D.cotton_candy_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.3 * hk, 0.38);
    // Scalloped fluffy cotton-candy silhouette
    var bumps = 10;
    ctx.save(); ctx.rotate(t * 0.25);
    function puffPath(rad) {
      ctx.beginPath();
      for (var i = 0; i < bumps; i++) {
        var a0 = (i / bumps) * TAU, a1 = ((i + 1) / bumps) * TAU, am = (a0 + a1) * 0.5;
        var x0 = Math.cos(a0) * rad * 0.92, y0 = Math.sin(a0) * rad * 0.92;
        var cx = Math.cos(am) * rad * 1.18, cy = Math.sin(am) * rad * 1.18;
        var x1 = Math.cos(a1) * rad * 0.92, y1 = Math.sin(a1) * rad * 0.92;
        if (i === 0) ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(cx, cy, x1, y1);
      }
      ctx.closePath();
    }
    puffPath(r);
    var g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, P[2]); g.addColorStop(0.45, P[0]); g.addColorStop(0.78, P[1]); g.addColorStop(1, P[3]);
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // Inner wispy swirls
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = Math.max(2, r * 0.07); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-r * 0.15, -r * 0.1, r * 0.45, 0.3, 2.4); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.18, r * 0.15, r * 0.34, 3.4, 5.5); ctx.stroke();
    ctx.restore();
  };

  // 13. Glass-Rain World (HD 189733b): deep cobalt world whipped by razor diagonal glass shards!
  E.glass_rain_world = 1.48;
  D.glass_rain_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(0, -r * 0.34, r * 1.1, r * 0.24, -0.15, 0, TAU); ctx.fill();
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.ellipse(0, r * 0.38, r * 1.1, r * 0.26, -0.15, 0, TAU); ctx.fill();
    });
    // Whipping translucent diamond glass shards flying sideways around the world!
    for (var i = 0; i < 7; i++) {
      var p = ((t * 0.9 + i * 0.19) % 1);
      var sx = PL.lerp(-r * 1.38, r * 1.38, p), sy = (-0.7 + (i % 5) * 0.35) * r + Math.sin(p * 6) * r * 0.08;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.22);
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.moveTo(r * 0.24, 0); ctx.lineTo(0, -r * 0.055); ctx.lineTo(-r * 0.2, 0); ctx.lineTo(0, r * 0.055); ctx.closePath();
      ctx.fill(); ctx.lineWidth = Math.max(1.2, lw * 0.42); ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
  };

  // 14. Circumbinary "Tatooine" World (Kepler-16b): desert planet with twin glowing suns orbiting behind/above!
  E.tatooine_world = 1.85;
  D.tatooine_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Twin suns rising side-by-side behind upper-right rim!
    var s1x = r * 0.92 * sk, s1y = -r * 0.92 * sk + Math.sin(t * 1.2) * r * 0.08;
    var s2x = r * 1.36 * sk, s2y = -r * 0.56 * sk - Math.sin(t * 1.2) * r * 0.08;
    [[s1x, s1y, r * 0.36, P[2]], [s2x, s2y, r * 0.26, P[3]]].forEach(function (s) {
      ctx.save(); ctx.translate(s[0], s[1]);
      if (hk > 0) halo(ctx, s[2], s[3], 1.75 * hk, 0.55);
      ctx.fillStyle = s[3]; ctx.beginPath(); ctx.arc(0, 0, s[2], 0, TAU); ctx.fill();
      outline(ctx, s[2], lw * 0.72);
      ctx.restore();
    });
    inSphere(ctx, r, P[0], lw, function () {
      // Sculpted desert dune waves & canyon crack
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.moveTo(-r, r * 0.15); ctx.quadraticCurveTo(-r * 0.2, -r * 0.12, r * 0.4, r * 0.25); ctx.lineTo(r, r * 0.1); ctx.lineTo(r, r); ctx.lineTo(-r, r); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#7a441e'; ctx.lineWidth = Math.max(2, r * 0.06);
      ctx.beginPath(); ctx.moveTo(-r * 0.65, -r * 0.22); ctx.lineTo(-r * 0.1, -r * 0.34); ctx.lineTo(r * 0.48, -r * 0.15); ctx.stroke();
    });
  };

  // 15. Super-Saturn (J1407b): colossal 3x-wide multi-gap ring system + gap-carving exomoon!
  E.super_saturn = 2.55;
  D.super_saturn = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var pR = r * 0.66;
    ringSlice(ctx, pR, pR * 2.55 * sk, pR * 3.55 * sk, 0.28, [P[1], P[2], P[3]], false, lw);
    ringSlice(ctx, pR, pR * 1.45 * sk, pR * 2.25 * sk, 0.28, [P[0], P[1], P[2]], false, lw);
    inSphere(ctx, pR, P[0], lw, function () {
      ctx.fillStyle = P[1]; ctx.fillRect(-pR, -pR * 0.35, pR * 2, pR * 0.25);
      ctx.fillStyle = P[2]; ctx.fillRect(-pR, r * 0.08, pR * 2, pR * 0.22);
    });
    ringSlice(ctx, pR, pR * 1.45 * sk, pR * 2.25 * sk, 0.28, [P[0], P[1], P[2]], true, lw);
    ringSlice(ctx, pR, pR * 2.55 * sk, pR * 3.55 * sk, 0.28, [P[1], P[2], P[3]], true, lw);
    // Exomoon orbiting inside the giant Cassini-like gap!
    var ga = t * 1.3;
    tinyMoon(ctx, Math.cos(ga) * pR * 2.4 * sk, Math.sin(ga) * pR * 2.4 * 0.28 * sk, pR * 0.18, P[3], lw);
  };

  // 16. Disintegrating World (K2-22b): cracked glowing rock shedding twin dust comet tails!
  E.evaporating_world = 2.25;
  D.evaporating_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.15, 1.15);
    // Twin luminous dust comet tails streaming behind & ahead!
    var tl = r * 2.1 * sk, wave = Math.sin(t * 2.8) * r * 0.16;
    var g = ctx.createLinearGradient(0, 0, tl, 0);
    g.addColorStop(0, PL.rgba(P[2], 0.85)); g.addColorStop(0.55, PL.rgba(P[3], 0.55)); g.addColorStop(1, PL.rgba(P[3], 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, -r * 0.68); ctx.quadraticCurveTo(tl * 0.5, -r * 0.85 + wave, tl, -r * 0.15 + wave);
    ctx.quadraticCurveTo(tl * 0.55, r * 0.72 + wave, 0, r * 0.68); ctx.closePath(); ctx.fill();
    // Crumbling debris pebbles trailing off
    for (var i = 0; i < 6; i++) {
      var dp = ((t * 0.6 + i * 0.18) % 1);
      ctx.fillStyle = i % 2 ? P[1] : P[0];
      ctx.beginPath(); ctx.arc(r * (0.85 + dp * 1.2 * sk), Math.sin(i * 2.3 + dp * 5) * r * 0.42, r * 0.08 * (1 - dp * 0.5), 0, TAU); ctx.fill();
    }
    inSphere(ctx, r * 0.82, P[1], lw, function () {
      ctx.strokeStyle = P[0]; ctx.lineWidth = Math.max(2.2, r * 0.09);
      ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.25); ctx.lineTo(0, r * 0.1); ctx.lineTo(r * 0.55, -r * 0.35); ctx.stroke();
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(1.2, r * 0.04);
      ctx.beginPath(); ctx.moveTo(-r * 0.35, r * 0.45); ctx.lineTo(r * 0.2, 0); ctx.lineTo(r * 0.62, r * 0.35); ctx.stroke();
    });
  };

  // 17. Hycean Steam World (K2-18b): deep indigo ocean inside a thick glossy turquoise steam envelope!
  E.hycean_world = 1.4;
  D.hycean_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Outer fluffy translucent hydrogen-steam atmosphere bubble
    ctx.fillStyle = PL.rgba(P[2], 0.34);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.24, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(2, lw * 0.68); ctx.strokeStyle = P[2]; ctx.stroke();
    // Inner deep sapphire ocean world
    inSphere(ctx, r * 0.84, P[0], lw, function () {
      ctx.fillStyle = P[1];
      for (var i = 0; i < 3; i++) {
        var wy = (-0.32 + i * 0.34) * r;
        ctx.beginPath(); ctx.ellipse(Math.sin(t * 0.9 + i) * r * 0.2, wy, r * 0.72, r * 0.14, 0, 0, TAU); ctx.fill();
      }
      // Rising white steam plumes inside
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = Math.max(2, r * 0.06); ctx.lineCap = 'round';
      for (var k = -1; k <= 1; k++) {
        var sx = k * r * 0.34;
        ctx.beginPath(); ctx.moveTo(sx, r * 0.35); ctx.quadraticCurveTo(sx + Math.sin(t * 2 + k) * r * 0.12, 0, sx, -r * 0.38); ctx.stroke();
      }
    });
  };

  // 18. Double Planet: two matched worlds locked in close waltz sharing a shimmering cloud bridge!
  E.double_planet = 1.85;
  D.double_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var a = t * 0.9 + rot * 2, sep = r * 0.84 * sk;
    var ax = Math.cos(a) * sep, ay = Math.sin(a) * sep * 0.42;
    var wA = { x: ax, y: ay, r: r * 0.56, c0: P[0], c1: P[1], z: Math.sin(a) };
    var wB = { x: -ax, y: -ay, r: r * 0.48, c0: P[2], c1: P[3], z: -Math.sin(a) };
    // Shared shimmering atmospheric bridge
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(wA.x, wA.y); ctx.quadraticCurveTo(0, Math.sin(t * 3) * r * 0.25, wB.x, wB.y); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.2, lw * 0.35); ctx.stroke();
    var pair = wA.z < wB.z ? [wA, wB] : [wB, wA];
    pair.forEach(function (w) {
      ctx.save(); ctx.translate(w.x, w.y);
      inSphere(ctx, w.r, w.c0, lw * 0.85, function () {
        ctx.fillStyle = w.c1;
        ctx.beginPath(); ctx.ellipse(-w.r * 0.2, -w.r * 0.1, w.r * 0.48, w.r * 0.32, 0.3, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(w.r * 0.3, w.r * 0.25, w.r * 0.38, w.r * 0.26, -0.2, 0, TAU); ctx.fill();
      });
      ctx.restore();
    });
  };

  // =========================================================================
  // FAMILY B: Real Exotic Stars, Binaries & Stellar Phenomena (16)
  // =========================================================================

  // 19. Wolf-Rayet Pinwheel (WR 104): hot blue star spinning an iconic golden Archimedean dust spiral!
  E.wolf_rayet = 2.05;
  D.wolf_rayet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    if (hk > 0) halo(ctx, r * 0.6, P[0], 2.2 * hk, 0.55);
    // Crisp golden Archimedean spiral dust plume
    ctx.save(); ctx.rotate(-t * 1.4);
    ctx.beginPath();
    for (var i = 0; i <= 54; i++) {
      var f = i / 54, th = f * TAU * 2.15, rr = r * (0.28 + f * 1.58) * sk;
      ctx[i ? 'lineTo' : 'moveTo'](Math.cos(th) * rr, Math.sin(th) * rr);
    }
    ctx.lineCap = 'round';
    ctx.lineWidth = r * 0.26; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = r * 0.18; ctx.strokeStyle = P[2]; ctx.stroke();
    ctx.lineWidth = r * 0.08; ctx.strokeStyle = P[3]; ctx.stroke();
    ctx.restore();
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, TAU); ctx.fill();
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, TAU); ctx.fill();
    outline(ctx, r * 0.42, lw * 0.85);
  };

  // 20. Thorne-Zytkow Object: bloated translucent red giant with a pulsing cyan neutron star INSIDE!
  E.thorne_zytkow = 1.48;
  D.thorne_zytkow = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.45 * hk, 0.45);
    // Semi-translucent red supergiant envelope
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    var g = ctx.createRadialGradient(0, 0, r * 0.25, 0, 0, r);
    g.addColorStop(0, PL.rgba(P[1], 0.45)); g.addColorStop(0.65, PL.rgba(P[0], 0.72)); g.addColorStop(1, P[0]);
    ctx.fillStyle = g; ctx.fill(); ctx.clip();
    // Glowing cyan magnetic loops radiating from the swallowed neutron star inside!
    ctx.strokeStyle = PL.rgba(P[3], 0.8); ctx.lineWidth = Math.max(1.8, lw * 0.55);
    for (var i = 0; i < 2; i++) {
      ctx.beginPath(); ctx.ellipse((i ? 1 : -1) * r * 0.36, 0, r * 0.36, r * 0.58, 0, 0, TAU); ctx.stroke();
    }
    // Pulsing cyan neutron star core trapped inside!
    var p = 1 + 0.1 * Math.sin(t * 7);
    halo(ctx, r * 0.28, P[3], 1.9, 0.75);
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.26 * p, 0, TAU); ctx.fill();
    outline(ctx, r * 0.26 * p, lw * 0.65);
    ctx.restore();
    shine(ctx, r, 0.55);
    outline(ctx, r, lw);
  };

  // 21. Vampire Binary: teardrop red giant getting plasma siphoned straight into a blue dwarf's accretion disk!
  E.vampire_star = 1.95;
  D.vampire_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Teardrop donor star on left (Roche lobe!)
    ctx.save(); ctx.translate(-r * 0.68 * sk, 0);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.54, 0.55, TAU - 0.55);
    ctx.quadraticCurveTo(r * 0.55, -r * 0.18, r * 0.85, 0);
    ctx.quadraticCurveTo(r * 0.55, r * 0.18, Math.cos(0.55) * r * 0.54, Math.sin(0.55) * r * 0.54);
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.16, -r * 0.14, r * 0.24, 0, TAU); ctx.fill();
    ctx.restore();
    // Siphon plasma ribbon streaming across to the right star
    ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(4, r * 0.14); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * 0.14 * sk, 0); ctx.quadraticCurveTo(r * 0.45 * sk, -r * 0.28 + Math.sin(t * 5) * r * 0.08, r * 0.85 * sk, 0); ctx.stroke();
    // Hungry blue-white dwarf with glowing accretion ring on right
    ctx.save(); ctx.translate(r * 0.86 * sk, 0);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.55, r * 0.2, -0.25, 0, TAU);
    ctx.lineWidth = Math.max(4, lw * 1.1); ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = Math.max(2.5, lw * 0.7); ctx.strokeStyle = P[1]; ctx.stroke();
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, TAU); ctx.fill();
    outline(ctx, r * 0.24, lw * 0.7);
    ctx.restore();
  };

  // 22. Black Widow Pulsar: millisecond pulsar blasting twin cyan cones that evaporate a tiny companion!
  E.black_widow_pulsar = 2.15;
  D.black_widow_pulsar = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Sweeping pulsar radiation cones
    ctx.save(); ctx.translate(-r * 0.48 * sk, 0); ctx.rotate(Math.sin(t * 4) * 0.16);
    for (var d = -1; d <= 1; d += 2) {
      var gg = ctx.createLinearGradient(0, 0, d * r * 1.45 * sk, 0);
      gg.addColorStop(0, PL.rgba(P[1], 0.9)); gg.addColorStop(1, PL.rgba(P[2], 0));
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(d * r * 1.45 * sk, -r * 0.42); ctx.lineTo(d * r * 1.45 * sk, r * 0.42); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, TAU); ctx.fill();
    outline(ctx, r * 0.34, lw * 0.8);
    ctx.restore();
    // Evaporating brown companion star on right with streaming comet tail!
    var cx = r * 0.75 * sk;
    var tg = ctx.createLinearGradient(cx, 0, cx + r * 0.95 * sk, 0);
    tg.addColorStop(0, PL.rgba(P[3], 0.8)); tg.addColorStop(1, PL.rgba(P[3], 0));
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(cx, -r * 0.26); ctx.lineTo(cx + r * 0.95 * sk, -r * 0.45); ctx.lineTo(cx + r * 0.95 * sk, r * 0.45); ctx.lineTo(cx, r * 0.26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(cx, 0, r * 0.25, 0, TAU); ctx.fill();
    outline(ctx, r * 0.25, lw * 0.7);
  };

  // 23. T Tauri Protostar Disk: baby star inside multi-gap protoplanetary disk + vertical bipolar jets!
  E.t_tauri_star = 2.05;
  D.t_tauri_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Vertical cyan bipolar jets
    for (var s = -1; s <= 1; s += 2) {
      var jg = ctx.createLinearGradient(0, 0, 0, s * r * 1.85 * sk);
      jg.addColorStop(0, '#ffffff'); jg.addColorStop(0.4, PL.rgba(P[3], 0.85)); jg.addColorStop(1, PL.rgba(P[3], 0));
      ctx.fillStyle = jg;
      ctx.beginPath(); ctx.moveTo(-r * 0.08, 0); ctx.lineTo(-r * 0.22, s * r * 1.85 * sk); ctx.lineTo(r * 0.22, s * r * 1.85 * sk); ctx.lineTo(r * 0.08, 0); ctx.closePath(); ctx.fill();
    }
    ringSlice(ctx, r, r * 0.78 * sk, r * 1.82 * sk, 0.34, [P[2], '#5e3c24', P[1], P[2]], false, lw);
    if (hk > 0) halo(ctx, r * 0.46, P[0], 1.9 * hk, 0.55);
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.46, 0, TAU); ctx.fill();
    outline(ctx, r * 0.46, lw * 0.85);
    ringSlice(ctx, r, r * 0.78 * sk, r * 1.82 * sk, 0.34, [P[2], '#5e3c24', P[1], P[2]], true, lw);
    // Tiny proto-planet carving a gap in the disk!
    var pa = t * 1.4;
    tinyMoon(ctx, Math.cos(pa) * r * 1.3 * sk, Math.sin(pa) * r * 1.3 * 0.34 * sk, r * 0.11, '#fff3b8', lw);
  };

  // 24. Ruby Carbon Star: deep crimson giant wrapped in concentric smoky soot & diamond-sparkle shells!
  E.carbon_star = 1.62;
  D.carbon_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    for (var s = 2; s >= 0; s--) {
      var sr = r * (1.1 + s * 0.19) * sk * (1 + 0.03 * Math.sin(t * 2.5 - s));
      ctx.beginPath(); ctx.arc(0, 0, sr, 0, TAU);
      ctx.lineWidth = Math.max(2, lw * (0.95 - s * 0.22));
      ctx.strokeStyle = PL.rgba(P[2], 0.55 - s * 0.14); ctx.stroke();
    }
    inSphere(ctx, r * 0.84, P[0], lw, function () {
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.2, r * 0.48, 0, TAU); ctx.fill();
    }, { noShadow: true });
    // Tiny microscopic diamond sparkles orbiting in soot shells!
    for (var i = 0; i < 6; i++) {
      var a = i * TAU / 6 + t * 0.45, rr = r * (1.16 + (i % 2) * 0.22) * sk;
      ctx.fillStyle = P[3]; star4(ctx, Math.cos(a) * rr, Math.sin(a) * rr, r * 0.11); ctx.fill();
    }
  };

  // 25. Black Dwarf: faceted obsidian-diamond crystalline corpse of an ancient star!
  E.black_dwarf = 1.24;
  D.black_dwarf = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(t * 0.25);
    // Decagonal faceted crystalline star corpse
    var sides = 8;
    ctx.beginPath();
    for (var i = 0; i < sides; i++) {
      var a = i * TAU / sides, rad = r * (i % 2 ? 0.94 : 1.04);
      ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.save(); ctx.clip();
    for (var k = 0; k < sides; k++) {
      var a0 = k * TAU / sides, a1 = (k + 1) * TAU / sides;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * r * 1.1, Math.sin(a0) * r * 1.1); ctx.lineTo(Math.cos(a1) * r * 1.1, Math.sin(a1) * r * 1.1); ctx.closePath();
      ctx.fillStyle = P[k % 3]; ctx.fill();
      ctx.strokeStyle = PL.rgba(P[3], 0.4); ctx.lineWidth = Math.max(1.2, lw * 0.4); ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // Cold cyan glint on one facet
    ctx.fillStyle = P[3]; star4(ctx, -r * 0.36, -r * 0.36, r * 0.22 * (0.8 + 0.2 * Math.sin(t * 3))); ctx.fill();
    ctx.restore();
  };

  // 26. Quasi-Star: blazing golden super-giant powered from INSIDE by a roaring black hole + accretion disk!
  E.quasi_star = 1.45;
  D.quasi_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.48 * hk, 0.46);
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    var g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r);
    g.addColorStop(0, P[0]); g.addColorStop(0.65, P[1]); g.addColorStop(1, '#e8682c');
    ctx.fillStyle = g; ctx.fill(); ctx.clip();
    // Swirling violet accretion disk INSIDE the star!
    ctx.save(); ctx.rotate(-0.25);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.78, r * 0.22, 0, 0, TAU);
    ctx.lineWidth = Math.max(4, r * 0.14); ctx.strokeStyle = P[3]; ctx.stroke();
    ctx.lineWidth = Math.max(2, r * 0.055); ctx.strokeStyle = '#ffffff'; ctx.stroke();
    // Jet plumes bursting internally
    ctx.fillStyle = PL.rgba(P[3], 0.65);
    ctx.fillRect(-r * 0.07, -r, r * 0.14, r * 2);
    ctx.restore();
    // Pitch-black singularity heart
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(2, lw * 0.65); ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.restore();
    outline(ctx, r, lw);
  };

  // 27. Boson Star: ghostly translucent nested quantum standing-wave rings (no solid core!)
  E.boson_star = 1.42;
  D.boson_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.42 * hk, 0.5);
    for (var i = 4; i >= 1; i--) {
      var rr = r * (i * 0.27) * (1 + 0.04 * Math.sin(t * 4 - i));
      ctx.beginPath();
      for (var s = 0; s <= 40; s++) {
        var a = s / 40 * TAU, w = rr * (1 + 0.07 * Math.sin(a * (i + 2) + t * (i % 2 ? 2.4 : -2)));
        ctx[s ? 'lineTo' : 'moveTo'](Math.cos(a) * w, Math.sin(a) * w);
      }
      ctx.closePath();
      ctx.fillStyle = PL.rgba(i % 2 ? P[0] : P[1], 0.28); ctx.fill();
      ctx.lineWidth = Math.max(1.8, lw * (i === 4 ? 0.9 : 0.55));
      ctx.strokeStyle = i === 4 ? INK : P[2]; ctx.stroke();
    }
    ctx.fillStyle = P[3]; star4(ctx, 0, 0, r * 0.34); ctx.fill();
  };

  // 28. Gravastar: dark energy vacuum core sealed inside a rainbow-reflecting mirrored bubble shell!
  E.gravastar = 1.3;
  D.gravastar = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.32 * hk, 0.38);
    // Dark energy vacuum interior
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    // Swirling dark-energy violet rings inside
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, TAU); ctx.clip();
    ctx.strokeStyle = PL.rgba(P[1], 0.55); ctx.lineWidth = Math.max(2, r * 0.06);
    for (var i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(Math.cos(t + i * 2) * r * 0.2, Math.sin(t + i * 2) * r * 0.2, r * (0.28 + i * 0.18), 0, TAU); ctx.stroke();
    }
    ctx.restore();
    // Ultra-thin iridescent mirrored shell ring!
    var mg = ctx.createLinearGradient(-r, -r, r, r);
    mg.addColorStop(0, P[2]); mg.addColorStop(0.5, P[3]); mg.addColorStop(1, P[1]);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.94, 0, TAU);
    ctx.lineWidth = Math.max(5, r * 0.16); ctx.strokeStyle = mg; ctx.stroke();
    shine(ctx, r, 0.85);
    outline(ctx, r, lw);
  };

  // 29. Herbig-Haro Jets: dark dusty cocoon pierced by twin emerald/magenta supersonic bow-shock arrows!
  E.herbig_haro = 2.35;
  D.herbig_haro = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.15, 1.15);
    ctx.save(); ctx.rotate(-0.42);
    // Twin supersonic jet shafts + bow-shock chevron heads!
    for (var s = -1; s <= 1; s += 2) {
      var len = r * 2.15 * sk;
      ctx.strokeStyle = s > 0 ? P[1] : P[2]; ctx.lineWidth = Math.max(4, r * 0.14); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * len * 0.88, 0); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.5, r * 0.05); ctx.stroke();
      // Glowing curved bow-shock chevron at tip!
      for (var b = 0; b < 2; b++) {
        var bx = s * len * (0.62 + b * 0.26), bsz = r * (0.38 - b * 0.06);
        ctx.beginPath(); ctx.moveTo(bx - s * bsz * 0.7, -bsz); ctx.quadraticCurveTo(bx + s * bsz * 0.45, 0, bx - s * bsz * 0.7, bsz);
        ctx.lineWidth = Math.max(4, lw * 1.1); ctx.strokeStyle = INK; ctx.stroke();
        ctx.lineWidth = Math.max(2.5, lw * 0.7); ctx.strokeStyle = s > 0 ? P[1] : P[2]; ctx.stroke();
      }
    }
    // Dark central dust cocoon disk
    ctx.fillStyle = P[0];
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.46, r * 0.78, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[3]; star4(ctx, 0, 0, r * 0.34); ctx.fill();
    ctx.restore();
  };

  // 30. Classical Nova Shell: tiny white dwarf at center of a crisp expanding firework ring!
  E.nova_shell = 1.75;
  D.nova_shell = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var p = 1 + 0.05 * Math.sin(t * 3.2);
    // Expanding turquoise & coral firework shock ring
    ctx.beginPath(); ctx.arc(0, 0, r * 1.42 * sk * p, 0, TAU);
    ctx.lineWidth = Math.max(7, r * 0.26); ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = Math.max(4.5, r * 0.17); ctx.strokeStyle = P[1]; ctx.stroke();
    ctx.setLineDash([r * 0.25, r * 0.2]);
    ctx.lineWidth = Math.max(3, r * 0.1); ctx.strokeStyle = P[2]; ctx.stroke();
    ctx.setLineDash([]);
    // Radiating firework sparks
    for (var i = 0; i < 8; i++) {
      var a = i * TAU / 8 + t * 0.5;
      ctx.fillStyle = P[3]; star4(ctx, Math.cos(a) * r * 1.42 * sk * p, Math.sin(a) * r * 1.42 * sk * p, r * 0.16); ctx.fill();
    }
    // Blazing white dwarf center
    if (hk > 0) halo(ctx, r * 0.36, P[0], 2.0 * hk, 0.65);
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, TAU); ctx.fill();
    outline(ctx, r * 0.36, lw * 0.8);
  };

  // 31. Zombie Star (LP 40-365): half-blasted white dwarf rocketing sideways with fiery wake!
  E.zombie_star = 2.0;
  D.zombie_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.15, 1.15);
    ctx.save(); ctx.rotate(-0.22);
    // Fiery rocket wake behind the kicked star!
    var fl = Math.sin(t * 9) * r * 0.14;
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.moveTo(0, -r * 0.62); ctx.lineTo(r * 1.85 * sk, fl); ctx.lineTo(0, r * 0.62); ctx.closePath(); ctx.fill();
    ctx.lineWidth = lw * 0.75; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.moveTo(0, -r * 0.34); ctx.lineTo(r * 1.25 * sk, fl * 0.6); ctx.lineTo(0, r * 0.34); ctx.closePath(); ctx.fill();
    // Chipped / half-blasted white-blue dwarf
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.68, 0.42, TAU - 0.42);
    ctx.lineTo(r * 0.34, -r * 0.14); ctx.lineTo(r * 0.48, 0.04 * r); ctx.lineTo(r * 0.32, r * 0.22);
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.15, r * 0.24, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // 32. Three-Body System: 3 colorful suns weaving braided figure-8 trails!
  E.triple_star = 1.95;
  D.triple_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Faint braided trefoil track
    ctx.strokeStyle = PL.rgba(P[3], 0.55); ctx.lineWidth = Math.max(2, r * 0.06);
    ctx.beginPath();
    for (var s = 0; s <= 48; s++) {
      var u = s / 48 * TAU;
      var tx = (Math.sin(u) + 0.5 * Math.sin(2 * u)) * r * 0.86 * sk;
      var ty = (Math.cos(u) - 0.5 * Math.cos(2 * u)) * r * 0.72 * sk;
      ctx[s ? 'lineTo' : 'moveTo'](tx, ty);
    }
    ctx.closePath(); ctx.stroke();
    for (var i = 0; i < 3; i++) {
      var ph = t * 1.2 + i * TAU / 3;
      var sx = (Math.sin(ph) + 0.5 * Math.sin(2 * ph)) * r * 0.86 * sk;
      var sy = (Math.cos(ph) - 0.5 * Math.cos(2 * ph)) * r * 0.72 * sk;
      var sr = r * (i === 0 ? 0.42 : i === 1 ? 0.34 : 0.3);
      ctx.save(); ctx.translate(sx, sy);
      if (hk > 0) halo(ctx, sr, P[i], 1.7 * hk, 0.5);
      ctx.fillStyle = P[i]; ctx.beginPath(); ctx.arc(0, 0, sr, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-sr * 0.24, -sr * 0.24, sr * 0.34, 0, TAU); ctx.fill();
      outline(ctx, sr, lw * 0.78);
      ctx.restore();
    }
  };

  // 33. Tabby's Star: flickering golden sun crossed by mysterious jagged shadowy dust/megastructure silhouettes!
  E.tabbys_star = 1.62;
  D.tabbys_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var dip = 0.84 + 0.16 * Math.sin(t * 5.2);
    if (hk > 0) halo(ctx, r * 0.86, P[1], 1.65 * hk * dip, 0.52);
    inSphere(ctx, r * 0.86, P[1], lw, function () {
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(-r * 0.16, -r * 0.16, r * 0.52, 0, TAU); ctx.fill();
    }, { noShadow: true });
    // Jagged dark transit silhouettes + cyan geometric plates orbiting in front!
    for (var i = 0; i < 6; i++) {
      var a = t * 0.9 + i * TAU / 6;
      var tx = Math.cos(a) * r * 1.24 * sk, ty = Math.sin(a) * r * 0.38 * sk;
      if (Math.sin(a) >= -0.2) {
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(i * 0.7);
        ctx.fillStyle = P[2];
        ctx.fillRect(-r * 0.18, -r * 0.11, r * 0.36, r * 0.22);
        ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(1.2, lw * 0.4);
        ctx.strokeRect(-r * 0.18, -r * 0.11, r * 0.36, r * 0.22);
        ctx.restore();
      }
    }
  };

  // 34. Magnetar Giant Flare: cracked neutron star unleashing a colossal asymmetric golden-violet gamma tsunami!
  E.magnetar_flare = 2.15;
  D.magnetar_flare = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Colossal asymmetric gamma-tsunami arc erupting to upper-right!
    for (var w = 0; w < 3; w++) {
      var p = ((t * 0.9 + w * 0.33) % 1), rad = r * (0.65 + p * 1.45) * sk;
      ctx.beginPath(); ctx.arc(0, 0, rad, -1.25, 0.55);
      ctx.lineWidth = Math.max(3, r * 0.2 * (1 - p * 0.6));
      ctx.strokeStyle = PL.rgba(w % 2 ? P[2] : P[3], 0.9 * (1 - p * 0.75)); ctx.lineCap = 'round'; ctx.stroke();
    }
    if (hk > 0) halo(ctx, r * 0.6, P[1], 1.9 * hk, 0.55);
    inSphere(ctx, r * 0.6, P[0], lw, function () {
      // Glowing starquake crack across crust
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2.5, r * 0.09);
      ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.25); ctx.lineTo(0, 0); ctx.lineTo(r * 0.5, -r * 0.2); ctx.stroke();
    }, { noShadow: true });
  };

  // =========================================================================
  // FAMILY C: Iconic Real Nebulae (14) — every single one with its real shape!
  // =========================================================================

  // 35. Butterfly Nebula (NGC 6302): twin sweeping magenta-cyan wings from a pinched dark waist!
  E.butterfly_nebula = 1.65;
  D.butterfly_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var fl = 1 + 0.05 * Math.sin(t * 2.4);
    ctx.save(); ctx.rotate(-0.18);
    // Twin scalloped butterfly wings!
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(s * r * 0.7, -r * 0.95 * fl, s * r * 1.6, -r * 0.72 * fl, s * r * 1.32, 0);
      ctx.bezierCurveTo(s * r * 1.58, r * 0.72 * fl, s * r * 0.7, r * 0.95 * fl, 0, 0);
      ctx.closePath();
      var g = ctx.createRadialGradient(s * r * 0.45, 0, r * 0.1, s * r * 0.7, 0, r * 1.25);
      g.addColorStop(0, P[2]); g.addColorStop(0.5, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = lw * 0.88; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    }
    // Pinched dark equatorial dust waist
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.16, r * 0.56, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = lw * 0.75; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  };

  // 36. Cat's Eye Nebula: overlapping lacy teal & rose petal shells inside glass!
  E.cats_eye_nebula = 1.15;
  D.cats_eye_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      ctx.save(); ctx.rotate(t * 0.35);
      for (var i = 0; i < 4; i++) {
        ctx.save(); ctx.rotate(i * Math.PI / 4);
        ctx.beginPath(); ctx.ellipse(0, 0, r * 0.84, r * 0.34, 0, 0, TAU);
        ctx.lineWidth = Math.max(2.5, r * 0.08);
        ctx.strokeStyle = PL.rgba(i % 2 ? P[1] : P[2], 0.78); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = P[3]; star4(ctx, 0, 0, r * 0.28); ctx.fill();
      ctx.restore();
      orbDots(ctx, body, r, t, 12);
    }, P[1]);
  };

  // 37. Hourglass Nebula (MyCn 18): vivid crimson-emerald hourglass with staring central cyan eye!
  E.hourglass_nebula = 1.48;
  D.hourglass_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(0.16);
    // Upper & lower crimson-emerald hourglass bells
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.28, 0);
      ctx.bezierCurveTo(-r * 1.1, s * r * 0.55, -r * 0.95, s * r * 1.32, 0, s * r * 1.24);
      ctx.bezierCurveTo(r * 0.95, s * r * 1.32, r * 1.1, s * r * 0.55, r * 0.28, 0);
      ctx.closePath();
      var g = ctx.createLinearGradient(0, 0, 0, s * r * 1.25);
      g.addColorStop(0, P[1]); g.addColorStop(0.55, P[0]); g.addColorStop(1, '#8c1d40');
      ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.stroke();
    }
    // Staring pale-cyan inner eye at the pinched waist!
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.38, r * 0.26, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.11, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // 38. Crab Nebula: tangled fiery orange-red supernova filament web around a pulsing cyan pulsar heart!
  E.crab_nebula = 1.15;
  D.crab_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Glowing cyan pulsar wind interior
      halo(ctx, r * 0.35, P[2], 2.2, 0.72);
      // Tangled branching orange-red supernova filaments
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(2, r * 0.06); ctx.lineCap = 'round';
      for (var i = 0; i < 10; i++) {
        var a = i * TAU / 10 + t * 0.12;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.24, Math.sin(a) * r * 0.24);
        ctx.quadraticCurveTo(Math.cos(a + 0.5) * r * 0.58, Math.sin(a + 0.5) * r * 0.58, Math.cos(a - 0.2) * r * 0.86, Math.sin(a - 0.2) * r * 0.86);
        ctx.stroke();
      }
      ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, r * 0.24 * (0.9 + 0.15 * Math.sin(t * 8))); ctx.fill();
      orbDots(ctx, body, r, t, 14);
    }, P[1]);
  };

  // 39. Horsehead Nebula: dark sculpted rearing cosmic horsehead silhouette over glowing pink gas!
  E.horsehead_nebula = 1.15;
  D.horsehead_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, '#241226', lw, function () {
      // Glowing pink-crimson ionized curtain across top half
      var g = ctx.createLinearGradient(0, -r, 0, r * 0.4);
      g.addColorStop(0, P[0]); g.addColorStop(0.55, P[1]); g.addColorStop(1, '#241226');
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 1.45);
      // Sculpted rearing Horsehead dark nebula silhouette!
      ctx.fillStyle = P[2];
      ctx.beginPath();
      ctx.moveTo(-r * 0.9, r);
      ctx.lineTo(-r * 0.45, r * 0.25);
      ctx.quadraticCurveTo(-r * 0.28, -r * 0.35, -r * 0.08, -r * 0.58); // neck
      ctx.lineTo(-r * 0.02, -r * 0.72); // ear tip
      ctx.lineTo(r * 0.14, -r * 0.52); // brow
      ctx.lineTo(r * 0.48, -r * 0.26); // snout!
      ctx.quadraticCurveTo(r * 0.42, -r * 0.05, r * 0.22, -r * 0.08); // jaw
      ctx.quadraticCurveTo(r * 0.12, r * 0.15, r * 0.35, r * 0.45); // chest
      ctx.lineTo(r * 0.95, r);
      ctx.closePath(); ctx.fill();
      ctx.lineWidth = Math.max(1.6, r * 0.035); ctx.strokeStyle = P[3]; ctx.stroke();
      orbDots(ctx, body, r, t, 14);
    }, P[0]);
  };

  // 40. Helix Nebula ("Eye of God"): radial cometary-knot scarlet & aqua torus!
  E.helix_nebula = 1.15;
  D.helix_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Outer scarlet ring
      ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, TAU);
      ctx.lineWidth = r * 0.24; ctx.strokeStyle = PL.rgba(P[2], 0.78); ctx.stroke();
      // Inner aqua glow
      ctx.beginPath(); ctx.arc(0, 0, r * 0.52, 0, TAU);
      ctx.lineWidth = r * 0.22; ctx.strokeStyle = PL.rgba(P[1], 0.75); ctx.stroke();
      // Radial cometary knots pointing inward!
      ctx.save(); ctx.rotate(t * 0.15);
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(1.4, r * 0.032); ctx.lineCap = 'round';
      for (var i = 0; i < 18; i++) {
        var a = i * TAU / 18;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.44, Math.sin(a) * r * 0.44); ctx.lineTo(Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64); ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.09, 0, TAU); ctx.fill();
    }, P[1]);
  };

  // 41. Smoke Ring Nebula (M57): freestanding tilted rainbow-banded cosmic donut!
  E.ring_nebula = 1.5;
  D.ring_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(-0.3 + Math.sin(t * 0.6) * 0.08);
    var bands = [[1.28, P[3]], [1.1, P[2]], [0.92, P[1]], [0.74, P[0]]];
    for (var i = 0; i < bands.length; i++) {
      ctx.beginPath(); ctx.ellipse(0, 0, r * bands[i][0], r * bands[i][0] * 0.68, 0, 0, TAU);
      ctx.lineWidth = Math.max(4, r * 0.22); ctx.strokeStyle = bands[i][1]; ctx.stroke();
    }
    // Crisp charcoal outer & inner donut outlines
    ctx.lineWidth = lw; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.38, r * 1.38 * 0.68, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.62, r * 0.62 * 0.68, 0, 0, TAU); ctx.stroke();
    // Tiny central white dwarf star
    ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, r * 0.24); ctx.fill();
    ctx.restore();
  };

  // 42. Red Rectangle Nebula: striking geometric crimson-and-gold X-shaped ladder!
  E.red_rectangle = 1.55;
  D.red_rectangle = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(Math.sin(t * 0.5) * 0.08);
    // Bold geometric X-cone silhouette
    ctx.beginPath();
    ctx.moveTo(-r * 0.96, -r * 1.18); ctx.lineTo(r * 0.96, -r * 1.18);
    ctx.lineTo(r * 0.26, 0); ctx.lineTo(r * 0.96, r * 1.18);
    ctx.lineTo(-r * 0.96, r * 1.18); ctx.lineTo(-r * 0.26, 0);
    ctx.closePath();
    var g = ctx.createLinearGradient(0, -r * 1.2, 0, r * 1.2);
    g.addColorStop(0, P[0]); g.addColorStop(0.5, P[1]); g.addColorStop(1, P[0]);
    ctx.fillStyle = g; ctx.fill();
    // Crisp golden horizontal ladder rungs!
    ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(2, r * 0.075);
    for (var k = -3; k <= 3; k++) {
      if (k === 0) continue;
      var y = k * r * 0.3, hw = (0.28 + Math.abs(k) * 0.2) * r;
      ctx.beginPath(); ctx.moveTo(-hw, y); ctx.lineTo(hw, y); ctx.stroke();
    }
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.96, -r * 1.18); ctx.lineTo(r * 0.96, -r * 1.18);
    ctx.lineTo(r * 0.26, 0); ctx.lineTo(r * 0.96, r * 1.18);
    ctx.lineTo(-r * 0.96, r * 1.18); ctx.lineTo(-r * 0.26, 0); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = P[3]; star4(ctx, 0, 0, r * 0.34); ctx.fill();
    ctx.restore();
  };

  // 43. Jellyfish Nebula: translucent glowing rose-aqua dome bell + wavy stardust tentacles!
  E.jellyfish_nebula = 1.62;
  D.jellyfish_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // 5 rippling wavy tentacles hanging below
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      var sx = i * r * 0.26;
      ctx.moveTo(sx, r * 0.05);
      for (var s = 1; s <= 12; s++) {
        var f = s / 12;
        ctx.lineTo(sx + Math.sin(f * 5 - t * 3 + i) * r * 0.16, r * 0.05 + f * r * 1.25);
      }
      ctx.lineWidth = Math.max(4, r * 0.14); ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
      ctx.lineWidth = Math.max(2.5, r * 0.085); ctx.strokeStyle = i % 2 ? P[1] : P[2]; ctx.stroke();
    }
    // Translucent arched jellyfish bell
    var pulse = 1 + 0.04 * Math.sin(t * 2.8);
    ctx.beginPath();
    ctx.arc(0, r * 0.08, r * 0.95 * pulse, Math.PI, 0);
    ctx.quadraticCurveTo(r * 0.45, r * 0.26, 0, r * 0.12);
    ctx.quadraticCurveTo(-r * 0.45, r * 0.26, -r * 0.95 * pulse, r * 0.08);
    ctx.closePath();
    var g = ctx.createRadialGradient(0, -r * 0.28, r * 0.1, 0, 0, r);
    g.addColorStop(0, P[3]); g.addColorStop(0.5, P[0]); g.addColorStop(1, P[1]);
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  };

  // 44. Boomerang Nebula: icy 1-Kelvin frosted crystalline bowtie!
  E.boomerang_nebula = 1.55;
  D.boomerang_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(-0.2);
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-r * 0.65, s * r * 0.65, -r * 0.48, s * r * 1.28);
      ctx.quadraticCurveTo(0, s * r * 1.05, r * 0.48, s * r * 1.28);
      ctx.quadraticCurveTo(r * 0.65, s * r * 0.65, 0, 0);
      ctx.closePath();
      ctx.fillStyle = s > 0 ? P[0] : P[2]; ctx.fill();
      ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    }
    // Frost snowflake star at center
    ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(2, r * 0.07);
    star6(ctx, 0, 0, r * 0.32);
    ctx.restore();
  };

  // 45. Veil Nebula: delicate electric cyan, coral, and gold silk ribbons in glass!
  E.veil_nebula = 1.15;
  D.veil_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      var cols = [P[1], P[2], P[3]];
      for (var i = 0; i < 3; i++) {
        ctx.beginPath();
        for (var s = 0; s <= 24; s++) {
          var f = s / 24, x = (f * 1.8 - 0.9) * r;
          var y = Math.sin(f * 4.5 + i * 1.3 + t * 0.7) * r * 0.42 + (i - 1) * r * 0.24;
          ctx[s ? 'lineTo' : 'moveTo'](x, y);
        }
        ctx.lineWidth = Math.max(4, r * 0.16); ctx.strokeStyle = PL.rgba(cols[i], 0.72); ctx.lineCap = 'round'; ctx.stroke();
        ctx.lineWidth = Math.max(1.5, r * 0.05); ctx.strokeStyle = '#ffffff'; ctx.stroke();
      }
      orbDots(ctx, body, r, t, 16);
    }, P[1]);
  };

  // 46. Bok Globule (Barnard 68): ink-black bumpy cloud silhouette rimmed in glowing gold!
  E.bok_globule = 1.36;
  D.bok_globule = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.42 * hk, 0.52);
    ctx.beginPath();
    var pts = [[0, -0.95], [0.65, -0.78], [0.95, -0.15], [0.8, 0.55], [0.22, 0.95], [-0.45, 0.88], [-0.92, 0.35], [-0.85, -0.45]];
    for (var i = 0; i < pts.length; i++) {
      var cur = pts[i], nxt = pts[(i + 1) % pts.length];
      var mx = (cur[0] + nxt[0]) * 0.5 * r, my = (cur[1] + nxt[1]) * 0.5 * r;
      if (i === 0) ctx.moveTo(mx, my);
      ctx.quadraticCurveTo(nxt[0] * r, nxt[1] * r, ((nxt[0] + pts[(i + 2) % pts.length][0]) * 0.5) * r, ((nxt[1] + pts[(i + 2) % pts.length][1]) * 0.5) * r);
    }
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.lineWidth = Math.max(4, lw * 1.4); ctx.strokeStyle = P[2]; ctx.stroke();
    ctx.lineWidth = Math.max(2, lw * 0.7); ctx.strokeStyle = INK; ctx.stroke();
    // Two baby protostars glimmering faintly from deep inside the ink cloud
    ctx.fillStyle = P[3];
    star4(ctx, -r * 0.2, -r * 0.1, r * 0.18 * (0.8 + 0.2 * Math.sin(t * 3))); ctx.fill();
    star4(ctx, r * 0.26, r * 0.18, r * 0.14 * (0.8 + 0.2 * Math.cos(t * 2.5))); ctx.fill();
  };

  // 47. Carina Cosmic Cliffs (JWST): towering golden mountain dust ridge under 6-point diffraction stars!
  E.carina_cliffs = 1.15;
  D.carina_cliffs = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Towering layered golden dust mountains along bottom half
      ctx.fillStyle = P[1];
      ctx.beginPath();
      ctx.moveTo(-r, r); ctx.lineTo(-r, r * 0.05); ctx.lineTo(-r * 0.52, -r * 0.25);
      ctx.lineTo(-r * 0.12, r * 0.12); ctx.lineTo(r * 0.35, -r * 0.36); ctx.lineTo(r * 0.78, r * 0.08);
      ctx.lineTo(r, -r * 0.08); ctx.lineTo(r, r); ctx.closePath(); ctx.fill();
      ctx.lineWidth = Math.max(2.5, r * 0.065); ctx.strokeStyle = P[2]; ctx.stroke();
      // Signature JWST 6-point diffraction spike stars in the deep blue sky above!
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(1.5, r * 0.035);
      star6(ctx, -r * 0.36, -r * 0.55, r * 0.24 * (0.9 + 0.1 * Math.sin(t * 3)));
      ctx.strokeStyle = '#ffffff';
      star6(ctx, r * 0.16, -r * 0.62, r * 0.16);
      star6(ctx, r * 0.55, -r * 0.45, r * 0.18 * (0.9 + 0.1 * Math.cos(t * 2.5)));
    }, P[2]);
  };

  // 48. Owl Nebula (M97): soft emerald-teal glowing orb with 2 dark owl eyes peering out!
  E.owl_nebula = 1.22;
  D.owl_nebula = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.32 * hk, 0.42);
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, TAU); ctx.fill();
      // Two round dark owl-eye cavities!
      var blink = Math.abs(Math.sin(t * 0.55)) < 0.06 ? 0.15 : 1;
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.06, r * 0.22, r * 0.25 * blink, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.3, -r * 0.06, r * 0.22, r * 0.25 * blink, 0, 0, TAU); ctx.fill();
      // Tiny glowing white dwarf "beak" star between the eyes!
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, r * 0.14, r * 0.09, 0, TAU); ctx.fill();
    }, { noShadow: true });
  };

  // =========================================================================
  // FAMILY D: Bizarre Real Galaxies & Deep-Space Phenomena (14)
  // =========================================================================

  // 49. Hoag's Object: lone golden core floating inside a completely detached ring of blue stars!
  E.hoags_object = 1.15;
  D.hoags_object = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Detached blue-star outer ring!
      ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, TAU);
      ctx.lineWidth = r * 0.15; ctx.strokeStyle = PL.rgba(P[2], 0.85); ctx.stroke();
      // Tiny blue stars sparkling around the ring
      for (var i = 0; i < 14; i++) {
        var a = i * TAU / 14 + t * 0.35;
        ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, r * 0.032, 0, TAU); ctx.fill();
      }
      // Isolated golden galactic core suspended in the empty dark center!
      halo(ctx, r * 0.25, P[1], 1.8, 0.7);
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, TAU); ctx.fill();
    }, P[2]);
  };

  // 50. Sombrero Galaxy (M104): glowing golden dome halo sliced edge-on by a wide dark dust brim!
  E.sombrero_galaxy = 1.92;
  D.sombrero_galaxy = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ctx.save(); ctx.rotate(-0.14);
    if (hk > 0) halo(ctx, r * 0.88, P[1], 1.55 * hk, 0.55);
    // Warm golden domed galactic bulge
    ctx.fillStyle = P[0];
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.92, r * 0.64, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.stroke();
    // Crisp wide dark-dust sombrero brim slicing right across the equator!
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.ellipse(0, r * 0.04, r * 1.72 * sk, r * 0.24 * sk, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.stroke();
    // Bright golden light rim inside the brim
    ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(2, r * 0.06);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.48 * sk, r * 0.14 * sk, 0, Math.PI, TAU); ctx.stroke();
    ctx.restore();
  };

  // 51. Cartwheel Galaxy: glowing outer ring + radial wagon-wheel spokes linking hub to rim!
  E.cartwheel_galaxy = 1.15;
  D.cartwheel_galaxy = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      ctx.save(); ctx.rotate(t * 0.35);
      // 8 curved wagon-wheel spokes
      ctx.strokeStyle = PL.rgba(P[2], 0.72); ctx.lineWidth = Math.max(2, r * 0.055);
      for (var i = 0; i < 8; i++) {
        var a = i * TAU / 8;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(Math.cos(a + 0.35) * r * 0.42, Math.sin(a + 0.35) * r * 0.42, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
        ctx.stroke();
      }
      // Bright outer starburst rim
      ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, TAU);
      ctx.lineWidth = r * 0.12; ctx.strokeStyle = P[1]; ctx.stroke();
      // Golden inner ring & hub
      ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, TAU);
      ctx.lineWidth = r * 0.07; ctx.strokeStyle = P[3]; ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.12, 0, TAU); ctx.fill();
      ctx.restore();
    }, P[1]);
  };

  // 52. Antennae Galaxies: two colliding cores flinging sweeping pink & blue tidal antennae!
  E.antennae_galaxies = 1.85;
  D.antennae_galaxies = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ctx.save(); ctx.rotate(Math.sin(t * 0.4) * 0.1);
    // Two long graceful sweeping tidal antenna arcs!
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 0.1); ctx.bezierCurveTo(-r * 1.1, -r * 1.1, r * 0.5, -r * 1.65 * sk, r * 1.45 * sk, -r * 0.95 * sk);
    ctx.lineWidth = r * 0.22; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = r * 0.13; ctx.strokeStyle = P[1]; ctx.stroke();

    ctx.beginPath(); ctx.moveTo(r * 0.2, r * 0.1); ctx.bezierCurveTo(r * 1.1, r * 1.1, -r * 0.5, r * 1.65 * sk, -r * 1.45 * sk, r * 0.95 * sk);
    ctx.lineWidth = r * 0.22; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = r * 0.13; ctx.strokeStyle = P[2]; ctx.stroke();
    // Colliding bright twin galactic cores
    [[-r * 0.3, -r * 0.15, P[1]], [r * 0.3, r * 0.15, P[2]]].forEach(function (c) {
      ctx.fillStyle = c[2]; ctx.beginPath(); ctx.arc(c[0], c[1], r * 0.42, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(c[0], c[1], r * 0.18, 0, TAU); ctx.fill();
    });
    ctx.restore();
  };

  // 53. Jellyfish Galaxy: streaking golden disk stripped into trailing blue star-forming tentacles!
  E.jellyfish_galaxy = 1.95;
  D.jellyfish_galaxy = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ctx.save(); ctx.rotate(-0.25);
    // Long stripped blue star-forming streamers trailing to the right!
    for (var i = -2; i <= 2; i++) {
      var y0 = i * r * 0.22;
      ctx.beginPath(); ctx.moveTo(0, y0);
      ctx.quadraticCurveTo(r * 0.9 * sk, y0 + Math.sin(t * 2.5 + i) * r * 0.2, r * 1.75 * sk, y0 + i * r * 0.14);
      ctx.lineWidth = Math.max(4, r * 0.12); ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
      ctx.lineWidth = Math.max(2.5, r * 0.075); ctx.strokeStyle = i % 2 ? P[3] : P[2]; ctx.stroke();
    }
    // Tilted golden spiral galaxy head
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.ellipse(-r * 0.25, 0, r * 0.45, r * 0.85, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-r * 0.25, 0, r * 0.2, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // 54. Globular Cluster: glittering dense diamond-snowball of 45+ golden stars in glass!
  E.globular_cluster = 1.15;
  D.globular_cluster = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      halo(ctx, r * 0.38, P[2], 2.1, 0.65);
      var rng = PL.rng(body.spec.seed ^ 0x4444);
      for (var i = 0; i < 48; i++) {
        var rad = Math.pow(rng(), 1.45) * r * 0.86, a = rng() * TAU + t * (0.1 + (1 - rad / r) * 0.18);
        var sx = Math.cos(a) * rad, sy = Math.sin(a) * rad;
        var sz = r * (0.025 + (1 - rad / r) * 0.045) * (0.75 + 0.25 * Math.sin(t * 3 + i));
        ctx.fillStyle = i % 5 === 0 ? P[3] : i % 2 ? P[1] : P[2];
        ctx.beginPath(); ctx.arc(sx, sy, sz, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, r * 0.28); ctx.fill();
    }, P[2]);
  };

  // 55. Einstein Cross: warm golden lens galaxy flanked by 4 symmetrical mirrored cyan quasar lights!
  E.einstein_cross = 1.15;
  D.einstein_cross = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      ctx.save(); ctx.rotate(t * 0.22);
      // Faint lensed ring connecting the 4 quasar images
      ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, TAU);
      ctx.lineWidth = Math.max(1.5, r * 0.035); ctx.strokeStyle = PL.rgba(P[3], 0.55); ctx.stroke();
      // 4 bright symmetrical cyan quasar star-images!
      for (var i = 0; i < 4; i++) {
        var a = i * Math.PI / 2;
        var qx = Math.cos(a) * r * 0.56, qy = Math.sin(a) * r * 0.56;
        ctx.fillStyle = P[2]; star4(ctx, qx, qy, r * 0.26 * (0.9 + 0.1 * Math.sin(t * 4 + i))); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(qx, qy, r * 0.07, 0, TAU); ctx.fill();
      }
      // Central warm golden foreground lens galaxy
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.24, 0, TAU); ctx.fill();
      ctx.restore();
    }, P[2]);
  };

  // 56. Einstein Ring: crisp luminous cyan-gold gravitational lens circle around a warm galaxy!
  E.einstein_ring = 1.15;
  D.einstein_ring = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      var p = 1 + 0.03 * Math.sin(t * 2.5);
      // Glowing perfect Einstein Ring!
      ctx.beginPath(); ctx.arc(0, 0, r * 0.68 * p, 0, TAU);
      ctx.lineWidth = Math.max(5, r * 0.14); ctx.strokeStyle = PL.rgba(P[1], 0.42); ctx.stroke();
      ctx.lineWidth = Math.max(2.5, r * 0.065); ctx.strokeStyle = P[1]; ctx.stroke();
      ctx.lineWidth = Math.max(1.2, r * 0.025); ctx.strokeStyle = P[3]; ctx.stroke();
      // Central foreground golden lensing galaxy
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.26, r * 0.19, -0.3, 0, TAU); ctx.fill();
      orbDots(ctx, body, r, t, 12);
    }, P[1]);
  };

  // 57. Blazar: head-on blinding concentric flare rings & sharp 8-point lens spikes!
  E.blazar = 1.95;
  D.blazar = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    if (hk > 0) halo(ctx, r, P[1], 2.0 * hk, 0.6);
    // Concentric head-on jet shock rings
    for (var i = 0; i < 3; i++) {
      var f = ((t * 0.9 + i / 3) % 1);
      ctx.beginPath(); ctx.arc(0, 0, r * (0.4 + f * 1.35) * sk, 0, TAU);
      ctx.lineWidth = Math.max(2, r * 0.09 * (1 - f)); ctx.strokeStyle = PL.rgba(i % 2 ? P[1] : P[2], 0.9 * (1 - f)); ctx.stroke();
    }
    // Blinding 8-point diffraction spikes pointing straight at the viewer!
    ctx.save(); ctx.rotate(t * 0.4);
    ctx.fillStyle = P[1]; star4(ctx, 0, 0, r * 1.85 * sk); ctx.fill();
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = P[2]; star4(ctx, 0, 0, r * 1.32 * sk); ctx.fill();
    ctx.restore();
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, TAU); ctx.fill();
    outline(ctx, r * 0.56, lw * 0.85);
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, TAU); ctx.fill();
  };

  // 58. Microquasar: tiny black hole stealing blue gas from a star + firing helical mini-jets!
  E.microquasar = 2.05;
  D.microquasar = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Donor blue star on left
    ctx.save(); ctx.translate(-r * 0.88 * sk, r * 0.15);
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, TAU); ctx.fill();
    outline(ctx, r * 0.36, lw * 0.78);
    ctx.restore();
    // Siphon arc into mini black hole
    ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(3, r * 0.1);
    ctx.beginPath(); ctx.moveTo(-r * 0.55 * sk, r * 0.12); ctx.quadraticCurveTo(-r * 0.1, -r * 0.22, r * 0.35 * sk, 0); ctx.stroke();
    // Mini black hole + corkscrew helical jets on right!
    ctx.save(); ctx.translate(r * 0.42 * sk, 0);
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      for (var k = 0; k <= 16; k++) {
        var f = k / 16;
        ctx[k ? 'lineTo' : 'moveTo'](Math.sin(f * 10 - t * 8) * r * 0.16 * f, s * (r * 0.2 + f * r * 1.35 * sk));
      }
      ctx.lineWidth = Math.max(2.5, lw * 0.75); ctx.strokeStyle = P[3]; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.62, r * 0.2, 0, 0, TAU);
    ctx.lineWidth = Math.max(4, lw * 1.2); ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = Math.max(2.5, lw * 0.75); ctx.strokeStyle = P[2]; ctx.stroke();
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, TAU); ctx.fill();
    outline(ctx, r * 0.28, lw * 0.7);
    ctx.restore();
  };

  // 59. Cosmic String: vibrating iridescent spacetime crack warping a background grid inside glass!
  E.cosmic_string = 1.15;
  D.cosmic_string = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Warped spacetime grid lines bending toward the string!
      ctx.strokeStyle = 'rgba(130,170,255,0.28)'; ctx.lineWidth = Math.max(1, r * 0.024);
      for (var g = -3; g <= 3; g++) {
        var y = g * r * 0.26;
        ctx.beginPath(); ctx.moveTo(-r, y); ctx.quadraticCurveTo(0, y * 0.65, r, y); ctx.stroke();
      }
      // Vibrating iridescent cosmic string slicing vertically!
      var cols = [P[1], P[2], P[3]];
      for (var c = 0; c < 3; c++) {
        ctx.beginPath();
        for (var s = 0; s <= 24; s++) {
          var f = s / 24, y2 = (f * 2 - 1) * r;
          var x2 = Math.sin(f * 8 + t * 7 + c * 1.5) * r * (0.12 - c * 0.03);
          ctx[s ? 'lineTo' : 'moveTo'](x2, y2);
        }
        ctx.lineWidth = Math.max(2, r * (0.1 - c * 0.025)); ctx.strokeStyle = cols[c]; ctx.stroke();
      }
    }, P[1]);
  };

  // 60. False Vacuum Decay Bubble: expanding violet physics-rewriting sphere shattering polygons around it!
  E.vacuum_decay = 1.68;
  D.vacuum_decay = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var pulse = 1 + 0.05 * Math.sin(t * 4);
    // Shattering reality shards flying off the bubble boundary!
    for (var i = 0; i < 8; i++) {
      var a = i * TAU / 8 + t * 0.6, d = r * (1.28 + 0.14 * Math.sin(t * 3 + i)) * sk;
      ctx.save(); ctx.translate(Math.cos(a) * d, Math.sin(a) * d); ctx.rotate(a + t);
      ctx.fillStyle = i % 2 ? P[1] : P[2];
      ctx.beginPath(); ctx.moveTo(0, -r * 0.16); ctx.lineTo(r * 0.15, r * 0.12); ctx.lineTo(-r * 0.15, r * 0.12); ctx.closePath();
      ctx.fill(); ctx.lineWidth = Math.max(1.5, lw * 0.5); ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
    if (hk > 0) halo(ctx, r * 0.92, P[0], 1.55 * hk, 0.55);
    inSphere(ctx, r * 0.92 * pulse, P[0], lw, function () {
      // Inner rewritten-physics wireframe grid
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(1.5, r * 0.04);
      for (var k = 1; k <= 3; k++) { ctx.beginPath(); ctx.arc(0, 0, r * 0.26 * k, 0, TAU); ctx.stroke(); }
      ctx.fillStyle = P[3]; star4(ctx, 0, 0, r * 0.36); ctx.fill();
    }, { noShadow: true });
  };

  // 61. Alcubierre Warp Bubble: sleek capsule riding inside a contracted/expanded 3D wireframe warp saddle!
  E.alcubierre_warp = 1.82;
  D.alcubierre_warp = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ctx.save(); ctx.rotate(-0.2);
    // Warped spacetime wireframe waves (contracted in front, expanded behind!)
    for (var i = -2; i <= 2; i++) {
      var y = i * r * 0.32;
      ctx.beginPath();
      for (var s = 0; s <= 24; s++) {
        var f = s / 24, x = (f * 3.1 - 1.55) * r * sk;
        var pinch = Math.exp(-Math.pow((x + r * 0.35) / (r * 0.45), 2)) * (-0.52) + Math.exp(-Math.pow((x - r * 0.45) / (r * 0.5), 2)) * 0.65;
        ctx[s ? 'lineTo' : 'moveTo'](x, y * (1 + pinch));
      }
      ctx.lineWidth = Math.max(1.8, lw * 0.6); ctx.strokeStyle = i === 0 ? P[0] : PL.rgba(P[1], 0.85); ctx.stroke();
    }
    // Glowing warp-ring torus encircling the capsule!
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.35, r * 0.92, 0, 0, TAU);
    ctx.lineWidth = Math.max(5, lw * 1.4); ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = Math.max(3, lw * 0.85); ctx.strokeStyle = P[0]; ctx.stroke();
    // Sleek starship needle in the flat center
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.moveTo(-r * 0.72, 0); ctx.lineTo(r * 0.35, -r * 0.16); ctx.lineTo(r * 0.52, 0); ctx.lineTo(r * 0.35, r * 0.16); ctx.closePath();
    ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  };

  // 62. Primordial Micro Black Hole: tiny marble black hole sizzling with pastel Hawking radiation sparkles!
  E.primordial_bh = 1.62;
  D.primordial_bh = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Sizzling pastel Hawking particle pairs popping outward!
    for (var i = 0; i < 12; i++) {
      var p = ((t * 1.1 + i * 0.17) % 1), a = i * TAU / 12 + p * 0.6;
      var d = r * (0.55 + p * 1.05) * sk;
      ctx.fillStyle = P[1 + (i % 3)];
      star4(ctx, Math.cos(a) * d, Math.sin(a) * d, r * 0.18 * (1 - p * 0.65)); ctx.fill();
    }
    if (hk > 0) halo(ctx, r * 0.56, P[2], 1.75 * hk, 0.55);
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(2.5, lw * 0.8); ctx.strokeStyle = P[1]; ctx.stroke();
  };

  // =========================================================================
  // FAMILY E: Real-Physics Sci-Fi Megastructures (10)
  // =========================================================================

  // 63. Dyson Swarm: blazing sun orbited by 18 tilted charcoal-outlined solar-sail mirror kites!
  E.dyson_swarm = 1.88;
  D.dyson_swarm = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var kites = [];
    for (var i = 0; i < 16; i++) {
      var ring = i % 3, a = t * (0.8 + ring * 0.25) + (i / 16) * TAU;
      var tilt = (ring - 1) * 0.62, rad = r * (1.28 + ring * 0.18) * sk;
      var lx = Math.cos(a) * rad, ly = Math.sin(a) * rad * 0.34;
      var kx = lx * Math.cos(tilt) - ly * Math.sin(tilt), ky = lx * Math.sin(tilt) + ly * Math.cos(tilt);
      kites.push({ x: kx, y: ky, z: Math.sin(a), ang: tilt + a * 0.3, col: i % 2 ? P[2] : P[3] });
    }
    function drawKite(k) {
      ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.ang);
      ctx.fillStyle = k.col;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.15); ctx.lineTo(r * 0.12, 0); ctx.lineTo(0, r * 0.15); ctx.lineTo(-r * 0.12, 0); ctx.closePath();
      ctx.fill(); ctx.lineWidth = Math.max(1.4, lw * 0.45); ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
    kites.forEach(function (k) { if (k.z < 0) drawKite(k); });
    if (hk > 0) halo(ctx, r * 0.64, P[0], 1.8 * hk, 0.55);
    inSphere(ctx, r * 0.64, P[0], lw, function () {
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.14, -r * 0.14, r * 0.34, 0, TAU); ctx.fill();
    }, { noShadow: true });
    kites.forEach(function (k) { if (k.z >= 0) drawKite(k); });
  };

  // 64. Matrioshka Brain: 4 nested concentric holographic circuit shells pulsing with data nodes!
  E.matrioshka_brain = 1.62;
  D.matrioshka_brain = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var radii = [1.4, 1.08, 0.76, 0.44];
    for (var i = 0; i < radii.length; i++) {
      var rr = r * radii[i] * sk, col = P[i % P.length];
      ctx.save(); ctx.rotate(t * (i % 2 ? 0.55 : -0.45) + i);
      ctx.beginPath();
      for (var s = 0; s < 6; s++) {
        var a = s * TAU / 6;
        ctx[s ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = PL.rgba(col, 0.16); ctx.fill();
      ctx.lineWidth = Math.max(3.5, lw * (1.1 - i * 0.14)); ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = Math.max(2, lw * (0.65 - i * 0.08)); ctx.strokeStyle = col; ctx.stroke();
      // Glowing circuit vertex nodes
      for (var n = 0; n < 6; n += 2) {
        var na = n * TAU / 6;
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(Math.cos(na) * rr, Math.sin(na) * rr, r * 0.075, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, r * 0.3); ctx.fill();
  };

  // 65. Shkadov Thruster: golden star beside a colossal parabolic silver mirror dish + thrust beam!
  E.shkadov_thruster = 1.95;
  D.shkadov_thruster = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Reflected photon thrust beam blasting rightward!
    var tg = ctx.createLinearGradient(0, 0, r * 1.85 * sk, 0);
    tg.addColorStop(0, PL.rgba(P[2], 0.78)); tg.addColorStop(1, PL.rgba(P[2], 0));
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(-r * 0.1, -r * 0.65); ctx.lineTo(r * 1.85 * sk, -r * 1.05); ctx.lineTo(r * 1.85 * sk, r * 1.05); ctx.lineTo(-r * 0.1, r * 0.65); ctx.closePath(); ctx.fill();
    // Colossal curved silver parabolic reflector dish on the left!
    ctx.beginPath();
    ctx.arc(r * 0.15, 0, r * 1.38 * sk, Math.PI * 0.62, Math.PI * 1.38);
    ctx.arc(r * 0.35, 0, r * 1.24 * sk, Math.PI * 1.38, Math.PI * 0.62, true);
    ctx.closePath();
    ctx.fillStyle = P[1]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // Steering golden star
    if (hk > 0) halo(ctx, r * 0.56, P[0], 1.7 * hk, 0.52);
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(r * 0.06, 0, r * 0.56, 0, TAU); ctx.fill();
    outline(ctx, r * 0.56, lw * 0.85);
  };

  // 66. Alderson Disk: giant tilted planetary vinyl platter painted with climate rings + bobbing central sun!
  E.alderson_disk = 2.05;
  D.alderson_disk = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    var sunY = Math.sin(t * 2.1) * r * 0.42;
    var cols = [P[4], P[1], P[2], P[3]];
    ringSlice(ctx, r, r * 0.58 * sk, r * 1.88 * sk, 0.42, cols, false, lw);
    if (sunY < 0) {
      if (hk > 0) halo(ctx, r * 0.34, P[0], 1.8 * hk, 0.55);
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, sunY, r * 0.34, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
    }
    ringSlice(ctx, r, r * 0.58 * sk, r * 1.88 * sk, 0.42, cols, true, lw);
    if (sunY >= 0) {
      if (hk > 0) halo(ctx, r * 0.34, P[0], 1.8 * hk, 0.55);
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, sunY, r * 0.34, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
    }
  };

  // 67. O'Neill Cylinder: rotating glass-and-steel space habitat drum with lush green window bands + angled mirror flaps!
  E.oneill_cylinder = 1.82;
  D.oneill_cylinder = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(-0.32);
    // 2 angled sunlight mirror flaps attached to rear end!
    for (var s = -1; s <= 1; s += 2) {
      ctx.fillStyle = P[3];
      ctx.beginPath();
      ctx.moveTo(r * 0.86, s * r * 0.44); ctx.lineTo(r * 1.48, s * r * 0.92);
      ctx.lineTo(r * 1.24, s * r * 0.96); ctx.lineTo(r * 0.62, s * r * 0.46); ctx.closePath();
      ctx.fill(); ctx.lineWidth = lw * 0.78; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    }
    // Cylinder drum body
    var cw = r * 1.7, ch = r * 0.92;
    ctx.beginPath();
    ctx.moveTo(-cw * 0.5, -ch * 0.5); ctx.lineTo(cw * 0.5, -ch * 0.5);
    ctx.ellipse(cw * 0.5, 0, r * 0.24, ch * 0.5, 0, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(-cw * 0.5, ch * 0.5);
    ctx.ellipse(-cw * 0.5, 0, r * 0.24, ch * 0.5, 0, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.save(); ctx.clip();
    // Alternating spinning lush green/river glass window panels!
    var off = ((t * 0.35) % 1) * ch;
    for (var b = -1; b <= 2; b++) {
      var by = -ch * 0.5 + b * ch * 0.46 + (off % (ch * 0.46)) - ch * 0.2;
      ctx.fillStyle = b % 2 ? P[1] : P[2];
      ctx.fillRect(-cw * 0.55, by, cw * 1.1, ch * 0.22);
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.2, lw * 0.45);
      ctx.strokeRect(-cw * 0.55, by, cw * 1.1, ch * 0.22);
    }
    ctx.restore();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    // Front endcap ellipse
    ctx.fillStyle = '#aeb8c7';
    ctx.beginPath(); ctx.ellipse(-cw * 0.5, 0, r * 0.24, ch * 0.5, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  };

  // 68. Stanford Torus (Space Wheel): classic spoked white-and-gold rotating wheel station!
  E.stanford_torus = 1.52;
  D.stanford_torus = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(t * 0.55);
    // 6 radial spokes connecting central hub to outer wheel
    for (var i = 0; i < 6; i++) {
      var a = i * TAU / 6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 1.18, Math.sin(a) * r * 1.18);
      ctx.lineWidth = Math.max(5, r * 0.16); ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = Math.max(3, r * 0.09); ctx.strokeStyle = P[0]; ctx.stroke();
    }
    // Outer rotating habitat ring
    ctx.beginPath(); ctx.arc(0, 0, r * 1.18, 0, TAU);
    ctx.lineWidth = Math.max(9, r * 0.34); ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = Math.max(6, r * 0.24); ctx.strokeStyle = P[0]; ctx.stroke();
    // Window band + gold accents
    ctx.setLineDash([r * 0.22, r * 0.14]);
    ctx.lineWidth = Math.max(3, r * 0.1); ctx.strokeStyle = P[2]; ctx.stroke();
    ctx.setLineDash([]);
    // Central docking hub
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, TAU); ctx.fill();
    outline(ctx, r * 0.34, lw * 0.85);
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // 69. Topopolis ("Cosmic Noodle"): braided trefoil habitat tube knotted around a tiny star!
  E.topopolis = 1.68;
  D.topopolis = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ctx.save(); ctx.rotate(t * 0.35);
    ctx.beginPath();
    for (var i = 0; i <= 72; i++) {
      var u = i / 72 * TAU;
      var kx = (Math.sin(u) + 2 * Math.sin(2 * u)) * r * 0.45 * sk;
      var ky = (Math.cos(u) - 2 * Math.cos(2 * u)) * r * 0.45 * sk;
      ctx[i ? 'lineTo' : 'moveTo'](kx, ky);
    }
    ctx.closePath();
    ctx.lineWidth = Math.max(9, r * 0.34); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.lineWidth = Math.max(6, r * 0.24); ctx.strokeStyle = P[0]; ctx.stroke();
    ctx.setLineDash([r * 0.2, r * 0.16]);
    ctx.lineWidth = Math.max(3, r * 0.11); ctx.strokeStyle = P[1]; ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    if (hk > 0) halo(ctx, r * 0.3, P[3], 1.8 * hk, 0.55);
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, TAU); ctx.fill();
    outline(ctx, r * 0.3, lw * 0.8);
  };

  // 70. Orbital Ring World: lush Earth-like planet girdled by a gleaming steel orbital ring + 4 space-elevator tethers!
  E.orbital_ring = 1.85;
  D.orbital_ring = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ringSlice(ctx, r, r * 1.44 * sk, r * 1.66 * sk, 0.32, [P[2], P[3]], false, lw);
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.28, -r * 0.18, r * 0.42, r * 0.3, 0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.32, r * 0.24, r * 0.4, r * 0.26, -0.25, 0, TAU); ctx.fill();
    });
    // 4 crisp space-elevator tethers anchoring planet surface to orbital ring!
    var tAngs = [0.25, 1.1, 2.05, 2.9];
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2.2, lw * 0.68);
    tAngs.forEach(function (a) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.3);
      ctx.lineTo(Math.cos(a) * r * 1.54 * sk, Math.sin(a) * r * 1.54 * 0.32 * sk);
      ctx.stroke();
    });
    ringSlice(ctx, r, r * 1.44 * sk, r * 1.66 * sk, 0.32, [P[2], P[3]], true, lw);
  };

  // 71. Penrose Engine ("Black Hole Bomb"): spinning black hole caged inside a golden mirrored geodesic shell leaking energy beams!
  E.penrose_engine = 1.75;
  D.penrose_engine = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Amplified cyan-gold energy beams leaking through mirror shutters!
    for (var b = 0; b < 4; b++) {
      var ba = b * Math.PI / 2 + t * 0.5;
      ctx.strokeStyle = b % 2 ? P[3] : P[2]; ctx.lineWidth = Math.max(3, r * 0.1); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(Math.cos(ba) * r * 0.9, Math.sin(ba) * r * 0.9); ctx.lineTo(Math.cos(ba) * r * 1.65 * sk, Math.sin(ba) * r * 1.65 * sk); ctx.stroke();
    }
    // Spinning black hole inside
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.66, 0, TAU); ctx.fill();
    ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(3, r * 0.08); ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, TAU); ctx.stroke();
    // Mirrored octagonal geodesic cage!
    ctx.save(); ctx.rotate(-t * 0.4);
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = i * TAU / 8;
      ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 1.18 * sk, Math.sin(a) * r * 1.18 * sk);
    }
    ctx.closePath();
    ctx.lineWidth = Math.max(6, lw * 1.6); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.lineWidth = Math.max(3.5, lw * 0.95); ctx.strokeStyle = P[2]; ctx.stroke();
    ctx.restore();
  };

  // 72. Kardashev Citadel: floating multi-tiered golden-obsidian crystal prism spires around a tiny singularity!
  E.kardashev_spire = 1.72;
  D.kardashev_spire = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var bob = Math.sin(t * 2) * r * 0.07;
    if (hk > 0) halo(ctx, r * 0.6, P[2], 1.8 * hk, 0.5);
    // Upper & lower floating obsidian-gold crystal pyramid spires!
    for (var s = -1; s <= 1; s += 2) {
      ctx.save(); ctx.translate(0, s * (r * 0.34 + bob * 0.5));
      ctx.beginPath();
      ctx.moveTo(0, s * r * 1.24); ctx.lineTo(-r * 0.66, 0); ctx.lineTo(0, -s * r * 0.22); ctx.lineTo(r * 0.66, 0); ctx.closePath();
      ctx.fillStyle = P[0]; ctx.fill();
      ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      // Golden inlay ribs
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(2, lw * 0.65);
      ctx.beginPath(); ctx.moveTo(0, s * r * 1.1); ctx.lineTo(0, -s * r * 0.14); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.48, s * r * 0.25); ctx.lineTo(r * 0.48, s * r * 0.25); ctx.stroke();
      ctx.restore();
    }
    // Floating captured cyan-magenta singularity suspended between the spires!
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, TAU); ctx.fill();
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, TAU); ctx.fill();
    outline(ctx, r * 0.28, lw * 0.78);
  };

  // =========================================================================
  // FAMILY F: Fictional Planets, Sci-Fi Icons & Easter Eggs! (28)
  // =========================================================================

  // 73. Death Star ("Battle Moon"): armored steel sphere + equatorial trench + concave superlaser dish + pulsing emerald laser!
  E.death_star = 1.75;
  D.death_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    inSphere(ctx, r, P[0], lw, function () {
      // Subtle hull panel grid lines
      ctx.strokeStyle = PL.rgba(P[2], 0.45); ctx.lineWidth = Math.max(1.2, r * 0.025);
      for (var p = -2; p <= 2; p++) {
        ctx.beginPath(); ctx.moveTo(-r, p * r * 0.34); ctx.lineTo(r, p * r * 0.34); ctx.stroke();
      }
      // Iconic dark equatorial trench!
      ctx.fillStyle = P[2]; ctx.fillRect(-r, -r * 0.075, r * 2, r * 0.15);
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.6, lw * 0.55);
      ctx.beginPath(); ctx.moveTo(-r, -r * 0.075); ctx.lineTo(r, -r * 0.075); ctx.moveTo(-r, r * 0.075); ctx.lineTo(r, r * 0.075); ctx.stroke();
      // Concave superlaser focus dish in upper hemisphere!
      var dx = r * 0.34, dy = -r * 0.38, dr = r * 0.32;
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(dx, dy, dr, 0, TAU); ctx.fill();
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(dx - dr * 0.12, dy - dr * 0.12, dr * 0.72, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(dx, dy, dr, 0, TAU); ctx.stroke();
      // Glowing emerald emitter core
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(dx, dy, dr * 0.24, 0, TAU); ctx.fill();
    });
    // Pulsing emerald green superlaser beam firing from the dish!
    var pulse = 0.55 + 0.45 * Math.sin(t * 3.8);
    if (pulse > 0.3 && sk > 0.2) {
      var bx = r * 0.34, by = -r * 0.38, ex = bx + r * 1.18 * sk, ey = by - r * 0.62 * sk;
      ctx.strokeStyle = PL.rgba(P[3], 0.42 * pulse); ctx.lineWidth = r * 0.24 * pulse; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2.5, r * 0.095 * pulse); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.2, r * 0.038 * pulse); ctx.stroke();
    }
  };

  // 74. Starkiller Base ("Star-Eater World"): snowy pine world split wide open by a blazing crimson trench + starlight siphon!
  E.starkiller_base = 1.92;
  D.starkiller_base = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Fiery orange starlight beam siphoning into the world from upper-right!
    ctx.strokeStyle = PL.rgba(P[3], 0.75); ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * 1.7 * sk, -r * 0.78 * sk); ctx.quadraticCurveTo(r * 0.9 * sk, -r * 0.1, r * 0.15, 0); ctx.stroke();
    ctx.strokeStyle = '#fff3b8'; ctx.lineWidth = r * 0.08; ctx.stroke();
    inSphere(ctx, r, P[0], lw, function () {
      // Pine-green forest patches on snowy surface
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.4, -r * 0.48, r * 0.42, r * 0.2, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.34, r * 0.5, r * 0.45, r * 0.22, 0.15, 0, TAU); ctx.fill();
      // Colossal glowing crimson equatorial oscillator trench!
      ctx.fillStyle = '#24181e'; ctx.fillRect(-r, -r * 0.18, r * 2, r * 0.36);
      ctx.fillStyle = P[2]; ctx.fillRect(-r, -r * 0.09, r * 2, r * 0.18);
      // Giant central crimson cannon bore
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(r * 0.16, 0, r * 0.24, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.stroke();
    });
  };

  // 75. Halo Ring ("Sacred Ring"): freestanding tilted gleaming titanium band with lush forests & blue rivers inside!
  E.halo_ring = 1.62;
  D.halo_ring = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(-0.38 + Math.sin(t * 0.5) * 0.06);
    var rx = r * 1.38, ry = r * 0.62, bh = r * 0.36;
    // Back inner visible terrain band (emerald forests + rivers!)
    ctx.beginPath();
    ctx.ellipse(0, -bh * 0.5, rx, ry, 0, Math.PI, TAU);
    ctx.lineTo(rx, bh * 0.5);
    ctx.ellipse(0, bh * 0.5, rx, ry, 0, TAU, Math.PI, true);
    ctx.closePath();
    ctx.fillStyle = P[1]; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = P[2]; ctx.fillRect(-rx, -ry * 0.5, rx * 2, bh * 0.55);
    ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(-rx * 0.6, -ry, rx * 0.4, bh * 0.25);
    ctx.restore();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    // Front gleaming armored titanium outer hull!
    ctx.beginPath();
    ctx.ellipse(0, -bh * 0.5, rx, ry, 0, 0, Math.PI);
    ctx.lineTo(-rx, bh * 0.5);
    ctx.ellipse(0, bh * 0.5, rx, ry, 0, Math.PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    // Glowing cyan Forerunner trim strip on front hull
    ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2, r * 0.065);
    ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.98, ry * 0.98, 0, 0.22, Math.PI - 0.22); ctx.stroke();
    ctx.restore();
  };

  // 76. Borg Cube ("Assimilator Cube"): crisp 3D isometric dark-steel cube with pulsing neon-green tech grid!
  E.borg_cube = 1.48;
  D.borg_cube = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var s = r * 0.94, dx = s * 0.866, dy = s * 0.5;
    if (hk > 0) halo(ctx, r * 0.9, P[2], 1.4 * hk, 0.35);
    // 3 isometric cube faces
    var faces = [
      [[0, -s], [dx, -dy], [0, 0], [-dx, -dy], P[0]],
      [[-dx, -dy], [0, 0], [0, s], [-dx, dy], P[1]],
      [[dx, -dy], [dx, dy], [0, s], [0, 0], '#2c313a']
    ];
    faces.forEach(function (f) {
      ctx.beginPath(); ctx.moveTo(f[0][0], f[0][1]); ctx.lineTo(f[1][0], f[1][1]); ctx.lineTo(f[2][0], f[2][1]); ctx.lineTo(f[3][0], f[3][1]); ctx.closePath();
      ctx.fillStyle = f[4]; ctx.fill();
      ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    });
    // Pulsing emerald Borg circuit conduits across all 3 faces!
    var p = 0.65 + 0.35 * Math.sin(t * 4);
    ctx.strokeStyle = PL.rgba(P[2], p); ctx.lineWidth = Math.max(1.8, r * 0.05);
    for (var k = 1; k <= 2; k++) {
      var u = k / 3;
      // Left face grid
      ctx.beginPath(); ctx.moveTo(-dx * u, -dy * u); ctx.lineTo(-dx * u, s - dy * u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-dx, -dy + s * u); ctx.lineTo(0, s * u); ctx.stroke();
      // Right face grid
      ctx.beginPath(); ctx.moveTo(dx * u, -dy * u); ctx.lineTo(dx * u, s - dy * u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(dx, -dy + s * u); ctx.lineTo(0, s * u); ctx.stroke();
    }
    // Bright emerald glowing assimilation nodes
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.arc(-dx * 0.5, dy * 0.35, r * 0.11, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(dx * 0.48, -dy * 0.05, r * 0.09, 0, TAU); ctx.fill();
  };

  // 77. Cybertron ("Mecha Planet"): interlocking golden-silver armor plates + glowing cyan energon trenches + spires!
  E.cybertron = 1.38;
  D.cybertron = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // 6 metallic spire towers protruding around silhouette!
    for (var i = 0; i < 6; i++) {
      var a = i * TAU / 6 + 0.25;
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = i % 2 ? P[1] : P[0];
      ctx.fillRect(-r * 0.1, -r * 1.24, r * 0.2, r * 0.34);
      ctx.lineWidth = lw * 0.72; ctx.strokeStyle = INK; ctx.strokeRect(-r * 0.1, -r * 1.24, r * 0.2, r * 0.34);
      ctx.restore();
    }
    inSphere(ctx, r, P[0], lw, function () {
      // Interlocking metallic armor plates & cyan energon grooves
      ctx.fillStyle = P[3]; ctx.fillRect(-r, -r * 0.25, r * 2, r * 0.5);
      ctx.fillStyle = P[1]; ctx.fillRect(-r * 0.42, -r, r * 0.84, r * 2);
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(2.5, r * 0.075);
      ctx.beginPath(); ctx.arc(0, 0, r * 0.54, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, TAU); ctx.fill();
      outline(ctx, r * 0.2, lw * 0.6);
    });
  };

  // 78. Coruscant ("City Planet"): dark indigo world covered in glowing golden city grids + skyline spikes + traffic ring!
  E.coruscant = 1.52;
  D.coruscant = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Tiny skyscraper skyline spikes around rim
    for (var i = 0; i < 16; i++) {
      var a = i * TAU / 16 + rot * 0.5, h = r * (0.09 + (i % 3) * 0.055);
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = P[0]; ctx.fillRect(-r * 0.055, -r - h, r * 0.11, h + r * 0.05);
      ctx.lineWidth = Math.max(1.2, lw * 0.45); ctx.strokeStyle = INK; ctx.strokeRect(-r * 0.055, -r - h, r * 0.11, h + r * 0.05);
      ctx.restore();
    }
    inSphere(ctx, r, P[0], lw, function () {
      // Glowing golden ecumenopolis street grid!
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(1.6, r * 0.04);
      for (var k = -2; k <= 2; k++) {
        ctx.beginPath(); ctx.moveTo(-r, k * r * 0.32); ctx.lineTo(r, k * r * 0.32); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(k * r * 0.34, -r); ctx.lineTo(k * r * 0.34, r); ctx.stroke();
      }
      // Bright amber metropolitan hubs
      var hubs = [[-0.35, -0.3], [0.32, 0.28], [0, 0], [-0.28, 0.36], [0.42, -0.25]];
      hubs.forEach(function (h) {
        ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(h[0] * r, h[1] * r, r * 0.12, 0, TAU); ctx.fill();
        ctx.fillStyle = '#fff5cc'; ctx.beginPath(); ctx.arc(h[0] * r, h[1] * r, r * 0.05, 0, TAU); ctx.fill();
      });
    }, { noShadow: true });
    // Dotted cyan orbital traffic lane!
    ctx.save(); ctx.rotate(-0.18);
    ctx.setLineDash([r * 0.1, r * 0.12]); ctx.lineDashOffset = -t * 18;
    ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2, r * 0.055);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.38 * sk, r * 0.42 * sk, 0, 0, TAU); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  };

  // 79. Pandora ("Bioluminescent Moon"): twilight teal jungle moon with glowing magenta flora + hovering floating islands!
  E.pandora_world = 1.62;
  D.pandora_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[3], 1.35 * hk, 0.38);
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.25, -r * 0.12, r * 0.55, r * 0.38, 0.25, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.32, r * 0.28, r * 0.48, r * 0.32, -0.2, 0, TAU); ctx.fill();
      // Bioluminescent magenta & cyan jungle glowing veins
      var pts = [[-0.35, -0.18], [-0.12, 0.05], [0.28, 0.25], [0.42, -0.22], [-0.22, 0.42]];
      pts.forEach(function (q, idx) {
        ctx.fillStyle = idx % 2 ? P[2] : P[3];
        ctx.beginPath(); ctx.arc(q[0] * r, q[1] * r, r * (0.08 + 0.025 * Math.sin(t * 3 + idx)), 0, TAU); ctx.fill();
      });
    });
    // 3 floating Hallelujah mountain islands hovering above the rim!
    var isles = [[-0.75, -0.95, 0.24], [0.82, -0.78, 0.22], [0.05, -1.24, 0.26]];
    isles.forEach(function (q, idx) {
      var iy = q[1] * r + Math.sin(t * 2 + idx * 1.8) * r * 0.07;
      var ix = q[0] * r, s = q[2] * r;
      ctx.fillStyle = '#5c4f4a';
      ctx.beginPath(); ctx.moveTo(ix - s, iy); ctx.lineTo(ix + s, iy); ctx.lineTo(ix, iy + s * 1.15); ctx.closePath();
      ctx.fill(); ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      // Lush bioluminescent cap on top of floating rock
      ctx.fillStyle = idx === 2 ? P[2] : P[1];
      ctx.beginPath(); ctx.ellipse(ix, iy, s * 1.05, s * 0.36, 0, 0, TAU); ctx.fill(); ctx.stroke();
    });
  };

  // 80. Arrakis ("Spice Planet"): sculpted ochre sand world glittering with blue spice storms + twin desert moons!
  E.arrakis_dune = 1.78;
  D.arrakis_dune = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    inSphere(ctx, r, P[0], lw, function () {
      // Sweeping golden-ochre dune ridges
      ctx.fillStyle = P[1];
      for (var i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(-r, i * r * 0.42);
        ctx.quadraticCurveTo(0, i * r * 0.42 - r * 0.24, r, i * r * 0.42 + r * 0.12);
        ctx.lineTo(r, i * r * 0.42 + r * 0.26);
        ctx.quadraticCurveTo(0, i * r * 0.42 - r * 0.08, -r, i * r * 0.42 + r * 0.15);
        ctx.closePath(); ctx.fill();
      }
      // Glittering blue "Eyes of Ibad" spice-dust sparkles!
      for (var s = 0; s < 8; s++) {
        var sx = Math.sin(s * 2.1 + t * 0.6) * r * 0.62, sy = Math.cos(s * 1.7) * r * 0.56;
        ctx.fillStyle = P[2]; star4(ctx, sx, sy, r * 0.11 * (0.7 + 0.3 * Math.sin(t * 4 + s))); ctx.fill();
      }
    });
    // Twin small desert moons
    tinyMoon(ctx, -r * 1.32 * sk, -r * 0.68 * sk, r * 0.19, P[3], lw);
    tinyMoon(ctx, r * 1.28 * sk, r * 0.52 * sk, r * 0.14, P[1], lw);
  };

  // 81. Mustafar ("Volcanic Forge World"): pitch-black basalt world split by blazing lava rivers + tiny steel refinery towers!
  E.mustafar_forge = 1.48;
  D.mustafar_forge = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.38 * hk, 0.46);
    // Steel refinery towers & collector arms jutting off top rim!
    [-0.55, 0.2, 0.85].forEach(function (a, i) {
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = P[3];
      ctx.fillRect(-r * 0.08, -r * 1.28, r * 0.16, r * 0.36);
      ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.strokeRect(-r * 0.08, -r * 1.28, r * 0.16, r * 0.36);
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, -r * 1.32, r * 0.075, 0, TAU); ctx.fill();
      ctx.restore();
    });
    inSphere(ctx, r, P[0], lw, function () {
      // Blazing diagonal lava rivers!
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(4, r * 0.15); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.3); ctx.quadraticCurveTo(0, r * 0.25, r * 0.9, -r * 0.15); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.65); ctx.quadraticCurveTo(r * 0.15, r * 0.1, r * 0.75, r * 0.52); ctx.stroke();
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(2, r * 0.06);
      ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.3); ctx.quadraticCurveTo(0, r * 0.25, r * 0.9, -r * 0.15); ctx.stroke();
    }, { noShadow: true });
  };

  // 82. Kamino ("Storm Ocean World"): slate storm ocean with white cyclones, crackling lightning & sleek stilt domes!
  E.kamino_storm = 1.48;
  D.kamino_storm = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Sleek white stilt-dome cities perched along the top ocean horizon!
    [-0.45, 0.35].forEach(function (a) {
      ctx.save(); ctx.rotate(a);
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2.5, lw * 0.75);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.92); ctx.lineTo(0, -r * 1.18); ctx.stroke();
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.ellipse(0, -r * 1.22, r * 0.24, r * 0.12, 0, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.65; ctx.stroke();
      ctx.restore();
    });
    inSphere(ctx, r, P[0], lw, function () {
      // Swirling stormy cyclones
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(2, r * 0.06); ctx.lineCap = 'round';
      [[-0.3, -0.1], [0.34, 0.25]].forEach(function (c, i) {
        ctx.save(); ctx.translate(c[0] * r, c[1] * r); ctx.rotate(t * (i ? -1.4 : 1.4));
        ctx.beginPath(); ctx.arc(0, 0, r * 0.26, 0, Math.PI * 1.45); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, r * 0.13, 1.5, Math.PI * 2.8); ctx.stroke();
        ctx.restore();
      });
      // Crackling cyan lightning bolt!
      if (Math.sin(t * 7) > 0.25) {
        ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2, r * 0.055);
        ctx.beginPath(); ctx.moveTo(r * 0.12, -r * 0.55); ctx.lineTo(-r * 0.06, -r * 0.2); ctx.lineTo(r * 0.1, -r * 0.12); ctx.lineTo(-r * 0.1, r * 0.22); ctx.stroke();
      }
    });
  };

  // 83. Discworld ("Turtle Discworld"): flat green-blue disc with rim waterfall atop 4 tiny elephants on a cosmic sea turtle!
  E.discworld_turtle = 1.78;
  D.discworld_turtle = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var swim = Math.sin(t * 2.2) * r * 0.08;
    // Giant cosmic sea turtle (Great A'Tuin) swimming beneath!
    ctx.save(); ctx.translate(0, r * 0.44);
    // Flippers
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.ellipse(-r * 0.95, r * 0.12 + swim, r * 0.42, r * 0.18, 0.45, 0, TAU); ctx.fill();
    ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.92, r * 0.14 - swim, r * 0.38, r * 0.16, -0.45, 0, TAU); ctx.fill(); ctx.stroke();
    // Turtle head poking out right!
    ctx.beginPath(); ctx.ellipse(r * 1.18, -r * 0.08, r * 0.3, r * 0.21, -0.1, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(r * 1.28, -r * 0.13, r * 0.045, 0, TAU); ctx.fill();
    // Domed turtle shell
    ctx.fillStyle = '#3b7352';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.96, r * 0.46, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // 4 tiny elephants standing on the turtle's shell holding up the Disc!
    var exs = [-0.58, -0.2, 0.2, 0.58];
    exs.forEach(function (ex) {
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.roundRect(ex * r - r * 0.13, -r * 0.18, r * 0.26, r * 0.34, r * 0.08); ctx.fill();
      ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.stroke();
    });
    // Cascading cyan rim waterfalls pouring off the edges of the Disc!
    ctx.strokeStyle = '#9ee8ff'; ctx.lineWidth = Math.max(2.5, r * 0.08); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 1.16, -r * 0.24); ctx.lineTo(-r * 1.24, r * 0.36 + Math.sin(t * 5) * r * 0.06); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 1.16, -r * 0.24); ctx.lineTo(r * 1.24, r * 0.34 - Math.sin(t * 5) * r * 0.06); ctx.stroke();
    // Flat green-and-blue Discworld platter!
    ctx.fillStyle = P[0];
    ctx.beginPath(); ctx.ellipse(0, -r * 0.28, r * 1.24, r * 0.36, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.ellipse(-r * 0.36, -r * 0.28, r * 0.52, r * 0.22, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.42, -r * 0.24, r * 0.45, r * 0.2, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(0, -r * 0.28, r * 1.24, r * 0.36, 0, 0, TAU); ctx.stroke();
  };

  // 84. Blocky Cube World ("Voxel World"): crisp 3D isometric grass/dirt cube with pouring blocky waterfall & square cloud!
  E.voxel_world = 1.62;
  D.voxel_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var s = r * 0.92, dx = s * 0.866, dy = s * 0.5;
    // Floating square cloud above!
    var cx = Math.sin(t * 0.9) * r * 0.25, cy = -s * 1.22;
    ctx.fillStyle = P[3]; ctx.fillRect(cx - r * 0.36, cy - r * 0.12, r * 0.72, r * 0.24);
    ctx.lineWidth = lw * 0.72; ctx.strokeStyle = INK; ctx.strokeRect(cx - r * 0.36, cy - r * 0.12, r * 0.72, r * 0.24);
    // Isometric Cube: Top grass, Left dirt+grass lip, Right shaded dirt+grass lip
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(dx, -dy); ctx.lineTo(0, 0); ctx.lineTo(-dx, -dy); ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // Water pond square on top
    ctx.beginPath(); ctx.moveTo(0, -s * 0.55); ctx.lineTo(dx * 0.45, -dy * 0.55); ctx.lineTo(0, -dy * 0.1); ctx.lineTo(-dx * 0.45, -dy * 0.55); ctx.closePath();
    ctx.fillStyle = P[2]; ctx.fill();
    // Left face (dirt + grass overhang)
    ctx.beginPath(); ctx.moveTo(-dx, -dy); ctx.lineTo(0, 0); ctx.lineTo(0, s); ctx.lineTo(-dx, dy); ctx.closePath();
    ctx.fillStyle = P[1]; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-dx, -dy); ctx.lineTo(0, 0); ctx.lineTo(0, s * 0.28); ctx.lineTo(-dx, -dy + s * 0.28); ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.stroke();
    // Right face (shaded dirt + pouring blocky blue waterfall!)
    ctx.beginPath(); ctx.moveTo(dx, -dy); ctx.lineTo(dx, dy); ctx.lineTo(0, s); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fillStyle = '#7c5534'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dx, -dy); ctx.lineTo(dx, -dy + s * 0.28); ctx.lineTo(0, s * 0.28); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fillStyle = '#52a644'; ctx.fill(); ctx.stroke();
    // Blocky waterfall pouring down right face!
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.moveTo(dx * 0.35, -dy * 0.35); ctx.lineTo(dx * 0.68, -dy * 0.68); ctx.lineTo(dx * 0.68, dy * 0.85); ctx.lineTo(dx * 0.35, s * 0.92); ctx.closePath();
    ctx.fill(); ctx.lineWidth = lw * 0.65; ctx.stroke();
  };

  // 85. Swiss Cheese Moon: cheddar yellow moon with round Swiss holes + removed wedge slice + tiny red flag!
  E.cheese_moon = 1.48;
  D.cheese_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Tiny red moon-landing flag planted on top!
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, lw * 0.65);
    ctx.beginPath(); ctx.moveTo(-r * 0.15, -r * 0.94); ctx.lineTo(-r * 0.15, -r * 1.42); ctx.stroke();
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.moveTo(-r * 0.15, -r * 1.42); ctx.lineTo(r * 0.26, -r * 1.32); ctx.lineTo(-r * 0.15, -r * 1.18); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Main cheddar sphere with a pie-slice missing on the upper-right!
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.arc(0, 0, r, 0.18, TAU - 0.65); ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // Classic Swiss cheese holes!
    var holes = [[-0.42, -0.22, 0.2], [-0.3, 0.44, 0.16], [0.22, 0.48, 0.18], [-0.62, 0.18, 0.11], [0.02, -0.54, 0.14]];
    holes.forEach(function (h) {
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(h[0] * r, h[1] * r, h[2] * r, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
    });
    // Floating removed cheese wedge bobbing right next to the gap!
    var wb = Math.sin(t * 2.4) * r * 0.06;
    ctx.save(); ctx.translate(r * 0.22 + wb, -r * 0.12 - wb);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.96, -0.65, 0.18); ctx.closePath();
    ctx.fillStyle = P[2]; ctx.fill(); ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(r * 0.52, -r * 0.12, r * 0.1, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // 86. Cosmic Snowglobe: glass sphere on a cozy crimson-and-gold stand with miniature pines & falling snow!
  E.snowglobe_world = 1.48;
  D.snowglobe_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Glass globe interior
    ctx.save();
    ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.94, 0, TAU); ctx.fillStyle = '#25395e'; ctx.fill(); ctx.clip();
    // Snowy hill floor
    ctx.fillStyle = P[0];
    ctx.beginPath(); ctx.ellipse(0, r * 0.56, r * 0.98, r * 0.36, 0, 0, TAU); ctx.fill();
    // 3 miniature cozy pine trees!
    [[-0.36, 0.36, 0.24], [0.02, 0.32, 0.34], [0.38, 0.38, 0.22]].forEach(function (tr) {
      var tx = tr[0] * r, ty = tr[1] * r, ts = tr[2] * r;
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.moveTo(tx, ty - ts * 1.5); ctx.lineTo(tx - ts * 0.7, ty); ctx.lineTo(tx + ts * 0.7, ty); ctx.closePath();
      ctx.fill(); ctx.lineWidth = Math.max(1.4, lw * 0.5); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    });
    // Gently falling white snowflakes!
    ctx.fillStyle = '#ffffff';
    for (var i = 0; i < 14; i++) {
      var fx = Math.sin(i * 2.3 + t * 0.7) * r * 0.72;
      var fy = (((t * 0.45 + i * 0.19) % 1) * 1.4 - 0.95) * r;
      ctx.beginPath(); ctx.arc(fx, fy, r * 0.042, 0, TAU); ctx.fill();
    }
    ctx.restore();
    // Glass dome rim & shine
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.94, 0, TAU); ctx.stroke();
    ctx.save(); ctx.translate(0, -r * 0.14); shine(ctx, r * 0.94, 0.8); ctx.restore();
    // Cozy crimson-and-gold snowglobe base stand!
    ctx.fillStyle = P[2];
    ctx.beginPath();
    ctx.moveTo(-r * 0.62, r * 0.64); ctx.lineTo(r * 0.62, r * 0.64);
    ctx.lineTo(r * 0.78, r * 1.06); ctx.lineTo(-r * 0.78, r * 1.06); ctx.closePath();
    ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    // Gold plaque on base
    ctx.fillStyle = P[3]; ctx.fillRect(-r * 0.34, r * 0.76, r * 0.68, r * 0.16);
    ctx.lineWidth = Math.max(1.3, lw * 0.48); ctx.strokeRect(-r * 0.34, r * 0.76, r * 0.68, r * 0.16);
  };

  // 87. Swirl Candy Planet: glossy peppermint-spiral lollipop sphere ringed with frosted sprinkles!
  E.candy_planet = 1.82;
  D.candy_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ringSlice(ctx, r, r * 1.28 * sk, r * 1.72 * sk, 0.3, ['#ff9ed2', '#fff0f8'], false, lw);
    inSphere(ctx, r, P[1], lw, function () {
      // Spinning peppermint spiral pinwheel!
      ctx.save(); ctx.rotate(t * 0.9);
      for (var i = 0; i < 6; i++) {
        ctx.save(); ctx.rotate(i * TAU / 6);
        ctx.fillStyle = i % 2 ? P[0] : P[2];
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(r * 0.55, -r * 0.18, r * 1.05, r * 0.22); ctx.lineTo(r * 0.82, r * 0.55); ctx.quadraticCurveTo(r * 0.42, r * 0.15, 0, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    });
    ringSlice(ctx, r, r * 1.28 * sk, r * 1.72 * sk, 0.3, ['#ff9ed2', '#fff0f8'], true, lw);
    // Colorful rainbow sprinkles sitting along the front frosted ring!
    var sc = [P[0], P[2], P[3], '#6be08d'];
    for (var s = 0; s < 8; s++) {
      var sa = (s / 8) * Math.PI + 0.15;
      ctx.fillStyle = sc[s % sc.length];
      ctx.beginPath(); ctx.arc(Math.cos(sa) * r * 1.5 * sk, Math.sin(sa) * r * 1.5 * 0.3 * sk, r * 0.065, 0, TAU); ctx.fill();
    }
  };

  // 88. Clockwork Planet: ornate brass sphere with interlocking spinning cogwheels & ticking clock hands!
  E.clockwork_world = 1.58;
  D.clockwork_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    function gear(gx, gy, gr, teeth, ang, col) {
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(ang);
      ctx.beginPath();
      for (var i = 0; i < teeth * 2; i++) {
        var a = i * Math.PI / teeth, rr = i % 2 ? gr * 1.2 : gr * 0.92;
        ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      ctx.lineWidth = Math.max(1.6, lw * 0.65); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, gr * 0.35, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    // Protruding interlocking outer brass cogwheels!
    gear(-r * 0.94, -r * 0.52, r * 0.36, 8, t * 1.2, P[1]);
    gear(r * 0.94, r * 0.45, r * 0.32, 7, -t * 1.4, P[0]);
    // Main ivory-and-brass clock face globe
    inSphere(ctx, r, P[2], lw, function () {
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(3, r * 0.12);
      ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, TAU); ctx.stroke();
      // 12 clock hour ticks
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.8, r * 0.05);
      for (var h = 0; h < 12; h++) {
        var ha = h * TAU / 12;
        ctx.beginPath(); ctx.moveTo(Math.cos(ha) * r * 0.68, Math.sin(ha) * r * 0.68); ctx.lineTo(Math.cos(ha) * r * 0.82, Math.sin(ha) * r * 0.82); ctx.stroke();
      }
      // Ticking hour & minute hands!
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(3, r * 0.085); ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * 0.4 - 1.5) * r * 0.46, Math.sin(t * 0.4 - 1.5) * r * 0.46); ctx.stroke();
      ctx.lineWidth = Math.max(2, r * 0.055); ctx.strokeStyle = P[3];
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * 2.2 - 1.5) * r * 0.64, Math.sin(t * 2.2 - 1.5) * r * 0.64); ctx.stroke();
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.11, 0, TAU); ctx.fill();
    }, { noShadow: true });
  };

  // 89. Origami Planet: sharp folded pastel paper icosahedron orbited by 2 folded paper cranes!
  E.origami_world = 1.72;
  D.origami_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Sharp folded pastel triangle polyhedron!
    var v = [];
    for (var i = 0; i < 6; i++) { var a = i * TAU / 6 - Math.PI / 6; v.push([Math.cos(a) * r, Math.sin(a) * r]); }
    var inner = [[0, -r * 0.34], [r * 0.32, r * 0.24], [-r * 0.32, r * 0.24]];
    var tris = [
      [inner[0], inner[1], inner[2], P[0]],
      [v[0], v[1], inner[0], P[1]], [v[1], v[2], inner[1], P[2]], [v[2], v[3], inner[1], P[3]],
      [v[3], v[4], inner[2], P[1]], [v[4], v[5], inner[2], P[2]], [v[5], v[0], inner[0], P[3]],
      [v[1], inner[1], inner[0], P[0]], [v[3], inner[2], inner[1], P[0]], [v[5], inner[0], inner[2], P[0]]
    ];
    tris.forEach(function (tr) {
      ctx.beginPath(); ctx.moveTo(tr[0][0], tr[0][1]); ctx.lineTo(tr[1][0], tr[1][1]); ctx.lineTo(tr[2][0], tr[2][1]); ctx.closePath();
      ctx.fillStyle = tr[3]; ctx.fill(); ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    });
    // 2 tiny orbiting folded paper cranes!
    for (var c = 0; c < 2; c++) {
      var ca = t * 1.05 + c * Math.PI, cx = Math.cos(ca) * r * 1.38 * sk, cy = Math.sin(ca) * r * 0.65 * sk;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ca + 0.4);
      ctx.fillStyle = c ? P[2] : P[1];
      ctx.beginPath(); ctx.moveTo(0, -r * 0.22); ctx.lineTo(r * 0.24, r * 0.1); ctx.lineTo(0, 0); ctx.lineTo(-r * 0.24, r * 0.1); ctx.closePath();
      ctx.fill(); ctx.lineWidth = Math.max(1.4, lw * 0.5); ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
  };

  // 90. Hollow World: cutaway planet revealing a glowing miniature inner sun & inverted cavern jungle!
  E.hollow_earth = 1.18;
  D.hollow_earth = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Outer planet shell
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.46, -r * 0.35, r * 0.48, r * 0.34, 0.2, 0, TAU); ctx.fill();
      // Cutaway circular window into the hollow interior!
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(r * 0.12, r * 0.08, r * 0.72, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
      // Deep sky cavity + inverted lush green inner crust rim!
      ctx.fillStyle = '#d6f4ff'; ctx.beginPath(); ctx.arc(r * 0.12, r * 0.08, r * 0.58, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(4, r * 0.12); ctx.strokeStyle = P[1]; ctx.stroke();
      ctx.lineWidth = Math.max(1.5, lw * 0.5); ctx.strokeStyle = INK; ctx.stroke();
      // Miniature inner golden sun shining inside the hollow world!
      halo(ctx, r * 0.2, P[3], 1.8, 0.6);
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(r * 0.12, r * 0.08, r * 0.2 * (1 + 0.06 * Math.sin(t * 4)), 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
    });
  };

  // 91. Time Box Anomaly (TARDIS): swirling electric-blue temporal vortex cradling a tumbling cobalt phone box!
  E.tardis_rift = 1.65;
  D.tardis_rift = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Swirling electric-blue temporal vortex ribbons behind!
    ctx.save(); ctx.rotate(t * 1.1);
    for (var arm = 0; arm < 3; arm++) {
      ctx.beginPath();
      for (var s = 0; s <= 24; s++) {
        var f = s / 24, a = arm * TAU / 3 + f * 3.8, rr = r * (0.25 + f * 1.25) * sk;
        ctx[s ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.lineWidth = r * 0.16; ctx.strokeStyle = PL.rgba(arm % 2 ? P[1] : P[2], 0.72); ctx.lineCap = 'round'; ctx.stroke();
    }
    ctx.restore();
    // Tumbling cobalt-blue Time Box!
    ctx.save(); ctx.rotate(Math.sin(t * 1.5) * 0.24 - 0.18);
    var bw = r * 0.68, bh = r * 1.06;
    ctx.fillStyle = P[0];
    ctx.beginPath(); ctx.roundRect(-bw * 0.5, -bh * 0.45, bw, bh, r * 0.05); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    // Roof cap & blinking white lantern beacon on top!
    ctx.fillStyle = P[0]; ctx.fillRect(-bw * 0.36, -bh * 0.56, bw * 0.72, bh * 0.12); ctx.strokeRect(-bw * 0.36, -bh * 0.56, bw * 0.72, bh * 0.12);
    var blink = 0.55 + 0.45 * Math.sin(t * 5);
    if (hk > 0) { ctx.save(); ctx.translate(0, -bh * 0.66); halo(ctx, r * 0.14, P[2], 2.4 * blink, 0.8); ctx.restore(); }
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, -bh * 0.65, r * 0.1, 0, TAU); ctx.fill(); ctx.stroke();
    // Classic glowing white upper window panes!
    ctx.fillStyle = '#fff5cc';
    ctx.fillRect(-bw * 0.34, -bh * 0.32, bw * 0.26, bh * 0.22);
    ctx.fillRect(bw * 0.08, -bh * 0.32, bw * 0.26, bh * 0.22);
    // White notice plaque + center seam
    ctx.fillStyle = P[3]; ctx.fillRect(-bw * 0.32, bh * 0.02, bw * 0.22, bh * 0.18);
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, lw * 0.5);
    ctx.beginPath(); ctx.moveTo(0, -bh * 0.42); ctx.lineTo(0, bh * 0.56); ctx.stroke();
    ctx.restore();
  };

  // 92. Rainbow Trail Comet ("Nyan Comet"): joyful pink-frosted cosmic comet trailing a wavy 6-band pastel rainbow!
  E.nyan_comet = 2.25;
  D.nyan_comet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.15, 1.15);
    ctx.save(); ctx.rotate(-0.12);
    // Wavy 6-color pastel rainbow ribbon streaming behind!
    var rcols = ['#ff6b78', '#ffae4a', '#ffe066', '#6be08d', '#6ec6ff', '#b88aff'];
    var bandH = r * 0.16;
    for (var c = 0; c < rcols.length; c++) {
      var yOff = (c - 2.5) * bandH;
      ctx.beginPath();
      for (var s = 0; s <= 16; s++) {
        var f = s / 16, rx = -r * 0.25 - f * r * 1.95 * sk;
        var ry = yOff + Math.sin(f * 7 - t * 6) * r * 0.12;
        ctx[s ? 'lineTo' : 'moveTo'](rx, ry);
      }
      ctx.lineWidth = bandH * 1.15; ctx.strokeStyle = rcols[c]; ctx.lineCap = 'round'; ctx.stroke();
    }
    // Rounded frosted-pastry cosmic head with sprinkles + happy sparkle stars!
    ctx.fillStyle = '#f5d29b';
    ctx.beginPath(); ctx.roundRect(-r * 0.55, -r * 0.56, r * 1.15, r * 1.12, r * 0.22); ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[0];
    ctx.beginPath(); ctx.roundRect(-r * 0.42, -r * 0.44, r * 0.88, r * 0.88, r * 0.15); ctx.fill();
    // Cute sprinkles + twinkling eyes
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.22, r * 0.06, 0, TAU); ctx.fill();
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(r * 0.18, -r * 0.26, r * 0.06, 0, TAU); ctx.fill();
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(-r * 0.22, r * 0.22, r * 0.06, 0, TAU); ctx.fill();
    // Cute cat-ear bumps on right!
    ctx.fillStyle = '#b4bcc9';
    ctx.beginPath(); ctx.arc(r * 0.62, 0, r * 0.34, 0, TAU); ctx.fill(); ctx.lineWidth = lw * 0.85; ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(r * 0.56, -r * 0.06, r * 0.055, 0, TAU); ctx.arc(r * 0.74, -r * 0.06, r * 0.055, 0, TAU); ctx.fill();
    ctx.restore();
  };

  // 93. Planet Eater ("Unicron Maw"): horned bronze-gunmetal mechanical colossus with fiery core maw & spiked ring!
  E.unicron_maw = 1.98;
  D.unicron_maw = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    ringSlice(ctx, r, r * 1.38 * sk, r * 1.72 * sk, 0.3, [P[0], P[1]], false, lw);
    // Twin colossal curved bronze pincer-horns curving forward from sides!
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(s * r * 0.85, -r * 0.25);
      ctx.quadraticCurveTo(s * r * 1.48, -r * 0.62, s * r * 0.92, -r * 1.32);
      ctx.quadraticCurveTo(s * r * 1.08, -r * 0.65, s * r * 0.64, -r * 0.52);
      ctx.closePath();
      ctx.fillStyle = P[0]; ctx.fill(); ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    }
    inSphere(ctx, r, P[1], lw, function () {
      // Armored bronze plates
      ctx.fillStyle = P[0]; ctx.fillRect(-r, -r * 0.16, r * 2, r * 0.32);
      // Blazing toothed furnace maw right in the center!
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.44, 0, TAU); ctx.fill();
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.24 * (0.9 + 0.12 * Math.sin(t * 6)), 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, r * 0.44, 0, TAU); ctx.stroke();
    });
    ringSlice(ctx, r, r * 1.38 * sk, r * 1.72 * sk, 0.3, [P[0], P[1]], true, lw);
  };

  // 94. Hidden Planet Nine: ghostly translucent sapphire ice giant wrapped in dashed gold tracking reticles & "?"!
  E.planet_nine = 1.62;
  D.planet_nine = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Ghostly translucent blue ice giant
    ctx.save(); ctx.globalAlpha *= 0.62 + 0.16 * Math.sin(t * 2);
    inSphere(ctx, r * 0.88, P[0], lw, function () {
      ctx.fillStyle = P[1]; ctx.fillRect(-r, r * 0.08, r * 2, r * 0.28);
      ctx.fillStyle = P[2]; ctx.fillRect(-r, -r * 0.38, r * 2, r * 0.18);
    });
    ctx.restore();
    // Dashed golden astronomer tracking reticle + corner brackets!
    ctx.save(); ctx.rotate(t * 0.3);
    ctx.setLineDash([r * 0.18, r * 0.14]);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.22, 0, TAU);
    ctx.lineWidth = Math.max(2.2, lw * 0.72); ctx.strokeStyle = P[3]; ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    // Bold "?" emblem hovering in center!
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, lw * 0.9);
    ctx.font = '700 ' + Math.round(r * 0.85) + 'px Fredoka, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText('?', 0, r * 0.05); ctx.fillText('?', 0, r * 0.05);
  };

  // 95. Lava Lamp World: retro glowing glass orb filled with lazily rising & merging neon-coral wax blobs!
  E.lava_lamp_world = 1.16;
  D.lava_lamp_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Soft glowing neon core gradient
      var g = ctx.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, '#3a1f6e'); g.addColorStop(1, '#1a1030');
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
      // 5 lazily bobbing organic neon wax blobs!
      var blobs = [
        [0, Math.sin(t * 1.1) * 0.55, 0.34, P[1]],
        [-0.36, Math.cos(t * 0.85) * 0.45, 0.26, P[2]],
        [0.38, Math.sin(t * 0.95 + 2) * 0.48, 0.24, P[1]],
        [0.08, Math.cos(t * 1.3 + 1) * 0.52, 0.2, P[3]],
        [0, 0.78, 0.52, P[1]]
      ];
      blobs.forEach(function (b) {
        ctx.fillStyle = b[3];
        ctx.beginPath(); ctx.ellipse(b[0] * r, b[1] * r, b[2] * r * 1.08, b[2] * r * 0.92, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath(); ctx.arc((b[0] - b[2] * 0.28) * r, (b[1] - b[2] * 0.28) * r, b[2] * r * 0.24, 0, TAU); ctx.fill();
      });
    }, P[1]);
  };

  // 96. Disco Ball World: faceted silver mirror-mosaic sphere spinning pastel spotlight dots all around!
  E.disco_planet = 1.65;
  D.disco_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var sk = PL.clamp(rs, 0.2, 1.15);
    // Spinning pastel spotlight dots cast into space!
    for (var i = 0; i < 10; i++) {
      var a = i * TAU / 10 + t * 0.95, d = r * (1.28 + (i % 2) * 0.22) * sk;
      ctx.fillStyle = P[1 + (i % 3)];
      ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.1 * (0.7 + 0.3 * Math.sin(t * 5 + i)), 0, TAU); ctx.fill();
    }
    inSphere(ctx, r, '#d5dde8', lw, function () {
      // Crisp silver & pastel mirror mosaic tiles!
      var rows = 6, cols = 7, tile = (r * 2) / rows;
      var sh = ((t * 0.35) % 1) * tile;
      for (var ry = 0; ry < rows; ry++) {
        for (var rx = -1; rx <= cols; rx++) {
          var tx = -r + rx * tile + sh, ty = -r + ry * tile;
          var idx = (rx * 3 + ry * 5 + 99) % 5;
          ctx.fillStyle = idx === 0 ? '#ffffff' : idx === 1 ? P[1] : idx === 2 ? P[2] : idx === 3 ? P[3] : '#b8c4d4';
          ctx.fillRect(tx, ty, tile - 1.2, tile - 1.2);
          ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, lw * 0.32);
          ctx.strokeRect(tx, ty, tile - 1.2, tile - 1.2);
        }
      }
    }, { noShadow: true, shineA: 0.9 });
  };

  // 97. Cosmic Terrarium ("Aquarium World"): crystal water orb with coral arch, swaying kelp & swimming koi fish!
  E.aquarium_world = 1.16;
  D.aquarium_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    glassOrb(ctx, r, P[0], lw, function () {
      // Deep turquoise water gradient
      var g = ctx.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
      // Sandy ocean floor
      ctx.fillStyle = '#f2d59b';
      ctx.beginPath(); ctx.ellipse(0, r * 0.78, r * 0.95, r * 0.35, 0, 0, TAU); ctx.fill();
      // Swaying emerald kelp fronds
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(3, r * 0.1); ctx.lineCap = 'round';
      [-0.45, -0.22, 0.44].forEach(function (kx, i) {
        ctx.beginPath(); ctx.moveTo(kx * r, r * 0.62);
        ctx.quadraticCurveTo(kx * r + Math.sin(t * 2 + i) * r * 0.14, r * 0.2, kx * r - Math.sin(t * 2 + i) * r * 0.1, -r * 0.12);
        ctx.stroke();
      });
      // Swimming glowing coral koi fish!
      var fx = Math.sin(t * 1.1) * r * 0.42, fy = -r * 0.18 + Math.cos(t * 1.7) * r * 0.14;
      var dir = Math.cos(t * 1.1) >= 0 ? 1 : -1;
      ctx.save(); ctx.translate(fx, fy); ctx.scale(dir, 1);
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.22, r * 0.12, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-r * 0.16, 0); ctx.lineTo(-r * 0.34, -r * 0.14); ctx.lineTo(-r * 0.34, r * 0.14); ctx.closePath(); ctx.fill();
      ctx.lineWidth = Math.max(1.2, lw * 0.45); ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
      // Rising oxygen bubbles
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(1.2, r * 0.03);
      for (var b = 0; b < 4; b++) {
        var by = (0.5 - ((t * 0.4 + b * 0.25) % 1) * 1.1) * r;
        ctx.beginPath(); ctx.arc((b - 1.5) * r * 0.25, by, r * 0.055, 0, TAU); ctx.stroke();
      }
    }, P[0]);
  };

  // 98. Rose Asteroid B-612: tiny cratered asteroid crowned by one blooming red rose under glass + mini volcano!
  E.bonsai_asteroid = 1.72;
  D.bonsai_asteroid = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Mini volcano cone on the right side of the asteroid!
    ctx.save(); ctx.rotate(0.75);
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.moveTo(-r * 0.22, -r * 0.72); ctx.lineTo(-r * 0.08, -r * 1.08); ctx.lineTo(r * 0.08, -r * 1.08); ctx.lineTo(r * 0.22, -r * 0.72); ctx.closePath();
    ctx.fill(); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = INK; ctx.stroke();
    // Little smoke puff
    ctx.fillStyle = 'rgba(230,235,245,0.85)'; ctx.beginPath(); ctx.arc(0, -r * 1.24 + Math.sin(t * 3) * r * 0.05, r * 0.11, 0, TAU); ctx.fill();
    ctx.restore();
    // Blooming red rose under a delicate glass cloche dome on top!
    ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2.5, r * 0.085); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -r * 0.76); ctx.lineTo(0, -r * 1.22); ctx.stroke();
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, -r * 1.28, r * 0.16, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
    // Glass bell-jar dome protecting the rose
    ctx.fillStyle = 'rgba(220,245,255,0.28)';
    ctx.beginPath(); ctx.arc(0, -r * 1.18, r * 0.34, Math.PI, TAU); ctx.lineTo(r * 0.34, -r * 0.75); ctx.lineTo(-r * 0.34, -r * 0.75); ctx.closePath();
    ctx.fill(); ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
    // Tiny cratered tan asteroid body
    inSphere(ctx, r * 0.82, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(-r * 0.32, r * 0.12, r * 0.18, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.28, r * 0.26, r * 0.14, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-r * 0.08, -r * 0.28, r * 0.12, 0, TAU); ctx.fill();
    });
  };

  // 99. Glitch Anomaly: horizontally sliced RGB-shifted glitch planet with flickering pixel bars!
  E.glitch_planet = 1.48;
  D.glitch_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var slices = 7, sh = (r * 2) / slices;
    for (var i = 0; i < slices; i++) {
      var y0 = -r + i * sh;
      var jit = Math.sin(Math.floor(t * 7) * 3.1 + i * 2.7) * r * (i % 2 ? 0.24 : -0.18);
      ctx.save();
      ctx.beginPath(); ctx.rect(-r * 1.6, y0, r * 3.2, sh + 0.8); ctx.clip();
      // Cyan & Magenta chromatic aberration ghosts!
      ctx.fillStyle = PL.rgba(P[1], 0.75); ctx.beginPath(); ctx.arc(jit - r * 0.12, 0, r * 0.94, 0, TAU); ctx.fill();
      ctx.fillStyle = PL.rgba(P[0], 0.75); ctx.beginPath(); ctx.arc(jit + r * 0.12, 0, r * 0.94, 0, TAU); ctx.fill();
      // Main dark glitch slice
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(jit, 0, r * 0.94, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.stroke();
      // Flickering neon yellow/cyan scanline blocks
      ctx.fillStyle = i % 3 === 0 ? P[2] : i % 3 === 1 ? P[1] : P[0];
      ctx.fillRect(jit - r * 0.65, y0 + sh * 0.25, r * 0.55, sh * 0.42);
      ctx.restore();
    }
  };

  // 100. Stained-Glass Star: radiant rose-window mandala of jewel-toned petals framed in bold charcoal leadwork!
  E.glass_cathedral = 1.42;
  D.glass_cathedral = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.45 * hk, 0.5);
    ctx.save(); ctx.rotate(t * 0.25);
    // 12 stained-glass kaleidoscope petals!
    var petals = 12;
    for (var i = 0; i < petals; i++) {
      var a0 = (i / petals) * TAU, a1 = ((i + 1) / petals) * TAU;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a1); ctx.closePath();
      ctx.fillStyle = P[i % P.length]; ctx.fill();
      ctx.lineWidth = Math.max(2, lw * 0.72); ctx.strokeStyle = INK; ctx.stroke();
    }
    // Inner pointed rose-window petal ring
    for (var k = 0; k < 6; k++) {
      var ka = (k / 6) * TAU;
      ctx.save(); ctx.rotate(ka);
      ctx.fillStyle = P[(k + 2) % P.length];
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(r * 0.25, -r * 0.35, 0, -r * 0.72); ctx.quadraticCurveTo(-r * 0.25, -r * 0.35, 0, 0); ctx.closePath();
      ctx.fill(); ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
    // Radiant golden medallion center + bold outer charcoal leadwork ring
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, TAU); ctx.fill();
    outline(ctx, r * 0.22, lw * 0.8);
    outline(ctx, r, lw * 1.15);
    ctx.restore();
  };

  PL.V6_DRAW = D;
  PL.V6_EXTENT = E;
})(typeof window !== 'undefined' ? window : globalThis);
