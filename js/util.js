/* Planet Lab: shared helpers (colour, seeded random, value noise, easing, springs). */
(function (root) {
  'use strict';
  var PL = root.PL = root.PL || {};

  PL.INK = '#1f2329';
  PL.TAU = Math.PI * 2;

  // ---------- colour ----------
  function hexToRgb(h) {
    h = String(h || '#000').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(c) {
    return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function mix(a, b, t) {
    var A = typeof a === 'string' ? hexToRgb(a) : a, B = typeof b === 'string' ? hexToRgb(b) : b;
    return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
  }
  function mixHex(a, b, t) { return rgbToHex(mix(a, b, t)); }
  function shade(hex, amt) { return amt >= 0 ? mixHex(hex, '#ffffff', amt) : mixHex(hex, '#1f2329', -amt); }
  function rgba(hex, a) { var c = hexToRgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function avgColor(list, weights) {
    var r = 0, g = 0, b = 0, w = 0, i, c, k;
    for (i = 0; i < list.length; i++) {
      c = hexToRgb(list[i]); k = weights ? weights[i] : 1;
      r += c[0] * c[0] * k; g += c[1] * c[1] * k; b += c[2] * c[2] * k; w += k;
    }
    if (!w) return '#ffffff';
    return rgbToHex([Math.sqrt(r / w), Math.sqrt(g / w), Math.sqrt(b / w)]);
  }
  function hsl(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360; s /= 100; l /= 100;
    function f(n) { var k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }
    return rgbToHex([f(0) * 255, f(8) * 255, f(4) * 255]);
  }
  function luma(hex) { var c = hexToRgb(hex); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }

  // ---------- seeded random ----------
  function rng(seed) {
    var s = (seed >>> 0) || 1;
    return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function hashStr(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // ---------- 3D value noise (seeded) ----------
  function makeNoise(seed) {
    var r = rng(seed), perm = new Uint8Array(512), vals = new Float32Array(256), i, j, t;
    for (i = 0; i < 256; i++) { perm[i] = i; vals[i] = r(); }
    for (i = 255; i > 0; i--) { j = (r() * (i + 1)) | 0; t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
    for (i = 0; i < 256; i++) perm[i + 256] = perm[i];
    function fade(x) { return x * x * (3 - 2 * x); }
    function n3(x, y, z) {
      var X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
      var fx = fade(x - X), fy = fade(y - Y), fz = fade(z - Z);
      X &= 255; Y &= 255; Z &= 255;
      var a = perm[X] + Y, aa = perm[a] + Z, ab = perm[a + 1] + Z, b = perm[X + 1] + Y, ba = perm[b] + Z, bb = perm[b + 1] + Z;
      var x1 = vals[perm[aa]] + (vals[perm[ba]] - vals[perm[aa]]) * fx;
      var x2 = vals[perm[ab]] + (vals[perm[bb]] - vals[perm[ab]]) * fx;
      var x3 = vals[perm[aa + 1]] + (vals[perm[ba + 1]] - vals[perm[aa + 1]]) * fx;
      var x4 = vals[perm[ab + 1]] + (vals[perm[bb + 1]] - vals[perm[ab + 1]]) * fx;
      var y1 = x1 + (x2 - x1) * fy, y2 = x3 + (x4 - x3) * fy;
      return y1 + (y2 - y1) * fz;
    }
    function fbm(x, y, z, oct) {
      var s = 0, a = 0.5, f = 1, n = 0;
      for (var o = 0; o < (oct || 4); o++) { s += a * n3(x * f, y * f, z * f); n += a; a *= 0.5; f *= 2.03; }
      return s / n;
    }
    return { n3: n3, fbm: fbm };
  }

  // ---------- easing / maths ----------
  var E = {
    lin: function (t) { return t; },
    inOut: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    outQuint: function (t) { return 1 - Math.pow(1 - t, 5); },
    in: function (t) { return t * t * t; },
    back: function (t) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    elastic: function (t) { if (t <= 0) return 0; if (t >= 1) return 1; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1; }
  };
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }

  // Damped spring: critically-tunable, frame-rate independent enough for UI.
  function Spring(v, k, d) { this.x = v; this.v = 0; this.target = v; this.k = k || 170; this.d = d || 12; }
  Spring.prototype.step = function (dt) {
    var n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;
    for (var i = 0; i < n; i++) { var a = (this.target - this.x) * this.k - this.v * this.d; this.v += a * h; this.x += this.v * h; }
    return this.x;
  };
  Spring.prototype.kick = function (v) { this.v += v; };

  PL.hexToRgb = hexToRgb; PL.rgbToHex = rgbToHex; PL.mix = mix; PL.mixHex = mixHex; PL.shade = shade; PL.rgba = rgba;
  PL.avgColor = avgColor; PL.hsl = hsl; PL.luma = luma;
  PL.rng = rng; PL.hashStr = hashStr; PL.makeNoise = makeNoise;
  PL.E = E; PL.clamp = clamp; PL.lerp = lerp; PL.smooth = smooth; PL.seg = seg; PL.Spring = Spring;
})(typeof window !== 'undefined' ? window : globalThis);
