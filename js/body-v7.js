/* Planet Lab v7: 50 bespoke, zero-recolor studio vector renderers for every v7 cosmic body.
   Preserves Planet Lab's signature #1f2329 charcoal ink outlines, cel-shaded crescents,
   glossy highlights, and lively animations. Extends PL.V6_DRAW & PL.V6_EXTENT. */
(function (root) {
  'use strict';
  var PL = root.PL;
  if (!PL || !PL.V6_DRAW) return;
  var INK = PL.INK, TAU = PL.TAU;
  var D = PL.V6_DRAW, E = PL.V6_EXTENT;

  function halo(ctx, r, col, k, a) {
    var g = ctx.createRadialGradient(0, 0, r * 0.68, 0, 0, r * k);
    g.addColorStop(0, PL.rgba(col, a));
    g.addColorStop(0.55, PL.rgba(col, a * 0.35));
    g.addColorStop(1, PL.rgba(col, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.fill();
  }
  function outline(ctx, r, lw) {
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  }
  function shine(ctx, r, a) {
    ctx.save(); ctx.globalAlpha *= (a == null ? 0.82 : a); ctx.fillStyle = '#ffffff';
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
  function tinyOrb(ctx, x, y, mr, col, lw) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, mr, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(x - mr * 0.28, y - mr * 0.28, mr * 0.3, 0, TAU); ctx.fill();
    ctx.lineWidth = Math.max(1.3, lw * 0.58); ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(x, y, mr, 0, TAU); ctx.stroke();
  }
  function star4(ctx, x, y, sz) {
    ctx.beginPath();
    ctx.moveTo(x, y - sz); ctx.quadraticCurveTo(x, y, x + sz, y);
    ctx.quadraticCurveTo(x, y, x, y + sz); ctx.quadraticCurveTo(x, y, x - sz, y);
    ctx.quadraticCurveTo(x, y, x, y - sz); ctx.closePath();
  }

  // =========================================================================
  // FAMILY 1: Exotic Real Worlds & Extreme Exoplanets (12)
  // =========================================================================

  // 1. TRAPPIST-1 Seven-Sister World: crimson planet + curved dotted arc with 6 sibling worlds!
  E.trappist_chain = 1.95;
  D.trappist_chain = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.42 * hk, 0.34);
    // Curved orbital resonance necklace behind & above
    ctx.save();
    ctx.setLineDash([r * 0.08, r * 0.09]);
    ctx.lineDashOffset = -t * 14;
    ctx.strokeStyle = PL.rgba(INK, 0.38);
    ctx.lineWidth = Math.max(1.5, lw * 0.55);
    ctx.beginPath();
    ctx.arc(0, r * 0.45, r * 1.48, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.setLineDash([]);
    var sibCols = ['#ffd166', '#69d2e7', '#f4a261', '#95d5b2', '#e76f51', '#c77dff'];
    for (var i = 0; i < 6; i++) {
      var a = Math.PI * (1.16 + i * 0.136) + Math.sin(t * 1.4 + i) * 0.03;
      var sx = Math.cos(a) * r * 1.48, sy = r * 0.45 + Math.sin(a) * r * 1.48;
      tinyOrb(ctx, sx, sy, r * (0.1 + (i % 3) * 0.032), sibCols[i], lw);
    }
    ctx.restore();
    // Main crimson-lit ocean-and-terracotta planet
    inSphere(ctx, r, P[1], lw, function () {
      ctx.fillStyle = P[0];
      ctx.beginPath(); ctx.ellipse(-r * 0.28, -r * 0.12, r * 0.48, r * 0.34, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.36, r * 0.25, r * 0.44, r * 0.3, 0.4, 0, TAU); ctx.fill();
      // Warm crimson sunset terminator rim
      var g = ctx.createLinearGradient(-r, 0, r, 0);
      g.addColorStop(0, 'rgba(255,209,102,0.45)'); g.addColorStop(0.45, 'rgba(232,111,92,0)'); g.addColorStop(1, 'rgba(158,56,72,0.35)');
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
    });
  };

  // 2. CoRoT-7b Magma-Tide World: glowing lava left hemisphere, jagged black ridge middle, frozen glacier right!
  E.corot_lava_ocean = 1.42;
  D.corot_lava_ocean = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.45 * hk, 0.36);
    inSphere(ctx, r, P[2], lw, function () {
      // Left glowing molten lava sea
      var lg = ctx.createLinearGradient(-r, 0, r * 0.15, 0);
      lg.addColorStop(0, P[1]); lg.addColorStop(0.55, P[0]); lg.addColorStop(1, '#991b1b');
      ctx.fillStyle = lg; ctx.fillRect(-r, -r, r * 1.12, r * 2);
      // Bubbling magma ripples
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(1.6, lw * 0.55); ctx.lineCap = 'round';
      for (var i = -2; i <= 2; i++) {
        var yy = i * r * 0.32 + Math.sin(t * 2.5 + i) * r * 0.05;
        ctx.beginPath(); ctx.moveTo(-r * 0.85, yy); ctx.quadraticCurveTo(-r * 0.48, yy - r * 0.08, -r * 0.18, yy); ctx.stroke();
      }
      // Right icy obsidian glacier hemisphere
      ctx.fillStyle = P[3];
      ctx.beginPath();
      ctx.moveTo(r * 0.18, -r);
      ctx.lineTo(r * 0.42, -r * 0.5); ctx.lineTo(r * 0.25, 0); ctx.lineTo(r * 0.45, r * 0.48); ctx.lineTo(r * 0.2, r);
      ctx.lineTo(r, r); ctx.lineTo(r, -r); ctx.closePath(); ctx.fill();
      // Jagged volcanic basalt terminator spine
      ctx.fillStyle = '#1f2329';
      ctx.beginPath();
      ctx.moveTo(-r * 0.06, -r);
      for (var k = 0; k <= 6; k++) {
        var ky = -r + (k / 6) * r * 2;
        var kx = (k % 2 === 0 ? -0.06 : 0.16) * r;
        ctx.lineTo(kx, ky);
      }
      ctx.lineTo(r * 0.22, r); ctx.lineTo(r * 0.1, -r); ctx.closePath(); ctx.fill();
    }, { shadowA: 0.14 });
  };

  // 3. J1407b Eclipse Ring Giant: turquoise-gold giant + deeply nested multi-gap rings + shepherd moon!
  E.j1407_ring_halo = 2.25;
  D.j1407_ring_halo = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var tilt = -0.34;
    function drawRings(front) {
      ctx.save(); ctx.rotate(tilt);
      ctx.beginPath();
      if (front) ctx.rect(-r * 2.4, 0, r * 4.8, r * 2.4);
      else ctx.rect(-r * 2.4, -r * 2.4, r * 4.8, r * 2.4 + 1.2);
      ctx.clip();
      var bands = [[1.22, 1.46, P[1]], [1.54, 1.72, P[0]], [1.82, 2.02, P[3]], [2.08, 2.2, P[1]]];
      for (var i = 0; i < bands.length; i++) {
        var ri = r * bands[i][0], ro = r * bands[i][1];
        ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * 0.34, 0, 0, TAU);
        ctx.moveTo(ri, 0); ctx.ellipse(0, 0, ri, ri * 0.34, 0, 0, TAU, true);
        ctx.fillStyle = bands[i][2]; ctx.fill('evenodd');
        ctx.lineWidth = lw * 0.55; ctx.strokeStyle = INK;
        ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * 0.34, 0, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * 0.34, 0, 0, TAU); ctx.stroke();
      }
      ctx.restore();
    }
    drawRings(false);
    inSphere(ctx, r * 0.82, P[0], lw, function () {
      var rr = r * 0.82;
      ctx.fillStyle = P[2]; ctx.fillRect(-rr, -rr * 0.45, rr * 2, rr * 0.28);
      ctx.fillStyle = P[1]; ctx.fillRect(-rr, rr * 0.08, rr * 2, rr * 0.26);
    });
    drawRings(true);
    // Shepherd moon carving the dark gap!
    var ma = t * 1.3;
    ctx.save(); ctx.rotate(tilt);
    tinyOrb(ctx, Math.cos(ma) * r * 1.77, Math.sin(ma) * r * 1.77 * 0.34, r * 0.11, '#ffffff', lw);
    ctx.restore();
  };

  // 4. Amber Cloud World: butterscotch & cobalt bands + puffy anvil thunderclouds poking above rim + lightning!
  E.sub_neptune_cloud = 1.45;
  D.sub_neptune_cloud = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1]; ctx.fillRect(-r, -r * 0.42, r * 2, r * 0.34);
      ctx.fillStyle = P[2]; ctx.fillRect(-r, r * 0.16, r * 2, r * 0.24);
      // Crackling electric cyan lightning bolt inside storm belt
      if (Math.sin(t * 7) > 0.35) {
        ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(2, lw * 0.7);
        ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 0.35); ctx.lineTo(-r * 0.04, -r * 0.18); ctx.lineTo(-r * 0.14, -r * 0.12); ctx.lineTo(r * 0.06, r * 0.06); ctx.stroke();
      }
    });
    // Puffy studio anvil clouds perched right on the upper limb!
    var clouds = [[-0.55, -0.78, 0.24], [0.05, -0.96, 0.28], [0.62, -0.74, 0.22]];
    clouds.forEach(function (c, i) {
      var cx = c[0] * r, cy = c[1] * r + Math.sin(t * 2 + i) * r * 0.03, cr = c[2] * r;
      ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.78;
      ctx.beginPath();
      ctx.arc(cx - cr * 0.55, cy + cr * 0.12, cr * 0.65, 0, TAU);
      ctx.arc(cx, cy - cr * 0.12, cr * 0.8, 0, TAU);
      ctx.arc(cx + cr * 0.58, cy + cr * 0.12, cr * 0.6, 0, TAU);
      ctx.fill(); ctx.stroke();
    });
  };

  // 5. Venus Chevron Cloud World: golden sulfuric globe with Venus's real sideways Y-shaped dark cloud chevron!
  E.venus_super_rot = 1.3;
  D.venus_super_rot = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.32 * hk, 0.3);
    inSphere(ctx, r, P[0], lw, function () {
      var drift = ((t * 0.32) % 1) * r * 2 - r;
      for (var rep = -1; rep <= 1; rep++) {
        var ox = drift + rep * r * 2;
        ctx.strokeStyle = P[1]; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(ox - r * 0.65, -r * 0.52); ctx.quadraticCurveTo(ox, -r * 0.12, ox + r * 0.5, 0);
        ctx.quadraticCurveTo(ox, r * 0.12, ox - r * 0.65, r * 0.52);
        ctx.stroke();
        ctx.strokeStyle = P[2]; ctx.lineWidth = r * 0.08;
        ctx.beginPath();
        ctx.moveTo(ox + r * 0.45, 0); ctx.lineTo(ox + r * 0.95, 0);
        ctx.stroke();
      }
    });
  };

  // 6. Mercury Sodium-Tail Planet: cratered silver planet streaming a glowing golden sodium tail!
  E.mercury_tail = 1.65;
  D.mercury_tail = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.translate(-r * 0.28, 0);
    // Sweeping glowing yellow-gold sodium comet tail to the right
    var wag = Math.sin(t * 3.2) * r * 0.14;
    ctx.save();
    var tg = ctx.createLinearGradient(0, 0, r * 1.85, 0);
    tg.addColorStop(0, PL.rgba(P[2], 0.95)); tg.addColorStop(0.55, PL.rgba(P[3], 0.72)); tg.addColorStop(1, PL.rgba(P[3], 0.05));
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.74);
    ctx.quadraticCurveTo(r * 1.05, -r * 0.36 + wag, r * 1.85, wag);
    ctx.quadraticCurveTo(r * 1.05, r * 0.36 + wag, 0, r * 0.74);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = PL.rgba(P[2], 0.85); ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * 0.4, -r * 0.22); ctx.quadraticCurveTo(r * 1.0, -r * 0.14 + wag * 0.6, r * 1.55, -r * 0.05 + wag); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.4, r * 0.22); ctx.quadraticCurveTo(r * 1.0, r * 0.14 + wag * 0.6, r * 1.55, r * 0.05 + wag); ctx.stroke();
    ctx.restore();
    inSphere(ctx, r * 0.88, P[0], lw, function () {
      var rr = r * 0.88;
      var cr = [[-0.32, -0.25, 0.22], [0.24, 0.18, 0.26], [-0.12, 0.42, 0.17], [0.35, -0.35, 0.14]];
      cr.forEach(function (c) {
        ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(c[0] * rr, c[1] * rr, c[2] * rr, 0, TAU); ctx.fill();
        ctx.lineWidth = lw * 0.55; ctx.strokeStyle = INK; ctx.stroke();
      });
    });
    ctx.restore();
  };

  // 7. Ceres Brine-Spot Dwarf: charcoal cratered dwarf with Occator Crater's sparkling white salt domes!
  E.ceres_bright_spots = 1.25;
  D.ceres_bright_spots = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(r * 0.08, -r * 0.05, r * 0.46, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.stroke();
      // Gleaming white salt brine domes (Cerealia & Vinalia Faculae!)
      var pulse = 0.85 + 0.25 * Math.sin(t * 4);
      ctx.fillStyle = P[2];
      star4(ctx, r * 0.06, -r * 0.06, r * 0.25 * pulse); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.06, -r * 0.06, r * 0.12, 0, TAU); ctx.fill();
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.arc(r * 0.24, r * 0.08, r * 0.065, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-r * 0.08, r * 0.12, r * 0.05, 0, TAU); ctx.fill();
    });
  };

  // 8. Phobos Grooved Potato Moon: irregular lumpy asteroid silhouette + parallel tidal grooves + giant Stickney crater!
  E.phobos_grooves = 1.32;
  D.phobos_grooves = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    function tracePotato() {
      ctx.beginPath();
      ctx.moveTo(-r * 1.06, -r * 0.24);
      ctx.bezierCurveTo(-r * 0.9, -r * 0.84, r * 0.15, -r * 0.92, r * 0.82, -r * 0.54);
      ctx.bezierCurveTo(r * 1.16, -r * 0.18, r * 0.98, r * 0.66, r * 0.34, r * 0.8);
      ctx.bezierCurveTo(-r * 0.4, r * 0.92, -r * 1.12, r * 0.46, -r * 1.06, -r * 0.24);
      ctx.closePath();
    }
    ctx.save(); ctx.rotate(Math.sin(t * 0.8) * 0.08);
    ctx.save();
    tracePotato();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
    // Parallel tidal stress railroad grooves cleanly clipped inside silhouette
    ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(1.4, lw * 0.52);
    for (var g = -4; g <= 4; g++) {
      ctx.beginPath(); ctx.moveTo(-r * 1.2, g * r * 0.22 - r * 0.18); ctx.lineTo(r * 1.2, g * r * 0.22 + r * 0.22); ctx.stroke();
    }
    // Giant Stickney impact crater on left side
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.38, -r * 0.06, r * 0.42, 0, TAU); ctx.fill();
    ctx.lineWidth = lw * 0.72; ctx.strokeStyle = INK; ctx.stroke();
    // Small secondary craters
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.arc(r * 0.42, -r * 0.18, r * 0.14, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * 0.24, r * 0.36, r * 0.11, 0, TAU); ctx.fill(); ctx.stroke();
    crescentShadow(ctx, r * 1.05, 0.24);
    ctx.restore();
    // Re-trace potato outline cleanly!
    tracePotato();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  };

  // 9. Europa Cracked Ocean Moon: ivory ice crust + rust fractures + glowing cutaway blue subsurface ocean!
  E.europa_subsurface = 1.28;
  D.europa_subsurface = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r, P[0], lw, function () {
      // Rust-red ice lineae fractures
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(1.6, lw * 0.58);
      ctx.beginPath(); ctx.moveTo(-r, -r * 0.3); ctx.quadraticCurveTo(-r * 0.2, r * 0.1, r * 0.8, -r * 0.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.6, -r); ctx.quadraticCurveTo(-r * 0.1, 0, -r * 0.5, r); ctx.stroke();
      // Cutaway wedge window on lower-right showing glowing subsurface blue ocean + thermal vent bubbles!
      ctx.save();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.92, -0.05, Math.PI * 0.58); ctx.closePath();
      ctx.fillStyle = P[2]; ctx.fill(); ctx.clip();
      var og = ctx.createRadialGradient(r * 0.2, r * 0.2, 0, r * 0.35, r * 0.35, r * 0.85);
      og.addColorStop(0, P[3]); og.addColorStop(1, '#123e73');
      ctx.fillStyle = og; ctx.fillRect(-r, -r, r * 2, r * 2);
      // Rising hydrothermal vent bubbles
      ctx.fillStyle = '#ffffff';
      for (var b = 0; b < 4; b++) {
        var bp = (t * 0.7 + b * 0.25) % 1;
        ctx.beginPath(); ctx.arc(r * (0.22 + b * 0.12), r * (0.72 - bp * 0.55), r * 0.045, 0, TAU); ctx.fill();
      }
      ctx.restore();
      ctx.lineWidth = lw * 0.72; ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.92, -0.05, Math.PI * 0.58); ctx.closePath(); ctx.stroke();
    });
  };

  // 10. Chariklo Ringed Asteroid: jagged polygonal space rock wearing two gleaming icy rings!
  E.chariklo_centaur = 1.88;
  D.chariklo_centaur = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var tilt = 0.28;
    function rSlice(front) {
      ctx.save(); ctx.rotate(tilt);
      ctx.beginPath();
      if (front) ctx.rect(-r * 2, 0, r * 4, r * 2); else ctx.rect(-r * 2, -r * 2, r * 4, r * 2 + 1);
      ctx.clip();
      [1.45, 1.72].forEach(function (k, idx) {
        ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.45;
        ctx.beginPath(); ctx.ellipse(0, 0, r * k, r * k * 0.32, 0, 0, TAU); ctx.stroke();
        ctx.strokeStyle = idx === 0 ? P[2] : P[3]; ctx.lineWidth = lw * 0.75;
        ctx.beginPath(); ctx.ellipse(0, 0, r * k, r * k * 0.32, 0, 0, TAU); ctx.stroke();
      });
      ctx.restore();
    }
    rSlice(false);
    // Craggy irregular rock body
    ctx.save(); ctx.rotate(Math.sin(t * 0.9) * 0.1);
    ctx.beginPath();
    var pts = [[-0.85, -0.25], [-0.45, -0.78], [0.32, -0.72], [0.88, -0.18], [0.72, 0.55], [0.1, 0.78], [-0.65, 0.58]];
    pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0] * r, p[1] * r); else ctx.lineTo(p[0] * r, p[1] * r); });
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.2, r * 0.12, r * 0.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    rSlice(true);
  };

  // 11. Hot Neptune Comet: electric-blue Neptune bleeding a swirling turquoise gas comet plume!
  E.hot_neptune_comet = 1.65;
  D.hot_neptune_comet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.translate(-r * 0.28, 0);
    ctx.save();
    var pg = ctx.createLinearGradient(0, 0, r * 1.85, 0);
    pg.addColorStop(0, PL.rgba(P[1], 0.95)); pg.addColorStop(0.55, PL.rgba(P[2], 0.72)); pg.addColorStop(1, PL.rgba(P[2], 0.08));
    ctx.fillStyle = pg;
    for (var s = -1; s <= 1; s++) {
      var w = Math.sin(t * 3.8 + s * 1.6) * r * 0.14;
      ctx.beginPath();
      ctx.moveTo(0, s * r * 0.4 - r * 0.24);
      ctx.quadraticCurveTo(r * 0.95, s * r * 0.48 + w, r * 1.85, s * r * 0.22 - w);
      ctx.quadraticCurveTo(r * 0.95, s * r * 0.1 + w, 0, s * r * 0.4 + r * 0.24);
      ctx.closePath(); ctx.fill();
    }
    // Crisp ionized gas sparkles streaming off the back
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.45;
    for (var k = 0; k < 4; k++) {
      var bx = r * (1.02 + k * 0.22), by = Math.sin(t * 4 + k * 1.9) * r * 0.34;
      ctx.beginPath(); ctx.arc(bx, by, r * (0.085 - k * 0.012), 0, TAU); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    inSphere(ctx, r * 0.88, P[0], lw, function () {
      var rr = r * 0.88;
      ctx.fillStyle = P[1]; ctx.fillRect(-rr, -rr * 0.32, rr * 2, rr * 0.24);
      ctx.fillStyle = P[3]; ctx.fillRect(-rr, rr * 0.22, rr * 2, rr * 0.22);
    });
    ctx.restore();
  };

  // 12. Emerald Diamond Crust: dark graphite core bristling with sharp glowing emerald-crystal mountain spires!
  E.carbon_graphite = 1.56;
  D.carbon_graphite = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.48 * hk, 0.34);
    // Sharp emerald-crystal spires jutting out around the entire perimeter!
    var spires = 9;
    for (var i = 0; i < spires; i++) {
      var a = (i / spires) * TAU + 0.2;
      var h = r * (1.32 + (i % 3) * 0.1);
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? P[1] : P[2];
      ctx.beginPath();
      ctx.moveTo(-r * 0.16, -r * 0.86);
      ctx.lineTo(0, -h);
      ctx.lineTo(r * 0.16, -r * 0.86);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.moveTo(-r * 0.16, -r * 0.86); ctx.lineTo(0, -h); ctx.lineTo(0, -r * 0.86); ctx.closePath(); ctx.fill();
      ctx.lineWidth = lw * 0.72; ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.moveTo(-r * 0.16, -r * 0.86); ctx.lineTo(0, -h); ctx.lineTo(r * 0.16, -r * 0.86); ctx.stroke();
      ctx.restore();
    }
    inSphere(ctx, r * 0.92, P[0], lw, function () {
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.6;
      ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.2); ctx.lineTo(0, r * 0.3); ctx.lineTo(r * 0.5, -r * 0.1); ctx.stroke();
    });
  };

  // =========================================================================
  // FAMILY 2: Bizarre Living & Biome Planets (10)
  // =========================================================================

  // 13. Living Coral Reef World: aqua ocean + branching pink & orange coral trees poking out of rim!
  E.coral_reef_world = 1.5;
  D.coral_reef_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Branching coral antlers sprouting around rim
    var corals = [-1.9, -1.2, -0.5, 0.35, 2.2];
    corals.forEach(function (ang, idx) {
      ctx.save(); ctx.rotate(ang);
      ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.16 + lw;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.88); ctx.lineTo(0, -r * 1.28);
      ctx.moveTo(0, -r * 1.08); ctx.lineTo(-r * 0.18, -r * 1.24);
      ctx.moveTo(0, -r * 1.12); ctx.lineTo(r * 0.18, -r * 1.26); ctx.stroke();
      ctx.strokeStyle = idx % 2 === 0 ? P[1] : P[2]; ctx.lineWidth = r * 0.13;
      ctx.stroke();
      ctx.restore();
    });
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.arc(-r * 0.3, r * 0.18, r * 0.32, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(r * 0.28, -r * 0.14, r * 0.22, 0, TAU); ctx.fill();
    });
  };

  // 14. Mycelium Toadstool Moon: twilight violet planet sprouting giant spotted red-and-purple mushrooms!
  E.mushroom_cap_world = 1.54;
  D.mushroom_cap_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var caps = [[-1.57, 1.0, P[1]], [-0.85, 0.78, P[2]], [-2.28, 0.8, P[2]], [0.15, 0.72, P[1]], [2.75, 0.7, P[1]]];
    caps.forEach(function (m, i) {
      ctx.save(); ctx.rotate(m[0] + Math.PI * 0.5);
      var sc = m[1], bob = Math.sin(t * 2.2 + i) * r * 0.025;
      // Cream stem
      ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.72;
      ctx.beginPath(); ctx.roundRect(-r * 0.11 * sc, -r * (1.22 * sc) + bob, r * 0.22 * sc, r * 0.38 * sc, r * 0.05); ctx.fill(); ctx.stroke();
      // Spotted dome mushroom cap
      ctx.fillStyle = m[2];
      ctx.beginPath(); ctx.arc(0, -r * (1.16 * sc) + bob, r * 0.32 * sc, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.arc(-r * 0.12 * sc, -r * (1.3 * sc) + bob, r * 0.055 * sc, 0, TAU);
      ctx.arc(r * 0.1 * sc, -r * (1.27 * sc) + bob, r * 0.045 * sc, 0, TAU); ctx.fill();
      ctx.restore();
    });
    inSphere(ctx, r * 0.92, P[0], lw, function () {
      ctx.fillStyle = PL.rgba(P[2], 0.45);
      ctx.beginPath(); ctx.arc(-r * 0.25, r * 0.15, r * 0.28, 0, TAU); ctx.fill();
    });
  };

  // 15. Sky-Archipelago Floating Islands: azure core + floating grassy islands dripping blue waterfalls!
  E.floating_islands_world = 1.72;
  D.floating_islands_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r * 0.78, P[0], lw, function () {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath(); ctx.ellipse(-r * 0.22, -r * 0.18, r * 0.38, r * 0.12, -0.1, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(r * 0.28, r * 0.22, r * 0.34, r * 0.11, 0.15, 0, TAU); ctx.fill();
    });
    // 3 floating grass-topped rocky islands orbiting with pouring waterfalls!
    var isles = [[-0.98, -0.58, 0.36], [0.96, -0.45, 0.34], [0.08, 1.05, 0.38]];
    isles.forEach(function (is, i) {
      var ix = is[0] * r, iy = is[1] * r + Math.sin(t * 2 + i * 2) * r * 0.06, iw = is[2] * r;
      ctx.save(); ctx.translate(ix, iy);
      // Sparkling cascading waterfall
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-iw * 0.14, iw * 0.15, iw * 0.28, iw * 0.85);
      // Tapered earthy island underside
      ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.72;
      ctx.beginPath(); ctx.moveTo(-iw, 0); ctx.lineTo(iw, 0); ctx.lineTo(iw * 0.25, iw * 0.75); ctx.lineTo(-iw * 0.3, iw * 0.68); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Lush green grass cap
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(0, 0, iw * 1.04, iw * 0.34, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  };

  // 16. Sakura Blossom World: mint spring globe + lush pink blossom crowns + swirling ring of cherry petals!
  E.sakura_blossom_world = 1.66;
  D.sakura_blossom_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r * 0.9, P[0], lw, function () {
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.2, r * 0.36, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.3, r * 0.24, r * 0.3, 0, TAU); ctx.fill();
    });
    // Little blossom tree perched on north pole
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
    ctx.beginPath(); ctx.roundRect(-r * 0.08, -r * 1.18, r * 0.16, r * 0.34, r * 0.04); ctx.fill(); ctx.stroke();
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.arc(-r * 0.16, -r * 1.24, r * 0.2, 0, TAU); ctx.arc(r * 0.16, -r * 1.22, r * 0.18, 0, TAU); ctx.arc(0, -r * 1.36, r * 0.22, 0, TAU); ctx.fill(); ctx.stroke();
    // Swirling orbiting ring of pink sakura petals!
    for (var i = 0; i < 12; i++) {
      var a = (i / 12) * TAU + t * 0.9;
      var px = Math.cos(a) * r * 1.44, py = Math.sin(a) * r * 0.56;
      ctx.save(); ctx.translate(px, py); ctx.rotate(a + t * 2);
      ctx.fillStyle = i % 2 === 0 ? P[1] : P[2]; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.1, lw * 0.4);
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.09, r * 0.05, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  };

  // 17. World-Tree Planet (Yggdrasil): mossy world pierced by a colossal cosmic tree towering into orbit!
  E.giant_tree_world = 1.75;
  D.giant_tree_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.45 * hk, 0.32);
    inSphere(ctx, r * 0.78, P[3], lw, function () {
      ctx.fillStyle = P[0];
      ctx.beginPath(); ctx.arc(0, -r * 0.35, r * 0.65, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(0, r * 0.55, r * 0.52, 0, TAU); ctx.fill();
    });
    // Roots wrapping bottom & mighty trunk rising through north pole
    ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8;
    ctx.beginPath();
    ctx.moveTo(-r * 0.24, -r * 0.62); ctx.quadraticCurveTo(-r * 0.14, -r * 1.0, -r * 0.34, -r * 1.24);
    ctx.lineTo(r * 0.34, -r * 1.24); ctx.quadraticCurveTo(r * 0.14, -r * 1.0, r * 0.24, -r * 0.62);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Towering golden-emerald canopy
    var boughs = [[-0.45, -1.24, 0.34, P[0]], [0.45, -1.24, 0.34, P[0]], [0, -1.42, 0.42, P[2]], [-0.22, -1.35, 0.32, P[0]], [0.24, -1.34, 0.3, P[0]]];
    boughs.forEach(function (b) {
      ctx.fillStyle = b[3]; ctx.beginPath(); ctx.arc(b[0] * r, b[1] * r, b[2] * r, 0, TAU); ctx.fill(); ctx.stroke();
    });
    // Glowing roots trailing beneath south pole
    ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.2, r * 0.72); ctx.quadraticCurveTo(-r * 0.35, r * 1.05, -r * 0.15, r * 1.22);
    ctx.moveTo(r * 0.2, r * 0.72); ctx.quadraticCurveTo(r * 0.35, r * 1.05, r * 0.18, r * 1.22); ctx.stroke();
  };

  // 18. Hex-Hive Planet: amber-gold honeycomb grid globe oozing honey + tiny striped space-bees orbiting!
  E.honeycomb_hive_world = 1.56;
  D.honeycomb_hive_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r, P[0], lw, function () {
      // Crisp hexagonal honeycomb tiling inside the sphere!
      var sz = r * 0.28;
      ctx.strokeStyle = P[3]; ctx.lineWidth = Math.max(1.4, lw * 0.55);
      for (var row = -4; row <= 4; row++) {
        for (var col = -4; col <= 4; col++) {
          var hx = col * sz * 1.5, hy = row * sz * 1.73 + (col % 2 ? sz * 0.865 : 0);
          ctx.fillStyle = (row + col) % 3 === 0 ? P[1] : (row + col) % 2 === 0 ? P[0] : P[2];
          ctx.beginPath();
          for (var k = 0; k < 6; k++) {
            var a = (k / 6) * TAU;
            if (k === 0) ctx.moveTo(hx + Math.cos(a) * sz * 0.96, hy + Math.sin(a) * sz * 0.96);
            else ctx.lineTo(hx + Math.cos(a) * sz * 0.96, hy + Math.sin(a) * sz * 0.96);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }
    }, { shadowA: 0.18 });
    // Two cute striped orbiting space-bees!
    for (var b = 0; b < 2; b++) {
      var ba = t * 1.9 + b * Math.PI;
      var bx = Math.cos(ba) * r * 1.32, by = Math.sin(ba) * r * 0.82;
      ctx.save(); ctx.translate(bx, by);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-r * 0.04, -r * 0.1, r * 0.08, r * 0.05, -0.4, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffd166'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.13, r * 0.085, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.fillRect(-r * 0.04, -r * 0.075, r * 0.04, r * 0.15);
      ctx.restore();
    }
  };

  // 19. Mesa Canyon World: terracotta stepped plateau mesas + natural rock arch poking above rim!
  E.sandglass_desert = 1.4;
  D.sandglass_desert = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Natural desert stone arch on upper-right rim
    ctx.save(); ctx.rotate(0.45);
    ctx.strokeStyle = INK; ctx.lineWidth = r * 0.16 + lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -r * 0.92, r * 0.3, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = P[0]; ctx.lineWidth = r * 0.13; ctx.stroke();
    ctx.restore();
    inSphere(ctx, r, P[1], lw, function () {
      // Stepped red-rock strata bands & mesas
      ctx.fillStyle = P[0]; ctx.fillRect(-r, -r * 0.25, r * 2, r * 0.35);
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.moveTo(-r * 0.85, r * 0.2); ctx.lineTo(-r * 0.65, -r * 0.18); ctx.lineTo(-r * 0.15, -r * 0.18); ctx.lineTo(r * 0.02, r * 0.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P[2]; ctx.fillRect(-r, r * 0.38, r * 2, r * 0.32);
    });
  };

  // 20. Sky-Jelly Ocean: deep indigo globe orbited by glowing neon pink & cyan sky-jellyfish!
  E.aurora_jellyfish_world = 1.62;
  D.aurora_jellyfish_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.42 * hk, 0.3);
    inSphere(ctx, r * 0.88, P[0], lw, function () {
      ctx.fillStyle = PL.rgba(P[3], 0.32);
      ctx.beginPath(); ctx.ellipse(0, -r * 0.25, r * 0.9, r * 0.2, 0.1, 0, TAU); ctx.fill();
      ctx.fillStyle = PL.rgba(P[2], 0.28);
      ctx.beginPath(); ctx.ellipse(0, r * 0.28, r * 0.9, r * 0.18, -0.1, 0, TAU); ctx.fill();
    });
    // 3 glowing hovering sky-jellyfish with trailing wavy tentacles!
    var jels = [[-1.12, -0.42, P[1]], [1.14, -0.25, P[2]], [-0.15, -1.2, P[1]]];
    jels.forEach(function (j, i) {
      var jx = j[0] * r, jy = j[1] * r + Math.sin(t * 2.6 + i * 2) * r * 0.08;
      ctx.save(); ctx.translate(jx, jy);
      ctx.strokeStyle = j[2]; ctx.lineWidth = Math.max(1.4, lw * 0.5);
      for (var k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.moveTo(k * r * 0.08, 0);
        ctx.quadraticCurveTo(k * r * 0.08 + Math.sin(t * 5 + k) * r * 0.06, r * 0.18, k * r * 0.06, r * 0.34); ctx.stroke();
      }
      ctx.fillStyle = j[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.18, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  };

  // 21. Ice-Lantern Moon: translucent frosted blue moon housing warm glowing amber lanterns inside!
  E.frozen_lantern_world = 1.38;
  D.frozen_lantern_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.38 * hk, 0.32);
    inSphere(ctx, r, P[0], lw, function () {
      var g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
      g.addColorStop(0, P[1]); g.addColorStop(1, '#3b82b6');
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
      // Warm floating amber lanterns suspended inside the ice!
      var lants = [[-0.32, -0.18, 0.2], [0.28, 0.24, 0.22], [0.16, -0.35, 0.15], [-0.18, 0.38, 0.16]];
      lants.forEach(function (l, i) {
        var lx = l[0] * r, ly = l[1] * r + Math.sin(t * 2 + i) * r * 0.04, lr = l[2] * r;
        var lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr * 1.9);
        lg.addColorStop(0, P[3]); lg.addColorStop(0.5, PL.rgba(P[2], 0.7)); lg.addColorStop(1, PL.rgba(P[2], 0));
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, lr * 1.9, 0, TAU); ctx.fill();
        ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
        ctx.beginPath(); ctx.roundRect(lx - lr * 0.45, ly - lr * 0.55, lr * 0.9, lr * 1.1, lr * 0.35); ctx.fill(); ctx.stroke();
      });
    }, { shadowA: 0.12 });
  };

  // 22. Neon Canopy World: midnight-emerald planet with glowing mint rivers & curved glowing ferns!
  E.biolum_jungle_moon = 1.48;
  D.biolum_jungle_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.4 * hk, 0.34);
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * TAU + 0.3;
      ctx.save(); ctx.rotate(a);
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -r * 0.92); ctx.quadraticCurveTo(r * 0.22, -r * 1.24, r * 0.36, -r * 1.14); ctx.stroke();
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.72; ctx.stroke();
      ctx.restore();
    }
    inSphere(ctx, r * 0.94, P[0], lw, function () {
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(2, lw * 0.72); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.2); ctx.bezierCurveTo(-r * 0.2, -r * 0.5, r * 0.2, r * 0.5, r * 0.85, r * 0.1); ctx.stroke();
      ctx.strokeStyle = P[2];
      ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.85); ctx.quadraticCurveTo(0, 0, -r * 0.4, r * 0.85); ctx.stroke();
    });
  };

  // =========================================================================
  // FAMILY 3: Impossible Cosmic Physics & Mythic Wonders (10)
  // =========================================================================

  // 23. Kugelblitz Core: 6 converging golden-white laser beams forging a pitch-black light singularity!
  E.kugelblitz_star = 1.85;
  D.kugelblitz_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.65 * hk, 0.48);
    // 6 converging intense laser beams aimed right into the center!
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * TAU + t * 0.4;
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.moveTo(r * 1.75, -r * 0.08); ctx.lineTo(r * 0.45, -r * 0.02); ctx.lineTo(r * 0.45, r * 0.02); ctx.lineTo(r * 1.75, r * 0.08); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.5, lw * 0.5);
      ctx.beginPath(); ctx.moveTo(r * 1.75, 0); ctx.lineTo(r * 0.45, 0); ctx.stroke();
      ctx.restore();
    }
    // Blinding photon ring + pitch-black core
    ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.76, 0, TAU); ctx.fill();
    outline(ctx, r * 0.76, lw * 0.9);
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.54, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lw * 0.7; ctx.stroke();
  };

  // 24. 4D Tesseract Hypercube: animated rotating inner & outer cube with 8 connecting 4D struts!
  E.tesseract_world = 1.62;
  D.tesseract_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.55 * hk, 0.4);
    var a = t * 0.9, b = t * 0.65;
    function proj(x, y, z, w) {
      // 4D XW rotation + 3D XZ rotation
      var nx = x * Math.cos(a) - w * Math.sin(a), nw = x * Math.sin(a) + w * Math.cos(a);
      var rx = nx * Math.cos(b) - z * Math.sin(b), rz = nx * Math.sin(b) + z * Math.cos(b);
      var k4 = 1.6 / (2.6 - nw * 0.65);
      var k3 = 1.5 / (2.9 - rz * 0.55);
      return [rx * k4 * k3 * r * 0.95, y * k4 * k3 * r * 0.95];
    }
    var pts = [];
    for (var i = 0; i < 16; i++) {
      pts.push(proj(i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1));
    }
    ctx.lineCap = 'round';
    for (var i = 0; i < 16; i++) {
      for (var bit = 1; bit < 16; bit <<= 1) {
        if ((i & bit) === 0) {
          var j = i | bit;
          ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.5;
          ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
          ctx.strokeStyle = bit === 8 ? P[1] : (i & 8 ? P[0] : P[2]); ctx.lineWidth = lw * 0.78;
          ctx.stroke();
        }
      }
    }
    pts.forEach(function (pt, idx) {
      tinyOrb(ctx, pt[0], pt[1], r * 0.065, idx & 8 ? P[0] : P[1], lw * 0.8);
    });
  };

  // 25. Möbius Ribbon World: twisted infinity figure-8 ribbon painted with oceans & continents + riding moon!
  E.mobius_planet = 1.72;
  D.mobius_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.45 * hk, 0.32);
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // Draw infinity / Möbius ribbon path with bold outline + ocean/land bands
    function traceMobius() {
      ctx.beginPath();
      for (var i = 0; i <= 60; i++) {
        var u = (i / 60) * TAU;
        var mx = Math.sin(u) * r * 1.32;
        var my = Math.sin(u) * Math.cos(u) * r * 0.92;
        if (i === 0) ctx.moveTo(mx, my); else ctx.lineTo(mx, my);
      }
      ctx.closePath();
    }
    traceMobius(); ctx.strokeStyle = INK; ctx.lineWidth = r * 0.44 + lw * 2; ctx.stroke();
    traceMobius(); ctx.strokeStyle = P[0]; ctx.lineWidth = r * 0.44; ctx.stroke();
    traceMobius(); ctx.setLineDash([r * 0.35, r * 0.28]); ctx.lineDashOffset = -t * 18;
    ctx.strokeStyle = P[1]; ctx.lineWidth = r * 0.22; ctx.stroke(); ctx.setLineDash([]);
    // Tiny satellite gliding seamlessly along the single Möbius face!
    var u = (t * 1.1) % TAU;
    tinyOrb(ctx, Math.sin(u) * r * 1.32, Math.sin(u) * Math.cos(u) * r * 0.92, r * 0.14, P[2], lw);
    ctx.restore();
  };

  // 26. Klein Bottle Core: surreal studio-glass Klein bottle looping glowing violet starlight inside itself!
  E.klein_bottle_core = 1.62;
  D.klein_bottle_core = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.48 * hk, 0.38);
    ctx.save();
    // Bulbous glass flask body
    ctx.fillStyle = PL.rgba(P[2], 0.35); ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.32, r * 0.84, r * 0.78, 0, 0, TAU);
    ctx.fill(); ctx.stroke();
    // Glowing inner swirling violet starlight core
    var g = ctx.createRadialGradient(0, r * 0.32, r * 0.08, 0, r * 0.32, r * 0.68);
    g.addColorStop(0, P[3]); g.addColorStop(0.55, P[0]); g.addColorStop(1, P[1]);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, r * 0.34, r * 0.64, r * 0.58, 0, 0, TAU); ctx.fill();
    // Impossible looping neck curving up, out, and piercing right back through the side wall!
    ctx.strokeStyle = INK; ctx.lineWidth = r * 0.32 + lw * 1.8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.4);
    ctx.bezierCurveTo(0, -r * 1.32, r * 1.25, -r * 1.05, r * 1.02, r * 0.05);
    ctx.bezierCurveTo(r * 0.86, r * 0.65, r * 0.1, r * 0.55, 0, r * 0.25);
    ctx.stroke();
    ctx.strokeStyle = P[0]; ctx.lineWidth = r * 0.24; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = r * 0.06; ctx.setLineDash([r * 0.14, r * 0.16]); ctx.lineDashOffset = -t * 22; ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  };

  // 27. Planck Bounce Core: incandescent pulsing quantum core caged inside concentric event-horizon rings!
  E.planck_star = 1.56;
  D.planck_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.55 * hk, 0.45);
    inSphere(ctx, r, P[3], lw, function () {
      var bounce = 0.24 + 0.18 * Math.abs(Math.sin(t * 4.5));
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.7;
      ctx.beginPath(); ctx.arc(0, 0, r * (bounce + 0.28), 0, TAU); ctx.stroke();
      ctx.strokeStyle = P[2];
      ctx.beginPath(); ctx.arc(0, 0, r * (bounce + 0.48), 0, TAU); ctx.stroke();
      ctx.fillStyle = P[0];
      star4(ctx, 0, 0, r * (bounce + 0.24)); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * bounce, 0, TAU); ctx.fill();
    }, { noShadow: true, shineA: 0.35 });
  };

  // 28. Pulsar Astrolabe (Cosmic Compass): brass armillary sphere with rotating meridian rings + star core!
  E.cosmic_compass = 1.66;
  D.cosmic_compass = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.48 * hk, 0.38);
    // Cardinal brass compass points
    for (var i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate((i / 4) * TAU);
      ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
      ctx.beginPath(); ctx.moveTo(-r * 0.12, -r * 1.02); ctx.lineTo(0, -r * 1.42); ctx.lineTo(r * 0.12, -r * 1.02); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    // 3 spinning golden brass armillary meridian rings
    var tilts = [0.25 + t * 0.5, -0.55 - t * 0.35, 1.15 + t * 0.25];
    tilts.forEach(function (ang, idx) {
      ctx.save(); ctx.rotate(ang);
      ctx.strokeStyle = INK; ctx.lineWidth = r * 0.12 + lw * 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * (0.42 + idx * 0.26), 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = idx === 0 ? P[0] : P[1]; ctx.lineWidth = r * 0.085; ctx.stroke();
      ctx.restore();
    });
    // Glowing cyan pulsar core
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, TAU); ctx.fill(); outline(ctx, r * 0.34, lw * 0.85);
    ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, r * 0.24); ctx.fill();
  };

  // 29. Refraction Prism: sharp glass triangle splitting a white starbeam into a 6-color rainbow spectrum fan!
  E.prism_nebula_world = 1.85;
  D.prism_nebula_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Incoming crisp white light ray from left
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(3, r * 0.09);
    ctx.beginPath(); ctx.moveTo(-r * 1.75, r * 0.15); ctx.lineTo(-r * 0.35, -r * 0.05); ctx.stroke();
    // Outgoing 6-band rainbow spectrum fan to the right!
    var spec = ['#ff595e', '#ff924c', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];
    spec.forEach(function (col, i) {
      var u0 = -0.32 + i * 0.14, u1 = u0 + 0.15;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(r * 0.28, -r * 0.08 + i * r * 0.05);
      ctx.lineTo(r * 1.78, r * (u0 * 1.4));
      ctx.lineTo(r * 1.78, r * (u1 * 1.4));
      ctx.lineTo(r * 0.28, -r * 0.03 + i * r * 0.05);
      ctx.closePath(); ctx.fill();
    });
    // Floating equilateral glass crystal prism!
    ctx.save(); ctx.translate(0, Math.sin(t * 2) * r * 0.04);
    ctx.beginPath(); ctx.moveTo(0, -r * 1.05); ctx.lineTo(r * 0.96, r * 0.72); ctx.lineTo(-r * 0.96, r * 0.72); ctx.closePath();
    var pg = ctx.createLinearGradient(-r, -r, r, r);
    pg.addColorStop(0, 'rgba(255,255,255,0.92)'); pg.addColorStop(0.5, 'rgba(186,230,253,0.75)'); pg.addColorStop(1, 'rgba(232,121,249,0.5)');
    ctx.fillStyle = pg; ctx.fill();
    ctx.lineWidth = lw * 1.05; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  };

  // 30. Tidal Harmony Orb (Yin-Yang): rotating pearl-white & starry obsidian interlocked yin-yang hemispheres!
  E.yin_yang_binary = 1.38;
  D.yin_yang_binary = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.38 * hk, 0.3);
    ctx.save(); ctx.rotate(t * 0.55);
    inSphere(ctx, r, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI * 0.5, Math.PI * 0.5); ctx.arc(0, r * 0.5, r * 0.5, Math.PI * 0.5, -Math.PI * 0.5, true); ctx.arc(0, -r * 0.5, r * 0.5, Math.PI * 0.5, -Math.PI * 0.5, false); ctx.closePath(); ctx.fill();
      // Opposite glowing dots
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, r * 0.5, r * 0.16, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, -r * 0.5, r * 0.16, 0, TAU); ctx.fill();
    }, { noShadow: true });
    ctx.restore();
  };

  // 31. Mirror Dimension: crisp split down the middle — sunny Earth left, neon wireframe Upside-Down right!
  E.echo_mirror_world = 1.42;
  D.echo_mirror_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.42 * hk, 0.32);
    inSphere(ctx, r, P[0], lw, function () {
      // Left half: sunny blue-and-green Earth
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.45, -r * 0.25, r * 0.35, r * 0.25, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-r * 0.35, r * 0.35, r * 0.28, r * 0.22, 0.2, 0, TAU); ctx.fill();
      // Right half: inverted neon-magenta wireframe Upside-Down!
      ctx.fillStyle = P[3]; ctx.fillRect(0, -r, r, r * 2);
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(1.4, lw * 0.5);
      for (var y = -r; y <= r; y += r * 0.26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(r, y); ctx.stroke(); }
      for (var x = r * 0.25; x < r; x += r * 0.26) { ctx.beginPath(); ctx.moveTo(x, -r); ctx.lineTo(x, r); ctx.stroke(); }
      // Glowing dimensional seam right down the center!
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lw * 1.1;
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
    }, { shadowA: 0.12 });
  };

  // 32. Spacetime Grid Well: crystalline lensing orb warping a 3D glowing cyan/violet rubber-sheet grid downward!
  E.gravity_lens_orb = 1.88;
  D.gravity_lens_orb = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // 3D warped neon spacetime mesh dipping deeply under the orb
    ctx.save();
    ctx.strokeStyle = P[0]; ctx.lineWidth = Math.max(1.5, lw * 0.55);
    for (var i = -3; i <= 3; i++) {
      var u = i / 3;
      ctx.beginPath();
      for (var s = -10; s <= 10; s++) {
        var v = s / 10;
        var gx = v * r * 1.68;
        var d2 = gx * gx + (u * r * 0.9) * (u * r * 0.9);
        var dip = Math.exp(-d2 / (r * r * 0.58)) * r * 0.92;
        var gy = r * 0.25 + u * r * 0.42 + dip;
        if (s === -10) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = P[1];
    for (var j = -3; j <= 3; j++) {
      var vx = (j / 3) * r * 1.35;
      ctx.beginPath();
      for (var k = -10; k <= 10; k++) {
        var ku = k / 10;
        var d2b = vx * vx + (ku * r * 0.9) * (ku * r * 0.9);
        var dipb = Math.exp(-d2b / (r * r * 0.58)) * r * 0.92;
        var gyb = r * 0.25 + ku * r * 0.42 + dipb;
        if (k === -10) ctx.moveTo(vx, gyb); else ctx.lineTo(vx, gyb);
      }
      ctx.stroke();
    }
    ctx.restore();
    // Floating translucent crystalline mass orb nestled inside the well
    inSphere(ctx, r * 0.62, P[3], lw, function () {
      var rr = r * 0.62;
      var g = ctx.createRadialGradient(-rr * 0.2, -rr * 0.2, 0, 0, 0, rr);
      g.addColorStop(0, P[2]); g.addColorStop(0.5, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fillRect(-rr, -rr, rr * 2, rr * 2);
    });
  };

  // =========================================================================
  // FAMILY 4: Playful Toy, Food & Craft Worlds (10)
  // =========================================================================

  // 33. Cosmic Ramen Bowl: red/black bowl + golden broth + wavy noodles + narutomaki + egg + chopsticks!
  E.ramen_bowl_world = 1.65;
  D.ramen_bowl_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Steaming wisps above bowl
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = Math.max(1.6, lw * 0.55); ctx.lineCap = 'round';
    for (var s = -1; s <= 1; s++) {
      ctx.beginPath();
      ctx.moveTo(s * r * 0.34, -r * 0.55);
      ctx.quadraticCurveTo(s * r * 0.34 + Math.sin(t * 3 + s) * r * 0.14, -r * 0.88, s * r * 0.34, -r * 1.18);
      ctx.stroke();
    }
    // Lower glossy red/black ceramic bowl hemisphere
    ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 1.02, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Base ceramic foot
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.roundRect(-r * 0.45, r * 0.88, r * 0.9, r * 0.18, r * 0.05); ctx.fill(); ctx.stroke();
    // Golden broth rim ellipse
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.ellipse(0, -r * 0.05, r * 1.02, r * 0.34, 0, 0, TAU); ctx.fill(); ctx.stroke();
    // Soft-boiled egg half & pink narutomaki fishcake
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-r * 0.48, -r * 0.08, r * 0.24, r * 0.14, -0.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.ellipse(-r * 0.48, -r * 0.08, r * 0.11, r * 0.07, -0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff8eb'; ctx.beginPath(); ctx.arc(r * 0.46, -r * 0.06, r * 0.16, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ff6b9d'; ctx.lineWidth = Math.max(1.5, lw * 0.5);
    ctx.beginPath(); ctx.arc(r * 0.46, -r * 0.06, r * 0.08, 0, Math.PI * 1.6); ctx.stroke();
    // Animated lifted wavy noodles + wooden chopsticks!
    var lift = Math.sin(t * 2.8) * r * 0.14;
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(2.2, lw * 0.75);
    for (var n = -1; n <= 1; n++) {
      ctx.beginPath(); ctx.moveTo(n * r * 0.12, -r * 0.06);
      ctx.quadraticCurveTo(n * r * 0.12 - r * 0.06, -r * 0.42 + lift, n * r * 0.1, -r * 0.72 + lift); ctx.stroke();
    }
    ctx.strokeStyle = '#f2c97d'; ctx.lineWidth = lw * 1.15;
    ctx.beginPath(); ctx.moveTo(-r * 0.35, -r * 0.68 + lift); ctx.lineTo(r * 1.25, -r * 0.96 + lift);
    ctx.moveTo(-r * 0.35, -r * 0.78 + lift); ctx.lineTo(r * 1.25, -r * 1.12 + lift); ctx.stroke();
  };

  // 34. Boba Milk-Tea Orb: creamy caramel milk-tea planet + bouncing dark tapioca pearls + giant striped straw!
  E.boba_tea_planet = 1.68;
  D.boba_tea_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Giant diagonal striped boba straw poking up-right!
    ctx.save(); ctx.rotate(0.32);
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.85;
    ctx.beginPath(); ctx.roundRect(-r * 0.14, -r * 1.56, r * 0.28, r * 0.85, r * 0.05); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-r * 0.12, -r * 1.42, r * 0.24, r * 0.12);
    ctx.fillRect(-r * 0.12, -r * 1.18, r * 0.24, r * 0.12);
    ctx.restore();
    inSphere(ctx, r, P[0], lw, function () {
      // Swirled caramel tea gradient
      var g = ctx.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, '#fff3e2'); g.addColorStop(0.5, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
      // Translucent floating ice cubes at top
      ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.4;
      ctx.save(); ctx.translate(-r * 0.28, -r * 0.45); ctx.rotate(-0.2); ctx.fillRect(-r * 0.14, -r * 0.14, r * 0.28, r * 0.28); ctx.strokeRect(-r * 0.14, -r * 0.14, r * 0.28, r * 0.28); ctx.restore();
      ctx.save(); ctx.translate(r * 0.24, -r * 0.36); ctx.rotate(0.25); ctx.fillRect(-r * 0.13, -r * 0.13, r * 0.26, r * 0.26); ctx.strokeRect(-r * 0.13, -r * 0.13, r * 0.26, r * 0.26); ctx.restore();
      // Glossy dark tapioca pearls settled & gently bobbing along the bottom!
      var pearls = [[-0.52, 0.56], [-0.26, 0.68], [0, 0.72], [0.28, 0.66], [0.54, 0.54], [-0.36, 0.44], [0.14, 0.48], [0.4, 0.36]];
      pearls.forEach(function (p, i) {
        var py = p[1] * r + Math.sin(t * 2.5 + i) * r * 0.03;
        tinyOrb(ctx, p[0] * r, py, r * 0.14, P[2], lw * 0.75);
      });
    }, { shadowA: 0.12 });
  };

  // 35. Pepperoni Pizza Planet: golden crust + melted cheese + pepperoni + basil + one floating wedge slice!
  E.pizza_planet = 1.48;
  D.pizza_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var pull = (0.12 + 0.08 * Math.sin(t * 2.4)) * r;
    // Main pizza missing upper-right wedge
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, 0.15, Math.PI * 1.65); ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.84, 0.15, Math.PI * 1.65); ctx.closePath();
    ctx.fillStyle = P[1]; ctx.fill();
    // Pepperoni circles & green basil leaves
    [[-0.42, -0.32], [-0.46, 0.24], [0.05, 0.48], [0.44, 0.35], [-0.08, -0.48]].forEach(function (p) {
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(p[0] * r, p[1] * r, r * 0.15, 0, TAU); ctx.fill();
      ctx.lineWidth = lw * 0.55; ctx.strokeStyle = INK; ctx.stroke();
    });
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.ellipse(-r * 0.18, r * 0.12, r * 0.12, r * 0.06, 0.5, 0, TAU); ctx.fill();
    ctx.restore();
    // Floating slice lifting gently out of upper-right!
    ctx.save(); ctx.translate(pull, -pull * 0.9);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -Math.PI * 0.35, 0.15); ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.84, -Math.PI * 0.35, 0.15); ctx.closePath();
    ctx.fillStyle = P[1]; ctx.fill();
    ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(r * 0.52, -r * 0.22, r * 0.14, 0, TAU); ctx.fill(); ctx.lineWidth = lw * 0.55; ctx.stroke();
    ctx.restore();
  };

  // 36. Cosmic Gumball Machine: clear studio-glass globe packed with colorful gumballs on a cherry-red pedestal!
  E.gumball_machine = 1.68;
  D.gumball_machine = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Cherry-red retro trapezoid pedestal base + silver coin crank
    ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(-r * 0.54, r * 0.52); ctx.lineTo(r * 0.54, r * 0.52);
    ctx.lineTo(r * 0.72, r * 1.24); ctx.lineTo(-r * 0.72, r * 1.24);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Silver coin plate & turning knob
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath(); ctx.roundRect(-r * 0.26, r * 0.68, r * 0.52, r * 0.36, r * 0.08); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(0, r * 0.86); ctx.rotate(Math.sin(t * 2.2) * 0.5);
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(-r * 0.18, -r * 0.05, r * 0.36, r * 0.1); ctx.strokeRect(-r * 0.18, -r * 0.05, r * 0.36, r * 0.1);
    ctx.restore();
    // Clear glass globe packed with bright glossy gumballs!
    ctx.save(); ctx.translate(0, -r * 0.18);
    var gr = r * 0.84;
    inSphere(ctx, gr, '#eef7ff', lw, function () {
      var balls = [
        [-0.44, 0.38, P[0]], [-0.12, 0.46, P[1]], [0.22, 0.42, P[2]], [0.5, 0.3, P[3]],
        [-0.52, 0.06, P[2]], [-0.2, 0.12, P[3]], [0.14, 0.1, P[0]], [0.46, -0.02, P[1]],
        [-0.34, -0.24, P[1]], [0.02, -0.22, P[2]], [0.34, -0.28, P[0]], [-0.14, -0.5, P[3]], [0.2, -0.52, '#c77dff']
      ];
      balls.forEach(function (b) { tinyOrb(ctx, b[0] * gr, b[1] * gr, gr * 0.21, b[2], lw * 0.7); });
    }, { shadowA: 0.08, shineA: 0.9 });
    // Little cherry-red lid cap on top
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.ellipse(0, -gr * 0.96, gr * 0.36, gr * 0.14, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  };

  // 37. Puzzle Cube World (3x3 Rubik's Cube): crisp isometric 3x3 cube with 6 bold tiles & animated slice twist!
  E.rubiks_planet = 1.5;
  D.rubiks_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.translate(0, Math.sin(t * 2.1) * r * 0.06);
    var s = r * 0.92;
    var dx = s * 0.866, dy = s * 0.5;
    function drawFace(ox, oy, ux, uy, vx, vy, cols) {
      for (var i = 0; i < 3; i++) {
        for (var j = 0; j < 3; j++) {
          var x0 = ox + (i / 3) * ux + (j / 3) * vx, y0 = oy + (i / 3) * uy + (j / 3) * vy;
          var x1 = x0 + ux / 3, y1 = y0 + uy / 3;
          var x2 = x1 + vx / 3, y2 = y1 + vy / 3;
          var x3 = x0 + vx / 3, y3 = y0 + vy / 3;
          ctx.fillStyle = cols[(i * 3 + j) % cols.length];
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
          ctx.fill(); ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
        }
      }
    }
    var shift = Math.sin(t * 1.8) > 0.5 ? 1 : 0;
    // Top face (Yellow/White mix), Left face (Red/Orange), Right face (Blue/Green)
    drawFace(0, -s, dx, dy, -dx, dy, [P[2], '#ffffff', P[2], P[0], P[2], '#ffffff', P[1], P[2], P[3]]);
    drawFace(-dx, -dy, dx, dy, 0, s, [P[0], '#f97316', P[0], shift ? P[1] : P[0], shift ? P[3] : '#f97316', shift ? P[2] : P[0], '#f97316', P[0], '#ffffff']);
    drawFace(dx, -dy, -dx, dy, 0, s, [P[1], P[3], P[1], shift ? P[0] : P[3], shift ? P[2] : P[1], shift ? '#ffffff' : P[3], P[3], P[1], P[2]]);
    ctx.restore();
  };

  // 38. Critical D20 World: faceted metallic-violet 20-sided tabletop die with a glowing golden "20"!
  E.d20_icosahedron = 1.5;
  D.d20_icosahedron = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.45 * hk, 0.36);
    ctx.save(); ctx.rotate(Math.sin(t * 1.2) * 0.08);
    // Outer hexagon silhouette of an icosahedron
    var out = [], inn = [];
    for (var i = 0; i < 6; i++) {
      var a = -Math.PI * 0.5 + (i / 6) * TAU;
      out.push([Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05]);
    }
    for (var j = 0; j < 3; j++) {
      var b = -Math.PI * 0.5 + (j / 3) * TAU;
      inn.push([Math.cos(b) * r * 0.56, Math.sin(b) * r * 0.56]);
    }
    ctx.beginPath();
    out.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
    ctx.closePath(); ctx.fillStyle = P[0]; ctx.fill();
    // Side facet shading
    var tris = [
      [out[0], out[1], inn[0], P[1]], [out[1], out[2], inn[1], P[3]],
      [out[2], out[3], inn[1], P[0]], [out[3], out[4], inn[2], P[3]],
      [out[4], out[5], inn[2], P[1]], [out[5], out[0], inn[0], P[1]],
      [out[1], inn[0], inn[1], P[0]], [out[3], inn[1], inn[2], P[3]], [out[5], inn[2], inn[0], P[1]]
    ];
    tris.forEach(function (tr) {
      ctx.fillStyle = tr[3]; ctx.beginPath(); ctx.moveTo(tr[0][0], tr[0][1]); ctx.lineTo(tr[1][0], tr[1][1]); ctx.lineTo(tr[2][0], tr[2][1]); ctx.closePath();
      ctx.fill(); ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.stroke();
    });
    // Center equilateral face bearing gleaming golden "20"!
    ctx.fillStyle = P[0]; ctx.beginPath(); ctx.moveTo(inn[0][0], inn[0][1]); ctx.lineTo(inn[1][0], inn[1][1]); ctx.lineTo(inn[2][0], inn[2][1]); ctx.closePath();
    ctx.fill(); ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); out.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.closePath();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = P[2]; ctx.font = '900 ' + Math.round(r * 0.42) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('20', 0, r * 0.08);
    ctx.restore();
  };

  // 39. Knitted Yarn Planet: cozy coral yarn ball pierced by crossed wooden knitting needles + wavy yarn orbit!
  E.yarn_ball_world = 1.65;
  D.yarn_ball_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Crossed wooden knitting needles poking diagonally behind & through
    [-0.65, 0.65].forEach(function (ang) {
      ctx.save(); ctx.rotate(ang);
      ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.72;
      ctx.beginPath(); ctx.roundRect(-r * 0.055, -r * 1.48, r * 0.11, r * 2.9, r * 0.05); ctx.fill(); ctx.stroke();
      tinyOrb(ctx, 0, -r * 1.48, r * 0.13, P[1], lw * 0.75);
      ctx.restore();
    });
    inSphere(ctx, r * 0.92, P[0], lw, function () {
      var rr = r * 0.92;
      ctx.strokeStyle = P[1]; ctx.lineWidth = Math.max(2, lw * 0.75);
      for (var i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.arc(-rr * 0.35, i * rr * 0.36, rr * 0.85, -0.8, 0.8); ctx.stroke();
      }
      ctx.strokeStyle = '#c94563';
      for (var j = -2; j <= 2; j++) {
        ctx.beginPath(); ctx.arc(rr * 0.55, j * rr * 0.42, rr * 0.85, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();
      }
    });
    // Wavy trailing yarn thread floating off to right
    ctx.strokeStyle = P[0]; ctx.lineWidth = Math.max(2.4, lw * 0.85); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * 0.86, r * 0.32);
    ctx.bezierCurveTo(r * 1.25, r * 0.1 + Math.sin(t * 3) * r * 0.15, r * 1.35, r * 0.78, r * 1.56, r * 0.55); ctx.stroke();
  };

  // 40. Fiesta Piñata Star: 7-pointed striped crepe-paper star piñata with fluttering rainbow streamers!
  E.pinata_star = 1.66;
  D.pinata_star = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(Math.sin(t * 2) * 0.12);
    var cols = [P[0], P[1], P[2], P[3], '#c77dff', '#fb8500', '#ef4444'];
    // 7 spiked paper cones with dangling colorful tassels
    for (var i = 0; i < 7; i++) {
      var a = (i / 7) * TAU - Math.PI * 0.5;
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = cols[i]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.78;
      ctx.beginPath(); ctx.moveTo(-r * 0.26, -r * 0.7); ctx.lineTo(0, -r * 1.38); ctx.lineTo(r * 0.26, -r * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Fluttering paper fringe at tip
      ctx.strokeStyle = cols[(i + 2) % cols.length]; ctx.lineWidth = Math.max(1.8, lw * 0.55);
      ctx.beginPath(); ctx.moveTo(0, -r * 1.38); ctx.lineTo(Math.sin(t * 5 + i) * r * 0.12, -r * 1.58); ctx.stroke();
      ctx.restore();
    }
    // Striped crepe-paper sphere center
    inSphere(ctx, r * 0.78, P[0], lw, function () {
      var rr = r * 0.78;
      cols.slice(0, 5).forEach(function (c, idx) {
        ctx.fillStyle = c; ctx.fillRect(-rr, -rr + idx * (rr * 0.4), rr * 2, rr * 0.42);
      });
    }, { shadowA: 0.12 });
    ctx.restore();
  };

  // 41. Cosmic Vinyl Disc: glossy grooved black LP record + coral label + metallic tonearm + musical notes!
  E.vinyl_record_world = 1.58;
  D.vinyl_record_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(t * 1.4);
    inSphere(ctx, r, P[0], lw, function () {
      // Concentric glossy record grooves
      ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.2;
      [0.86, 0.74, 0.62, 0.5].forEach(function (k) { ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.stroke(); });
      // Diagonal glossy vinyl light sheen
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -0.7, -0.35); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, Math.PI - 0.7, Math.PI - 0.35); ctx.closePath(); ctx.fill();
      // Coral center record label + spindle hole
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, TAU); ctx.fill(); outline(ctx, r * 0.36, lw * 0.7);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.08, 0, TAU); ctx.fill(); outline(ctx, r * 0.08, lw * 0.55);
    }, { noShadow: true, noShine: true });
    ctx.restore();
    // Sleek metallic turntable tonearm resting on right edge!
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * 1.18, -r * 0.82); ctx.lineTo(r * 0.96, r * 0.16); ctx.lineTo(r * 0.62, r * 0.42); ctx.stroke();
    ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.72; ctx.stroke();
    tinyOrb(ctx, r * 1.18, -r * 0.82, r * 0.15, P[2], lw * 0.75);
    // Floating eighth note bobbing near top-left
    var ny = -r * 1.12 + Math.sin(t * 3) * r * 0.08;
    ctx.fillStyle = P[2]; ctx.font = '900 ' + Math.round(r * 0.42) + 'px system-ui, sans-serif';
    ctx.fillText('\u266b', -r * 1.18, ny);
  };

  // 42. Molten Brownie Moon (Lava Cake): rich dark chocolate cake + powdered sugar + oozing warm caramel lava + mint!
  E.lava_cake_world = 1.44;
  D.lava_cake_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Little fresh green mint leaves perched on top!
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
    ctx.beginPath(); ctx.ellipse(-r * 0.14, -r * 1.06, r * 0.2, r * 0.1, -0.5, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(r * 0.14, -r * 1.04, r * 0.18, r * 0.09, 0.45, 0, TAU); ctx.fill(); ctx.stroke();
    inSphere(ctx, r, P[0], lw, function () {
      // Powdered sugar snowcap on upper crown
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.ellipse(0, -r * 0.82, r * 0.75, r * 0.34, 0, 0, TAU); ctx.fill();
      // Oozing warm golden caramel-lava cascade flowing smoothly down center!
      var drip = Math.sin(t * 2.4) * r * 0.05;
      ctx.fillStyle = P[1];
      ctx.beginPath();
      ctx.moveTo(-r * 0.22, -r * 0.62);
      ctx.bezierCurveTo(-r * 0.34, -r * 0.1, -r * 0.1, r * 0.2, -r * 0.22, r * 0.56 + drip);
      ctx.arc(0, r * 0.56 + drip, r * 0.22, Math.PI, 0, true);
      ctx.bezierCurveTo(r * 0.16, r * 0.15, r * 0.34, -r * 0.12, r * 0.2, -r * 0.62);
      ctx.closePath(); ctx.fill();
      ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.stroke();
    });
  };

  // =========================================================================
  // FAMILY 5: Iconic Sci-Fi & Pop-Culture Easter Eggs (8)
  // =========================================================================

  // 43. Celestial Map Sphere (Treasure Planet): golden brass orb etched with glowing turquoise star-map circuits!
  E.treasure_planet_orb = 1.44;
  D.treasure_planet_orb = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.42 * hk, 0.36);
    inSphere(ctx, r, P[0], lw, function () {
      // Etched golden geometric puzzle panels
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.7;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
      // Glowing pulsing turquoise star-map circuit nodes!
      var glowA = 0.65 + 0.35 * Math.sin(t * 3.5);
      ctx.strokeStyle = PL.rgba(P[2], glowA); ctx.lineWidth = Math.max(2, lw * 0.72);
      ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, TAU); ctx.stroke();
      for (var i = 0; i < 6; i++) {
        var a = (i / 6) * TAU + t * 0.3;
        ctx.fillStyle = P[2];
        ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68, r * 0.08, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = P[3]; star4(ctx, 0, 0, r * 0.26); ctx.fill();
    });
  };

  // 44. Emerald Triple-Sun World (Namek): bright mint-green oceans, turquoise islands, Ajissa trees & THREE suns!
  E.namek_world = 1.72;
  D.namek_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Three bright golden-orange suns arranged in an arc across the sky!
    var suns = [[-1.12, -0.78, 0.22, P[2]], [-0.52, -1.22, 0.17, P[3]], [0.22, -1.28, 0.15, P[2]]];
    suns.forEach(function (s, i) {
      var sx = s[0] * r, sy = s[1] * r + Math.sin(t * 2 + i) * r * 0.03;
      halo(ctx, s[2] * r, s[3], 2.2, 0.38);
      tinyOrb(ctx, sx, sy, s[2] * r, s[3], lw * 0.7);
    });
    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-rr * 0.32, rr * 0.12, rr * 0.45, rr * 0.3, -0.25, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rr * 0.38, -rr * 0.18, rr * 0.38, rr * 0.26, 0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rr * 0.12, rr * 0.56, rr * 0.42, rr * 0.22, 0.1, 0, TAU); ctx.fill();
    });
  };

  // 45. Burnt-Orange Citadel (Gallifrey): terracotta world crowned by a crystal glass dome citadel + circular time-glyphs!
  E.gallifrey_citadel = 1.66;
  D.gallifrey_citadel = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.45 * hk, 0.34);
    // Rotating circular golden Gallifreyan time-glyph ring
    ctx.save(); ctx.rotate(t * 0.4);
    ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(1.8, lw * 0.65);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.32, 0, TAU); ctx.stroke();
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * TAU;
      ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32, r * 0.16, 0, TAU); ctx.stroke();
    }
    ctx.restore();
    inSphere(ctx, r * 0.88, P[0], lw, function () {
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-r * 0.25, r * 0.2, r * 0.55, r * 0.3, 0.2, 0, TAU); ctx.fill();
    });
    // Shining crystal glass Citadel dome & golden spires perched on the north pole!
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.78;
    ctx.beginPath(); ctx.arc(0, -r * 0.84, r * 0.4, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = P[2];
    ctx.fillRect(-r * 0.14, -r * 1.14, r * 0.08, r * 0.28);
    ctx.fillRect(-r * 0.03, -r * 1.2, r * 0.08, r * 0.34);
    ctx.fillRect(r * 0.08, -r * 1.08, r * 0.08, r * 0.22);
  };

  // 46. Thinking Plasma Sea (Solaris): opalescent sentient ocean sculpting smooth geometric wave spires!
  E.solaris_ocean = 1.56;
  D.solaris_ocean = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.44 * hk, 0.34);
    // Smooth morphing liquid architectural spires rising from the rim!
    for (var i = 0; i < 4; i++) {
      var a = -1.6 + i * 1.1;
      var h = r * (1.2 + 0.16 * Math.sin(t * 2 + i * 1.5));
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? P[1] : P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.75;
      ctx.beginPath(); ctx.moveTo(-r * 0.22, -r * 0.82); ctx.quadraticCurveTo(0, -h * 1.15, r * 0.22, -r * 0.82); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    inSphere(ctx, r * 0.92, P[0], lw, function () {
      var g = ctx.createLinearGradient(-r, -r, r, r);
      g.addColorStop(0, P[2]); g.addColorStop(0.5, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = lw * 0.65;
      for (var w = -1; w <= 1; w++) {
        ctx.beginPath(); ctx.moveTo(-r, w * r * 0.38); ctx.quadraticCurveTo(0, w * r * 0.38 + Math.sin(t * 2.5 + w) * r * 0.18, r, w * r * 0.38); ctx.stroke();
      }
    });
  };

  // 47. Bearded Living World (Ego): cobalt-violet planet with glowing cyan circuits, wise eyes & sculpted stardust beard!
  E.ego_living_planet = 1.48;
  D.ego_living_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.44 * hk, 0.34);
    inSphere(ctx, r * 0.94, P[0], lw, function () {
      var rr = r * 0.94;
      // Glowing ornate cyan cosmic forehead circuitry
      ctx.strokeStyle = P[2]; ctx.lineWidth = Math.max(1.5, lw * 0.52);
      ctx.beginPath(); ctx.arc(0, -rr * 0.05, rr * 0.72, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -rr * 0.78); ctx.lineTo(0, -rr * 0.44); ctx.stroke();
      // Glowing golden-cyan celestial eyes
      var blink = Math.sin(t * 1.8) > 0.96 ? 0.2 : 1;
      ctx.fillStyle = '#fff59d'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
      ctx.beginPath(); ctx.ellipse(-rr * 0.3, -rr * 0.14, rr * 0.15, rr * 0.095 * blink, -0.08, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(rr * 0.3, -rr * 0.14, rr * 0.15, rr * 0.095 * blink, 0.08, 0, TAU); ctx.fill(); ctx.stroke();
      // Bushy silver-cloud eyebrows
      ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.58;
      ctx.beginPath(); ctx.ellipse(-rr * 0.31, -rr * 0.3, rr * 0.22, rr * 0.08, -0.18, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(rr * 0.31, -rr * 0.3, rr * 0.22, rr * 0.08, 0.18, 0, TAU); ctx.fill(); ctx.stroke();
      // Sculpted celestial nose ridge
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -rr * 0.16); ctx.lineTo(-rr * 0.04, rr * 0.06); ctx.lineTo(rr * 0.06, rr * 0.08); ctx.stroke();
    }, { noShine: true });
    // Sculpted flowing stardust beard & mustache overlapping the lower rim!
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.85; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, r * 0.16);
    ctx.quadraticCurveTo(-r * 0.72, r * 0.72, -r * 0.38, r * 0.98);
    ctx.quadraticCurveTo(-r * 0.16, r * 1.06, 0, r * 1.18);
    ctx.quadraticCurveTo(r * 0.16, r * 1.06, r * 0.38, r * 0.98);
    ctx.quadraticCurveTo(r * 0.72, r * 0.72, r * 0.68, r * 0.16);
    ctx.quadraticCurveTo(r * 0.34, r * 0.28, 0, r * 0.22);
    ctx.quadraticCurveTo(-r * 0.34, r * 0.28, -r * 0.68, r * 0.16);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Swirling beard lock lines
    ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.5;
    ctx.beginPath(); ctx.moveTo(-r * 0.34, r * 0.42); ctx.quadraticCurveTo(-r * 0.28, r * 0.72, -r * 0.16, r * 0.88); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.34, r * 0.42); ctx.quadraticCurveTo(r * 0.28, r * 0.72, r * 0.16, r * 0.88); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, r * 0.46); ctx.lineTo(0, r * 0.98); ctx.stroke();
    // Sweeping cosmic handlebar mustache!
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.14);
    ctx.quadraticCurveTo(-r * 0.34, r * 0.04, -r * 0.56, r * 0.24);
    ctx.quadraticCurveTo(-r * 0.3, r * 0.34, 0, r * 0.24);
    ctx.quadraticCurveTo(r * 0.3, r * 0.34, r * 0.56, r * 0.24);
    ctx.quadraticCurveTo(r * 0.34, r * 0.04, 0, r * 0.14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  };

  // 48. Festival Lantern World: glowing ribbed vermilion paper sky lantern with gold caps & swaying silk tassel!
  E.paper_lantern_moon = 1.68;
  D.paper_lantern_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.5 * hk, 0.42);
    var sway = Math.sin(t * 2.2) * r * 0.14;
    // Swaying golden silk tassel dangling beneath lantern
    ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, r * 0.92); ctx.quadraticCurveTo(sway * 0.6, r * 1.24, sway, r * 1.52); ctx.stroke();
    // Glowing ribbed vermilion paper globe
    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      var g = ctx.createRadialGradient(0, 0, rr * 0.1, 0, 0, rr);
      g.addColorStop(0, P[2]); g.addColorStop(0.55, P[1]); g.addColorStop(1, P[0]);
      ctx.fillStyle = g; ctx.fillRect(-rr, -rr, rr * 2, rr * 2);
      // Curved bamboo lantern ribs
      ctx.strokeStyle = PL.rgba(INK, 0.45); ctx.lineWidth = lw * 0.6;
      [-0.55, -0.25, 0.25, 0.55].forEach(function (k) {
        ctx.beginPath(); ctx.ellipse(0, 0, rr * Math.abs(k), rr, 0, 0, TAU); ctx.stroke();
      });
    }, { shadowA: 0.1 });
    // Golden top & bottom lantern collars
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.85;
    ctx.beginPath(); ctx.roundRect(-r * 0.36, -r * 0.98, r * 0.72, r * 0.18, r * 0.05); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-r * 0.32, r * 0.8, r * 0.64, r * 0.18, r * 0.05); ctx.fill(); ctx.stroke();
  };

  // 49. Tetromino Core World: sphere built of interlocking Tetris pieces + a new glowing tetromino dropping in!
  E.tetris_block_world = 1.62;
  D.tetris_block_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Dropping cyan T-piece gently descending from orbit above!
    var dy = -r * 1.38 + ((t * 0.45) % 1) * r * 0.28;
    var cs = r * 0.2;
    ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    [[-1, 0], [0, 0], [1, 0], [0, 1]].forEach(function (b) {
      ctx.fillRect(b[0] * cs - cs * 0.5, dy + b[1] * cs, cs, cs);
      ctx.strokeRect(b[0] * cs - cs * 0.5, dy + b[1] * cs, cs, cs);
    });
    inSphere(ctx, r, '#1a1d2b', lw, function () {
      var u = r * 0.32;
      var grid = [
        [-2, -2, P[0]], [-1, -2, P[0]], [0, -2, P[1]], [1, -2, P[1]],
        [-2, -1, P[2]], [-1, -1, P[2]], [0, -1, P[1]], [1, -1, P[3]],
        [-2, 0, P[2]], [-1, 0, '#22c55e'], [0, 0, P[3]], [1, 0, P[3]],
        [-2, 1, '#f97316'], [-1, 1, '#22c55e'], [0, 1, '#22c55e'], [1, 1, P[0]]
      ];
      grid.forEach(function (g) {
        ctx.fillStyle = g[2];
        ctx.fillRect(g[0] * u, g[1] * u, u, u);
        ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK;
        ctx.strokeRect(g[0] * u, g[1] * u, u, u);
      });
    }, { shadowA: 0.16 });
  };

  // 50. 8-Bit Sprite World: crisp chunky 16x16 stair-step pixel-art Earth + blocky clouds + 3-pixel orbiting moon!
  E.pixel_planet_8bit = 1.56;
  D.pixel_planet_8bit = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // 10x10 chunky retro pixel sprite circle (0=empty, 1=ocean, 2=land, 3=cloud, 4=outline)
    var spr = [
      '0004444000',
      '0041122400',
      '0412221140',
      '4122331114',
      '4113331214',
      '4111122214',
      '4122122114',
      '0411113340',
      '0041111400',
      '0004444000'
    ];
    var px = (r * 2.08) / 10;
    var cols = { '1': P[0], '2': P[1], '3': P[2], '4': INK };
    ctx.save(); ctx.translate(-r * 1.04, -r * 1.04);
    for (var row = 0; row < 10; row++) {
      for (var col = 0; col < 10; col++) {
        var ch = spr[row][col];
        if (ch === '0') continue;
        ctx.fillStyle = cols[ch];
        ctx.fillRect(Math.floor(col * px), Math.floor(row * px), Math.ceil(px + 0.5), Math.ceil(px + 0.5));
      }
    }
    ctx.restore();
    // Orbiting chunky 3-pixel retro moon!
    var ma = t * 1.3;
    var mx = Math.cos(ma) * r * 1.34, my = Math.sin(ma) * r * 0.72;
    ctx.fillStyle = INK; ctx.fillRect(mx - px * 0.7, my - px * 0.7, px * 1.4, px * 1.4);
    ctx.fillStyle = P[3]; ctx.fillRect(mx - px * 0.45, my - px * 0.45, px * 0.9, px * 0.9);
  };
})(typeof window !== 'undefined' ? window : globalThis);
