/* Planet Lab: celestial body renderer.
   Spherical bodies: a flat-colour equirectangular texture painted procedurally, then mapped onto a sphere
   per pixel (cached lookup tables) so it truly spins on its tilted axis. Everything gets the charcoal outline.
   Other bodies (black holes, asteroids, comets, glass-orb nebulae/galaxies/wormholes) are drawn as vectors. */
(function (root) {
  'use strict';
  var PL = root.PL, INK = PL.INK, TAU = PL.TAU;
  var SPHERE = { rocky_planet: 1, ocean_planet: 1, ice_world: 1, lava_world: 1, gas_giant: 1, ice_giant: 1, diamond_planet: 1, gold_world: 1, star: 1, white_dwarf: 1, neutron_star: 1, pulsar: 1, strange_star: 1, antistar: 1, dyson_sphere: 1, living_earth: 1 };
  var STARLIKE = { star: 1, white_dwarf: 1, neutron_star: 1, pulsar: 1, strange_star: 1, antistar: 1, dyson_sphere: 1 };
  var ORB = { nebula: 1, galaxy: 1, wormhole: 1, cosmic_egg: 1 };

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
    var c0 = P[0], c1 = P[1] || P[0], c2 = P[2] || c1, c3 = P[3] || c2, c4 = P[4];
    switch (spec.type) {
      case 'rocky_planet': {
        var cr = [], i;
        for (i = 0; i < 18; i++) { var p = sphPts(r, 1)[0], rad = 0.06 + r() * r() * 0.2; cr.push([p[0], p[1], p[2], Math.cos(rad), Math.cos(rad * 1.22)]); }
        return function (x, y, z) {
          if (c4 && Math.abs(z) > 0.86 + 0.06 * (N.n3(x * 5, y * 5, z * 5) - 0.5)) return c4;
          for (var k = 0; k < cr.length; k++) { var q = cr[k], d = q[0] * x + q[1] * y + q[2] * z; if (d > q[3]) return c2; if (d > q[4]) return c3; }
          return N.fbm(x * 2.2 + 5, y * 2.2, z * 2.2, 4) > 0.54 ? c1 : c0;
        };
      }
      case 'ocean_planet': case 'living_earth':
        return function (x, y, z) {
          if (Math.abs(z) > 0.89 + 0.05 * (N.n3(x * 6, y * 6, z * 6) - 0.5)) return c4;
          var cl = N2.fbm(x * 2.4 + 9, y * 2.4, z * 4.2, 4);
          if (cl > (spec.type === 'living_earth' ? 0.62 : 0.6)) return c4;
          var n = N.fbm(x * 1.7 + 3, y * 1.7, z * 1.7, 5);
          if (n > 0.62) return c3;
          if (n > 0.54) return c2;
          if (n > 0.50) return c1;
          return c0;
        };
      case 'ice_world':
        return function (x, y, z) {
          var n = N.fbm(x * 2.6, y * 2.6, z * 2.6, 4), m = N2.fbm(x * 4, y * 4, z * 4, 3);
          if (Math.abs(n - 0.5) < 0.011 || Math.abs(m - 0.5) < 0.008) return c2;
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
      case 'gas_giant': case 'ice_giant': {
        var B = (spec.bands && spec.bands.length ? spec.bands : spec.pal).map(rgb), stripes = [], j;
        var ice = spec.type === 'ice_giant';
        for (j = 0; j < B.length; j++) {
          stripes.push(B[j]);
          stripes.push(PL.mix(B[j], j % 2 ? [255, 255, 255] : [31, 35, 41], ice ? 0.06 : 0.12));
        }
        if (stripes.length < 6) stripes = stripes.concat(stripes.map(function (s) { return PL.mix(s, [255, 255, 255], 0.18); }));
        var S = stripes.length, ph = r() * TAU, k1 = 2 + ((r() * 3) | 0), amp = (ice ? 0.012 : 0.022) * (0.6 + Math.min(sw, 1.6));
        var st = r() < (ice ? 0.4 : 0.85), su = r(), sv = 0.55 + r() * 0.2, sa = 0.07 + r() * 0.04, sb = 0.03 + r() * 0.015;
        var storm = rgb(spec.pal[3] || '#e2725b'), stormRing = PL.mix(storm, [255, 255, 255], 0.35);
        return function (x, y, z, u, v) {
          var vv = v + amp * Math.sin(u * TAU * k1 + v * 22 + ph) + 0.03 * (N.fbm(x * 3, y * 3, z * 10, 3) - 0.5);
          if (st) {
            var du = u - su; du -= Math.round(du);
            var e = (du / sa) * (du / sa) + ((v - sv) / sb) * ((v - sv) / sb);
            if (e < 0.5) return storm; if (e < 1) return stormRing;
          }
          var idx = Math.floor((1 - PL.clamp(vv, 0, 0.9999)) * S);
          return stripes[PL.clamp(idx, 0, S - 1)];
        };
      }
      case 'diamond_planet': {
        var pts = sphPts(r, 30), white = [255, 255, 255];
        return function (x, y, z) { var q = voronoi(pts, x, y, z); if (q[1] < 0.012) return white; return P[q[0] % 4]; };
      }
      case 'gold_world':
        return function (x, y, z) {
          var n = N.fbm(x * 2, y * 2, z * 2, 4), s = Math.sin(z * 7 + n * 9);
          if (N2.n3(x * 40, y * 40, z * 40) > 0.93) return c3;
          return s > 0.62 ? c1 : s < -0.72 ? c2 : c0;
        };
      case 'star': case 'antistar': case 'white_dwarf': case 'dyson_sphere': {
        var g = sphPts(r, spec.type === 'white_dwarf' ? 30 : 110), spots = sphPts(r, spec.type === 'star' ? 3 : 0);
        var spotC = PL.mix(c2, [31, 35, 41], 0.3);
        return function (x, y, z) {
          for (var k = 0; k < spots.length; k++) { var s = spots[k]; if (s[0] * x + s[1] * y + s[2] * z > 0.995) return spotC; }
          var q = voronoi(g, x, y, z);
          if (q[1] < 0.006) return c2;
          return q[0] % 3 === 0 ? c1 : c0;
        };
      }
      case 'neutron_star': case 'pulsar':
        return function (x, y, z) {
          if (Math.abs(z) > 0.82) return c3;
          var n = N.fbm(x * 3, y * 3, z * 3, 3);
          return Math.abs(Math.sin(z * 14 + n * 4)) > 0.9 ? c1 : c0;
        };
      case 'strange_star':
        return function (x, y, z) { var n = N.fbm(x * 2.4, y * 2.4, z * 2.4, 4); return P[Math.floor(n * 9) % P.length]; };
    }
    return function () { return c0; };
  }

  var now = (typeof performance !== 'undefined') ? function () { return performance.now(); } : function () { return Date.now(); };

  // Incremental texture builder: paints rows until the deadline, then bakes the 5 shade levels.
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
    this.img = null;
    this.limb = !!STARLIKE[spec.type];
    var r = PL.rng(spec.seed + 5);
    this.blobs = []; this.dots = []; this.lumps = []; this.craters = [];
    for (var i = 0; i < 8; i++) this.blobs.push({ a: r() * TAU, d: r() * 0.5, s: 0.25 + r() * 0.3, c: spec.pal[1 + (i % Math.max(1, spec.pal.length - 1))], w: r() * TAU, k: 3 + ((r() * 3) | 0) });
    for (i = 0; i < 26; i++) this.dots.push({ x: r() * 2 - 1, y: r() * 2 - 1, s: 0.5 + r(), p: r() * TAU });
    for (i = 0; i < 24; i++) this.lumps.push(0.8 + r() * 0.3);
    for (i = 0; i < 5; i++) this.craters.push({ a: r() * TAU, d: r() * 0.55, s: 0.1 + r() * 0.14 });
  }
  Body.prototype.ready = function () { return !SPHERE[this.spec.type] || !!this.tex; };
  Body.prototype.ensure = function () { if (SPHERE[this.spec.type] && !this.tex) { this.tex = this.builder ? this.builder.step(Infinity) : buildTexture(this.spec, this.tw); this.builder = null; } return this; };
  // Spend up to the deadline (performance.now() ms) building the texture. Returns true when ready.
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
    if (c.width !== d) { c.width = d; c.height = d; this.img = null; }
    var cx = c.getContext('2d');
    if (!this.img) this.img = cx.createImageData(d, d);
    var out = new Uint32Array(this.img.data.buffer); out.fill(0);
    var T = this.tex, tw = T.w, th = T.h, lv = T.lv, sh = this.limb ? L.ll : L.lt, idx = L.idx, lon = L.lon, vv = L.v;
    var ro = rot - Math.floor(rot);
    for (var i = 0, n = idx.length; i < n; i++) {
      var u = lon[i] + ro; u -= Math.floor(u);
      out[idx[i]] = lv[sh[i]][((vv[i] * th) | 0) * tw + ((u * tw) | 0)];
    }
    cx.putImageData(this.img, 0, 0);
    return c;
  };

  // How far beyond r the drawing reaches (for sizing canvases).
  function extent(spec) {
    var e = 1.08;
    if (spec.rings) e = Math.max(e, spec.rings.outer + 0.05);
    if (STARLIKE[spec.type]) e = Math.max(e, spec.type === 'pulsar' ? 2.6 : 1.7);
    if (spec.type === 'black_hole') e = 2.25;
    if (spec.type === 'quasar') e = 2.55;
    if (spec.type === 'dyson_sphere') e = 1.85;
    if (spec.type === 'living_earth') e = 1.85;
    if (spec.type === 'supernova') e = 1.65;
    if (spec.type === 'comet') e = 2.9;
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

  // Seamless full-360 planetary ring split cleanly into back (behind planet) and front (in front of planet).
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
      ctx.beginPath();
      ctx.ellipse(0, 0, a, a * k, 0, 0, TAU);
      ctx.moveTo(b, 0);
      ctx.ellipse(0, 0, b, b * k, 0, 0, TAU, true);
      ctx.fillStyle = cols[i];
      ctx.fill('evenodd');
    }
    // tiny gaps that drift as it spins
    ctx.strokeStyle = PL.rgba('#ffffff', 0.55); ctx.lineWidth = Math.max(1, lw * 0.35);
    var gr = PL.lerp(ri, ro, 0.62);
    ctx.beginPath(); ctx.ellipse(0, 0, gr, gr * k, 0, spin, spin + 1.2); ctx.stroke();
    // Separate strokes for outer & inner ellipses so no connecting bridge ever slices across the ring!
    ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * k, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * k, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // Interlocking brass Dyson Sphere megastructure rings (back/front sorted per ring).
  function dysonRing(ctx, r, scale, front, lw, t, ang, rx, ry, col, nodeCol) {
    var ro = r * rx * scale, ri = ro - r * 0.14 * scale;
    if (ro <= r * 1.02) return;
    ctx.save();
    ctx.rotate(ang);
    ctx.beginPath();
    if (front) ctx.rect(-ro * 1.3, 0, ro * 2.6, ro * 1.3);
    else ctx.rect(-ro * 1.3, -ro * 1.3, ro * 2.6, ro * 1.3 + 1.5);
    ctx.clip();
    ctx.beginPath();
    ctx.ellipse(0, 0, ro, ro * ry, 0, 0, TAU);
    ctx.moveTo(ri, 0);
    ctx.ellipse(0, 0, ri, ri * ry, 0, 0, TAU, true);
    ctx.fillStyle = col;
    ctx.fill('evenodd');
    // glowing turquoise energy collector panels orbiting around the ring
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
    } else if (s.type === 'galaxy') {
      ctx.save(); ctx.scale(1, 0.62);
      var core = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.45);
      core.addColorStop(0, PL.rgba(P[0], 1)); core.addColorStop(0.3, PL.rgba(P[0], 0.55)); core.addColorStop(1, PL.rgba(P[0], 0));
      ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, TAU); ctx.fill();
      for (var arm = 0; arm < 2; arm++) for (i = 0; i < 90; i++) {
        var f = i / 90, ang = f * 3.4 * Math.PI + arm * Math.PI + rot * TAU * 0.6, rad = r * (0.1 + f * 0.85);
        var jx = Math.sin(i * 12.9898 + arm) * r * 0.035, jy = Math.cos(i * 78.233 + arm) * r * 0.035;
        ctx.fillStyle = f < 0.15 ? P[0] : (i % 3 ? P[1] : P[2]);
        ctx.beginPath(); ctx.arc(Math.cos(ang) * rad + jx, Math.sin(ang) * rad + jy, r * (0.05 - f * 0.032), 0, TAU); ctx.fill();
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
      // Miniature universe: glowing core + golden constellation web + spiral galaxy + 3 tiny orbiting worlds!
      var cg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.85);
      cg.addColorStop(0, PL.rgba(P[1], 0.95)); cg.addColorStop(0.28, PL.rgba(P[2], 0.45)); cg.addColorStop(0.65, PL.rgba(P[3], 0.2)); cg.addColorStop(1, PL.rgba(P[0], 0));
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, TAU); ctx.fill();
      // golden constellation threads
      ctx.strokeStyle = 'rgba(255,241,184,0.42)'; ctx.lineWidth = Math.max(1, r * 0.014);
      ctx.beginPath();
      for (i = 0; i < 7; i++) {
        var d1 = body.dots[i], d2 = body.dots[(i + 1) % 7];
        ctx.moveTo(d1.x * r * 0.78, d1.y * r * 0.78); ctx.lineTo(d2.x * r * 0.78, d2.y * r * 0.78);
      }
      ctx.stroke();
      // miniature spiral galaxy
      ctx.save(); ctx.scale(1, 0.58);
      for (var arm2 = 0; arm2 < 2; arm2++) for (i = 0; i < 42; i++) {
        var f2 = i / 42, ang2 = f2 * 3.1 * Math.PI + arm2 * Math.PI + rot * TAU * 0.8, rad2 = r * (0.08 + f2 * 0.68);
        ctx.fillStyle = f2 < 0.2 ? P[1] : (i % 3 === 0 ? P[4] : (i % 2 ? P[2] : P[3]));
        ctx.beginPath(); ctx.arc(Math.cos(ang2) * rad2, Math.sin(ang2) * rad2, r * (0.042 - f2 * 0.025), 0, TAU); ctx.fill();
      }
      ctx.restore();
      // 3 tiny colorful worlds orbiting inside the glass universe
      var mw = [[0.46, 0.9, P[3], 0.085], [0.64, -0.65, P[4], 0.07], [0.34, 1.35, P[5], 0.06]];
      for (i = 0; i < mw.length; i++) {
        var ma = t * mw[i][1] + i * 2.1, mx = Math.cos(ma) * r * mw[i][0], my = Math.sin(ma) * r * mw[i][0] * 0.62;
        ctx.fillStyle = mw[i][2]; ctx.beginPath(); ctx.arc(mx, my, r * mw[i][3], 0, TAU); ctx.fill();
        ctx.lineWidth = Math.max(1, r * 0.018); ctx.strokeStyle = INK; ctx.stroke();
      }
    }
    for (i = 0; i < body.dots.length; i++) {
      var dd = body.dots[i], tw = 0.5 + 0.5 * Math.sin(t * 2 * dd.s + dd.p);
      ctx.fillStyle = PL.rgba('#ffffff', 0.4 + tw * 0.6);
      ctx.beginPath(); ctx.arc(dd.x * r * 0.85, dd.y * r * 0.85, r * 0.012 * (1 + dd.s), 0, TAU); ctx.fill();
    }
  }

  // Main draw. ctx should already be scaled for devicePixelRatio; pass that dpr in o.dpr.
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

    // behind
    if (STARLIKE[type] && haloK > 0) {
      var pulse = 1 + 0.04 * Math.sin(t * 2.2);
      halo(ctx, r, P[0], (type === 'star' || type === 'antistar' || type === 'dyson_sphere' ? 1.65 : 2.1) * pulse * haloK, type === 'white_dwarf' ? 0.6 : 0.5);
    }
    if (type === 'lava_world' && haloK > 0) halo(ctx, r, '#ff7a3d', 1.22 * haloK, 0.28);
    if (type === 'living_earth' && haloK > 0) halo(ctx, r, '#7dd3fc', 1.24 * haloK, 0.34);
    if (type === 'cosmic_egg' && haloK > 0) halo(ctx, r, '#a98bf0', 1.38 * haloK, 0.35);
    if (type === 'pulsar') {
      var ba = Math.sin(rot * TAU) * 0.55, len = r * 2.5 * haloK;
      for (var side = -1; side <= 1; side += 2) {
        var dx = Math.sin(ba) * side, dy = -Math.cos(ba) * side;
        var g = ctx.createLinearGradient(0, 0, dx * len, dy * len);
        g.addColorStop(0, 'rgba(190,215,255,0.85)'); g.addColorStop(1, 'rgba(190,215,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-dy * r * 0.12, dx * r * 0.12); ctx.lineTo(dx * len - dy * r * 0.42, dy * len + dx * r * 0.42); ctx.lineTo(dx * len + dy * r * 0.42, dy * len - dx * r * 0.42); ctx.lineTo(dy * r * 0.12, -dx * r * 0.12); ctx.fill();
      }
    }
    if (type === 'neutron_star' || type === 'pulsar') {
      ctx.strokeStyle = 'rgba(143,179,255,0.55)'; ctx.lineWidth = Math.max(1.2, lw * 0.45);
      for (var f = 0; f < 2; f++) { var ex = r * (1.0 + f * 0.45); ctx.beginPath(); ctx.ellipse(-ex * 0.62, 0, ex * 0.7, ex, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(ex * 0.62, 0, ex * 0.7, ex, 0, 0, TAU); ctx.stroke(); }
    }
    if (s.rings) ringHalf(ctx, r, s.rings, ringScale, false, lw, rot * TAU);

    // Living Earth orbiting moon (behind half)
    var moonAng = t * 0.95 + s.seed * 0.1, moonFront = Math.sin(moonAng) >= 0;
    function drawMoon() {
      var ms = PL.clamp(ringScale, 0, 1.15);
      if (ms < 0.05) return;
      var mx = Math.cos(moonAng) * r * 1.56 * ms, my = Math.sin(moonAng) * r * 0.44 * ms, mr = r * 0.24 * ms;
      ctx.save(); ctx.translate(mx, my);
      ctx.fillStyle = P[5] || '#d7dce3'; ctx.beginPath(); ctx.arc(0, 0, mr, 0, TAU); ctx.fill();
      ctx.fillStyle = '#aeb6c2';
      ctx.beginPath(); ctx.arc(-mr * 0.25, -mr * 0.15, mr * 0.24, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(mr * 0.28, mr * 0.22, mr * 0.17, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.6, lw * 0.65); ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.arc(0, 0, mr, 0, TAU); ctx.stroke();
      ctx.restore();
    }
    if (type === 'living_earth' && !moonFront) drawMoon();

    // Dyson Sphere back halves of interlocking brass rings
    if (type === 'dyson_sphere') {
      dysonRing(ctx, r, ringScale, false, lw, t * 0.7, 0.38, 1.58, 0.34, P[3] || '#d6a650', P[4] || '#6ef2e8');
      dysonRing(ctx, r, ringScale, false, lw, -t * 0.55 + 1.2, -0.52, 1.44, 0.32, P[5] || '#8c94a3', P[4] || '#6ef2e8');
      dysonRing(ctx, r, ringScale, false, lw, t * 0.9 + 2.4, 1.18, 1.32, 0.3, P[3] || '#d6a650', '#fff2b0');
    }

    // body
    if (SPHERE[type]) {
      var d = Math.max(8, Math.min(900, Math.round(r * 2 * dpr)));
      if (o.lazy && !body.ready()) { ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); }
      else ctx.drawImage(body.sphere(d, rot), -r, -r, r * 2, r * 2);
      if (!STARLIKE[type]) highlight(ctx, r, 0.85); else highlight(ctx, r, 0.55);
      if (type === 'diamond_planet' || type === 'gold_world' || type === 'dyson_sphere') {
        for (var sp = 0; sp < 4; sp++) {
          var dd = body.dots[sp], tw = Math.max(0, Math.sin(t * 1.6 + dd.p * 3));
          if (tw < 0.2) continue;
          var sx = dd.x * r * 0.6, sy = dd.y * r * 0.6, sz = r * 0.14 * tw;
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(sx, sy - sz); ctx.quadraticCurveTo(sx, sy, sx + sz, sy); ctx.quadraticCurveTo(sx, sy, sx, sy + sz); ctx.quadraticCurveTo(sx, sy, sx - sz, sy); ctx.quadraticCurveTo(sx, sy, sx, sy - sz); ctx.fill();
        }
      }
      outline(ctx, r, lw);
    } else if (type === 'black_hole' || type === 'quasar') {
      var isQ = type === 'quasar';
      var dk = PL.clamp(ringScale, 0, 1.2), ro = r * (isQ ? 2.25 : 2.1) * dk, ri = r * 1.06, kk = 0.28;
      var bands = isQ ? [P[3], P[1], P[2]] : [P[3], P[1], P[2]];
      if (isQ && haloK > 0) halo(ctx, r, P[1], 2.15 * haloK, 0.45);
      // Quasar twin vertical relativistic plasma jets!
      if (isQ && dk > 0.05) {
        var jLen = r * 2.55 * PL.clamp(dk, 0, 1.1), jw = r * 0.28 * (0.92 + 0.08 * Math.sin(t * 9));
        for (var js = -1; js <= 1; js += 2) {
          var jg = ctx.createLinearGradient(0, 0, 0, js * jLen);
          jg.addColorStop(0, '#ffffff');
          jg.addColorStop(0.28, PL.rgba(P[4] || '#7de2ff', 0.92));
          jg.addColorStop(0.68, PL.rgba(P[1], 0.5));
          jg.addColorStop(1, PL.rgba(P[1], 0));
          ctx.fillStyle = jg;
          ctx.beginPath();
          ctx.moveTo(-jw * 0.45, js * r * 0.7);
          ctx.lineTo(-jw * 1.25, js * jLen);
          ctx.lineTo(jw * 1.25, js * jLen);
          ctx.lineTo(jw * 0.45, js * r * 0.7);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.moveTo(-jw * 0.18, js * r * 0.75);
          ctx.lineTo(-jw * 0.35, js * jLen * 0.85);
          ctx.lineTo(jw * 0.35, js * jLen * 0.85);
          ctx.lineTo(jw * 0.18, js * r * 0.75);
          ctx.closePath(); ctx.fill();
        }
      }
      function disk(front) {
        if (ro <= ri) return;
        ctx.save();
        ctx.beginPath();
        if (front) ctx.rect(-ro * 1.3, 0, ro * 2.6, ro * 1.3);
        else ctx.rect(-ro * 1.3, -ro * 1.3, ro * 2.6, ro * 1.3 + 1.5);
        ctx.clip();
        for (var b = 0; b < 3; b++) {
          var a1 = ro - (ro - ri) * b / 3, a2 = ro - (ro - ri) * (b + 1) / 3;
          ctx.beginPath();
          ctx.ellipse(0, 0, a1, a1 * kk, 0, 0, TAU);
          ctx.moveTo(a2, 0);
          ctx.ellipse(0, 0, a2, a2 * kk, 0, 0, TAU, true);
          ctx.fillStyle = bands[b];
          ctx.fill('evenodd');
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = Math.max(1, lw * 0.4);
        for (var q = 0; q < 5; q++) {
          var rr = PL.lerp(ri, ro, 0.2 + q * 0.15), st = rot * TAU * (1.6 - q * 0.2) + q * 1.3;
          ctx.beginPath(); ctx.ellipse(0, 0, rr, rr * kk, 0, st, st + 0.7); ctx.stroke();
        }
        // Separate outer and inner strokes so NO line ever cuts across the right wing!
        ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK;
        ctx.beginPath(); ctx.ellipse(0, 0, ro, ro * kk, 0, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 0, ri, ri * kk, 0, 0, TAU); ctx.stroke();
        ctx.restore();
      }
      disk(false);
      // Continuous 360-degree gravitational lensing ring wrapping completely around the black hole!
      if (dk > 0.05) {
        ctx.save(); ctx.globalAlpha *= PL.clamp(dk, 0, 1);
        var lrx = r * PL.lerp(1.0, 1.24, dk), lry = r * PL.lerp(1.0, 1.31, dk), loy = -r * 0.04 * dk;
        ctx.beginPath(); ctx.ellipse(0, loy, lrx, lry, 0, 0, TAU);
        ctx.fillStyle = P[1]; ctx.fill();
        ctx.lineWidth = lw * 0.78; ctx.strokeStyle = INK; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, loy * 0.55, r * PL.lerp(1.0, 1.14, dk), r * PL.lerp(1.0, 1.19, dk), 0, 0, TAU);
        ctx.fillStyle = P[2]; ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, TAU); ctx.lineWidth = Math.max(1.5, r * 0.05); ctx.strokeStyle = PL.rgba(P[2], 0.92); ctx.stroke();
      outline(ctx, r, lw);
      disk(true);
    } else if (type === 'supernova') {
      var sk = PL.clamp(ringScale, 0.1, 1.2);
      if (haloK > 0) halo(ctx, r, P[2], 1.75 * haloK, 0.45);
      // 3 layered billowing rainbow-pastel shockwave shells
      var shells = [
        { rad: 1.18 * sk, col: P[1], a: 0.72, spd: 0.6, k: 7, ph: 0 },
        { rad: 0.95 * sk, col: P[4], a: 0.78, spd: -0.8, k: 6, ph: 1.5 },
        { rad: 0.72 * sk, col: P[2], a: 0.85, spd: 1.0, k: 5, ph: 3.1 }
      ];
      for (var sh = 0; sh < shells.length; sh++) {
        var S2 = shells[sh];
        ctx.beginPath();
        for (var j = 0; j <= 40; j++) {
          var th = j / 40 * TAU;
          var wr = r * S2.rad * (1 + 0.13 * Math.sin(th * S2.k + t * S2.spd + S2.ph) + 0.06 * Math.cos(th * (S2.k - 2) - t * 0.9));
          ctx[j ? 'lineTo' : 'moveTo'](Math.cos(th) * wr, Math.sin(th) * wr);
        }
        ctx.closePath();
        ctx.fillStyle = PL.rgba(S2.col, S2.a); ctx.fill();
        ctx.lineWidth = lw * (sh === 0 ? 0.95 : 0.6); ctx.strokeStyle = sh === 0 ? INK : PL.rgba('#ffffff', 0.75); ctx.stroke();
      }
      // Radiant golden & pure white core
      var pulse2 = 1 + 0.08 * Math.sin(t * 4.5);
      ctx.fillStyle = P[3]; ctx.beginPath(); ctx.arc(0, 0, r * 0.34 * pulse2, 0, TAU); ctx.fill();
      ctx.fillStyle = P[0]; ctx.beginPath(); ctx.arc(0, 0, r * 0.2 * pulse2, 0, TAU); ctx.fill();
      ctx.lineWidth = Math.max(1.5, lw * 0.55); ctx.strokeStyle = INK; ctx.stroke();
      // Twinkling diamond sparkles in the ejecta
      for (var sn = 0; sn < 8; sn++) {
        var dd2 = body.dots[sn], tw2 = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + dd2.p * 4));
        var sx2 = dd2.x * r * 1.15 * sk, sy2 = dd2.y * r * 1.15 * sk, sz2 = r * 0.11 * tw2;
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(sx2, sy2 - sz2); ctx.quadraticCurveTo(sx2, sy2, sx2 + sz2, sy2); ctx.quadraticCurveTo(sx2, sy2, sx2, sy2 + sz2); ctx.quadraticCurveTo(sx2, sy2, sx2 - sz2, sy2); ctx.quadraticCurveTo(sx2, sy2, sx2, sy2 - sz2); ctx.fill();
      }
    } else if (type === 'asteroid') {
      var ar = rot * TAU * 0.35;
      ctx.save(); lumpPath(ctx, r, body.lumps, ar); ctx.fillStyle = P[0]; ctx.fill(); ctx.clip();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.arc(r * 0.55, r * 0.6, r * 1.15, 0, TAU); ctx.arc(r * 0.2, r * 0.25, r * 1.05, 0, TAU, true); ctx.fill('evenodd');
      for (var c = 0; c < body.craters.length; c++) { var cc = body.craters[c], ca = cc.a + ar, cx = Math.cos(ca) * cc.d * r, cy = Math.sin(ca) * cc.d * r; ctx.beginPath(); ctx.ellipse(cx, cy, cc.s * r, cc.s * r * 0.8, ca, 0, TAU); ctx.fillStyle = P[2]; ctx.fill(); ctx.lineWidth = Math.max(1, lw * 0.5); ctx.strokeStyle = P[3]; ctx.stroke(); }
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
    }

    // Front halves of rings / Dyson rings / Earth's moon
    if (type === 'dyson_sphere') {
      dysonRing(ctx, r, ringScale, true, lw, t * 0.9 + 2.4, 1.18, 1.32, 0.3, P[3] || '#d6a650', '#fff2b0');
      dysonRing(ctx, r, ringScale, true, lw, -t * 0.55 + 1.2, -0.52, 1.44, 0.32, P[5] || '#8c94a3', P[4] || '#6ef2e8');
      dysonRing(ctx, r, ringScale, true, lw, t * 0.7, 0.38, 1.58, 0.34, P[3] || '#d6a650', P[4] || '#6ef2e8');
    }
    if (type === 'living_earth' && moonFront) drawMoon();
    if (s.rings) ringHalf(ctx, r, s.rings, ringScale, true, lw, rot * TAU);
    ctx.restore();
  }

  // Wooden base + straight brass peg. Peg runs along the spin axis from under the body to a nub on top.
  function drawPeg(ctx, x, y, r, tilt, o) {
    o = o || {};
    var len = o.len || Math.max(r * 0.55, 26), grow = o.grow == null ? 1 : o.grow, lw = o.lw || PL.clamp(r * 0.05, 2.5, 5);
    var dx = Math.sin(tilt), dy = -Math.cos(tilt);
    var bx = x - dx * (r + len), by = y - dy * (r + len);
    var baseR = o.baseR || PL.clamp(r * 0.7, 30, 70), bh = baseR * 0.26, ky = 0.3;
    var baseY = by + (o.baseDrop || 0);
    // base
    ctx.save();
    ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(bx - baseR, baseY); ctx.lineTo(bx - baseR, baseY + bh); ctx.ellipse(bx, baseY + bh, baseR, baseR * ky, 0, Math.PI, 0, true); ctx.lineTo(bx + baseR, baseY); ctx.closePath();
    ctx.fillStyle = '#b97f48'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(bx, baseY, baseR, baseR * ky, 0, 0, TAU); ctx.fillStyle = '#d9a066'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(bx, baseY, baseR * 0.22, baseR * 0.22 * ky, 0, 0, TAU); ctx.fillStyle = '#b97f48'; ctx.fill();
    // peg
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
