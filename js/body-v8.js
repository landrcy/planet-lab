/* Planet Lab v8: 40 brand-new bespoke studio vector renderers for Pop-Culture Planets!
   Every world has its own unmistakable silhouette, iconography, color story, and animation
   in Planet Lab's signature charcoal-ink (#1f2329) cel-shaded style. */
(function (root) {
  'use strict';
  var PL = root.PL;
  if (!PL || !PL.V6_DRAW) return;
  var INK = PL.INK, TAU = PL.TAU;
  var D = PL.V6_DRAW;
  var E = PL.V6_EXTENT;

  function halo(ctx, r, color, scale, alpha) {
    var g = ctx.createRadialGradient(0, 0, r * 0.45, 0, 0, r * scale);
    g.addColorStop(0, PL.rgba(color, alpha));
    g.addColorStop(1, PL.rgba(color, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r * scale, 0, TAU); ctx.fill();
  }
  function shine(ctx, r) {
    ctx.fillStyle = 'rgba(255,255,255,0.44)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.34, -r * 0.36, r * 0.24, r * 0.13, -0.58, 0, TAU);
    ctx.fill();
  }
  function crescentShadow(ctx, r, a) {
    ctx.fillStyle = 'rgba(18,22,32,' + (a == null ? 0.22 : a) + ')';
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.02, -0.45, Math.PI * 0.88);
    ctx.arc(-r * 0.28, -r * 0.22, r * 0.94, Math.PI * 0.8, -0.35, true);
    ctx.closePath(); ctx.fill();
  }
  function inSphere(ctx, r, bg, lw, fn, opts) {
    opts = opts || {};
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    ctx.fillStyle = bg; ctx.fill();
    ctx.clip();
    if (fn) fn();
    if (!opts.noShadow) crescentShadow(ctx, r, opts.shadowA);
    if (!opts.noShine) shine(ctx, r);
    ctx.restore();
    if (!opts.noOutline) {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
      ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    }
  }
  function star5(ctx, x, y, rOuter, rInner, rot) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = (rot || -Math.PI / 2) + (i / 10) * TAU;
      var rad = i % 2 === 0 ? rOuter : rInner;
      if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
      else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    ctx.closePath();
  }
  function star4(ctx, x, y, rad) {
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = (i / 8) * TAU;
      var rr = i % 2 === 0 ? rad : rad * 0.34;
      if (i === 0) ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      else ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
  }

  // =========================================================================
  // BATCH 1: Star Wars & Sci-Fi Cinema Icons (1–10)
  // =========================================================================

  // 1. Tatooine (Twin-Sun Desert World): sandstone dunes, sandcrawler silhouette & twin blazing suns!
  E.tatooine_twin_suns = 1.56;
  D.tatooine_twin_suns = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Twin suns hovering in the upper-right sky
    var bob = Math.sin(t * 2.1) * r * 0.04;
    ctx.save();
    var s1x = r * 0.88, s1y = -r * 0.96 + bob;
    var s2x = r * 1.18, s2y = -r * 0.62 - bob;
    halo(ctx, r * 0.7, P[2], 1.5, 0.22);
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.beginPath(); ctx.arc(s1x, s1y, r * 0.25, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.arc(s2x, s2y, r * 0.17, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.92, P[0], lw, function () {
      var rr = r * 0.92;
      // Sweeping desert dunes & canyon shadows
      ctx.fillStyle = P[1];
      ctx.beginPath();
      ctx.moveTo(-rr, rr * 0.08);
      ctx.quadraticCurveTo(-rr * 0.35, -rr * 0.16, rr * 0.25, rr * 0.1);
      ctx.quadraticCurveTo(rr * 0.68, rr * 0.26, rr, rr * 0.02);
      ctx.lineTo(rr, rr); ctx.lineTo(-rr, rr); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f6d598';
      ctx.beginPath();
      ctx.moveTo(-rr, -rr * 0.32);
      ctx.quadraticCurveTo(0, -rr * 0.54, rr, -rr * 0.25);
      ctx.lineTo(rr, -rr * 0.08);
      ctx.quadraticCurveTo(0, -rr * 0.34, -rr, -rr * 0.14);
      ctx.closePath(); ctx.fill();
      // Tiny boxy brown sandcrawler perched on the dune ridge
      ctx.fillStyle = '#5c3d28'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.45;
      ctx.beginPath();
      ctx.moveTo(-rr * 0.35, rr * 0.04); ctx.lineTo(-rr * 0.22, -rr * 0.16);
      ctx.lineTo(rr * 0.1, -rr * 0.14); ctx.lineTo(rr * 0.12, rr * 0.04);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Tiny moisture dome
      ctx.fillStyle = '#fff5db';
      ctx.beginPath(); ctx.arc(rr * 0.42, rr * 0.12, rr * 0.13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  };

  // 2. Hoth (Frost Trench World): glacial blue-white world, glowing shield dome & walker silhouette!
  E.hoth_ice_world = 1.48;
  D.hoth_ice_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Shield generator dome on top + tiny walker silhouette on upper-right rim
    ctx.save();
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.beginPath(); ctx.arc(-r * 0.18, -r * 0.88, r * 0.26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Shield energy shimmer arc
    ctx.strokeStyle = PL.rgba(P[3], 0.6 + 0.3 * Math.sin(t * 4)); ctx.lineWidth = lw * 0.55;
    ctx.beginPath(); ctx.arc(-r * 0.18, -r * 0.88, r * 0.38, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    // Tiny AT-style quadruped walker silhouette on right rim
    ctx.save(); ctx.translate(r * 0.56, -r * 0.78); ctx.rotate(0.55);
    ctx.fillStyle = '#64748b'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.45;
    ctx.fillRect(-r * 0.14, -r * 0.2, r * 0.28, r * 0.14);
    ctx.strokeRect(-r * 0.14, -r * 0.2, r * 0.28, r * 0.14);
    ctx.beginPath();
    ctx.moveTo(-r * 0.1, -r * 0.06); ctx.lineTo(-r * 0.14, r * 0.12);
    ctx.moveTo(r * 0.08, -r * 0.06); ctx.lineTo(r * 0.12, r * 0.12);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    inSphere(ctx, r * 0.92, P[0], lw, function () {
      var rr = r * 0.92;
      // Glacial snowbanks & icy blue defense trenches
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-rr * 0.22, rr * 0.3, rr * 0.75, rr * 0.38, -0.25, 0, TAU); ctx.fill();
      ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 0.85; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-rr * 0.85, -rr * 0.08); ctx.lineTo(-rr * 0.15, rr * 0.04); ctx.lineTo(rr * 0.75, -rr * 0.18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-rr * 0.5, rr * 0.45); ctx.lineTo(rr * 0.3, rr * 0.32); ctx.stroke();
    });
  };

  // 3. Endor (Redwood Canopy Moon): lush pine-green moon ringed with giant redwoods & tiny treetop huts!
  E.endor_forest_moon = 1.48;
  D.endor_forest_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Ring of giant chunky redwoods sticking out around the perimeter + cozy treehouse huts!
    for (var i = 0; i < 8; i++) {
      var a = (i / 8) * TAU + 0.18;
      ctx.save(); ctx.rotate(a);
      ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.fillRect(-r * 0.065, -r * 1.15, r * 0.13, r * 0.32);
      ctx.strokeRect(-r * 0.065, -r * 1.15, r * 0.13, r * 0.32);
      // Leafy pine canopy triangle/puff
      ctx.fillStyle = i % 2 === 0 ? P[0] : P[1];
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.38); ctx.lineTo(-r * 0.22, -r * 1.06); ctx.lineTo(r * 0.22, -r * 1.06);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Tiny glowing treehouse window on every other redwood
      if (i % 2 === 0) {
        ctx.fillStyle = P[3];
        ctx.beginPath(); ctx.arc(0, -r * 1.02, r * 0.055, 0, TAU); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    inSphere(ctx, r * 0.86, P[0], lw, function () {
      var rr = r * 0.86;
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(-rr * 0.32, -rr * 0.18, rr * 0.45, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(rr * 0.36, rr * 0.28, rr * 0.4, 0, TAU); ctx.fill();
      ctx.fillStyle = '#5fb878';
      ctx.beginPath(); ctx.arc(rr * 0.22, -rr * 0.32, rr * 0.26, 0, TAU); ctx.fill();
    });
  };

  // 4. Naboo (Emerald Palace World): azure-and-meadow globe crowned with domed golden palace spires & plasma core!
  E.naboo_palace_world = 1.5;
  D.naboo_palace_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Iconic domed golden-ochre palace perched atop the planet
    ctx.save();
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    // Central dome
    ctx.beginPath(); ctx.arc(0, -r * 0.92, r * 0.3, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Side domes & tall slender spires
    [-0.36, 0.36].forEach(function (sx) {
      ctx.beginPath(); ctx.arc(r * sx, -r * 0.84, r * 0.16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * sx, -r * 1.0); ctx.lineTo(r * sx, -r * 1.24); ctx.stroke();
    });
    ctx.beginPath(); ctx.moveTo(0, -r * 1.22); ctx.lineTo(0, -r * 1.4); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Lush emerald rolling hills
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-rr * 0.32, -rr * 0.28, rr * 0.56, rr * 0.38, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rr * 0.38, rr * 0.18, rr * 0.48, rr * 0.32, 0.3, 0, TAU); ctx.fill();
      // Glowing underwater cyan plasma core peeking through deep ocean trench!
      var pulse = 0.88 + 0.16 * Math.sin(t * 4);
      var cg = ctx.createRadialGradient(0, rr * 0.32, 0, 0, rr * 0.32, rr * 0.42 * pulse);
      cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.45, P[3]); cg.addColorStop(1, PL.rgba(P[3], 0));
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(0, rr * 0.32, rr * 0.42 * pulse, 0, TAU); ctx.fill();
    });
  };

  // 5. Krypton (Kryptonite Shard World): cracking obsidian-steel planet splitting with neon-green crystal veins!
  E.krypton_crystal_world = 1.62;
  D.krypton_crystal_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.56 * hk, 0.42);
    // Floating orbiting neon-green kryptonite crystal shards
    for (var i = 0; i < 6; i++) {
      var a = t * 0.9 + (i / 6) * TAU;
      var dist = r * (1.28 + 0.08 * Math.sin(t * 3 + i));
      ctx.save(); ctx.translate(Math.cos(a) * dist, Math.sin(a) * dist); ctx.rotate(a + 0.4);
      ctx.fillStyle = i % 2 === 0 ? P[1] : P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.22); ctx.lineTo(r * 0.11, 0); ctx.lineTo(0, r * 0.18); ctx.lineTo(-r * 0.11, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Blazing neon-green crystal fracture network splitting the crust
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 1.8; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-rr * 0.85, -rr * 0.35); ctx.lineTo(-rr * 0.2, -rr * 0.1);
      ctx.lineTo(rr * 0.1, rr * 0.15); ctx.lineTo(rr * 0.85, rr * 0.35);
      ctx.moveTo(-rr * 0.2, -rr * 0.1); ctx.lineTo(rr * 0.25, -rr * 0.82);
      ctx.moveTo(rr * 0.1, rr * 0.15); ctx.lineTo(-rr * 0.32, rr * 0.85);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lw * 0.65; ctx.stroke();
      // Glowing central crystal heart
      ctx.fillStyle = P[2];
      star4(ctx, -rr * 0.04, 0, rr * 0.28); ctx.fill();
    });
  };

  // 6. Oa (Emerald Willpower World): emerald-and-obsidian citadel inside a luminous Green Lantern power ring!
  E.oa_lantern_core = 1.64;
  D.oa_lantern_core = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.58 * hk, 0.44);
    // Back half of glowing emerald willpower ring
    ctx.save(); ctx.rotate(-0.28);
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.8;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.45, r * 0.42, 0, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = P[0]; ctx.lineWidth = lw * 1.7;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.45, r * 0.42, 0, Math.PI, TAU); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.86, P[1], lw, function () {
      var rr = r * 0.86;
      // Glowing emerald lantern emblem right on the front face!
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rr * 0.9);
      g.addColorStop(0, P[2]); g.addColorStop(0.55, P[0]); g.addColorStop(1, P[1]);
      ctx.fillStyle = g; ctx.fillRect(-rr, -rr, rr * 2, rr * 2);
      // Crisp geometric Lantern glyph: top bar, circle, bottom bar
      ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 1.25; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-rr * 0.38, -rr * 0.44); ctx.lineTo(rr * 0.38, -rr * 0.44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-rr * 0.38, rr * 0.44); ctx.lineTo(rr * 0.38, rr * 0.44); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, rr * 0.3, 0, TAU); ctx.stroke();
    });

    // Front half of glowing emerald willpower ring + energy spark
    ctx.save(); ctx.rotate(-0.28);
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.8;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.45, r * 0.42, 0, 0, Math.PI); ctx.stroke();
    ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.7;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.45, r * 0.42, 0, 0, Math.PI); ctx.stroke();
    ctx.restore();
  };

  // 7. Asgard (Rainbow-Bridge Realm): flat-topped golden spire island + shimmering rainbow Bifrost bridge!
  E.asgard_bifrost_realm = 1.62;
  D.asgard_bifrost_realm = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.52 * hk, 0.35);
    var bob = Math.sin(t * 1.9) * r * 0.05;
    ctx.save(); ctx.translate(0, bob);
    // Shimmering Rainbow Bifrost bridge streaming out to the right!
    var cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
    ctx.save();
    for (var i = 0; i < cols.length; i++) {
      ctx.strokeStyle = cols[i]; ctx.lineWidth = Math.max(2, r * 0.075);
      ctx.beginPath();
      ctx.moveTo(r * 0.2, r * 0.02 + (i - 2.5) * r * 0.055);
      ctx.quadraticCurveTo(r * 0.95, r * 0.08 + (i - 2.5) * r * 0.06, r * 1.45, r * 0.32 + (i - 2.5) * r * 0.065);
      ctx.stroke();
    }
    ctx.restore();
    // Craggy floating cosmic rock underside
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.9; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 1.05, r * 0.04);
    ctx.lineTo(r * 0.92, r * 0.04);
    ctx.lineTo(r * 0.62, r * 0.52);
    ctx.lineTo(r * 0.14, r * 0.98);
    ctx.lineTo(-r * 0.22, r * 0.72);
    ctx.lineTo(-r * 0.56, r * 0.86);
    ctx.lineTo(-r * 0.88, r * 0.42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Waterfall cascades pouring off the edge
    ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.85; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.65, r * 0.08); ctx.lineTo(-r * 0.68, r * 0.58); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.5, r * 0.08); ctx.lineTo(r * 0.52, r * 0.44); ctx.stroke();
    // Iconic golden organ-pipe palace spires rising off the flat top!
    var spires = [[-0.64, 0.42, 0.18], [-0.36, 0.64, 0.2], [0, 1.04, 0.24], [0.34, 0.6, 0.2], [0.6, 0.38, 0.18]];
    spires.forEach(function (sp) {
      ctx.fillStyle = sp[0] === 0 ? '#fde047' : P[0];
      ctx.beginPath();
      ctx.moveTo(r * (sp[0] - sp[2] * 0.5), r * 0.04);
      ctx.lineTo(r * (sp[0] - sp[2] * 0.25), -r * sp[1]);
      ctx.lineTo(r * sp[0], -r * (sp[1] + 0.18));
      ctx.lineTo(r * (sp[0] + sp[2] * 0.25), -r * sp[1]);
      ctx.lineTo(r * (sp[0] + sp[2] * 0.5), r * 0.04);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  };

  // 8. Knowhere (Celestial Skull World): colossal ancient stone titan skull with glowing cyan mining lights!
  E.knowhere_skull_station = 1.48;
  D.knowhere_skull_station = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[3], 1.45 * hk, 0.32);
    ctx.save(); ctx.rotate(-0.08 + Math.sin(t * 1.1) * 0.04);
    // Stone skull cranium + sculpted jaw silhouette
    ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(0, -r * 0.14, r * 0.84, Math.PI * 0.82, Math.PI * 0.18);
    ctx.lineTo(r * 0.56, r * 0.56);
    ctx.lineTo(r * 0.4, r * 0.94);
    ctx.lineTo(-r * 0.4, r * 0.94);
    ctx.lineTo(-r * 0.56, r * 0.56);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Shading crease & armor plates
    ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.6;
    ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.66, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    // Hollow dark sockets glowing with neon cyan mining stations inside!
    var glow = 0.7 + 0.3 * Math.sin(t * 4.5);
    [-0.3, 0.3].forEach(function (ex) {
      ctx.fillStyle = '#1f2329';
      ctx.beginPath(); ctx.ellipse(r * ex, -r * 0.04, r * 0.22, r * 0.18, ex < 0 ? 0.12 : -0.12, 0, TAU); ctx.fill();
      ctx.fillStyle = PL.rgba(P[2], glow);
      ctx.beginPath(); ctx.arc(r * ex, -r * 0.04, r * 0.09, 0, TAU); ctx.fill();
    });
    // Triangular nasal cavity & jaw teeth grilles
    ctx.fillStyle = '#1f2329';
    ctx.beginPath(); ctx.moveTo(0, r * 0.12); ctx.lineTo(-r * 0.11, r * 0.34); ctx.lineTo(r * 0.11, r * 0.34); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    for (var tx = -2; tx <= 2; tx++) {
      ctx.beginPath(); ctx.moveTo(tx * r * 0.14, r * 0.64); ctx.lineTo(tx * r * 0.14, r * 0.94); ctx.stroke();
    }
    // Glowing docking beacon antenna on temple
    ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(r * 0.78, -r * 0.36, r * 0.09, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  };

  // 9. LV-426 (Xenomorph Storm Moon): stormy slate-teal moon + acid-green mist + crescent derelict ship!
  E.lv426_derelict_moon = 1.48;
  D.lv426_derelict_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.44 * hk, 0.32);
    // Iconic crescent horseshoe derelict ship silhouette resting on top-right ridge!
    ctx.save(); ctx.translate(r * 0.38, -r * 0.84); ctx.rotate(0.42);
    ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.34, Math.PI * 0.25, Math.PI * 1.75);
    ctx.arc(r * 0.08, 0, r * 0.18, Math.PI * 1.65, Math.PI * 0.35, true);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Dark storm bands
      ctx.fillStyle = P[1];
      ctx.fillRect(-rr, -rr * 0.36, rr * 2, rr * 0.22);
      ctx.fillRect(-rr, rr * 0.24, rr * 2, rr * 0.28);
      // Glowing eerie acid-green bioluminescent mist wisps
      ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 0.95; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rr * 0.72, rr * 0.05);
      ctx.quadraticCurveTo(-rr * 0.1, -rr * 0.14 + Math.sin(t * 2.5) * rr * 0.08, rr * 0.68, rr * 0.08);
      ctx.stroke();
      // Acid-green glowing spore dots
      ctx.fillStyle = P[2];
      [[-0.35, -0.45], [0.22, 0.42], [-0.18, 0.56]].forEach(function (pt) {
        ctx.beginPath(); ctx.arc(pt[0] * rr, pt[1] * rr, rr * 0.065, 0, TAU); ctx.fill();
      });
    });
  };

  // 10. Miller's Planet (Tidal Mountain World): mirror ocean planet + colossal curving tsunami wave + black hole glint!
  E.millers_wave_world = 1.58;
  D.millers_wave_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Tiny distant Gargantua black hole glinting in upper-left sky!
    ctx.save(); ctx.translate(-r * 0.88, -r * 0.9);
    ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.8;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.32, r * 0.09, -0.35, 0, TAU); ctx.stroke();
    ctx.fillStyle = P[2]; ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.45;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Towering mile-high curving ocean wave cresting off the top-right rim!
    var surge = Math.sin(t * 2.2) * r * 0.05;
    ctx.save();
    ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.85; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.3, -r * 0.86);
    ctx.quadraticCurveTo(r * 0.18, -r * 1.48 + surge, r * 0.78, -r * 1.1 + surge);
    ctx.quadraticCurveTo(r * 0.48, -r * 1.05 + surge, r * 0.58, -r * 0.64);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Glassy horizontal water shimmer bands
      ctx.fillStyle = P[1];
      ctx.fillRect(-rr, -rr * 0.46, rr * 2, rr * 0.14);
      ctx.fillRect(-rr, rr * 0.12, rr * 2, rr * 0.12);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(-rr * 0.65, -rr * 0.12, rr * 1.3, rr * 0.07);
      ctx.fillRect(-rr * 0.45, rr * 0.42, rr * 0.9, rr * 0.06);
    });
  };

  // =========================================================================
  // BATCH 2: Video Game Worlds (11–20)
  // =========================================================================

  // 11. Planet Popstar (Five-Point Star World): glossy golden 5-pointed star planet + pink orbiting warp star!
  E.popstar_kirby_world = 1.56;
  D.popstar_kirby_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.45 * hk, 0.34);
    // Cute orbiting pink warp star!
    var a = t * 1.5;
    var wx = Math.cos(a) * r * 1.26, wy = Math.sin(a) * r * 0.74;
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(t * 2);
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
    star5(ctx, 0, 0, r * 0.22, r * 0.1, 0); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Iconic plump golden 5-pointed star planet!
    ctx.save(); ctx.rotate(Math.sin(t * 1.2) * 0.08);
    ctx.save();
    star5(ctx, 0, 0, r * 1.15, r * 0.58, -Math.PI / 2);
    ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
    // Pastel blue sea & puffy white clouds inside the star planet
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.arc(r * 0.18, r * 0.22, r * 0.42, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath(); ctx.ellipse(-r * 0.25, -r * 0.05, r * 0.3, r * 0.2, 0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.18, -r * 0.34, r * 0.16, 0, TAU); ctx.arc(-r * 0.02, -r * 0.32, r * 0.13, 0, TAU); ctx.fill();
    crescentShadow(ctx, r * 1.05, 0.16);
    ctx.restore();
    star5(ctx, 0, 0, r * 1.15, r * 0.58, -Math.PI / 2);
    ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  };

  // 12. Super Mario Galaxy Planet (Warp-Pipe Garden World): green grass mini-planet + chunky warp pipe + polka-dot toadstool + star bits!
  E.mario_galaxy_planet = 1.62;
  D.mario_galaxy_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Chunky green warp pipe sticking straight out the top!
    ctx.save();
    ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.lineJoin = 'round';
    ctx.fillRect(-r * 0.22, -r * 1.22, r * 0.44, r * 0.42);
    ctx.strokeRect(-r * 0.22, -r * 1.22, r * 0.44, r * 0.42);
    ctx.fillStyle = P[0];
    ctx.fillRect(-r * 0.28, -r * 1.38, r * 0.56, r * 0.2);
    ctx.strokeRect(-r * 0.28, -r * 1.38, r * 0.56, r * 0.2);
    // Cute red-and-white polka-dot toadstool sprouting on the right!
    ctx.save(); ctx.rotate(0.95);
    ctx.fillStyle = '#fef3c7'; ctx.fillRect(-r * 0.09, -r * 1.08, r * 0.18, r * 0.24); ctx.strokeRect(-r * 0.09, -r * 1.08, r * 0.18, r * 0.24);
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.arc(0, -r * 1.08, r * 0.25, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-r * 0.1, -r * 1.18, r * 0.06, 0, TAU); ctx.arc(r * 0.1, -r * 1.17, r * 0.055, 0, TAU); ctx.fill();
    ctx.restore();
    // Colorful orbiting star bits!
    var bits = ['#fde047', '#38bdf8', '#f472b6'];
    for (var i = 0; i < 3; i++) {
      var a = t * 1.8 + i * 2.1;
      ctx.fillStyle = bits[i]; ctx.lineWidth = lw * 0.5;
      star4(ctx, Math.cos(a) * r * 1.24, Math.sin(a) * r * 0.92, r * 0.13); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    inSphere(ctx, r * 0.86, P[0], lw, function () {
      var rr = r * 0.86;
      // Winding cobblestone garden path & grassy hills
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(rr * 0.35, rr * 0.35, rr * 0.55, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.ellipse(-rr * 0.2, rr * 0.1, rr * 0.28, rr * 0.16, -0.3, 0, TAU); ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(-rr * 0.42, -rr * 0.18, rr * 0.24, 0, TAU); ctx.fill();
    });
  };

  // 13. LittleBigPlanet Craftworld (Stitched Fabric Planet): patchwork denim & burlap + chunky X-stitches + sew-on buttons!
  E.sackboy_craft_world = 1.44;
  D.sackboy_craft_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Pop-up stitched cardboard tree on top
    ctx.save(); ctx.rotate(-0.22);
    ctx.fillStyle = '#8b5a2b'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.fillRect(-r * 0.07, -r * 1.14, r * 0.14, r * 0.3); ctx.strokeRect(-r * 0.07, -r * 1.14, r * 0.14, r * 0.3);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(0, -r * 1.2, r * 0.22, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.92, P[1], lw, function () {
      var rr = r * 0.92;
      // Patchwork denim blue & coral-red cloth panels
      ctx.fillStyle = P[0];
      ctx.beginPath(); ctx.moveTo(-rr, -rr); ctx.lineTo(rr * 0.1, -rr); ctx.lineTo(-rr * 0.1, rr); ctx.lineTo(-rr, rr); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.arc(rr * 0.45, rr * 0.42, rr * 0.55, 0, TAU); ctx.fill();
      // Chunky white X-stitch seam down the center!
      ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.7; ctx.lineCap = 'round';
      for (var y = -3; y <= 3; y++) {
        var sy = y * rr * 0.25, sx = -y * rr * 0.03;
        ctx.beginPath();
        ctx.moveTo(sx - rr * 0.1, sy - rr * 0.08); ctx.lineTo(sx + rr * 0.1, sy + rr * 0.08);
        ctx.moveTo(sx + rr * 0.1, sy - rr * 0.08); ctx.lineTo(sx - rr * 0.1, sy + rr * 0.08);
        ctx.stroke();
      }
      // Two shiny 4-hole sew-on craft buttons!
      [[-0.44, 0.26, '#fde047'], [0.42, -0.3, '#f8fafc']].forEach(function (b) {
        ctx.fillStyle = b[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
        ctx.beginPath(); ctx.arc(b[0] * rr, b[1] * rr, rr * 0.2, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.fillStyle = INK;
        [[-0.05, -0.05], [0.05, -0.05], [-0.05, 0.05], [0.05, 0.05]].forEach(function (h) {
          ctx.beginPath(); ctx.arc((b[0] + h[0]) * rr, (b[1] + h[1]) * rr, rr * 0.028, 0, TAU); ctx.fill();
        });
      });
    });
  };

  // 14. Majora's Moon (Looming Grinning Moon): sepia pockmarked moon + fiery eyes + furrowed brow + iconic toothy grin!
  E.majora_moon = 1.42;
  D.majora_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.38 * hk, 0.34);
    var tremor = Math.sin(t * 14) * r * 0.015;
    ctx.save(); ctx.translate(tremor, 0);
    inSphere(ctx, r * 0.94, P[0], lw, function () {
      var rr = r * 0.94;
      // Pockmarked craggy stone craters
      ctx.fillStyle = P[1];
      [[-0.65, -0.45, 0.18], [0.68, -0.38, 0.16], [0.58, 0.48, 0.14], [-0.62, 0.42, 0.15]].forEach(function (c) {
        ctx.beginPath(); ctx.arc(c[0] * rr, c[1] * rr, c[2] * rr, 0, TAU); ctx.fill();
      });
      // Fiery wide amber-orange eyes with tiny pinpoint pupils
      [-0.32, 0.32].forEach(function (ex) {
        ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
        ctx.beginPath(); ctx.ellipse(ex * rr, -rr * 0.18, rr * 0.2, rr * 0.16, 0, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(ex * rr, -rr * 0.18, rr * 0.08, 0, TAU); ctx.fill();
        ctx.fillStyle = INK;
        ctx.beginPath(); ctx.arc(ex * rr, -rr * 0.18, rr * 0.035, 0, TAU); ctx.fill();
      });
      // Furrowed angry V-shaped stone brow
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-rr * 0.56, -rr * 0.42); ctx.lineTo(-rr * 0.08, -rr * 0.28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(rr * 0.56, -rr * 0.42); ctx.lineTo(rr * 0.08, -rr * 0.28); ctx.stroke();
      // Broad sculpted stone nose
      ctx.fillStyle = P[1]; ctx.lineWidth = lw * 0.6;
      ctx.beginPath(); ctx.moveTo(0, -rr * 0.14); ctx.lineTo(-rr * 0.14, rr * 0.14); ctx.lineTo(rr * 0.14, rr * 0.14); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Iconic massive rectangular grinning teeth!
      ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
      ctx.beginPath(); ctx.roundRect(-rr * 0.56, rr * 0.28, rr * 1.12, rr * 0.34, rr * 0.08); ctx.fill(); ctx.stroke();
      // Tooth grid lines
      ctx.beginPath(); ctx.moveTo(-rr * 0.56, rr * 0.45); ctx.lineTo(rr * 0.56, rr * 0.45); ctx.stroke();
      for (var tx = -2; tx <= 2; tx++) {
        ctx.beginPath(); ctx.moveTo(tx * rr * 0.19, rr * 0.28); ctx.lineTo(tx * rr * 0.19, rr * 0.62); ctx.stroke();
      }
    }, { noShine: true });
    ctx.restore();
  };

  // 15. The Traveler (Cracked Light Sphere): pristine pearlescent sphere with sacred geometry & fractured glowing blue base!
  E.destiny_traveler_orb = 1.54;
  D.destiny_traveler_orb = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.5 * hk, 0.38);
    // Floating fractured white shell shards hovering below the glowing breach!
    var bob = Math.sin(t * 2) * r * 0.05;
    ctx.save();
    ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
    [[-0.38, 1.12, 0.14], [0.06, 1.22, 0.16], [0.42, 1.08, 0.12]].forEach(function (sh, idx) {
      ctx.save(); ctx.translate(sh[0] * r, (sh[1] * r) + bob * (idx % 2 ? -1 : 1)); ctx.rotate(idx * 0.6);
      ctx.beginPath(); ctx.moveTo(-r * sh[2], 0); ctx.lineTo(0, -r * sh[2] * 0.7); ctx.lineTo(r * sh[2], r * sh[2] * 0.4); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    ctx.restore();

    inSphere(ctx, r * 0.92, P[0], lw, function () {
      var rr = r * 0.92;
      // Subtle sacred concentric geometric engravings on the white surface
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.arc(-rr * 0.24, -rr * 0.22, rr * 0.42, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(rr * 0.26, -rr * 0.1, rr * 0.28, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-rr, -rr * 0.1); ctx.lineTo(rr, -rr * 0.1); ctx.stroke();
      // Luminous azure Light leaking from fractured underside!
      var lg = ctx.createRadialGradient(0, rr * 0.78, 0, 0, rr * 0.78, rr * 0.68);
      lg.addColorStop(0, '#ffffff'); lg.addColorStop(0.45, P[2]); lg.addColorStop(1, PL.rgba(P[2], 0));
      ctx.fillStyle = lg; ctx.fillRect(-rr, rr * 0.1, rr * 2, rr);
      // Cracked jagged bottom rim
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.75;
      ctx.beginPath();
      ctx.moveTo(-rr * 0.62, rr * 0.78); ctx.lineTo(-rr * 0.28, rr * 0.56);
      ctx.lineTo(0, rr * 0.72); ctx.lineTo(rr * 0.3, rr * 0.52); ctx.lineTo(rr * 0.62, rr * 0.78);
      ctx.stroke();
    });
  };

  // 16. Timber Hearth (Campfire Pine Planet): cozy mini pine planet + blue geysers + wooden launch tower + flickering campfire!
  E.timber_hearth_mini = 1.54;
  D.timber_hearth_mini = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Cozy pine trees + tiny wooden launch tower + warm campfire flame on the rim!
    var items = [-0.85, -0.35, 0.38, 0.92, 2.1, 2.75];
    items.forEach(function (a, idx) {
      ctx.save(); ctx.rotate(a);
      if (idx === 1) {
        // Tiny wooden Outer Wilds launch tower!
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = lw * 0.75;
        ctx.beginPath();
        ctx.moveTo(-r * 0.12, -r * 0.86); ctx.lineTo(-r * 0.05, -r * 1.32);
        ctx.lineTo(r * 0.05, -r * 1.32); ctx.lineTo(r * 0.12, -r * 0.86);
        ctx.moveTo(-r * 0.09, -r * 1.08); ctx.lineTo(r * 0.09, -r * 1.08);
        ctx.stroke();
      } else if (idx === 2) {
        // Crackling orange-yellow campfire!
        var fl = 0.85 + 0.2 * Math.sin(t * 9);
        ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
        ctx.beginPath();
        ctx.moveTo(-r * 0.13, -r * 0.86);
        ctx.quadraticCurveTo(0, -r * (1.28 * fl), r * 0.13, -r * 0.86);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = P[3];
        ctx.beginPath(); ctx.arc(0, -r * 0.94, r * 0.06, 0, TAU); ctx.fill();
      } else {
        // Evergreen pine tree
        ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.24); ctx.lineTo(-r * 0.16, -r * 0.86); ctx.lineTo(r * 0.16, -r * 0.86);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });

    inSphere(ctx, r * 0.88, P[0], lw, function () {
      var rr = r * 0.88;
      // Deep blue bubbling geyser craters & rustic soil patches
      ctx.fillStyle = '#a16207';
      ctx.beginPath(); ctx.ellipse(-rr * 0.3, rr * 0.25, rr * 0.42, rr * 0.28, 0.3, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.arc(rr * 0.28, -rr * 0.14, rr * 0.24, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-rr * 0.28, -rr * 0.28, rr * 0.15, 0, TAU); ctx.fill(); ctx.stroke();
    });
  };

  // 17. The End Island (Obsidian Pillar World): pale end-stone floating island + black obsidian towers + magenta crystals!
  E.end_island_world = 1.58;
  D.end_island_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[3], 1.48 * hk, 0.32);
    // Tall black obsidian pillars rising from the pale end-stone asteroid with pulsing magenta End Crystals!
    var pillars = [[-0.68, 0.72], [-0.26, 1.05], [0.24, 0.92], [0.66, 0.64]];
    pillars.forEach(function (pl, idx) {
      var px = r * pl[0], ph = r * pl[1];
      ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
      ctx.fillRect(px - r * 0.11, -ph, r * 0.22, ph + r * 0.08);
      ctx.strokeRect(px - r * 0.11, -ph, r * 0.22, ph + r * 0.08);
      // Floating pulsing magenta End Crystal cube on top of each pillar!
      var cy = -ph - r * 0.18 + Math.sin(t * 3.5 + idx) * r * 0.05;
      ctx.save(); ctx.translate(px, cy); ctx.rotate(t * 1.4 + idx);
      ctx.fillStyle = P[2]; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lw * 0.5;
      ctx.fillRect(-r * 0.09, -r * 0.09, r * 0.18, r * 0.18);
      ctx.strokeRect(-r * 0.09, -r * 0.09, r * 0.18, r * 0.18);
      ctx.restore();
    });
    // Chunky floating pale-yellow end-stone island base!
    ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 1.06, r * 0.04);
    ctx.lineTo(r * 1.06, r * 0.04);
    ctx.lineTo(r * 0.84, r * 0.56);
    ctx.lineTo(r * 0.22, r * 0.84);
    ctx.lineTo(-r * 0.36, r * 0.78);
    ctx.lineTo(-r * 0.88, r * 0.48);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Craggy cobblestone end-stone speckles
    ctx.fillStyle = '#c9be79';
    [[-0.5, 0.28, 0.14], [0.1, 0.44, 0.16], [0.55, 0.26, 0.12]].forEach(function (d) {
      ctx.beginPath(); ctx.arc(d[0] * r, d[1] * r, d[2] * r, 0, TAU); ctx.fill();
    });
  };

  // 18. Zebes (Crateria Cavern World): violet-moss cavern world + glowing magma tunnels + orbiting translucent Metroid!
  E.zebes_metroid_world = 1.56;
  D.zebes_metroid_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Translucent turquoise jellyfish-like Metroid hovering above top-right!
    var bob = Math.sin(t * 3) * r * 0.07;
    ctx.save(); ctx.translate(r * 0.78, -r * 0.86 + bob); ctx.rotate(0.2);
    ctx.fillStyle = PL.rgba(P[3], 0.78); ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing red Metroid nuclei inside membrane
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(-r * 0.08, -r * 0.08, r * 0.06, 0, TAU); ctx.arc(r * 0.08, -r * 0.09, r * 0.055, 0, TAU); ctx.fill();
    // Little fangs dangling below
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
    [-0.14, -0.05, 0.05, 0.14].forEach(function (fx) {
      ctx.beginPath(); ctx.moveTo(r * fx, 0); ctx.lineTo(r * fx * 1.15, r * 0.14); ctx.stroke();
    });
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Lush moss-green Brinstar patches
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.ellipse(-rr * 0.36, -rr * 0.22, rr * 0.42, rr * 0.32, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rr * 0.42, rr * 0.16, rr * 0.34, rr * 0.26, 0.2, 0, TAU); ctx.fill();
      // Glowing Norfair subterranean lava tunnels
      ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.1; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-rr * 0.55, rr * 0.25); ctx.lineTo(-rr * 0.1, rr * 0.12);
      ctx.lineTo(rr * 0.25, rr * 0.42); ctx.lineTo(rr * 0.65, rr * 0.26);
      ctx.stroke();
    });
  };

  // 19. Poké-Orb World (Capture Sphere World): iconic glossy red-top / white-bottom planet + charcoal equator belt + pressable capture button!
  E.pokeball_planet = 1.32;
  D.pokeball_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    var tilt = Math.sin(t * 2.4) * 0.12;
    ctx.save(); ctx.rotate(tilt);
    inSphere(ctx, r * 0.96, P[1], lw, function () {
      var rr = r * 0.96;
      // Bright glossy red upper hemisphere
      ctx.fillStyle = P[0]; ctx.fillRect(-rr, -rr, rr * 2, rr);
      // Thick charcoal equator belt
      ctx.fillStyle = P[2]; ctx.fillRect(-rr, -rr * 0.13, rr * 2, rr * 0.26);
      // Center capture button (blinks soft cyan-white!)
      var blink = Math.sin(t * 4.2) > 0.65;
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.arc(0, 0, rr * 0.34, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, rr * 0.22, 0, TAU); ctx.fill();
      ctx.fillStyle = blink ? P[3] : '#e2e8f0';
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.5;
      ctx.beginPath(); ctx.arc(0, 0, rr * 0.13, 0, TAU); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  };

  // 20. Pac-Maze World (Arcade Maze World): midnight globe + neon-blue maze walls + chomping yellow Pac wedge + red arcade ghost!
  E.pacman_maze_planet = 1.36;
  D.pacman_maze_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.34 * hk, 0.3);
    inSphere(ctx, r * 0.94, P[0], lw, function () {
      var rr = r * 0.94;
      // Glowing electric-blue neon maze corridor rails
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 1.05; ctx.lineJoin = 'round';
      ctx.strokeRect(-rr * 0.85, -rr * 0.56, rr * 0.62, rr * 0.26);
      ctx.strokeRect(rr * 0.22, -rr * 0.56, rr * 0.62, rr * 0.26);
      ctx.strokeRect(-rr * 0.85, rr * 0.3, rr * 0.62, rr * 0.26);
      ctx.strokeRect(rr * 0.22, rr * 0.3, rr * 0.62, rr * 0.26);
      // Pellet dots along the central lane
      ctx.fillStyle = '#fef3c7';
      [-0.08, 0.1, 0.72].forEach(function (dx) {
        ctx.beginPath(); ctx.arc(dx * rr, 0, rr * 0.055, 0, TAU); ctx.fill();
      });
      // Chomping yellow arcade wedge on left!
      var mouth = 0.22 + 0.32 * Math.abs(Math.sin(t * 7));
      ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.moveTo(-rr * 0.38, 0); ctx.arc(-rr * 0.38, 0, rr * 0.23, mouth, TAU - mouth); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Cute red arcade ghost on right!
      ctx.fillStyle = P[3];
      ctx.beginPath();
      ctx.arc(rr * 0.42, -rr * 0.04, rr * 0.2, Math.PI, 0);
      ctx.lineTo(rr * 0.62, rr * 0.18); ctx.lineTo(rr * 0.52, rr * 0.12);
      ctx.lineTo(rr * 0.42, rr * 0.18); ctx.lineTo(rr * 0.32, rr * 0.12);
      ctx.lineTo(rr * 0.22, rr * 0.18); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Ghost eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(rr * 0.36, -rr * 0.05, rr * 0.05, 0, TAU); ctx.arc(rr * 0.48, -rr * 0.05, rr * 0.05, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath(); ctx.arc(rr * 0.34, -rr * 0.05, rr * 0.025, 0, TAU); ctx.arc(rr * 0.46, -rr * 0.05, rr * 0.025, 0, TAU); ctx.fill();
    }, { noShine: true });
  };

  // =========================================================================
  // BATCH 3: Anime & Cartoon Icons (21–30)
  // =========================================================================

  // 21. King Kai's Planet (Tiny Gravity Planet): adorable mini green globe + pink bungalow + red coupe + winding road!
  E.king_kai_planet = 1.6;
  D.king_kai_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Cute pink domed bungalow sitting right on top!
    ctx.save();
    ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.72;
    ctx.beginPath(); ctx.arc(0, -r * 0.84, r * 0.34, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Round white doorway & little chimney
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, -r * 0.84, r * 0.13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Little leafy tree on left rim
    ctx.save(); ctx.rotate(-0.82);
    ctx.fillStyle = '#8b5a2b'; ctx.fillRect(-r * 0.055, -r * 1.12, r * 0.11, r * 0.28); ctx.strokeRect(-r * 0.055, -r * 1.12, r * 0.11, r * 0.28);
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(0, -r * 1.2, r * 0.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Adorable tiny red coupe parked on right rim!
    ctx.save(); ctx.rotate(0.76);
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.roundRect(-r * 0.18, -r * 1.04, r * 0.36, r * 0.16, r * 0.06); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath(); ctx.arc(0, -r * 1.04, r * 0.12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.restore();

    inSphere(ctx, r * 0.86, P[0], lw, function () {
      var rr = r * 0.86;
      // Winding yellow country road encircling the tiny grassy planet
      ctx.strokeStyle = P[2]; ctx.lineWidth = rr * 0.26; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-rr, rr * 0.12); ctx.quadraticCurveTo(0, rr * 0.42, rr, -rr * 0.05); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lw * 0.45; ctx.setLineDash([rr * 0.14, rr * 0.12]);
      ctx.beginPath(); ctx.moveTo(-rr, rr * 0.12); ctx.quadraticCurveTo(0, rr * 0.42, rr, -rr * 0.05); ctx.stroke();
      ctx.setLineDash([]);
    });
  };

  // 22. Planet Vegeta (Crimson Warrior World): blood-red mesa world + golden Super-aura ring + streaking round Saiyan pods!
  E.planet_vegeta_world = 1.62;
  D.planet_vegeta_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.54 * hk, 0.36);
    // Golden jagged battle-aura energy ring around planet
    ctx.save(); ctx.rotate(-0.24);
    ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.3;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.36, 0, Math.PI, TAU); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.moveTo(-rr, rr * 0.15); ctx.lineTo(-rr * 0.4, -rr * 0.12); ctx.lineTo(0, rr * 0.18); ctx.lineTo(rr * 0.45, -rr * 0.2); ctx.lineTo(rr, rr * 0.1); ctx.lineTo(rr, rr); ctx.lineTo(-rr, rr); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.ellipse(-rr * 0.25, -rr * 0.42, rr * 0.48, rr * 0.16, -0.15, 0, TAU); ctx.fill();
    });

    ctx.save(); ctx.rotate(-0.24);
    ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.3;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.36, 0, 0, Math.PI); ctx.stroke();
    // Streaking round white Saiyan space pod with dark visor window!
    var pa = t * 1.9;
    var px = Math.cos(pa) * r * 1.38, py = Math.sin(pa) * r * 0.36;
    if (Math.sin(pa) >= -0.2) {
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.arc(px, py, r * 0.16, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(px + r * 0.03, py, r * 0.07, 0, TAU); ctx.fill();
    }
    ctx.restore();
  };

  // 23. Hueco Mundo (Endless Crescent World): pale-dune twilight world + giant inverted crescent moon + alabaster dome!
  E.hueco_mundo_crescent = 1.54;
  D.hueco_mundo_crescent = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Giant stark-white inverted crescent moon hanging right above the dark twilight horizon!
    ctx.save(); ctx.translate(r * 0.42, -r * 0.92); ctx.rotate(-0.3);
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.38, 0.25, Math.PI * 1.75);
    ctx.arc(r * 0.14, -r * 0.08, r * 0.3, Math.PI * 1.62, 0.38, true);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.92, P[1], lw, function () {
      var rr = r * 0.92;
      // Pale white-sand desert lower half
      ctx.fillStyle = P[0];
      ctx.beginPath();
      ctx.moveTo(-rr, rr * 0.08);
      ctx.quadraticCurveTo(-rr * 0.3, -rr * 0.08, rr * 0.3, rr * 0.1);
      ctx.quadraticCurveTo(rr * 0.7, rr * 0.18, rr, rr * 0.02);
      ctx.lineTo(rr, rr); ctx.lineTo(-rr, rr); ctx.closePath(); ctx.fill();
      // Gleaming white Las Noches palace dome perched on the dune ridge
      ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
      ctx.beginPath(); ctx.arc(-rr * 0.12, rr * 0.08, rr * 0.38, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Stark angular desert spires
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.moveTo(-rr * 0.72, rr * 0.16); ctx.lineTo(-rr * 0.62, -rr * 0.28); ctx.lineTo(-rr * 0.52, rr * 0.16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(rr * 0.46, rr * 0.16); ctx.lineTo(rr * 0.56, -rr * 0.24); ctx.lineTo(rr * 0.66, rr * 0.16); ctx.closePath(); ctx.fill(); ctx.stroke();
    }, { noShine: true });
  };

  // 24. Grand Line / Red Line World (Red-Line Ocean World): cerulean ocean + vertical crimson Red Line + golden compass Grand Line + straw hat!
  E.grand_line_world = 1.5;
  D.grand_line_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Cheerful little golden Straw Hat perched jauntily on top!
    ctx.save(); ctx.translate(0, -r * 0.95); ctx.rotate(-0.12);
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.54, r * 0.14, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -r * 0.02, r * 0.3, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Iconic red hatband!
    ctx.fillStyle = P[1]; ctx.fillRect(-r * 0.29, -r * 0.12, r * 0.58, r * 0.1);
    ctx.strokeRect(-r * 0.29, -r * 0.12, r * 0.58, r * 0.1);
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Vertical jagged crimson Red Line continent belt!
      ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath();
      ctx.moveTo(-rr * 0.16, -rr); ctx.lineTo(rr * 0.16, -rr);
      ctx.lineTo(rr * 0.22, -rr * 0.35); ctx.lineTo(rr * 0.12, 0); ctx.lineTo(rr * 0.2, rr * 0.45);
      ctx.lineTo(rr * 0.15, rr); ctx.lineTo(-rr * 0.15, rr);
      ctx.lineTo(-rr * 0.22, rr * 0.35); ctx.lineTo(-rr * 0.12, -rr * 0.1); ctx.lineTo(-rr * 0.2, -rr * 0.55);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Horizontal sparkling golden Grand Line sea current
      ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.15;
      ctx.beginPath(); ctx.moveTo(-rr, 0); ctx.lineTo(rr, 0); ctx.stroke();
      // Tiny green islands in the Four Blues
      ctx.fillStyle = '#4ade80';
      [[-0.52, -0.38], [0.54, -0.34], [-0.48, 0.4], [0.5, 0.38]].forEach(function (isl) {
        ctx.beginPath(); ctx.arc(isl[0] * rr, isl[1] * rr, rr * 0.12, 0, TAU); ctx.fill();
      });
    });
  };

  // 25. Gem Homeworld (Fractured Gem World): split pastel cyan & rose planet bridged by prismatic diamond beams!
  E.gem_homeworld = 1.6;
  D.gem_homeworld = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.54 * hk, 0.36);
    var gap = r * (0.18 + 0.03 * Math.sin(t * 2.5));
    // Glowing diamond prismatic light beams connecting the two fractured halves!
    ctx.save();
    ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 1.4;
    ctx.beginPath(); ctx.moveTo(-gap * 1.5, -r * 0.45); ctx.lineTo(gap * 1.5, -r * 0.45); ctx.stroke();
    ctx.strokeStyle = P[0];
    ctx.beginPath(); ctx.moveTo(-gap * 1.5, 0); ctx.lineTo(gap * 1.5, 0); ctx.stroke();
    ctx.strokeStyle = P[1];
    ctx.beginPath(); ctx.moveTo(-gap * 1.5, r * 0.45); ctx.lineTo(gap * 1.5, r * 0.45); ctx.stroke();
    ctx.restore();

    // Left pastel-cyan crystalline hemisphere
    ctx.save(); ctx.translate(-gap, 0);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.88, Math.PI * 0.5, Math.PI * 1.5);
    ctx.lineTo(r * 0.12, -r * 0.32); ctx.lineTo(-r * 0.08, 0); ctx.lineTo(r * 0.14, r * 0.36);
    ctx.closePath();
    ctx.fillStyle = P[0]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();

    // Right rose-pink crystalline hemisphere
    ctx.save(); ctx.translate(gap, 0);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.88, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.lineTo(-r * 0.12, r * 0.36); ctx.lineTo(r * 0.08, 0); ctx.lineTo(-r * 0.14, -r * 0.32);
    ctx.closePath();
    ctx.fillStyle = P[1]; ctx.fill();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();

    // Floating faceted white Diamond core glowing right in the chasm!
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.3); ctx.lineTo(r * 0.2, 0); ctx.lineTo(0, r * 0.3); ctx.lineTo(-r * 0.2, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  };

  // 26. Land of Ooo (Chunk-Bitten Earth): colorful candy-and-forest Earth with a colossal circular crater chunk missing!
  E.ooo_crater_earth = 1.38;
  D.ooo_crater_earth = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    function traceBitten() {
      // Main Earth circle minus a giant circular bite on the upper-left!
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.96, -0.78, Math.PI * 1.02);
      ctx.arc(-r * 0.68, -r * 0.58, r * 0.62, Math.PI * 0.52, -0.15, true);
      ctx.closePath();
    }
    // Floating tiny asteroid crumbs drifting inside the missing chunk!
    ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
    [[-0.78, -0.66, 0.1], [-0.52, -0.82, 0.07], [-0.9, -0.34, 0.06]].forEach(function (cr) {
      ctx.beginPath(); ctx.arc(cr[0] * r, cr[1] * r, cr[2] * r, 0, TAU); ctx.fill(); ctx.stroke();
    });

    ctx.save();
    traceBitten();
    ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
    // Bright emerald forest, pink Candy Kingdom, and golden desert continents
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.ellipse(r * 0.32, -r * 0.16, r * 0.52, r * 0.38, 0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-r * 0.28, r * 0.52, r * 0.46, r * 0.3, -0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = P[2];
    ctx.beginPath(); ctx.arc(r * 0.38, r * 0.32, r * 0.28, 0, TAU); ctx.fill();
    ctx.fillStyle = P[3];
    ctx.beginPath(); ctx.arc(-r * 0.04, r * 0.14, r * 0.18, 0, TAU); ctx.fill();
    // Exposed rocky inner crust lining the giant crater bite!
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = lw * 2.2;
    ctx.beginPath(); ctx.arc(-r * 0.68, -r * 0.58, r * 0.64, 0, TAU); ctx.stroke();
    crescentShadow(ctx, r * 0.96, 0.2);
    ctx.restore();
    traceBitten();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  };

  // 27. Retro Tube Planet (Futurama / Planet Express): mint-and-crimson globe wrapped in glass transport tubes & seafoam rocket!
  E.retro_ring_station = 1.6;
  D.retro_ring_station = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Back arc of clear pneumatic transport tube
    ctx.save(); ctx.rotate(-0.3);
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.4;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.42, 0, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(224,242,254,0.85)'; ctx.lineWidth = lw * 1.3;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.42, 0, Math.PI, TAU); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.88, P[0], lw, function () {
      var rr = r * 0.88;
      // Retro starburst crimson equator stripe & mid-century dome cities
      ctx.fillStyle = P[1]; ctx.fillRect(-rr, -rr * 0.16, rr * 2, rr * 0.32);
      ctx.fillStyle = P[2];
      star4(ctx, -rr * 0.38, -rr * 0.46, rr * 0.16); ctx.fill();
      star4(ctx, rr * 0.42, rr * 0.44, rr * 0.14); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.5;
      ctx.beginPath(); ctx.arc(0, -rr * 0.16, rr * 0.24, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    });

    // Front arc of glass transport tube + tiny seafoam-green delivery rocket zooming along it!
    ctx.save(); ctx.rotate(-0.3);
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.4;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.42, 0, 0, Math.PI); ctx.stroke();
    ctx.strokeStyle = 'rgba(224,242,254,0.9)'; ctx.lineWidth = lw * 1.3;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.42, 0, 0, Math.PI); ctx.stroke();
    var ra = (t * 1.6) % TAU;
    if (Math.sin(ra) > -0.15) {
      var rx = Math.cos(ra) * r * 1.4, ry = Math.sin(ra) * r * 0.42;
      ctx.save(); ctx.translate(rx, ry);
      ctx.fillStyle = '#5eead4'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.24, r * 0.12, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = P[1]; ctx.fillRect(-r * 0.2, -r * 0.03, r * 0.36, r * 0.06);
      ctx.restore();
    }
    ctx.restore();
  };

  // 28. Cyber Blood Moon (Edgerunners Moon): silver cratered moon bathed in neon magenta/cyan cyberpunk scanlines & visor crescent!
  E.cyber_blood_moon = 1.48;
  D.cyber_blood_moon = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.46 * hk, 0.38);
    // Holographic cyan cyber-HUD target ring around moon
    ctx.save(); ctx.rotate(t * 0.6);
    ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 0.8; ctx.setLineDash([r * 0.26, r * 0.18]);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.18, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Cyberpunk magenta-to-indigo gradient overlay
      var g = ctx.createLinearGradient(-rr, -rr, rr, rr);
      g.addColorStop(0, P[2]); g.addColorStop(0.5, P[1]); g.addColorStop(1, P[3]);
      ctx.fillStyle = g; ctx.fillRect(-rr, -rr, rr * 2, rr * 2);
      // Lunar craters
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      [[-0.35, -0.22, 0.22], [0.28, 0.18, 0.26], [-0.1, 0.46, 0.14]].forEach(function (c) {
        ctx.beginPath(); ctx.arc(c[0] * rr, c[1] * rr, c[2] * rr, 0, TAU); ctx.fill();
      });
      // Crisp horizontal neon synthwave scanlines!
      ctx.strokeStyle = 'rgba(15,23,42,0.45)'; ctx.lineWidth = lw * 0.55;
      for (var y = -4; y <= 4; y++) {
        ctx.beginPath(); ctx.moveTo(-rr, y * rr * 0.22); ctx.lineTo(rr, y * rr * 0.22); ctx.stroke();
      }
      // Bright yellow-white glowing cyberpunk horizon line
      ctx.fillStyle = '#fde047'; ctx.fillRect(-rr, rr * 0.08, rr * 2, rr * 0.07);
    }, { noShine: true });
  };

  // 29. Endless Rail-Sea World (Spirited Bathhouse Sea): glassy sky-mirror ocean + scarlet pagoda bathhouse + dark train on water!
  E.bathhouse_sea_world = 1.56;
  D.bathhouse_sea_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Iconic tiered scarlet-roofed pagoda bathhouse perched atop the ocean globe!
    ctx.save();
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65; ctx.lineJoin = 'round';
    ctx.fillRect(-r * 0.28, -r * 1.12, r * 0.56, r * 0.3);
    ctx.strokeRect(-r * 0.28, -r * 1.12, r * 0.56, r * 0.3);
    // Warm glowing paper windows
    ctx.fillStyle = P[2];
    ctx.fillRect(-r * 0.18, -r * 1.04, r * 0.12, r * 0.12);
    ctx.fillRect(r * 0.06, -r * 1.04, r * 0.12, r * 0.12);
    // Curved scarlet pagoda roof tiers
    ctx.fillStyle = P[1];
    ctx.beginPath(); ctx.moveTo(-r * 0.44, -r * 1.08); ctx.quadraticCurveTo(0, -r * 1.24, r * 0.44, -r * 1.08); ctx.lineTo(r * 0.3, -r * 1.22); ctx.lineTo(-r * 0.3, -r * 1.22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 1.22); ctx.lineTo(0, -r * 1.42); ctx.lineTo(r * 0.3, -r * 1.22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Puffy white clouds mirrored in glassy water!
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.arc(-rr * 0.35, -rr * 0.34, rr * 0.22, 0, TAU); ctx.arc(-rr * 0.16, -rr * 0.38, rr * 0.18, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(rr * 0.34, rr * 0.42, rr * 0.2, 0, TAU); ctx.fill();
      // Submerged rail line across the equator
      ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.65;
      ctx.beginPath(); ctx.moveTo(-rr, rr * 0.12); ctx.lineTo(rr, rr * 0.12); ctx.stroke();
      // Miniature dark silhouette train gliding smoothly across the water!
      var tx = ((t * 0.45) % 2 - 1) * rr * 0.8;
      ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.45;
      ctx.fillRect(tx - rr * 0.34, -rr * 0.04, rr * 0.68, rr * 0.16);
      // Warm yellow glowing train windows!
      ctx.fillStyle = P[2];
      for (var w = 0; w < 4; w++) ctx.fillRect(tx - rr * 0.28 + w * rr * 0.16, 0, rr * 0.1, rr * 0.07);
    });
  };

  // 30. Four-Star Dragon Orb (Four-Star Wish Sphere): luminous translucent amber crystal sphere + 4 crisp crimson stars!
  E.four_star_dragon_orb = 1.44;
  D.four_star_dragon_orb = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[0], 1.44 * hk, 0.45);
    inSphere(ctx, r * 0.94, P[0], lw, function () {
      var rr = r * 0.94;
      // Translucent crystal amber-gold radial depth gradient
      var g = ctx.createRadialGradient(-rr * 0.25, -rr * 0.28, rr * 0.08, 0, 0, rr * 1.05);
      g.addColorStop(0, P[3]); g.addColorStop(0.42, P[1]); g.addColorStop(0.82, P[0]); g.addColorStop(1, '#d95d00');
      ctx.fillStyle = g; ctx.fillRect(-rr, -rr, rr * 2, rr * 2);
      // Four iconic glowing crimson 5-pointed stars floating inside!
      var pulse = 1 + 0.05 * Math.sin(t * 3.2);
      var pts = [[0, -0.36], [-0.34, 0.06], [0.34, 0.06], [0, 0.42]];
      ctx.fillStyle = P[2]; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = lw * 0.45;
      pts.forEach(function (pt) {
        star5(ctx, pt[0] * rr, pt[1] * rr, rr * 0.21 * pulse, rr * 0.095 * pulse, -Math.PI / 2);
        ctx.fill(); ctx.stroke();
      });
    }, { shadowA: 0.14 });
  };

  // =========================================================================
  // BATCH 4: Classic Sci-Fi, Tabletop & Pop-Culture Icons (31–40)
  // =========================================================================

  // 31. Vulcan (Copper Logic World): rust-copper arid planet + twin mesas + sleek silver delta starship!
  E.vulcan_forge_world = 1.52;
  D.vulcan_forge_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Sleek silver Starfleet-style delta chevron starship orbiting upper-right!
    var a = t * 1.2;
    var sx = Math.cos(a) * r * 1.22, sy = Math.sin(a) * r * 0.72 - r * 0.12;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = P[3]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
    ctx.beginPath(); ctx.moveTo(0, -r * 0.22); ctx.lineTo(r * 0.15, r * 0.16); ctx.lineTo(0, r * 0.06); ctx.lineTo(-r * 0.15, r * 0.16); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Rust desert bands & stark twin volcanic Forge mesas
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.moveTo(-rr, rr * 0.22); ctx.lineTo(-rr * 0.55, -rr * 0.14); ctx.lineTo(-rr * 0.2, -rr * 0.14); ctx.lineTo(rr * 0.02, rr * 0.18); ctx.lineTo(rr * 0.35, -rr * 0.22); ctx.lineTo(rr * 0.72, -rr * 0.22); ctx.lineTo(rr, rr * 0.18); ctx.lineTo(rr, rr); ctx.lineTo(-rr, rr); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P[2];
      ctx.fillRect(-rr, -rr * 0.54, rr * 2, rr * 0.14);
    });
  };

  // 32. Magrathea (Custom-Built Planet): left half lush finished world, right half golden construction girders & blueprint grid!
  E.magrathea_custom_world = 1.44;
  D.magrathea_custom_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    inSphere(ctx, r * 0.94, P[3], lw, function () {
      var rr = r * 0.94;
      // Right half: exposed dark-slate interior + golden construction scaffold trusses!
      ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 0.85;
      for (var i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(0, i * rr * 0.28); ctx.lineTo(rr, i * rr * 0.28); ctx.stroke();
      }
      for (var j = 1; j <= 3; j++) {
        ctx.beginPath(); ctx.moveTo(j * rr * 0.28, -rr); ctx.lineTo(j * rr * 0.28, rr); ctx.stroke();
      }
      // Diagonal truss cross-braces
      ctx.lineWidth = lw * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -rr * 0.56); ctx.lineTo(rr * 0.84, rr * 0.28);
      ctx.moveTo(0, rr * 0.28); ctx.lineTo(rr * 0.84, -rr * 0.56);
      ctx.stroke();

      // Left half: lush finished fjord coastlines (with crisp jagged edge!)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-rr, -rr); ctx.lineTo(rr * 0.08, -rr);
      ctx.lineTo(-rr * 0.04, -rr * 0.35); ctx.lineTo(rr * 0.1, 0); ctx.lineTo(-rr * 0.06, rr * 0.42);
      ctx.lineTo(rr * 0.06, rr); ctx.lineTo(-rr, rr); ctx.closePath();
      ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
      ctx.fillStyle = P[1];
      ctx.beginPath(); ctx.arc(-rr * 0.38, -rr * 0.22, rr * 0.38, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-rr * 0.3, rr * 0.44, rr * 0.34, 0, TAU); ctx.fill();
      ctx.restore();
      // Seam outline
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.75;
      ctx.beginPath();
      ctx.moveTo(rr * 0.08, -rr); ctx.lineTo(-rr * 0.04, -rr * 0.35);
      ctx.lineTo(rr * 0.1, 0); ctx.lineTo(-rr * 0.06, rr * 0.42); ctx.lineTo(rr * 0.06, rr);
      ctx.stroke();
    });
  };

  // 33. Sakaar (Junkyard Portal World): chaotic colorful scrapworld + gladiator spire + swirling rainbow sky wormhole!
  E.sakaar_trash_world = 1.62;
  D.sakaar_trash_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Giant swirling rainbow Devil's Anus wormhole opening right in the upper-right sky!
    ctx.save(); ctx.translate(r * 0.82, -r * 0.86); ctx.rotate(t * 2.2);
    var cols = [P[1], '#facc15', P[2], P[3]];
    for (var i = 0; i < 4; i++) {
      ctx.strokeStyle = cols[i]; ctx.lineWidth = lw * 0.9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, r * (0.38 - i * 0.075), i * 1.2, i * 1.2 + Math.PI * 1.35); ctx.stroke();
    }
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.09, 0, TAU); ctx.fill();
    ctx.restore();

    // Tall eccentric neon Grandmaster tower sticking out top-left
    ctx.save(); ctx.rotate(-0.42);
    ctx.fillStyle = P[2]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
    ctx.fillRect(-r * 0.12, -r * 1.3, r * 0.24, r * 0.48); ctx.strokeRect(-r * 0.12, -r * 1.3, r * 0.24, r * 0.48);
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, -r * 1.32, r * 0.14, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.88, P[0], lw, function () {
      var rr = r * 0.88;
      // Colorful junkyard patchwork plates & neon paint stripes
      ctx.fillStyle = P[1]; ctx.fillRect(-rr * 0.8, -rr * 0.4, rr * 0.65, rr * 0.38);
      ctx.fillStyle = P[2]; ctx.fillRect(rr * 0.05, -rr * 0.15, rr * 0.72, rr * 0.36);
      ctx.fillStyle = P[3]; ctx.fillRect(-rr * 0.5, rr * 0.22, rr * 0.68, rr * 0.42);
      ctx.fillStyle = '#fde047'; ctx.fillRect(-rr * 0.12, -rr * 0.7, rr * 0.42, rr * 0.3);
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.strokeRect(-rr * 0.8, -rr * 0.4, rr * 0.65, rr * 0.38);
      ctx.strokeRect(rr * 0.05, -rr * 0.15, rr * 0.72, rr * 0.36);
    });
  };

  // 34. Vormir (Obsidian Eclipse World): dark violet mountain world crowned by a haunting twin-ringed purple eclipse & soul-gold glow!
  E.vormir_eclipse_world = 1.62;
  D.vormir_eclipse_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[1], 1.54 * hk, 0.38);
    // Haunting twin-ringed purple solar eclipse crowning the top!
    ctx.save(); ctx.translate(0, -r * 1.06);
    var pulse = 1 + 0.06 * Math.sin(t * 2.5);
    ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 1.1;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.36 * pulse, 0, TAU); ctx.stroke();
    ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.75;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.48 * pulse, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#09090b';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.26, 0, TAU); ctx.fill();
    ctx.restore();

    inSphere(ctx, r * 0.88, P[0], lw, function () {
      var rr = r * 0.88;
      // Spectral purple twilight sky & obsidian cliff silhouette
      var g = ctx.createLinearGradient(0, -rr, 0, rr);
      g.addColorStop(0, P[1]); g.addColorStop(0.55, P[0]); g.addColorStop(1, '#09090b');
      ctx.fillStyle = g; ctx.fillRect(-rr, -rr, rr * 2, rr * 2);
      // Twin jagged obsidian ritual cliffs framing a glowing amber Soul-Stone pool!
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = P[3]; ctx.lineWidth = lw * 0.5;
      ctx.beginPath();
      ctx.moveTo(-rr, rr); ctx.lineTo(-rr * 0.65, -rr * 0.12); ctx.lineTo(-rr * 0.22, rr * 0.38);
      ctx.lineTo(rr * 0.22, rr * 0.38); ctx.lineTo(rr * 0.65, -rr * 0.12); ctx.lineTo(rr, rr);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Glowing amber-orange Soul glow right in the center!
      var sg = ctx.createRadialGradient(0, rr * 0.28, 0, 0, rr * 0.28, rr * 0.42);
      sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.4, P[2]); sg.addColorStop(1, PL.rgba(P[2], 0));
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, rr * 0.28, rr * 0.42, 0, TAU); ctx.fill();
    }, { noShine: true });
  };

  // 35. Apokolips (Fire-Pit Iron World): armored charcoal-iron world carved with glowing orange-gold fire-pit vents!
  E.apokolips_firepits = 1.44;
  D.apokolips_firepits = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.42 * hk, 0.36);
    inSphere(ctx, r * 0.94, P[0], lw, function () {
      var rr = r * 0.94;
      // Heavy riveted charcoal steel armor plates
      ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 0.85;
      ctx.strokeRect(-rr * 0.72, -rr * 0.72, rr * 1.44, rr * 1.44);
      ctx.beginPath(); ctx.moveTo(-rr, 0); ctx.lineTo(rr, 0); ctx.moveTo(0, -rr); ctx.lineTo(0, rr); ctx.stroke();
      // Glowing blazing orange-gold Fire Pits erupting across the surface!
      var fl = 0.85 + 0.18 * Math.sin(t * 6);
      var pits = [[-0.4, -0.34, 0.22], [0.38, -0.26, 0.18], [-0.28, 0.4, 0.24], [0.36, 0.36, 0.19], [0, 0.02, 0.16]];
      pits.forEach(function (pt) {
        var pg = ctx.createRadialGradient(pt[0] * rr, pt[1] * rr, 0, pt[0] * rr, pt[1] * rr, pt[2] * rr * fl);
        pg.addColorStop(0, P[3]); pg.addColorStop(0.55, P[2]); pg.addColorStop(1, '#7c2d12');
        ctx.fillStyle = pg; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
        ctx.beginPath(); ctx.arc(pt[0] * rr, pt[1] * rr, pt[2] * rr, 0, TAU); ctx.fill(); ctx.stroke();
      });
    }, { noShine: true });
  };

  // 36. Catan Hex World (Settler Hex Planet): colorful hexagonal resource tiles + tiny wooden roads + orbiting white die!
  E.catan_hex_planet = 1.5;
  D.catan_hex_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Tiny cute white 6-sided game die orbiting top-right!
    var bob = Math.sin(t * 2.5) * r * 0.05;
    ctx.save(); ctx.translate(r * 0.92, -r * 0.82 + bob); ctx.rotate(0.22);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.6;
    ctx.beginPath(); ctx.roundRect(-r * 0.2, -r * 0.2, r * 0.4, r * 0.4, r * 0.06); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    [[-0.08, -0.08], [0.08, 0.08], [0, 0], [-0.08, 0.08], [0.08, -0.08]].forEach(function (p) {
      ctx.beginPath(); ctx.arc(p[0] * r, p[1] * r, r * 0.032, 0, TAU); ctx.fill();
    });
    ctx.restore();

    function drawHex(cx, cy, hr, fill) {
      ctx.beginPath();
      for (var i = 0; i < 6; i++) {
        var a = (i / 6) * TAU - Math.PI / 6;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * hr, cy + Math.sin(a) * hr);
        else ctx.lineTo(cx + Math.cos(a) * hr, cy + Math.sin(a) * hr);
      }
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.lineWidth = lw * 0.6; ctx.strokeStyle = INK; ctx.stroke();
    }

    inSphere(ctx, r * 0.92, '#38bdf8', lw, function () {
      var rr = r * 0.92, hr = rr * 0.34;
      // 7 classic Catan resource hexes tiled neatly inside the ocean border!
      var hexes = [
        [0, 0, P[0]],               // Wheat gold center
        [0, -1.68, P[1]],           // Forest green top
        [0, 1.68, P[3]],            // Ore slate bottom
        [-1.46, -0.84, P[2]],       // Brick red top-left
        [1.46, -0.84, '#86efac'],   // Sheep mint top-right
        [-1.46, 0.84, '#86efac'],   // Sheep mint bottom-left
        [1.46, 0.84, P[0]]          // Wheat gold bottom-right
      ];
      hexes.forEach(function (h) { drawHex(h[0] * hr, h[1] * hr, hr * 0.96, h[2]); });
      // Tiny red wooden settlement house on the center intersection!
      ctx.fillStyle = '#ef4444'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.45;
      ctx.beginPath();
      ctx.moveTo(-rr * 0.14, -rr * 0.08); ctx.lineTo(0, -rr * 0.22); ctx.lineTo(rr * 0.14, -rr * 0.08);
      ctx.lineTo(rr * 0.14, rr * 0.06); ctx.lineTo(-rr * 0.14, rr * 0.06); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }, { noShine: true });
  };

  // 37. LEGO Brick World (Toy-Brick Planet): stepped primary-colored plastic bricks + glossy cylindrical top studs!
  E.brick_stud_planet = 1.46;
  D.brick_stud_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    ctx.save(); ctx.rotate(Math.sin(t * 1.4) * 0.06);
    // 4 stacked stepped horizontal interlocking toy bricks forming a chunky sphere!
    var rows = [
      { y: -0.82, w: 0.96, h: 0.38, col: P[0], studs: 2 },
      { y: -0.44, w: 1.56, h: 0.44, col: P[1], studs: 3 },
      { y: 0.0,   w: 1.68, h: 0.44, col: P[2], studs: 0 },
      { y: 0.44,  w: 1.14, h: 0.4,  col: P[3], studs: 0 }
    ];
    // Top glossy studs sticking off the top red brick + shoulder studs on yellow brick!
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.8; ctx.lineJoin = 'round';
    [-0.26, 0.26].forEach(function (sx) {
      ctx.fillStyle = P[0];
      ctx.fillRect(r * (sx - 0.15), -r * 1.0, r * 0.3, r * 0.22);
      ctx.strokeRect(r * (sx - 0.15), -r * 1.0, r * 0.3, r * 0.22);
    });
    [-0.64, 0.64].forEach(function (sx) {
      ctx.fillStyle = P[1];
      ctx.fillRect(r * (sx - 0.13), -r * 0.62, r * 0.26, r * 0.22);
      ctx.strokeRect(r * (sx - 0.13), -r * 0.62, r * 0.26, r * 0.22);
    });
    rows.forEach(function (row) {
      ctx.fillStyle = row.col;
      ctx.beginPath(); ctx.roundRect(-r * row.w * 0.5, r * row.y, r * row.w, r * row.h, r * 0.06); ctx.fill(); ctx.stroke();
      // Glossy highlight strip on each brick
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(-r * row.w * 0.44, r * row.y + r * 0.05, r * row.w * 0.88, r * 0.09);
      // Brick divider joints
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.moveTo(0, r * row.y); ctx.lineTo(0, r * (row.y + row.h)); ctx.stroke();
      ctx.lineWidth = lw * 0.8;
    });
    ctx.restore();
  };

  // 38. Portal Personality Core (Aperture Core Orb): white-and-gunmetal spherical core + curved grab handles + glowing blue optic eye + pink heart!
  E.companion_core_orb = 1.5;
  D.companion_core_orb = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Top & bottom curved gunmetal Aperture grab handles!
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * 1.14, -Math.PI * 0.72, -Math.PI * 0.28); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 1.14, Math.PI * 0.28, Math.PI * 0.72); ctx.stroke();
    ctx.strokeStyle = P[1]; ctx.lineWidth = lw * 1.45;
    ctx.beginPath(); ctx.arc(0, 0, r * 1.14, -Math.PI * 0.72, -Math.PI * 0.28); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 1.14, Math.PI * 0.28, Math.PI * 0.72); ctx.stroke();
    ctx.restore();

    inSphere(ctx, r * 0.9, P[0], lw, function () {
      var rr = r * 0.9;
      // Sleek gunmetal central mechanical chassis ring
      ctx.fillStyle = P[1]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
      ctx.beginPath(); ctx.arc(0, 0, rr * 0.62, 0, TAU); ctx.fill(); ctx.stroke();
      // White shutter panel seams
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.55;
      ctx.beginPath(); ctx.moveTo(-rr, 0); ctx.lineTo(-rr * 0.62, 0); ctx.moveTo(rr * 0.62, 0); ctx.lineTo(rr, 0); ctx.stroke();
      // Expressive glowing electric-blue optic eye (glances around!)
      var lx = Math.sin(t * 1.6) * rr * 0.08, ly = Math.cos(t * 1.2) * rr * 0.05;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(lx, ly, rr * 0.42, 0, TAU); ctx.fill();
      ctx.fillStyle = P[2];
      ctx.beginPath(); ctx.arc(lx, ly, rr * 0.32, 0, TAU); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(lx, ly, rr * 0.14, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(lx - rr * 0.1, ly - rr * 0.1, rr * 0.075, 0, TAU); ctx.fill();
      // Cute tiny pink Companion heart sticker on lower-right shell!
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.arc(rr * 0.54, rr * 0.48, rr * 0.085, 0, TAU); ctx.fill();
    }, { noShine: true });
  };

  // 39. Golden Triforce World (Three-Triangle Relic World): emerald-and-azure legend world crowned by 3 blazing golden triangles!
  E.golden_triforce_world = 1.66;
  D.golden_triforce_world = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    if (hk > 0) halo(ctx, r, P[2], 1.56 * hk, 0.42);
    inSphere(ctx, r * 0.86, P[1], lw, function () {
      var rr = r * 0.86;
      // Lush emerald Hyrule fields & golden sunbeams
      ctx.fillStyle = P[0];
      ctx.beginPath(); ctx.ellipse(-rr * 0.25, -rr * 0.14, rr * 0.58, rr * 0.44, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rr * 0.38, rr * 0.34, rr * 0.46, rr * 0.32, 0.25, 0, TAU); ctx.fill();
      // White sunlit clouds
      ctx.fillStyle = P[3];
      ctx.beginPath(); ctx.ellipse(rr * 0.32, -rr * 0.42, rr * 0.32, rr * 0.12, 0.1, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-rr * 0.42, rr * 0.44, rr * 0.26, rr * 0.1, -0.15, 0, TAU); ctx.fill();
    });
    // Three floating blazing golden equilateral triangles crowning the planet!
    var bob = Math.sin(t * 2.2) * r * 0.05;
    function tri(cx, cy, s) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - s * 0.62);
      ctx.lineTo(cx - s * 0.54, cy + s * 0.34);
      ctx.lineTo(cx + s * 0.54, cy + s * 0.34);
      ctx.closePath();
      ctx.fillStyle = P[2]; ctx.fill();
      ctx.lineWidth = lw * 0.65; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    }
    ctx.save(); ctx.translate(0, -r * 1.16 + bob);
    var ts = r * 0.34;
    tri(0, -ts * 0.52, ts);
    tri(-ts * 0.54, ts * 0.44, ts);
    tri(ts * 0.54, ts * 0.44, ts);
    ctx.restore();
  };

  // 40. Checkerboard Loop World (Green Hill / Sonic Planet): bright green grass + brown-tan checkerboard cliffs + giant vertical loop-de-loop + golden rings!
  E.checker_loop_planet = 1.62;
  D.checker_loop_planet = function (ctx, body, r, t, rot, lw, rs, hk, P) {
    // Iconic vertical loop-de-loop track arching right off the top of the planet!
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = lw * 2.8;
    ctx.beginPath(); ctx.arc(0, -r * 1.05, r * 0.38, 0, TAU); ctx.stroke();
    ctx.strokeStyle = P[0]; ctx.lineWidth = lw * 1.6;
    ctx.beginPath(); ctx.arc(0, -r * 1.05, r * 0.38, 0, TAU); ctx.stroke();
    // Floating shiny golden rings orbiting the sides!
    var bob = Math.sin(t * 3.5) * r * 0.06;
    [[-1.16, -0.12], [1.16, -0.18], [0.95, -0.78]].forEach(function (rg, idx) {
      ctx.save(); ctx.translate(rg[0] * r, rg[1] * r + bob * (idx % 2 ? -1 : 1));
      ctx.strokeStyle = INK; ctx.lineWidth = lw * 1.3;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.13, r * 0.17, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = P[2]; ctx.lineWidth = lw * 0.7;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.13, r * 0.17, 0, 0, TAU); ctx.stroke();
      ctx.restore();
    });
    ctx.restore();

    inSphere(ctx, r * 0.88, P[3], lw, function () {
      var rr = r * 0.88;
      // Classic brown-and-ochre checkerboard canyon soil on the lower 60%!
      var sq = rr * 0.34;
      for (var gy = 0; gy < 5; gy++) {
        for (var gx = -3; gx <= 3; gx++) {
          ctx.fillStyle = (gx + gy) % 2 === 0 ? P[1] : '#d97706';
          ctx.fillRect(gx * sq, -rr * 0.18 + gy * sq, sq + 1, sq + 1);
        }
      }
      // Bright emerald wavy turf cap along the ridge!
      ctx.fillStyle = P[0]; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.65;
      ctx.beginPath();
      ctx.moveTo(-rr, -rr * 0.22);
      ctx.quadraticCurveTo(-rr * 0.45, -rr * 0.38, 0, -rr * 0.22);
      ctx.quadraticCurveTo(rr * 0.45, -rr * 0.08, rr, -rr * 0.26);
      ctx.lineTo(rr, -rr * 0.02); ctx.lineTo(-rr, -rr * 0.02); ctx.closePath();
      ctx.fill(); ctx.stroke();
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
