/* Planet Lab v5: celestial body renderer for all 59 visual cosmic bodies.
   - 35 Spherical bodies: procedurally painted equirectangular textures mapped per-pixel onto spinning 3D spheres
     plus bespoke atmospheric/surface overlays (auroras, geysers, crystal spires, prominences, lightning, domes, moons).
   - 9 Glass-orb bodies: nebulae, galaxies, wormholes, cosmic marble, planetary nebula, pillars of creation,
     eye of the abyss, cosmic web, and multiverse foam.
   - 15 Bespoke vector/multi-body structures: black holes, quasars, white holes, supernovae, kilonovae,
     ringworlds, binary stars, shattered planets, twin black holes, chronospheres, contained singularities,
     gamma ray bursts, the big bang, comets, and asteroids.
   Every body keeps the signature Planet Lab charcoal outline and clean studio aesthetic. */
(function (root) {
  'use strict';
  var PL = root.PL, INK = PL.INK, TAU = PL.TAU;
  var SPHERE = {
    rocky_planet: 1, ocean_planet: 1, desert_world: 1, jungle_world: 1, toxic_world: 1,
    ice_world: 1, cryo_moon: 1, eyeball_planet: 1, aurora_world: 1, lava_world: 1,
    obsidian_world: 1, radioactive_world: 1, rogue_planet: 1, gas_giant: 1, ice_giant: 1,
    hot_jupiter: 1, brown_dwarf: 1, diamond_planet: 1, gold_world: 1, star: 1,
    red_giant: 1, blue_hypergiant: 1, white_dwarf: 1, neutron_star: 1, pulsar: 1,
    magnetar: 1, strange_star: 1, antistar: 1, dyson_sphere: 1, living_earth: 1,
    crystal_citadel: 1, biosphere_ark: 1, storm_titan: 1, primordial_eden: 1, bose_nova: 1
  };
  var STARLIKE = {
    star: 1, red_giant: 1, blue_hypergiant: 1, white_dwarf: 1, neutron_star: 1,
    pulsar: 1, magnetar: 1, strange_star: 1, antistar: 1, dyson_sphere: 1, bose_nova: 1
  };
  var ORB = {
    nebula: 1, galaxy: 1, wormhole: 1, cosmic_egg: 1, planetary_nebula: 1,
    phantom_nebula: 1, void_leviathan: 1, galactic_web: 1, multiverse_bubble: 1
  };

  function rgb(h) { return PL.hexToRgb(h); }
  function pack(c) { return ((255 << 24) | ((c[2] & 255) << 16) | ((c[1] & 255) << 8) | (c[0] & 255)) >>> 0; }

  // ---------- sphere lookup tables, one per pixel diameter ----------
  var LUTS = {};
  var Lx = -0.52, Ly = -0.56, Lz = 0.65, Ln = Math.hypot(Lx, Ly, Lz); Lx /= Ln; Ly /= Ln; Lz /= Ln;
  function lut(d) {
    if (LUTS[d]) return LUTS[d];
    var idx = [], lon = [], vv = [], lt = [], ll = [], x, y, nx, ny, rr, nz, dot;
    for (y = 0; y < d; y++) for (x = 0; x < d; x++) {
      nx = (x + 0.5) / d * 2 - 1; ny = (y + 0.5) / d * 2 - 1; rr = nx * nx + ny * ny;
      if (rr > 1) continue;
      nz = Math.sqrt(1 - rr);
      idx.push(y * d + x);
      lon.push(Math.atan2(nx, nz) / TAU);
      vv.push(PL.clamp(Math.asin(ny) / Math.PI + 0.5, 0, 0.99999));
      dot = nx * Lx + ny * Ly + nz * Lz;
      lt.push(Math.round(PL.smooth(-0.18, 0.3, dot) * 4));
      ll.push(Math.round(PL.smooth(0.0, 0.55, nz) * 4));
    }
    var keys = Object.keys(LUTS); if (keys.length > 24) delete LUTS[keys[0]];
    return (LUTS[d] = { idx: Int32Array.from(idx), lon: Float32Array.from(lon), v: Float32Array.from(vv), lt: Uint8Array.from(lt), ll: Uint8Array.from(ll) });
  }

  // ---------- texture painters: return (x,y,z,u,v) -> [r,g,b] ----------
  function sphPts(r, n) { var a = []; for (var i = 0; i < n; i++) { var z = r() * 2 - 1, t = r() * TAU, s = Math.sqrt(1 - z * z); a.push([s * Math.cos(t), s * Math.sin(t), z]); } return a; }
  function voronoi(pts, x, y, z) {
    var b1 = -2, b2 = -2, bi = 0;
    for (var i = 0; i < pts.length; i++) { var p = pts[i], d = p[0] * x + p[1] * y + p[2] * z; if (d > b1) { b2 = b1; b1 = d; bi = i; } else if (d > b2) b2 = d; }
    return [bi, b1 - b2, b1];
  }

  function painter(spec) {
    var r = PL.rng(spec.seed), N = PL.makeNoise(spec.seed), N2 = PL.makeNoise(spec.seed + 77);
    var P = spec.pal.map(rgb), sw = spec.swirl || 0;
    var c0 = P[0], c1 = P[1] || P[0], c2 = P[2] || c1, c3 = P[3] || c2, c4 = P[4] || c3;
    switch (spec.type) {
      case 'rocky_planet': {
        var cr = [], i;
        for (i = 0; i < 18; i++) { var p = sphPts(r, 1)[0], rad = 0.06 + r() * r() * 0.2; cr.push([p[0], p[1], p[2], Math.cos(rad), Math.cos(rad * 1.22)]); }
        var hasCap = spec.pal.length >= 5;
        return function (x, y, z) {
          if (hasCap && Math.abs(z) > 0.86 + 0.06 * (N.n3(x * 5, y * 5, z * 5) - 0.5)) return c4;
          for (var k = 0; k < cr.length; k++) { var q = cr[k], d = q[0] * x + q[1] * y + q[2] * z; if (d > q[3]) return c2; if (d > q[4]) return c3; }
          return N.fbm(x * 2.2 + 5, y * 2.2, z * 2.2, 4) > 0.54 ? c1 : c0;
        };
      }
      case 'desert_world':
        return function (x, y, z, u, v) {
          var dune = Math.sin(z * 18 + N.fbm(x * 3, y * 3, z * 3, 3) * 6);
          var canyon = Math.abs(N2.fbm(x * 2.2, y * 2.2, z * 2.2, 4) - 0.5);
          if (canyon < 0.018) return c4;
          if (canyon < 0.036) return c2;
          return dune > 0.45 ? c3 : dune < -0.35 ? c1 : c0;
        };
      case 'jungle_world':
        return function (x, y, z) {
          var cl = N2.fbm(x * 2.5 + 7, y * 2.5, z * 4.0, 4);
          if (cl > 0.65) return c4;
          var river = Math.abs(N.fbm(x * 2.4, y * 2.4, z * 2.4, 4) - 0.5);
          if (river < 0.032) return c3;
          var canopy = N2.fbm(x * 3.8, y * 3.8, z * 3.8, 4);
          return canopy > 0.56 ? c1 : canopy < 0.42 ? c2 : c0;
        };
      case 'toxic_world':
        return function (x, y, z) {
          var n = N.fbm(x * 2.3, y * 2.3, z * 2.3, 4);
          if (n > 0.64) return c2;
          if (n > 0.54) return c1;
          var smog = N2.fbm(x * 3.2, y * 3.2, z * 5.2, 3);
          if (smog > 0.66) return c4;
          return n < 0.4 ? c3 : c0;
        };
      case 'ocean_planet': case 'living_earth': case 'biosphere_ark': case 'primordial_eden':
        return function (x, y, z) {
          if (Math.abs(z) > 0.89 + 0.05 * (N.n3(x * 6, y * 6, z * 6) - 0.5)) return c4;
          var cl = N2.fbm(x * 2.4 + 9, y * 2.4, z * 4.2, 4);
          if (cl > (spec.type === 'ocean_planet' ? 0.6 : 0.63)) return c4;
          var n = N.fbm(x * 1.7 + 3, y * 1.7, z * 1.7, 5);
          if (n > 0.62) return c3;
          if (n > 0.53) return c2;
          if (n > 0.49) return c1;
          return c0;
        };
      case 'eyeball_planet':
        return function (x, y, z) {
          // Warm ocean pupil facing +x; frozen white glacier on the rest!
          var ang = x;
          var jitter = (N.fbm(x * 3, y * 3, z * 3, 3) - 0.5) * 0.16;
          var d = ang + jitter;
          if (d > 0.62) return c4; // deep warm core sea
          if (d > 0.36) return c2; // turquoise ring ocean
          if (d > 0.22) return c3; // lush twilight shoreline!
          if (d > 0.1) return c1; // slush rim
          return N2.fbm(x * 4, y * 4, z * 4, 3) > 0.58 ? c1 : c0;
        };
      case 'aurora_world':
        return function (x, y, z) {
          if (Math.abs(z) > 0.78 + 0.05 * (N.n3(x * 5, y * 5, z * 5) - 0.5)) return c2;
          var n = N.fbm(x * 2.1, y * 2.1, z * 2.1, 4);
          return n > 0.54 ? c1 : c0;
        };
      case 'ice_world': case 'cryo_moon':
        return function (x, y, z) {
          var n = N.fbm(x * 2.6, y * 2.6, z * 2.6, 4), m = N2.fbm(x * 4, y * 4, z * 4, 3);
          if (Math.abs(n - 0.5) < (spec.type === 'cryo_moon' ? 0.015 : 0.011) || Math.abs(m - 0.5) < 0.009) return c2;
          if (Math.abs(z) > 0.9) return c3;
          return n > 0.56 ? c1 : c0;
        };
      case 'lava_world':
        return function (x, y, z) {
          var n = N.fbm(x * 2.2, y * 2.2, z * 2.2, 5), ridge = 1 - Math.abs(2 * n - 1);
          if (ridge > 0.93) return c3;
          if (ridge > 0.86) return c2;
          var lake = N2.fbm(x * 1.6, y * 1.6, z * 1.6, 3);
          if (lake > 0.69) return c3; if (lake > 0.65) return c2;
          return N2.n3(x * 6, y * 6, z * 6) > 0.6 ? c1 : c0;
        };
      case 'obsidian_world': {
        var opts = sphPts(r, 26);
        return function (x, y, z) {
          var q = voronoi(opts, x, y, z);
          if (q[1] < 0.011) return c3;
          if (q[1] < 0.022) return c1;
          return q[0] % 3 === 0 ? c2 : c0;
        };
      }
      case 'radioactive_world':
        return function (x, y, z) {
          var n = N.fbm(x * 2.5, y * 2.5, z * 2.5, 4), ridge = 1 - Math.abs(2 * n - 1);
          if (ridge > 0.94) return c3;
          if (ridge > 0.88) return c2;
          if (N2.fbm(x * 3.5, y * 3.5, z * 3.5, 3) > 0.68) return c4;
          return N2.n3(x * 6, y * 6, z * 6) > 0.56 ? c1 : c0;
        };
      case 'rogue_planet':
        return function (x, y, z) {
          var n = N.fbm(x * 2.3, y * 2.3, z * 2.3, 4), ridge = 1 - Math.abs(2 * n - 1);
          if (ridge > 0.93) return c3;
          if (Math.abs(z) > 0.84) return c2;
          return n > 0.55 ? c1 : c0;
        };
      case 'gas_giant': case 'ice_giant': case 'hot_jupiter': case 'brown_dwarf': case 'storm_titan': {
        var usePal = spec.type === 'hot_jupiter' || spec.type === 'brown_dwarf' || spec.type === 'storm_titan';
        var B = (usePal || !spec.bands || !spec.bands.length ? spec.pal : spec.bands).map(rgb), stripes = [], j;
        var ice = spec.type === 'ice_giant';
        for (j = 0; j < B.length; j++) {
          stripes.push(B[j]);
          stripes.push(PL.mix(B[j], j % 2 ? [255, 255, 255] : [31, 35, 41], ice ? 0.06 : 0.14));
        }
        if (stripes.length < 6) stripes = stripes.concat(stripes.map(function (s) { return PL.mix(s, [255, 255, 255], 0.18); }));
        var S = stripes.length, ph = r() * TAU, k1 = 2 + ((r() * 3) | 0);
        var amp = (spec.type === 'storm_titan' ? 0.035 : ice ? 0.012 : 0.024) * (0.6 + Math.min(sw, 1.6));
        var stCount = spec.type === 'storm_titan' ? 3 : (r() < (ice ? 0.4 : 0.85) ? 1 : 0);
        var storms = [];
        for (j = 0; j < stCount; j++) {
          storms.push({ su: (r() + j * 0.33) % 1, sv: 0.36 + j * 0.16 + r() * 0.12, sa: 0.075 + r() * 0.03, sb: 0.032 + r() * 0.014 });
        }
        var storm = rgb(spec.pal[3] || '#e2725b'), stormRing = PL.mix(storm, [255, 255, 255], 0.42);
        return function (x, y, z, u, v) {
          var vv = v + amp * Math.sin(u * TAU * k1 + v * 22 + ph) + 0.032 * (N.fbm(x * 3, y * 3, z * 10, 3) - 0.5);
          for (var si = 0; si < storms.length; si++) {
            var q = storms[si], du = u - q.su; du -= Math.round(du);
            var e = (du / q.sa) * (du / q.sa) + ((v - q.sv) / q.sb) * ((v - q.sv) / q.sb);
            if (e < 0.45) return storm; if (e < 1) return stormRing;
          }
          var idx = Math.floor((1 - PL.clamp(vv, 0, 0.9999)) * S);
          return stripes[PL.clamp(idx, 0, S - 1)];
        };
      }
      case 'diamond_planet': case 'crystal_citadel': {
        var pts = sphPts(r, spec.type === 'crystal_citadel' ? 24 : 30), white = [255, 255, 255];
        return function (x, y, z) { var q = voronoi(pts, x, y, z); if (q[1] < 0.015) return white; return P[q[0] % P.length]; };
      }
      case 'gold_world':
        return function (x, y, z) {
          var n = N.fbm(x * 2, y * 2, z * 2, 4), s = Math.sin(z * 7 + n * 9);
          if (N2.n3(x * 40, y * 40, z * 40) > 0.93) return c3;
          return s > 0.62 ? c1 : s < -0.72 ? c2 : c0;
        };
      case 'star': case 'red_giant': case 'blue_hypergiant': case 'antistar': case 'white_dwarf': case 'dyson_sphere': {
        var cnt = spec.type === 'white_dwarf' ? 30 : spec.type === 'red_giant' ? 65 : 110;
        var g = sphPts(r, cnt), spots = sphPts(r, (spec.type === 'star' || spec.type === 'red_giant') ? 4 : 0);
        var spotC = PL.mix(c2, [31, 35, 41], 0.35);
        return function (x, y, z) {
          for (var k = 0; k < spots.length; k++) { var s = spots[k]; if (s[0] * x + s[1] * y + s[2] * z > 0.992) return spotC; }
          var q = voronoi(g, x, y, z);
          if (q[1] < 0.007) return c2;
          return q[0] % 3 === 0 ? c1 : c0;
        };
      }
      case 'neutron_star': case 'pulsar': case 'magnetar':
        return function (x, y, z) {
          if (Math.abs(z) > 0.82) return c3;
          var n = N.fbm(x * 3, y * 3, z * 3, 3);
          return Math.abs(Math.sin(z * 14 + n * 4)) > 0.88 ? c1 : c0;
        };
      case 'strange_star':
        return function (x, y, z) { var n = N.fbm(x * 2.4, y * 2.4, z * 2.4, 4); return P[Math.floor(n * 9) % P.length]; };
      case 'bose_nova':
        return function (x, y, z, u, v) {
          var w = Math.sin(v * Math.PI * 10 + N.fbm(x * 2.5, y * 2.5, z * 2.5, 3) * 3.5);
          if (Math.abs(w) > 0.85) return c3;
          return w > 0.2 ? c0 : w < -0.35 ? c2 : c1;
        };
    }
    return function () { return c0; };
  }

  var now = (typeof performance !== 'undefined') ? function () { return performance.now(); } : function () { return Date.now(); };

  function TexBuilder(spec, tw) { this.spec = spec; this.tw = tw; this.th = tw >> 1; this.f = painter(spec); this.base = new Array(tw * this.th); this.row = 0; }
  TexBuilder.prototype.step = function (deadline) {
    var tw = this.tw, th = this.th, f = this.f, base = this.base, u, v, x, y, z, th2, ph;
    while (this.row < th) {
      var row = this.row++;
      v = (row + 0.5) / th; th2 = v * Math.PI;
      var s = Math.sin(th2), cz = Math.cos(th2);
      for (var col = 0; col < tw; col++) {
        u = (col + 0.5) / tw; ph = u * TAU;
        x = s * Math.cos(ph); y = s * Math.sin(ph); z = cz;
        base[row * tw + col] = f(x, y, z, u, v);
      }
      if ((row & 3) === 3 && now() > deadline) return null;
    }
    return bake(this.spec, base, tw, th);
  };
  function buildTexture(spec, tw) { return new TexBuilder(spec, tw).step(Infinity); }
  function bake(spec, base, tw, th) {
    var i;
    var starlike = STARLIKE[spec.type], tint = starlike ? rgb(spec.pal[2] || spec.pal[0]) : [28, 34, 58];
    var amt = starlike ? 0.2 : 0.3, lv = [];
    for (var k = 0; k < 5; k++) {
      var a = new Uint32Array(tw * th), m = (4 - k) / 4 * amt, cache = new Map();
      for (i = 0; i < base.length; i++) {
        var c = base[i], key = (c[0] << 16) | (c[1] << 8) | c[2], pv = cache.get(key);
        if (pv === undefined) { pv = pack(PL.mix(c, tint, m).map(Math.round)); cache.set(key, pv); }
        a[i] = pv;
      }
      lv.push(a);
    }
    return { w: tw, h: th, lv: lv };
  }

  // ---------- Body ----------
  function Body(spec, opts) {
    opts = opts || {};
    this.spec = spec;
    this.tw = opts.hi ? 512 : 256;
    this.tex = null;
    this.canvas = (typeof document !== 'undefined') ? document.createElement('canvas') : null;
    if (this.canvas) { this.canvas.width = 1; this.canvas.height = 1; }
    this.img = null;
    this.limb = !!STARLIKE[spec.type];
    var r = PL.rng(spec.seed + 5);
    this.blobs = []; this.dots = []; this.lumps = []; this.craters = [];
    for (var i = 0; i < 8; i++) this.blobs.push({ a: r() * TAU, d: r() * 0.5, s: 0.25 + r() * 0.3, c: spec.pal[1 + (i % Math.max(1, spec.pal.length - 1))], w: r() * TAU, k: 3 + ((r() * 3) | 0) });
    for (i = 0; i < 28; i++) this.dots.push({ x: r() * 2 - 1, y: r() * 2 - 1, s: 0.5 + r(), p: r() * TAU });
    for (i = 0; i < 24; i++) this.lumps.push(0.8 + r() * 0.3);
    for (i = 0; i < 5; i++) this.craters.push({ a: r() * TAU, d: r() * 0.55, s: 0.1 + r() * 0.14 });
  }
  Body.prototype.ready = function () { return !SPHERE[this.spec.type] || !!this.tex; };
  Body.prototype.ensure = function () { if (SPHERE[this.spec.type] && !this.tex) { this.tex = this.builder ? this.builder.step(Infinity) : buildTexture(this.spec, this.tw); this.builder = null; } return this; };
  Body.prototype.work = function (deadline) {
    if (this.ready()) return true;
    if (!this.builder) this.builder = new TexBuilder(this.spec, this.tw);
    var t = this.builder.step(deadline);
    if (t) { this.tex = t; this.builder = null; return true; }
    return false;
  };
  Body.prototype.sphere = function (d, rot) {
    this.ensure();
    if (d > 64) d = d - (d % 4);
    var L = lut(d), c = this.canvas;
    if (c.width !== d || c.height !== d) { c.width = d; c.height = d; this.img = null; }
    var cx = c.getContext('2d');
    if (!this.img || this.img.width !== d || this.img.height !== d) this.img = cx.createImageData(d, d);
    var out = new Uint32Array(this.img.data.buffer); out.fill(0);
    var T = this.tex, tw = T.w, th = T.h, lv = T.lv, sh = this.limb ? L.ll : L.lt, idx = L.idx, lon = L.lon, vv = L.v;
    var ro = rot - Math.floor(rot);
    for (var i = 0, n = idx.length; i < n; i++) {
      var u = lon[i] + ro; u -= Math.floor(u);
      var ui = (u * tw) | 0; if (ui < 0 || ui >= tw) ui = 0;
      var vi = (vv[i] * th) | 0; if (vi >= th) vi = th - 1; else if (vi < 0) vi = 0;
      out[idx[i]] = lv[sh[i]][vi * tw + ui];
    }
    cx.putImageData(this.img, 0, 0);
    return c;
  };

  // Bounding radius multiplier beyond r for every single type.
  function extent(spec) {
    var e = 1.08;
    if (spec.rings) e = Math.max(e, spec.rings.outer + 0.06);
    if (STARLIKE[spec.type]) e = Math.max(e, spec.type === 'pulsar' ? 2.6 : spec.type === 'magnetar' ? 2.15 : spec.type === 'blue_hypergiant' ? 2.0 : 1.72);
    switch (spec.type) {
      case 'black_hole': e = 2.25; break;
      case 'quasar': e = 2.55; break;
      case 'white_hole': e = 2.3; break;
      case 'dyson_sphere': e = 1.85; break;
      case 'living_earth': case 'biosphere_ark': case 'primordial_eden': e = Math.max(e, 1.95); break;
      case 'supernova': case 'kilonova': e = 1.75; break;
      case 'comet': e = 2.9; break;
      case 'hot_jupiter': e = Math.max(e, 2.0); break;
      case 'cryo_moon': case 'aurora_world': case 'crystal_citadel': case 'bose_nova': e = Math.max(e, 1.55); break;
      case 'ringworld': e = 2.05; break;
      case 'binary_stars': e = 2.0; break;
      case 'shattered_planet': e = 1.85; break;
      case 'ouroboros_singularity': e = 2.25; break;
      case 'time_crystal_star': e = 1.95; break;
      case 'antimatter_heart': e = 1.85; break;
      case 'hypernova_crown': e = 2.65; break;
      case 'omega_architect': e = 2.1; break;
      default: if (PL.V6_EXTENT && PL.V6_EXTENT[spec.type]) e = PL.V6_EXTENT[spec.type]; break;
    }
    return e;
  }

  function outline(ctx, r, lw) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(); }
  function highlight(ctx, r, a) {
    ctx.save(); ctx.globalAlpha *= (a == null ? 0.9 : a); ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-r * 0.42, -r * 0.44, r * 0.17, r * 0.09, -0.75, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-r * 0.62, -r * 0.18, r * 0.045, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function halo(ctx, r, col, k, a) {
    var g = ctx.createRadialGradient(0, 0, r * 0.85, 0, 0, r * k);
    g.addColorStop(0, PL.rgba(col, a)); g.addColorStop(0.45, PL.rgba(col, a * 0.35)); g.addColorStop(1, PL.rgba(col, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.fill();
  }
  function star4(ctx, x, y, sz) {
    ctx.beginPath();
    ctx.moveTo(x, y - sz); ctx.quadraticCurveTo(x, y, x + sz, y);
    ctx.quadraticCurveTo(x, y, x, y + sz); ctx.quadraticCurveTo(x, y, x - sz, y);
    ctx.quadraticCurveTo(x, y, x, y - sz); ctx.closePath();
  }

  // Seamless full-360 planetary ring split cleanly into back and front halves.
  function ringHalf(ctx, r, rings, scale, front, lw, spin) {
    var ro = r * rings.outer * scale, ri = r * PL.lerp(0.98, rings.inner, scale), k = 0.3;
    if (ro <= r * 1.01) return;
    ctx.save();
    ctx.beginPath();
    if (front) ctx.rect(-ro * 1.25, 0, ro * 2.5, ro * 1.25);
    else ctx.rect(-ro * 1.25, -ro * 1.25, ro * 2.5, ro * 1.25 + 1.5);
    ctx.clip();
    var cols = rings.cols, n = cols.length, w = (ro - ri) / n;
    for (var i = 0; i < n; i++) {
      var a = ro - w * i, b = ro - w * (i + 1);
      ctx.beginPath(); ctx.ellipse(0, 0, a, a * k, 0, 0, TAU);
      ctx.moveTo(b, 0); ctx.ellipse(0, 0, b, b * k, 0, 0, TAU, true);
      ctx.fillStyle = cols[i]; ctx.fill('evenodd');
    }
    ctx.strokeStyle = PL.rgba('#ffffff', 0.55); ctx.lineWidth = Math.max(1, lw * 0.35);
    var gr = PL.lerp(ri, ro, 0.62);
    ctx.beginPath(); ctx.ellipse(0, 0, gr, gr * k, 0, spin, spin + 1.2); ctx.stroke();
    ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * k, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * k, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  function dysonRing(ctx, r, scale, front, lw, t, ang, rx, ry, col, nodeCol) {
    var ro = r * rx * scale, ri = ro - r * 0.14 * scale;
    if (ro <= r * 1.02) return;
    ctx.save(); ctx.rotate(ang);
    ctx.beginPath();
    if (front) ctx.rect(-ro * 1.3, 0, ro * 2.6, ro * 1.3);
    else ctx.rect(-ro * 1.3, -ro * 1.3, ro * 2.6, ro * 1.3 + 1.5);
    ctx.clip();
    ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * ry, 0, 0, TAU);
    ctx.moveTo(ri, 0); ctx.ellipse(0, 0, ri, ri * ry, 0, 0, TAU, true);
    ctx.fillStyle = col; ctx.fill('evenodd');
    var rm = (ro + ri) * 0.5, segs = 10;
    for (var i = 0; i < segs; i++) {
      var a0 = (i / segs) * TAU + t, a1 = a0 + 0.16;
      ctx.beginPath(); ctx.ellipse(0, 0, rm, rm * ry, 0, a0, a1);
      ctx.strokeStyle = nodeCol; ctx.lineWidth = Math.max(2, (ro - ri) * 0.45); ctx.lineCap = 'round'; ctx.stroke();
    }
    ctx.lineWidth = lw * 0.72; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * ry, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * ry, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  function lumpPath(ctx, r, lumps, rot) {
    var n = lumps.length, pts = [];
    for (var i = 0; i < n; i++) { var a = i / n * TAU + rot, rr = r * lumps[i]; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    ctx.beginPath();
    var m0 = [(pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2];
    ctx.moveTo(m0[0], m0[1]);
    for (i = 0; i < n; i++) { var p = pts[i], q = pts[(i + 1) % n]; ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
    ctx.closePath();
  }

  function drawOrbContents(ctx, body, r, t, rot) {
    var s = body.spec, P = s.pal, i;
    if (s.type === 'nebula') {
      for (i = 0; i < body.blobs.length; i++) {
        var b = body.blobs[i], a = b.a + t * 0.05 * (i % 2 ? 1 : -1), d = b.d * r, x = Math.cos(a) * d, y = Math.sin(a) * d * 0.8, rr = b.s * r * (1 + 0.06 * Math.sin(t * 0.8 + b.w));
        ctx.beginPath();
        for (var k = 0; k <= 24; k++) { var th = k / 24 * TAU, w = rr * (1 + 0.18 * Math.sin(th * b.k + b.w + t * 0.4)); ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(th) * w, y + Math.sin(th) * w); }
        ctx.closePath(); ctx.fillStyle = PL.rgba(b.c, 0.72); ctx.fill();
      }
    } else if (s.type === 'planetary_nebula') {
      var shells = [[0.84, P[1], 0.55], [0.64, P[2], 0.65], [0.42, P[3], 0.55]];
      for (i = 0; i < shells.length; i++) {
        var sh = shells[i], rad = r * sh[0] * (1 + 0.04 * Math.sin(t * 1.4 + i * 2));
        ctx.beginPath();
        for (var j = 0; j <= 32; j++) {
          var th2 = j / 32 * TAU, wr = rad * (1 + 0.08 * Math.sin(th2 * (4 + i) + t * (i % 2 ? 0.6 : -0.5)));
          ctx[j ? 'lineTo' : 'moveTo'](Math.cos(th2) * wr, Math.sin(th2) * wr * 0.88);
        }
        ctx.closePath();
        ctx.strokeStyle = PL.rgba(sh[1], sh[2] + 0.25); ctx.lineWidth = r * 0.09; ctx.stroke();
        ctx.fillStyle = PL.rgba(sh[1], 0.18); ctx.fill();
      }
      ctx.fillStyle = P[4] || '#fff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.12, 0, TAU); ctx.fill();
    } else if (s.type === 'phantom_nebula') {
      // Towering Pillars of Creation dust columns with golden ionized rims!
      var bg = ctx.createRadialGradient(0, -r * 0.25, r * 0.05, 0, 0, r);
      bg.addColorStop(0, PL.rgba(P[2], 0.5)); bg.addColorStop(0.55, PL.rgba(P[3], 0.35)); bg.addColorStop(1, PL.rgba(P[0], 0));
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
      var cols = [[-0.44, 0.72, 0.26, P[1]], [0.02, 0.92, 0.3, P[1]], [0.46, 0.58, 0.24, P[3]]];
      for (i = 0; i < cols.length; i++) {
        var cx = cols[i][0] * r, h = cols[i][1] * r, w2 = cols[i][2] * r, sway = Math.sin(t * 0.7 + i * 1.8) * r * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx - w2 * 0.85, r * 1.05);
        ctx.quadraticCurveTo(cx - w2 + sway, r - h * 0.5, cx - w2 * 0.55 + sway, r - h);
        ctx.quadraticCurveTo(cx + sway, r - h - w2 * 0.65, cx + w2 * 0.55 + sway, r - h + w2 * 0.15);
        ctx.quadraticCurveTo(cx + w2 + sway * 0.5, r - h * 0.45, cx + w2 * 0.9, r * 1.05);
        ctx.closePath();
        ctx.fillStyle = PL.rgba(cols[i][3], 0.82); ctx.fill();
        ctx.lineWidth = Math.max(1.5, r * 0.035); ctx.strokeStyle = PL.rgba(P[4], 0.9); ctx.stroke();
      }
      // Newborn starlets glowing near the tips
      var tips = [[-0.42, 0.2], [0.04, -0.02], [0.44, 0.34]];
      for (i = 0; i < tips.length; i++) {
        var tw3 = 0.7 + 0.3 * Math.sin(t * 3 + i * 2);
        ctx.fillStyle = '#fff8d6'; star4(ctx, tips[i][0] * r, tips[i][1] * r, r * 0.11 * tw3); ctx.fill();
      }
    } else if (s.type === 'galaxy') {
      ctx.save(); ctx.scale(1, 0.62);
      var core = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.45);
      core.addColorStop(0, PL.rgba(P[0], 1)); core.addColorStop(0.3, PL.rgba(P[0], 0.55)); core.addColorStop(1, PL.rgba(P[0], 0));
      ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, TAU); ctx.fill();
      for (var arm = 0; arm < 2; arm++) for (i = 0; i < 90; i++) {
        var f = i / 90, ang = f * 3.4 * Math.PI + arm * Math.PI + rot * TAU * 0.6, rad2 = r * (0.1 + f * 0.85);
        var jx = Math.sin(i * 12.9898 + arm) * r * 0.035, jy = Math.cos(i * 78.233 + arm) * r * 0.035;
        ctx.fillStyle = f < 0.15 ? P[0] : (i % 3 ? P[1] : P[2]);
        ctx.beginPath(); ctx.arc(Math.cos(ang) * rad2 + jx, Math.sin(ang) * rad2 + jy, r * (0.05 - f * 0.032), 0, TAU); ctx.fill();
      }
      ctx.restore();
    } else if (s.type === 'wormhole') {
      for (i = 0; i < 9; i++) {
        var ph = ((i / 9) + t * 0.12) % 1, rr2 = r * (1.05 - ph * 0.95), oy = -ph * r * 0.18;
        ctx.beginPath(); ctx.ellipse(0, oy, rr2, rr2 * 0.92, 0, 0, TAU);
        ctx.lineWidth = Math.max(1.5, r * 0.07 * (1 - ph * 0.7)); ctx.strokeStyle = P[1 + (i % 3)]; ctx.globalAlpha = 0.35 + ph * 0.65; ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -r * 0.18, r * 0.07, 0, TAU); ctx.fill();
    } else if (s.type === 'cosmic_egg') {
      var cg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.85);
      cg.addColorStop(0, PL.rgba(P[1], 0.95)); cg.addColorStop(0.28, PL.rgba(P[2], 0.45)); cg.addColorStop(0.65, PL.rgba(P[3], 0.2)); cg.addColorStop(1, PL.rgba(P[0], 0));
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,241,184,0.42)'; ctx.lineWidth = Math.max(1, r * 0.014);
      ctx.beginPath();
      for (i = 0; i < 7; i++) { var d1 = body.dots[i], d2 = body.dots[(i + 1) % 7]; ctx.moveTo(d1.x * r * 0.78, d1.y * r * 0.78); ctx.lineTo(d2.x * r * 0.78, d2.y * r * 0.78); }
      ctx.stroke();
      ctx.save(); ctx.scale(1, 0.58);
      for (var arm2 = 0; arm2 < 2; arm2++) for (i = 0; i < 42; i++) {
        var f2 = i / 42, ang2 = f2 * 3.1 * Math.PI + arm2 * Math.PI + rot * TAU * 0.8, rad3 = r * (0.08 + f2 * 0.68);
        ctx.fillStyle = f2 < 0.2 ? P[1] : (i % 3 === 0 ? P[4] : (i % 2 ? P[2] : P[3]));
        ctx.beginPath(); ctx.arc(Math.cos(ang2) * rad3, Math.sin(ang2) * rad3, r * (0.042 - f2 * 0.025), 0, TAU); ctx.fill();
      }
      ctx.restore();
      var mw = [[0.46, 0.9, P[3], 0.085], [0.64, -0.65, P[4], 0.07], [0.34, 1.35, P[5], 0.06]];
      for (i = 0; i < mw.length; i++) {
        var ma = t * mw[i][1] + i * 2.1, mx = Math.cos(ma) * r * mw[i][0], my = Math.sin(ma) * r * mw[i][0] * 0.62;
        ctx.fillStyle = mw[i][2]; ctx.beginPath(); ctx.arc(mx, my, r * mw[i][3], 0, TAU); ctx.fill();
        ctx.lineWidth = Math.max(1, r * 0.018); ctx.strokeStyle = INK; ctx.stroke();
      }
    } else if (s.type === 'void_leviathan') {
      // Mythic Eye of the Abyss: swirling cosmic nebula iris + pulsing slit gravitational pupil!
      var lookX = Math.sin(t * 0.65) * r * 0.09, lookY = Math.cos(t * 0.45) * r * 0.05;
      var iris = ctx.createRadialGradient(lookX, lookY, r * 0.14, 0, 0, r * 0.88);
      iris.addColorStop(0, P[3]); iris.addColorStop(0.28, P[2]); iris.addColorStop(0.62, P[1]); iris.addColorStop(1, P[0]);
      ctx.fillStyle = iris; ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0, TAU); ctx.fill();
      // radial nebula iris fibers
      ctx.save(); ctx.translate(lookX, lookY); ctx.rotate(t * 0.18);
      for (i = 0; i < 24; i++) {
        var ia = i / 24 * TAU, il = r * (0.55 + 0.25 * Math.sin(i * 3 + t * 2));
        ctx.strokeStyle = i % 2 ? PL.rgba(P[3], 0.45) : PL.rgba(P[4], 0.4);
        ctx.lineWidth = Math.max(1.2, r * 0.028);
        ctx.beginPath(); ctx.moveTo(Math.cos(ia) * r * 0.22, Math.sin(ia) * r * 0.22); ctx.lineTo(Math.cos(ia) * il, Math.sin(ia) * il); ctx.stroke();
      }
      // vertical abyssal slit pupil
      var pw = r * (0.15 + 0.04 * Math.sin(t * 1.9));
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.56);
      ctx.quadraticCurveTo(pw * 1.9, 0, 0, r * 0.56);
      ctx.quadraticCurveTo(-pw * 1.9, 0, 0, -r * 0.56);
      ctx.closePath();
      ctx.fillStyle = '#090712'; ctx.fill();
      ctx.lineWidth = Math.max(1.5, r * 0.032); ctx.strokeStyle = P[3]; ctx.stroke();
      // catchlight glint in the eye
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.22, r * 0.075, 0, TAU); ctx.fill();
      ctx.restore();
    } else if (s.type === 'galactic_web') {
      // Mythic Cosmic Web: glowing supercluster neural filament network!
      var nodes = [];
      for (i = 0; i < 14; i++) {
        var dd3 = body.dots[i], ang3 = t * 0.14 * (i % 2 ? 1 : -1);
        var nx2 = dd3.x * 0.78, ny2 = dd3.y * 0.78;
        nodes.push([ (nx2 * Math.cos(ang3) - ny2 * Math.sin(ang3)) * r, (nx2 * Math.sin(ang3) + ny2 * Math.cos(ang3)) * r, P[1 + (i % 4)] ]);
      }
      // Connect nearby superclusters with luminous golden-violet filaments
      for (i = 0; i < nodes.length; i++) {
        for (var j2 = i + 1; j2 < nodes.length; j2++) {
          var dist = Math.hypot(nodes[i][0] - nodes[j2][0], nodes[i][1] - nodes[j2][1]);
          if (dist < r * 0.85) {
            var al = 1 - dist / (r * 0.85);
            ctx.strokeStyle = PL.rgba(i % 2 ? P[1] : P[2], 0.25 + al * 0.65);
            ctx.lineWidth = Math.max(1.2, r * 0.035 * al);
            ctx.beginPath(); ctx.moveTo(nodes[i][0], nodes[i][1]);
            ctx.quadraticCurveTo((nodes[i][0] + nodes[j2][0]) * 0.48, (nodes[i][1] + nodes[j2][1]) * 0.48, nodes[j2][0], nodes[j2][1]);
            ctx.stroke();
          }
        }
      }
      for (i = 0; i < nodes.length; i++) {
        var ng = ctx.createRadialGradient(nodes[i][0], nodes[i][1], 0, nodes[i][0], nodes[i][1], r * 0.15);
        ng.addColorStop(0, '#ffffff'); ng.addColorStop(0.35, PL.rgba(nodes[i][2], 0.9)); ng.addColorStop(1, PL.rgba(nodes[i][2], 0));
        ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(nodes[i][0], nodes[i][1], r * 0.15, 0, TAU); ctx.fill();
      }
    } else if (s.type === 'multiverse_bubble') {
      // Mythic Multiverse Foam: 7 iridescent soap-bubble universes bumping gently inside!
      var bubs = [
        [0, 0, 0.34, P[1]], [-0.46, -0.32, 0.25, P[2]], [0.46, -0.28, 0.24, P[3]],
        [-0.44, 0.34, 0.26, P[4]], [0.44, 0.34, 0.25, P[5]], [0.02, -0.58, 0.21, P[2]], [-0.04, 0.58, 0.22, P[1]]
      ];
      for (i = 0; i < bubs.length; i++) {
        var bb = bubs[i];
        var bx = bb[0] * r + Math.cos(t * 1.1 + i * 1.3) * r * 0.045;
        var by = bb[1] * r + Math.sin(t * 0.9 + i * 1.7) * r * 0.045;
        var br = bb[2] * r * (1 + 0.04 * Math.sin(t * 2 + i));
        var bg2 = ctx.createRadialGradient(bx - br * 0.25, by - br * 0.25, br * 0.1, bx, by, br);
        bg2.addColorStop(0, '#ffffff'); bg2.addColorStop(0.38, PL.rgba(bb[3], 0.85)); bg2.addColorStop(1, PL.rgba(bb[3], 0.22));
        ctx.fillStyle = bg2; ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.fill();
        ctx.lineWidth = Math.max(1.2, r * 0.022); ctx.strokeStyle = PL.rgba('#ffffff', 0.85); ctx.stroke();
        // Tiny spinning cosmos core inside each bubble universe
        ctx.fillStyle = '#fff'; star4(ctx, bx, by, br * 0.36); ctx.fill();
      }
    }
    for (i = 0; i < body.dots.length; i++) {
      var dd = body.dots[i], tw = 0.5 + 0.5 * Math.sin(t * 2 * dd.s + dd.p);
      ctx.fillStyle = PL.rgba('#ffffff', 0.4 + tw * 0.6);
      ctx.beginPath(); ctx.arc(dd.x * r * 0.85, dd.y * r * 0.85, r * 0.012 * (1 + dd.s), 0, TAU); ctx.fill();
    }
  }

  // ---------- Main Draw ----------
  function draw(ctx, body, x, y, r, o) {
    o = o || {};
    var s = body.spec, t = o.t || 0, dpr = o.dpr || 1, lw = o.lw || PL.clamp(r * 0.055, 2, 6);
    var rot = o.rot != null ? o.rot : t * s.spin;
    var tilt = o.tilt != null ? o.tilt : s.tilt * Math.PI / 180;
    var ringScale = o.ringScale == null ? 1 : o.ringScale, haloK = o.halo == null ? 1 : o.halo;
    ctx.save();
    ctx.translate(x, y);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    ctx.rotate(tilt);
    ctx.scale(o.sx || 1, o.sy || 1);
    var type = s.type, P = s.pal;

    // --- BEHIND LAYERS ---
    if (STARLIKE[type] && haloK > 0) {
      var pulse = 1 + 0.04 * Math.sin(t * 2.2);
      var hk = (type === 'blue_hypergiant' || type === 'magnetar') ? 2.15 : (type === 'star' || type === 'red_giant' || type === 'antistar' || type === 'dyson_sphere' || type === 'bose_nova' ? 1.65 : 2.05);
      halo(ctx, r, P[0], hk * pulse * haloK, type === 'white_dwarf' || type === 'blue_hypergiant' ? 0.62 : 0.48);
    }
    if (type === 'lava_world' && haloK > 0) halo(ctx, r, '#ff7a3d', 1.24 * haloK, 0.3);
    if (type === 'radioactive_world' && haloK > 0) halo(ctx, r, '#8ef05a', 1.32 * haloK, 0.35);
    if (type === 'toxic_world' && haloK > 0) halo(ctx, r, '#b4e650', 1.22 * haloK, 0.25);
    if ((type === 'living_earth' || type === 'biosphere_ark' || type === 'primordial_eden') && haloK > 0) halo(ctx, r, '#7dd3fc', 1.28 * haloK, 0.36);
    if ((type === 'cosmic_egg' || type === 'void_leviathan' || type === 'galactic_web' || type === 'multiverse_bubble') && haloK > 0) halo(ctx, r, P[1] || '#a98bf0', 1.42 * haloK, 0.38);

    // Hot Jupiter evaporating fiery gas tail behind the planet!
    if (type === 'hot_jupiter' && ringScale > 0.05) {
      var htl = r * 1.95 * PL.clamp(ringScale, 0, 1), hfl = Math.sin(t * 2.4) * r * 0.16;
      var htg = ctx.createLinearGradient(0, 0, htl, 0);
      htg.addColorStop(0, PL.rgba(P[1], 0.8)); htg.addColorStop(0.55, PL.rgba(P[0], 0.45)); htg.addColorStop(1, PL.rgba(P[0], 0));
      ctx.fillStyle = htg;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.86); ctx.quadraticCurveTo(htl * 0.55, -r * 0.9 + hfl, htl, -r * 0.12 + hfl);
      ctx.quadraticCurveTo(htl * 0.55, r * 0.9 + hfl, 0, r * 0.86); ctx.closePath(); ctx.fill();
    }

    // Blue Hypergiant sharp rotating flare spikes!
    if (type === 'blue_hypergiant' && haloK > 0) {
      ctx.save(); ctx.rotate(t * 0.25);
      ctx.fillStyle = PL.rgba('#d6ecff', 0.82 * haloK);
      star4(ctx, 0, 0, r * 1.95 * (0.94 + 0.06 * Math.sin(t * 4))); ctx.fill();
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = PL.rgba('#74b8ff', 0.55 * haloK);
      star4(ctx, 0, 0, r * 1.48); ctx.fill();
      ctx.restore();
    }

    // Red Giant arched solar prominence loops!
    if (type === 'red_giant' && haloK > 0) {
      ctx.save();
      for (var pr = 0; pr < 3; pr++) {
        var pa = pr * TAU / 3 + t * 0.25;
        ctx.save(); ctx.rotate(pa);
        ctx.beginPath(); ctx.arc(r * 0.96, 0, r * (0.28 + 0.05 * Math.sin(t * 3 + pr)), -Math.PI * 0.52, Math.PI * 0.52);
        ctx.lineWidth = Math.max(3, lw * 1.1); ctx.strokeStyle = INK; ctx.stroke();
        ctx.lineWidth = Math.max(2, lw * 0.6); ctx.strokeStyle = P[1]; ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // Cryo Moon vertical frost geyser plumes!
    if (type === 'cryo_moon' && ringScale > 0.05) {
      var gAngs = [-0.55, 0.2, 1.35];
      for (var gi = 0; gi < gAngs.length; gi++) {
        var ga = gAngs[gi] + rot * 0.4, gl = r * (0.52 + 0.12 * Math.sin(t * 3.5 + gi * 2)) * PL.clamp(ringScale, 0, 1);
        ctx.save(); ctx.rotate(ga);
        var gg = ctx.createLinearGradient(0, -r * 0.92, 0, -r - gl);
        gg.addColorStop(0, 'rgba(220,248,255,0.92)'); gg.addColorStop(1, 'rgba(220,248,255,0)');
        ctx.fillStyle = gg;
        ctx.beginPath(); ctx.moveTo(-r * 0.06, -r * 0.92); ctx.lineTo(-r * 0.24, -r - gl); ctx.lineTo(r * 0.24, -r - gl); ctx.lineTo(r * 0.06, -r * 0.92); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }

    // Crystal Citadel jutting faceted amethyst spires!
    if (type === 'crystal_citadel' && ringScale > 0.05) {
      var spK = PL.clamp(ringScale, 0, 1.1);
      for (var cs = 0; cs < 7; cs++) {
        var csa = (cs / 7) * TAU + rot * 0.6;
        var sl = r * (0.36 + (cs % 3) * 0.11) * spK, sw2 = r * 0.14;
        ctx.save(); ctx.rotate(csa);
        ctx.beginPath(); ctx.moveTo(-sw2, -r * 0.88); ctx.lineTo(0, -r - sl); ctx.lineTo(sw2, -r * 0.88); ctx.closePath();
        ctx.fillStyle = cs % 2 ? P[1] : P[0]; ctx.fill();
        ctx.lineWidth = Math.max(1.8, lw * 0.65); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.restore();
      }
    }

    if (type === 'pulsar') {
      var ba = Math.sin(rot * TAU) * 0.55, len = r * 2.5 * haloK;
      for (var side = -1; side <= 1; side += 2) {
        var dx = Math.sin(ba) * side, dy = -Math.cos(ba) * side;
        var g = ctx.createLinearGradient(0, 0, dx * len, dy * len);
        g.addColorStop(0, 'rgba(190,215,255,0.85)'); g.addColorStop(1, 'rgba(190,215,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-dy * r * 0.12, dx * r * 0.12); ctx.lineTo(dx * len - dy * r * 0.42, dy * len + dx * r * 0.42); ctx.lineTo(dx * len + dy * r * 0.42, dy * len - dx * r * 0.42); ctx.lineTo(dy * r * 0.12, -dx * r * 0.12); ctx.fill();
      }
    }
    if (type === 'neutron_star' || type === 'pulsar' || type === 'magnetar') {
      var loops = type === 'magnetar' ? 3 : 2;
      ctx.strokeStyle = type === 'magnetar' ? 'rgba(110,247,255,0.75)' : 'rgba(143,179,255,0.55)';
      ctx.lineWidth = Math.max(1.4, lw * (type === 'magnetar' ? 0.6 : 0.45));
      for (var f = 0; f < loops; f++) {
        var ex = r * (1.0 + f * 0.42);
        ctx.beginPath(); ctx.ellipse(-ex * 0.62, 0, ex * 0.7, ex, 0, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(ex * 0.62, 0, ex * 0.7, ex, 0, 0, TAU); ctx.stroke();
      }
    }
    if (s.rings) ringHalf(ctx, r, s.rings, ringScale, false, lw, rot * TAU);

    // Orbiting moon helper (used by living_earth, biosphere_ark, primordial_eden)
    function drawOrbitMoon(ang, dist, yK, mrK, col, crater) {
      var ms = PL.clamp(ringScale, 0, 1.15); if (ms < 0.05) return;
      var mx = Math.cos(ang) * r * dist * ms, my = Math.sin(ang) * r * yK * ms, mr = r * mrK * ms;
      ctx.save(); ctx.translate(mx, my);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, mr, 0, TAU); ctx.fill();
      if (crater) {
        ctx.fillStyle = PL.shade(col, -0.18);
        ctx.beginPath(); ctx.arc(-mr * 0.25, -mr * 0.15, mr * 0.24, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(mr * 0.28, mr * 0.22, mr * 0.17, 0, TAU); ctx.fill();
      }
      ctx.lineWidth = Math.max(1.5, lw * 0.6); ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.arc(0, 0, mr, 0, TAU); ctx.stroke();
      ctx.restore();
    }
    var m1A = t * 0.95 + s.seed * 0.1, m2A = -t * 0.7 + s.seed * 0.3 + 2.1;
    if (type === 'living_earth' && Math.sin(m1A) < 0) drawOrbitMoon(m1A, 1.56, 0.44, 0.24, P[5] || '#d7dce3', true);
    if (type === 'biosphere_ark') {
      if (Math.sin(m1A) < 0) drawOrbitMoon(m1A, 1.48, 0.42, 0.16, P[4], false);
      if (Math.sin(m2A) < 0) drawOrbitMoon(m2A, 1.72, 0.36, 0.13, P[5], false);
    }
    if (type === 'primordial_eden') {
      if (Math.sin(m1A) < 0) drawOrbitMoon(m1A, 1.66, 0.46, 0.2, '#e4e8f0', true);
      if (Math.sin(m2A) < 0) drawOrbitMoon(m2A, 1.92, 0.36, 0.15, '#ffd86b', false);
    }

    // Dyson Sphere back rings
    if (type === 'dyson_sphere') {
      dysonRing(ctx, r, ringScale, false, lw, t * 0.7, 0.38, 1.58, 0.34, P[3] || '#d6a650', P[4] || '#6ef2e8');
      dysonRing(ctx, r, ringScale, false, lw, -t * 0.55 + 1.2, -0.52, 1.44, 0.32, P[5] || '#8c94a3', P[4] || '#6ef2e8');
      dysonRing(ctx, r, ringScale, false, lw, t * 0.9 + 2.4, 1.18, 1.32, 0.3, P[3] || '#d6a650', '#fff2b0');
    }

    // --- BODY CORE ---
    if (SPHERE[type]) {
      var d = Math.max(8, Math.min(900, Math.round(r * 2 * dpr)));
      if (o.lazy && !body.ready()) { ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); }
      else ctx.drawImage(body.sphere(d, rot), -r, -r, r * 2, r * 2);
      if (!STARLIKE[type]) highlight(ctx, r, 0.85); else highlight(ctx, r, 0.55);

      // Biosphere Ark glass sanctuary dome sheen + golden equator seam
      if (type === 'biosphere_ark') {
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
        ctx.strokeStyle = PL.rgba(P[4], 0.9); ctx.lineWidth = Math.max(2, lw * 0.85);
        ctx.beginPath(); ctx.ellipse(0, 0, r * 1.02, r * 0.22, 0, 0, TAU); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.68)'; ctx.lineWidth = r * 0.08; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, 0, r * 0.85, Math.PI * 1.06, Math.PI * 1.44); ctx.stroke();
        ctx.restore();
      }
      // Sparkle glints on crystal/gold/obsidian/dyson worlds
      if (type === 'diamond_planet' || type === 'gold_world' || type === 'dyson_sphere' || type === 'obsidian_world' || type === 'crystal_citadel') {
        for (var sp = 0; sp < 4; sp++) {
          var dd = body.dots[sp], tw = Math.max(0, Math.sin(t * 1.8 + dd.p * 3));
          if (tw < 0.2) continue;
          ctx.fillStyle = '#fff'; star4(ctx, dd.x * r * 0.6, dd.y * r * 0.6, r * 0.14 * tw); ctx.fill();
        }
      }
      outline(ctx, r, lw);

      // Aurora ribbons (aurora_world & primordial_eden)
      if ((type === 'aurora_world' || type === 'primordial_eden') && haloK > 0) {
        for (var pole = -1; pole <= 1; pole += 2) {
          ctx.save(); ctx.translate(0, pole * r * 1.04);
          for (var rib = 0; rib < 2; rib++) {
            ctx.beginPath();
            for (var ai = 0; ai <= 16; ai++) {
              var af = (ai / 16 - 0.5) * 2;
              var ax = af * r * 0.65;
              var ay = pole * (r * (0.06 + rib * 0.09) + Math.sin(af * 4.5 + t * 2.8 + rib * 1.6) * r * 0.07) - (1 - af * af) * pole * r * 0.06;
              ctx[ai ? 'lineTo' : 'moveTo'](ax, ay);
            }
            ctx.lineWidth = Math.max(2.5, r * 0.085); ctx.lineCap = 'round';
            ctx.strokeStyle = rib === 0 ? PL.rgba('#5ef2b3', 0.8) : PL.rgba(type === 'primordial_eden' ? '#ffd86b' : '#b88aff', 0.7);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Magnetar & Storm Titan crackling electric lightning arcs!
      if ((type === 'magnetar' || type === 'storm_titan') && haloK > 0) {
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        var bolts = type === 'magnetar' ? 4 : 3;
        for (var bi = 0; bi < bolts; bi++) {
          var ba2 = bi * TAU / bolts + Math.floor(t * 6 + bi) * 0.45;
          var br1 = r * 0.98, br2 = r * (type === 'magnetar' ? 1.55 : 1.32);
          ctx.beginPath();
          for (var bj = 0; bj <= 4; bj++) {
            var bf = bj / 4, baa = ba2 + bf * 0.55 + (bj % 2 ? 0.14 : -0.14) * (bj > 0 && bj < 4 ? 1 : 0);
            var brr = PL.lerp(br1, br2, Math.sin(bf * Math.PI));
            ctx[bj ? 'lineTo' : 'moveTo'](Math.cos(baa) * brr, Math.sin(baa) * brr);
          }
          ctx.lineWidth = Math.max(2, lw * 0.6); ctx.strokeStyle = bi % 2 ? '#7ce8ff' : '#ffe478'; ctx.stroke();
        }
        ctx.restore();
      }

      // Bose Nova orbiting floating quantum ice prisms!
      if (type === 'bose_nova' && ringScale > 0.05) {
        for (var bq = 0; bq < 6; bq++) {
          var bqa = t * 0.7 + bq * TAU / 6, bqr = r * (1.36 + 0.06 * Math.sin(t * 2.5 + bq)) * PL.clamp(ringScale, 0, 1);
          var qx = Math.cos(bqa) * bqr, qy = Math.sin(bqa) * bqr * 0.78, qs = r * 0.13;
          ctx.save(); ctx.translate(qx, qy); ctx.rotate(bqa + t);
          ctx.beginPath(); ctx.moveTo(0, -qs); ctx.lineTo(qs * 0.7, 0); ctx.lineTo(0, qs); ctx.lineTo(-qs * 0.7, 0); ctx.closePath();
          ctx.fillStyle = bq % 2 ? P[0] : P[2]; ctx.fill();
          ctx.lineWidth = Math.max(1.5, lw * 0.5); ctx.strokeStyle = INK; ctx.stroke();
          ctx.restore();
        }
      }
    } else if (type === 'black_hole' || type === 'quasar' || type === 'white_hole') {
      var isQ = type === 'quasar', isW = type === 'white_hole';
      var dk = PL.clamp(ringScale, 0, 1.2), ro = r * (isQ ? 2.25 : 2.1) * dk, ri = r * 1.06, kk = 0.28;
      var bands = isW ? [P[2], P[3], P[1]] : [P[3], P[1], P[2]];
      if ((isQ || isW) && haloK > 0) halo(ctx, r, isW ? '#7de2ff' : P[1], 2.2 * haloK, 0.5);
      // White hole outward radiant energy ribbons!
      if (isW && dk > 0.05) {
        ctx.save();
        for (var wr = 0; wr < 8; wr++) {
          var wa = wr * TAU / 8 + t * 0.9, wl = r * (1.55 + 0.45 * ((t * 0.8 + wr * 0.17) % 1)) * dk;
          ctx.strokeStyle = wr % 2 ? PL.rgba(P[2], 0.75) : PL.rgba(P[4], 0.75);
          ctx.lineWidth = Math.max(2, lw * 0.7); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(Math.cos(wa) * r * 1.02, Math.sin(wa) * r * 1.02);
          ctx.lineTo(Math.cos(wa + 0.18) * wl, Math.sin(wa + 0.18) * wl); ctx.stroke();
        }
        ctx.restore();
      }
      if (isQ && dk > 0.05) {
        var jLen = r * 2.55 * PL.clamp(dk, 0, 1.1), jw = r * 0.28 * (0.92 + 0.08 * Math.sin(t * 9));
        for (var js = -1; js <= 1; js += 2) {
          var jg = ctx.createLinearGradient(0, 0, 0, js * jLen);
          jg.addColorStop(0, '#ffffff'); jg.addColorStop(0.28, PL.rgba(P[4] || '#7de2ff', 0.92)); jg.addColorStop(0.68, PL.rgba(P[1], 0.5)); jg.addColorStop(1, PL.rgba(P[1], 0));
          ctx.fillStyle = jg; ctx.beginPath();
          ctx.moveTo(-jw * 0.45, js * r * 0.7); ctx.lineTo(-jw * 1.25, js * jLen); ctx.lineTo(jw * 1.25, js * jLen); ctx.lineTo(jw * 0.45, js * r * 0.7); ctx.closePath(); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath();
          ctx.moveTo(-jw * 0.18, js * r * 0.75); ctx.lineTo(-jw * 0.35, js * jLen * 0.85); ctx.lineTo(jw * 0.35, js * jLen * 0.85); ctx.lineTo(jw * 0.18, js * r * 0.75); ctx.closePath(); ctx.fill();
        }
      }
      function disk(front) {
        if (ro <= ri) return;
        ctx.save(); ctx.beginPath();
        if (front) ctx.rect(-ro * 1.3, 0, ro * 2.6, ro * 1.3);
        else ctx.rect(-ro * 1.3, -ro * 1.3, ro * 2.6, ro * 1.3 + 1.5);
        ctx.clip();
        for (var b = 0; b < 3; b++) {
          var a1 = ro - (ro - ri) * b / 3, a2 = ro - (ro - ri) * (b + 1) / 3;
          ctx.beginPath(); ctx.ellipse(0, 0, a1, a1 * kk, 0, 0, TAU);
          ctx.moveTo(a2, 0); ctx.ellipse(0, 0, a2, a2 * kk, 0, 0, TAU, true);
          ctx.fillStyle = bands[b]; ctx.fill('evenodd');
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = Math.max(1, lw * 0.4);
        for (var q = 0; q < 5; q++) {
          var rr = PL.lerp(ri, ro, 0.2 + q * 0.15), st = (isW ? -1 : 1) * rot * TAU * (1.6 - q * 0.2) + q * 1.3;
          ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * kk, 0, st, st + 0.7); ctx.stroke();
        }
        ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK;
        ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * kk, 0, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * kk, 0, 0, TAU); ctx.stroke();
        ctx.restore();
      }
      disk(false);
      if (dk > 0.05) {
        ctx.save(); ctx.globalAlpha *= PL.clamp(dk, 0, 1);
        var lrx = r * PL.lerp(1.0, 1.24, dk), lry = r * PL.lerp(1.0, 1.31, dk), loy = -r * 0.04 * dk;
        ctx.beginPath(); ctx.ellipse(0, loy, lrx, lry, 0, 0, TAU);
        ctx.fillStyle = isW ? P[2] : P[1]; ctx.fill();
        ctx.lineWidth = lw * 0.78; ctx.strokeStyle = INK; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, loy * 0.55, r * PL.lerp(1.0, 1.14, dk), r * PL.lerp(1.0, 1.19, dk), 0, 0, TAU);
        ctx.fillStyle = isW ? P[1] : P[2]; ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, TAU); ctx.lineWidth = Math.max(1.5, r * 0.05); ctx.strokeStyle = PL.rgba(isW ? P[2] : P[2], 0.92); ctx.stroke();
      outline(ctx, r, lw);
      disk(true);
    } else if (type === 'ringworld') {
      // Engineered habitable ribbon circling a miniature blazing central star!
      var rk = PL.clamp(ringScale, 0.1, 1.15), rx2 = r * 1.85 * rk, ry2 = rx2 * 0.34, bandH = r * 0.34;
      function drawBandHalf(front) {
        var a0 = front ? 0 : Math.PI, a1 = front ? Math.PI : TAU;
        function bandPath() {
          ctx.beginPath();
          ctx.ellipse(0, -bandH * 0.5, rx2, ry2, 0, a0, a1);
          ctx.ellipse(0, bandH * 0.5, rx2, ry2, 0, a1, a0, true);
          ctx.closePath();
        }
        ctx.save();
        bandPath();
        ctx.fillStyle = front ? P[5] : P[2]; ctx.fill();
        ctx.save(); ctx.clip();
        if (!front) {
          // Inside sunlit face: curved oceans, green continents, and drifting clouds along the back arc!
          for (var ci = 0; ci < 7; ci++) {
            var u = ((ci / 7 + rot * 0.45) % 1);
            var ang = Math.PI + u * Math.PI;
            var cx2 = Math.cos(ang) * rx2 * 0.92, cy2 = Math.sin(ang) * ry2;
            ctx.fillStyle = ci % 3 === 0 ? '#ffffff' : P[3];
            ctx.beginPath(); ctx.ellipse(cx2, cy2 + (ci % 2 ? -0.1 : 0.1) * bandH, rx2 * 0.22, bandH * 0.36, 0, 0, TAU); ctx.fill();
          }
        } else {
          // Exterior metallic hull golden band + curved ribs following the front arc!
          ctx.beginPath(); ctx.ellipse(0, 0, rx2, ry2, 0, 0, Math.PI);
          ctx.lineWidth = bandH * 0.34; ctx.strokeStyle = P[4]; ctx.stroke();
          ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, lw * 0.5);
          for (var st2 = 1; st2 <= 7; st2++) {
            var sa = (st2 / 8) * Math.PI, sx3 = Math.cos(sa) * rx2, sy3 = Math.sin(sa) * ry2;
            ctx.beginPath(); ctx.moveTo(sx3, sy3 - bandH * 0.55); ctx.lineTo(sx3, sy3 + bandH * 0.55); ctx.stroke();
          }
        }
        ctx.restore();
        bandPath();
        ctx.lineWidth = lw * 0.85; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.restore();
      }
      drawBandHalf(false);
      // Central blazing sun
      if (haloK > 0) halo(ctx, r * 0.44, P[0], 2.2 * haloK, 0.6);
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.44, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.1, -r * 0.1, r * 0.22, 0, TAU); ctx.fill();
      outline(ctx, r * 0.44, lw * 0.85);
      drawBandHalf(true);
    } else if (type === 'binary_stars') {
      // Twin amber & sapphire stars orbiting each other with a golden plasma siphon bridge!
      var ba3 = t * 1.15 + rot * 2, sep = r * 0.88 * PL.clamp(ringScale, 0.2, 1.1);
      var ax = Math.cos(ba3) * sep, ay = Math.sin(ba3) * sep * 0.45;
      var bx = -ax, by = -ay;
      var sA = { x: ax, y: ay, r: r * 0.56 * (1 + 0.14 * Math.sin(ba3)), c0: P[0], c1: P[1], z: Math.sin(ba3) };
      var sB = { x: bx, y: by, r: r * 0.46 * (1 - 0.14 * Math.sin(ba3)), c0: P[2], c1: P[3], z: -Math.sin(ba3) };
      var pair = sA.z < sB.z ? [sA, sB] : [sB, sA];
      // Undulating plasma transfer bridge between the two stars
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sA.x, sA.y);
      ctx.quadraticCurveTo(0, Math.sin(t * 4) * r * 0.34, sB.x, sB.y);
      ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.strokeStyle = PL.rgba(P[4], 0.55); ctx.stroke();
      ctx.lineWidth = r * 0.09; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      ctx.restore();
      pair.forEach(function (st) {
        ctx.save(); ctx.translate(st.x, st.y);
        if (haloK > 0) halo(ctx, st.r, st.c0, 1.75 * haloK, 0.5);
        ctx.fillStyle = st.c0; ctx.beginPath(); ctx.arc(0, 0, st.r, 0, TAU); ctx.fill();
        ctx.fillStyle = st.c1; ctx.beginPath(); ctx.arc(-st.r * 0.22, -st.r * 0.22, st.r * 0.42, 0, TAU); ctx.fill();
        outline(ctx, st.r, lw * 0.85);
        ctx.restore();
      });
    } else if (type === 'shattered_planet') {
      // Exposed molten-uranium core orbited by 4 cracked rocky crust fragments!
      var sk2 = PL.clamp(ringScale, 0.2, 1.15);
      if (haloK > 0) halo(ctx, r * 0.55, P[0], 2.0 * haloK, 0.52);
      // Lava arcs radiating to fragments
      ctx.save();
      for (var fi = 0; fi < 4; fi++) {
        var fa = fi * TAU / 4 + t * 0.42 + 0.3, fd = r * (0.98 + 0.08 * Math.sin(t * 2 + fi)) * sk2;
        var fx = Math.cos(fa) * fd, fy = Math.sin(fa) * fd * 0.86;
        ctx.strokeStyle = fi % 2 ? P[1] : P[4]; ctx.lineWidth = Math.max(2, lw * 0.55);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(fx * 0.5 - fy * 0.2, fy * 0.5 + fx * 0.2, fx, fy); ctx.stroke();
      }
      ctx.restore();
      // Molten heart
      var coreR = r * 0.56 * (1 + 0.04 * Math.sin(t * 5));
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, coreR, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-coreR * 0.16, -coreR * 0.16, coreR * 0.55, 0, TAU); ctx.fill();
      outline(ctx, coreR, lw * 0.85);
      // 4 drifting crust chunks
      for (var fj = 0; fj < 4; fj++) {
        var fa2 = fj * TAU / 4 + t * 0.42 + 0.3, fd2 = r * (1.02 + 0.08 * Math.sin(t * 2 + fj)) * sk2;
        var fx2 = Math.cos(fa2) * fd2, fy2 = Math.sin(fa2) * fd2 * 0.86, fr = r * (0.34 + (fj % 2) * 0.08);
        ctx.save(); ctx.translate(fx2, fy2); ctx.rotate(fa2 + t * 0.3);
        ctx.beginPath(); ctx.moveTo(-fr, -fr * 0.4); ctx.lineTo(fr * 0.3, -fr * 0.85); ctx.lineTo(fr, fr * 0.2); ctx.lineTo(fr * 0.1, fr * 0.8); ctx.lineTo(-fr * 0.85, fr * 0.45); ctx.closePath();
        ctx.fillStyle = fj % 2 ? P[2] : P[3]; ctx.fill();
        ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
        // Glowing fissure line on chunk
        ctx.strokeStyle = fj === 0 ? P[4] : P[0]; ctx.lineWidth = Math.max(1.5, lw * 0.4);
        ctx.beginPath(); ctx.moveTo(-fr * 0.4, 0); ctx.lineTo(fr * 0.35, -fr * 0.15); ctx.stroke();
        ctx.restore();
      }
    } else if (type === 'kilonova') {
      // Spiraling twin neutron merger erupting in golden-magenta r-process swirl!
      var kk2 = PL.clamp(ringScale, 0.15, 1.15);
      if (haloK > 0) halo(ctx, r, P[1], 1.85 * haloK, 0.48);
      for (var karm = 0; karm < 3; karm++) {
        ctx.beginPath();
        for (var ks = 0; ks <= 24; ks++) {
          var kf = ks / 24, ka = karm * TAU / 3 + t * 1.8 + kf * 3.1, kr = r * (0.18 + kf * 1.25) * kk2;
          ctx[ks ? 'lineTo' : 'moveTo'](Math.cos(ka) * kr, Math.sin(ka) * kr * 0.78);
        }
        ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.strokeStyle = PL.rgba(karm === 0 ? P[1] : karm === 1 ? P[2] : P[3], 0.72); ctx.stroke();
        ctx.lineWidth = r * 0.08; ctx.strokeStyle = PL.rgba('#ffffff', 0.65); ctx.stroke();
      }
      // Twin blazing neutron cores in tight embrace
      for (var kc = -1; kc <= 1; kc += 2) {
        var kca = t * 4.5 + (kc > 0 ? 0 : Math.PI), kx = Math.cos(kca) * r * 0.28, ky = Math.sin(kca) * r * 0.22;
        ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(kx, ky, r * 0.26, 0, TAU); ctx.fill();
        outline(ctx, r * 0.26, lw * 0.7);
      }
      // Freshly forged gold sparkles
      for (var kg = 0; kg < 8; kg++) {
        var dd4 = body.dots[kg], tw4 = 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + dd4.p * 4));
        ctx.fillStyle = P[1]; star4(ctx, dd4.x * r * 1.1 * kk2, dd4.y * r * 1.1 * kk2, r * 0.14 * tw4); ctx.fill();
      }
    } else if (type === 'ouroboros_singularity') {
      // MYTHIC: Twin Black Holes spiraling inside intertwined orange/violet accretion streams & spacetime ripples!
      var ok = PL.clamp(ringScale, 0.15, 1.18);
      // Expanding concentric spacetime ripple rings
      for (var sr = 0; sr < 3; sr++) {
        var sp2 = (t * 0.45 + sr / 3) % 1;
        ctx.beginPath(); ctx.ellipse(0, 0, r * (0.85 + sp2 * 1.25) * ok, r * (0.55 + sp2 * 0.85) * ok, 0, 0, TAU);
        ctx.lineWidth = Math.max(1.5, lw * 0.55 * (1 - sp2));
        ctx.strokeStyle = PL.rgba(P[2], 0.6 * (1 - sp2)); ctx.stroke();
      }
      var oa = t * 1.55, osep = r * 0.76 * ok;
      var h1x = Math.cos(oa) * osep, h1y = Math.sin(oa) * osep * 0.48;
      var h2x = -h1x, h2y = -h1y;
      // Figure-8 intertwined accretion ribbon
      ctx.save();
      ctx.beginPath();
      for (var fi2 = 0; fi2 <= 48; fi2++) {
        var ft = fi2 / 48 * TAU;
        var rx3 = Math.cos(ft) * r * 1.55 * ok, ry3 = Math.sin(ft * 2) * r * 0.55 * ok;
        var cr3 = Math.cos(oa), sr3 = Math.sin(oa);
        ctx[fi2 ? 'lineTo' : 'moveTo'](rx3 * cr3 - ry3 * sr3, (rx3 * sr3 + ry3 * cr3) * 0.62);
      }
      ctx.closePath();
      ctx.lineWidth = r * 0.28; ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = r * 0.19; ctx.strokeStyle = P[1]; ctx.stroke();
      ctx.lineWidth = r * 0.08; ctx.strokeStyle = P[3]; ctx.stroke();
      ctx.restore();
      // Draw the two event horizons
      [[h1x, h1y, P[1]], [h2x, h2y, P[2]]].forEach(function (h) {
        ctx.save(); ctx.translate(h[0], h[1]);
        if (haloK > 0) halo(ctx, r * 0.48, h[2], 1.75 * haloK, 0.55);
        ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.48, 0, TAU); ctx.fill();
        ctx.lineWidth = Math.max(2, r * 0.06); ctx.strokeStyle = h[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.44, 0, TAU); ctx.stroke();
        outline(ctx, r * 0.48, lw * 0.85);
        ctx.restore();
      });
    } else if (type === 'time_crystal_star') {
      // MYTHIC: Chronosphere — prismatic crystal core inside 3 counter-rotating golden clockwork astrolabe rings!
      var tk = PL.clamp(ringScale, 0.15, 1.15);
      if (haloK > 0) halo(ctx, r, P[0], 1.85 * haloK, 0.5);
      function chronoRing(rad, ry, ang, col, ticks, front) {
        var rr3 = r * rad * tk;
        ctx.save(); ctx.rotate(ang);
        ctx.beginPath();
        if (front) ctx.rect(-rr3 * 1.3, 0, rr3 * 2.6, rr3 * 1.3);
        else ctx.rect(-rr3 * 1.3, -rr3 * 1.3, rr3 * 2.6, rr3 * 1.3 + 1.5);
        ctx.clip();
        ctx.beginPath(); ctx.ellipse(0, 0, rr3, rr3 * ry, 0, 0, TAU);
        ctx.lineWidth = Math.max(5, lw * 2.0); ctx.strokeStyle = INK; ctx.stroke();
        ctx.lineWidth = Math.max(3, lw * 1.25); ctx.strokeStyle = col; ctx.stroke();
        for (var ti = 0; ti < ticks; ti++) {
          var ta = (ti / ticks) * TAU + t * 0.8;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(Math.cos(ta) * rr3, Math.sin(ta) * rr3 * ry, Math.max(2, r * 0.045), 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
      chronoRing(1.62, 0.36, t * 0.45, P[2], 12, false);
      chronoRing(1.38, 0.42, -t * 0.65 + 1.0, P[1], 8, false);
      chronoRing(1.18, 0.48, t * 0.9 + 2.1, P[0], 6, false);
      // Faceted hexagonal time-crystal core
      ctx.save(); ctx.rotate(t * 0.5);
      ctx.beginPath();
      for (var hx = 0; hx < 6; hx++) {
        var ha = hx * TAU / 6, hr = r * (hx % 2 ? 0.78 : 0.92);
        ctx[hx ? 'lineTo' : 'moveTo'](Math.cos(ha) * hr, Math.sin(ha) * hr);
      }
      ctx.closePath();
      var cg2 = ctx.createLinearGradient(-r, -r, r, r);
      cg2.addColorStop(0, P[3]); cg2.addColorStop(0.45, P[0]); cg2.addColorStop(1, P[1]);
      ctx.fillStyle = cg2; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(1.5, lw * 0.45);
      for (var hx2 = 0; hx2 < 6; hx2++) { var ha2 = hx2 * TAU / 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ha2) * r * 0.85, Math.sin(ha2) * r * 0.85); ctx.stroke(); }
      ctx.restore();
      chronoRing(1.18, 0.48, t * 0.9 + 2.1, P[0], 6, true);
      chronoRing(1.38, 0.42, -t * 0.65 + 1.0, P[1], 8, true);
      chronoRing(1.62, 0.36, t * 0.45, P[2], 12, true);
    } else if (type === 'antimatter_heart') {
      // MYTHIC: Contained Singularity — blazing magenta antimatter core inside a rotating cyan hexagonal Zero-Point cage!
      var ak = PL.clamp(ringScale, 0.15, 1.15);
      if (haloK > 0) { halo(ctx, r, P[0], 1.75 * haloK, 0.5); halo(ctx, r, P[3], 1.35 * haloK, 0.38); }
      // Pulsing antimatter star core
      var pulse3 = 1 + 0.08 * Math.sin(t * 6.5);
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.72 * pulse3, 0, TAU); ctx.fill();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(-r * 0.12, -r * 0.12, r * 0.42 * pulse3, 0, TAU); ctx.fill();
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.arc(0, 0, r * 0.2 * pulse3, 0, TAU); ctx.fill();
      outline(ctx, r * 0.72 * pulse3, lw * 0.85);
      // Rotating Zero-Point hexagonal containment cage!
      ctx.save(); ctx.rotate(t * 0.65);
      var cageR = r * 1.38 * ak;
      ctx.beginPath();
      for (var hc = 0; hc < 6; hc++) {
        var hca = hc * TAU / 6;
        ctx[hc ? 'lineTo' : 'moveTo'](Math.cos(hca) * cageR, Math.sin(hca) * cageR);
      }
      ctx.closePath();
      ctx.lineWidth = Math.max(5, lw * 1.5); ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.lineWidth = Math.max(3, lw * 0.9); ctx.strokeStyle = P[3]; ctx.stroke();
      // Inner counter-rotating triangle field
      ctx.rotate(-t * 1.4);
      ctx.beginPath();
      for (var tc = 0; tc < 3; tc++) {
        var tca = tc * TAU / 3;
        ctx[tc ? 'lineTo' : 'moveTo'](Math.cos(tca) * cageR * 0.9, Math.sin(tca) * cageR * 0.9);
      }
      ctx.closePath();
      ctx.lineWidth = Math.max(2, lw * 0.6); ctx.strokeStyle = PL.rgba(P[4], 0.85); ctx.stroke();
      // 6 glowing cyan nodes on hex vertices
      ctx.rotate(t * 1.4);
      for (var hn = 0; hn < 6; hn++) {
        var hna = hn * TAU / 6;
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(Math.cos(hna) * cageR, Math.sin(hna) * cageR, r * 0.11, 0, TAU); ctx.fill();
        ctx.lineWidth = Math.max(1.8, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
      }
      ctx.restore();
    } else if (type === 'hypernova_crown') {
      // MYTHIC: Gamma Ray Burst — twin colossal spiraling cyan-gold beams + blazing shock rings!
      var gk = PL.clamp(ringScale, 0.15, 1.15);
      if (haloK > 0) halo(ctx, r, P[1], 2.1 * haloK, 0.55);
      var bLen = r * 2.55 * gk, bw = r * 0.32 * (0.9 + 0.1 * Math.sin(t * 12));
      for (var gs = -1; gs <= 1; gs += 2) {
        var gg2 = ctx.createLinearGradient(0, 0, 0, gs * bLen);
        gg2.addColorStop(0, '#ffffff'); gg2.addColorStop(0.25, PL.rgba(P[1], 0.95)); gg2.addColorStop(0.65, PL.rgba(P[3], 0.55)); gg2.addColorStop(1, PL.rgba(P[1], 0));
        ctx.fillStyle = gg2;
        ctx.beginPath(); ctx.moveTo(-bw * 0.4, gs * r * 0.4); ctx.lineTo(-bw * 1.35, gs * bLen); ctx.lineTo(bw * 1.35, gs * bLen); ctx.lineTo(bw * 0.4, gs * r * 0.4); ctx.closePath(); ctx.fill();
        // Helical spiral ribbon wrapping each gamma beam!
        ctx.beginPath();
        for (var hs = 0; hs <= 18; hs++) {
          var hf = hs / 18, hy = gs * (r * 0.55 + hf * (bLen - r * 0.55));
          var hx3 = Math.sin(hf * 10 - t * 9) * bw * (0.55 + hf * 0.65);
          ctx[hs ? 'lineTo' : 'moveTo'](hx3, hy);
        }
        ctx.lineWidth = Math.max(2.2, lw * 0.7); ctx.strokeStyle = P[2]; ctx.stroke();
      }
      // Blazing equatorial shock crown
      ctx.beginPath(); ctx.ellipse(0, 0, r * 1.55 * gk, r * 0.42 * gk, 0, 0, TAU);
      ctx.lineWidth = Math.max(5, lw * 1.5); ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = Math.max(3, lw * 0.95); ctx.strokeStyle = P[2]; ctx.stroke();
      // White-hot core
      ctx.fillStyle = P[4]; ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, TAU); ctx.fill();
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.46, 0, TAU); ctx.fill();
      outline(ctx, r * 0.68, lw * 0.9);
    } else if (type === 'omega_architect') {
      // MYTHIC: The Big Bang — rainbow CMB halos, 12 golden genesis rays, proto-galaxies, blazing white-gold core!
      var bk = PL.clamp(ringScale, 0.15, 1.15);
      if (haloK > 0) halo(ctx, r, P[1], 2.15 * haloK, 0.6);
      // 12 rotating golden-rainbow genesis rays
      ctx.save(); ctx.rotate(t * 0.35);
      for (var gr2 = 0; gr2 < 12; gr2++) {
        ctx.rotate(TAU / 12);
        ctx.fillStyle = PL.rgba(P[1 + (gr2 % 5)], 0.48);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-r * 0.13, -r * 1.98 * bk); ctx.lineTo(r * 0.13, -r * 1.98 * bk); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      // Concentric prismatic CMB shells
      var cmb = [1.45, 1.15, 0.88];
      for (var ci2 = 0; ci2 < cmb.length; ci2++) {
        ctx.beginPath(); ctx.arc(0, 0, r * cmb[ci2] * bk * (1 + 0.03 * Math.sin(t * 3 + ci2)), 0, TAU);
        ctx.lineWidth = Math.max(3, lw * (1.2 - ci2 * 0.25));
        ctx.strokeStyle = P[2 + ci2]; ctx.stroke();
      }
      // 5 tiny swirling proto-galaxies erupting around the genesis core
      for (var pg = 0; pg < 5; pg++) {
        var pga = t * 0.85 + pg * TAU / 5, pgr = r * 1.28 * bk;
        var pgx = Math.cos(pga) * pgr, pgy = Math.sin(pga) * pgr;
        ctx.fillStyle = P[1 + (pg % 5)]; ctx.beginPath(); ctx.arc(pgx, pgy, r * 0.14, 0, TAU); ctx.fill();
        ctx.lineWidth = Math.max(1.8, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
      }
      // Blazing white-gold genesis singularity
      var pCore = 1 + 0.06 * Math.sin(t * 5);
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(0, 0, r * 0.64 * pCore, 0, TAU); ctx.fill();
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.42 * pCore, 0, TAU); ctx.fill();
      outline(ctx, r * 0.64 * pCore, lw * 0.9);
      ctx.fillStyle = '#ffffff'; star4(ctx, 0, 0, r * 0.82 * pCore); ctx.fill();
    } else if (type === 'supernova') {
      var sk = PL.clamp(ringScale, 0.1, 1.2);
      if (haloK > 0) halo(ctx, r, P[2], 1.75 * haloK, 0.45);
      var shells2 = [
        { rad: 1.18 * sk, col: P[1], a: 0.72, spd: 0.6, k: 7, ph: 0 },
        { rad: 0.95 * sk, col: P[4], a: 0.78, spd: -0.8, k: 6, ph: 1.5 },
        { rad: 0.72 * sk, col: P[2], a: 0.85, spd: 1.0, k: 5, ph: 3.1 }
      ];
      for (var sh2 = 0; sh2 < shells2.length; sh2++) {
        var S2 = shells2[sh2];
        ctx.beginPath();
        for (var j3 = 0; j3 <= 40; j3++) {
          var th3 = j3 / 40 * TAU;
          var wr2 = r * S2.rad * (1 + 0.13 * Math.sin(th3 * S2.k + t * S2.spd + S2.ph) + 0.06 * Math.cos(th3 * (S2.k - 2) - t * 0.9));
          ctx[j3 ? 'lineTo' : 'moveTo'](Math.cos(th3) * wr2, Math.sin(th3) * wr2);
        }
        ctx.closePath();
        ctx.fillStyle = PL.rgba(S2.col, S2.a); ctx.fill();
        ctx.lineWidth = lw * (sh2 === 0 ? 0.95 : 0.6); ctx.strokeStyle = sh2 === 0 ? INK : PL.rgba('#ffffff', 0.75); ctx.stroke();
      }
      var pulse2 = 1 + 0.08 * Math.sin(t * 4.5);
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.34 * pulse2, 0, TAU); ctx.fill();
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.2 * pulse2, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
      for (var sn = 0; sn < 8; sn++) {
        var dd2 = body.dots[sn], tw2 = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + dd2.p * 4));
        ctx.fillStyle = '#fff'; star4(ctx, dd2.x * r * 1.15 * sk, dd2.y * r * 1.15 * sk, r * 0.11 * tw2); ctx.fill();
      }
    } else if (type === 'asteroid') {
      var ar = rot * TAU * 0.35;
      ctx.save(); lumpPath(ctx, r, body.lumps, ar); ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(r * 0.55, r * 0.6, r * 1.15, 0, TAU); ctx.arc(r * 0.2, r * 0.25, r * 1.05, 0, TAU, true); ctx.fill('evenodd');
      for (var c = 0; c < body.craters.length; c++) { var cc = body.craters[c], ca = cc.a + ar, cx3 = Math.cos(ca) * cc.d * r, cy3 = Math.sin(ca) * cc.d * r; ctx.beginPath(); ctx.ellipse(cx3, cy3, cc.s * r, cc.s * r * 0.8, ca, 0, TAU); ctx.fillStyle = P[2]; ctx.fill(); ctx.lineWidth = Math.max(1, lw * 0.5); ctx.strokeStyle = P[3]; ctx.stroke(); }
      ctx.restore();
      highlight(ctx, r * 0.9, 0.7);
      lumpPath(ctx, r, body.lumps, ar); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    } else if (type === 'comet') {
      var tl = r * 2.7 * PL.clamp(ringScale, 0, 1), fl = Math.sin(t * 1.7) * r * 0.25;
      if (tl > 1) {
        ctx.save(); ctx.rotate(-tilt + 0.35);
        ctx.fillStyle = PL.rgba(P[2], 0.55);
        ctx.beginPath(); ctx.moveTo(0, -r * 0.5); ctx.quadraticCurveTo(tl * 0.5, -r * 0.9 + fl, tl, -r * 0.3 + fl * 1.5); ctx.quadraticCurveTo(tl * 0.55, r * 0.15 + fl, 0, r * 0.5); ctx.fill();
        ctx.fillStyle = PL.rgba(P[3], 0.75);
        ctx.beginPath(); ctx.moveTo(0, -r * 0.35); ctx.quadraticCurveTo(tl * 0.45, -r * 0.2 - fl * 0.5, tl * 0.9, r * 0.6 - fl); ctx.quadraticCurveTo(tl * 0.4, r * 0.55, 0, r * 0.35); ctx.fill();
        ctx.restore();
      }
      halo(ctx, r, '#dff1ff', 1.6, 0.55);
      var cr2 = rot * TAU * 0.4;
      ctx.save(); lumpPath(ctx, r * 0.72, body.lumps, cr2); ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(r * 0.45, r * 0.5, r * 0.85, 0, TAU); ctx.arc(r * 0.15, r * 0.2, r * 0.75, 0, TAU, true); ctx.fill('evenodd');
      ctx.restore();
      highlight(ctx, r * 0.66, 0.8);
      lumpPath(ctx, r * 0.72, body.lumps, cr2); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
    } else if (ORB[type]) {
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
      drawOrbContents(ctx, body, r, t, rot);
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= 0.6; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.07;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.8, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke(); ctx.restore();
      highlight(ctx, r, 0.5);
      outline(ctx, r, lw);
    } else if (PL.V6_DRAW && PL.V6_DRAW[type]) {
      PL.V6_DRAW[type](ctx, body, r, t, rot, lw, ringScale, haloK, P);
    }

    // --- FRONT LAYERS ---
    if (type === 'dyson_sphere') {
      dysonRing(ctx, r, ringScale, true, lw, t * 0.9 + 2.4, 1.18, 1.32, 0.3, P[3] || '#d6a650', '#fff2b0');
      dysonRing(ctx, r, ringScale, true, lw, -t * 0.55 + 1.2, -0.52, 1.44, 0.32, P[5] || '#8c94a3', P[4] || '#6ef2e8');
      dysonRing(ctx, r, ringScale, true, lw, t * 0.7, 0.38, 1.58, 0.34, P[3] || '#d6a650', P[4] || '#6ef2e8');
    }
    if (s.rings) ringHalf(ctx, r, s.rings, ringScale, true, lw, rot * TAU);
    if (type === 'living_earth' && Math.sin(m1A) >= 0) drawOrbitMoon(m1A, 1.56, 0.44, 0.24, P[5] || '#d7dce3', true);
    if (type === 'biosphere_ark') {
      if (Math.sin(m1A) >= 0) drawOrbitMoon(m1A, 1.48, 0.42, 0.16, P[4], false);
      if (Math.sin(m2A) >= 0) drawOrbitMoon(m2A, 1.72, 0.36, 0.13, P[5], false);
    }
    if (type === 'primordial_eden') {
      if (Math.sin(m1A) >= 0) drawOrbitMoon(m1A, 1.66, 0.46, 0.2, '#e4e8f0', true);
      if (Math.sin(m2A) >= 0) drawOrbitMoon(m2A, 1.92, 0.36, 0.15, '#ffd86b', false);
    }
    ctx.restore();
  }

  // Wooden base + straight brass peg.
  function drawPeg(ctx, x, y, r, tilt, o) {
    o = o || {};
    var len = o.len || Math.max(r * 0.55, 26), grow = o.grow == null ? 1 : o.grow, lw = o.lw || PL.clamp(r * 0.05, 2.5, 5);
    var dx = Math.sin(tilt), dy = -Math.cos(tilt);
    var bx = x - dx * (r + len), by = y - dy * (r + len);
    var baseR = o.baseR || PL.clamp(r * 0.7, 30, 70), bh = baseR * 0.26, ky = 0.3;
    var baseY = by + (o.baseDrop || 0);
    ctx.save();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(bx - baseR, baseY); ctx.lineTo(bx - baseR, baseY + bh); ctx.ellipse(bx, baseY + bh, baseR, baseR * ky, 0, Math.PI, 0, true); ctx.lineTo(bx + baseR, baseY); ctx.closePath();
    ctx.fillStyle = '#b97f48'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(bx, baseY, baseR, baseR * ky, 0, 0, TAU); ctx.fillStyle = '#d9a066'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(bx, baseY, baseR * 0.22, baseR * 0.22 * ky, 0, 0, TAU); ctx.fillStyle = '#b97f48'; ctx.fill();
    if (grow > 0) {
      var tx = x + dx * r * 1.16, ty = y + dy * r * 1.16;
      var ex = PL.lerp(bx, tx, grow), ey = PL.lerp(baseY, ty, grow);
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(bx, baseY); ctx.lineTo(ex, ey); ctx.lineWidth = Math.max(6, r * 0.11); ctx.strokeStyle = INK; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, baseY); ctx.lineTo(ex, ey); ctx.lineWidth = Math.max(6, r * 0.11) - lw * 1.1; ctx.strokeStyle = '#d6a650'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx - dy * 1.2, baseY + dx * 1.2); ctx.lineTo(PL.lerp(bx, ex, 0.9) - dy * 1.2, PL.lerp(baseY, ey, 0.9) + dx * 1.2); ctx.lineWidth = Math.max(1.2, r * 0.025); ctx.strokeStyle = 'rgba(255,240,200,0.8)'; ctx.stroke();
    }
    ctx.restore();
    return { bx: bx, by: baseY, baseR: baseR };
  }

  PL.Body = Body; PL.drawBody = draw; PL.drawPeg = drawPeg; PL.bodyExtent = extent;
  PL.isSphere = function (t) { return !!SPHERE[t]; }; PL.isStarlike = function (t) { return !!STARLIKE[t]; };
})(typeof window !== 'undefined' ? window : globalThis);
