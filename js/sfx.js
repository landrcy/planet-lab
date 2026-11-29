/* Planet Lab: real recorded Foley only. Files are decoded and played back; nothing is synthesised. */
(function (root) {
  'use strict';
  var PL = root.PL;
  var GROUPS = {
    pop: ['pop_1', 'pop_2', 'pop_3', 'pop_4', 'pop_5', 'pop_6'],
    plop: ['plop_1', 'plop_2', 'plop_3', 'plop_4'],
    tap: ['tap_1', 'tap_3'],
    knock: ['knock_1', 'knock_2', 'knock_3'],
    ice: ['ice_1', 'ice_2'],
    clink: ['clink_1', 'clink_2', 'clink_3'],
    cork: ['cork'],
    whoosh: ['whoosh_1', 'whoosh_2', 'whoosh_3'],
    chime: ['chime_1', 'chime_2', 'chime_3'],
    fizz: ['fizz_1', 'fizz_2'],
    pour: ['pour_1', 'pour_2', 'pour_3'],
    boom: ['boom'],
    firecracker: ['firecracker'],
    drain: ['drain'],
    stir: ['stir_loop'],
    bubbles: ['bubble_loop']
  };
  var ctx = null, master = null, buffers = {}, loading = null, last = {}, loops = {}, muted = false;

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return loading; }
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return Promise.resolve();
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    var names = [];
    Object.keys(GROUPS).forEach(function (g) { names = names.concat(GROUPS[g]); });
    loading = Promise.all(names.map(function (n) {
      return fetch('sfx/' + n + '.mp3').then(function (r) { return r.arrayBuffer(); })
        .then(function (ab) { return new Promise(function (res) { ctx.decodeAudioData(ab, function (b) { buffers[n] = b; res(); }, function () { res(); }); }); })
        .catch(function () {});
    }));
    return loading;
  }

  // Never repeat the same take twice in a row.
  function pick(group) {
    var list = GROUPS[group]; if (!list) return null;
    if (list.length === 1) return list[0];
    var i, tries = 0;
    do { i = (Math.random() * list.length) | 0; tries++; } while (list[i] === last[group] && tries < 6);
    last[group] = list[i];
    return list[i];
  }

  function play(group, o) {
    if (!ctx || muted || ctx.state !== 'running') return null;
    o = o || {};
    var name = pick(group), buf = buffers[name];
    if (!buf) return null;
    var src = ctx.createBufferSource(); src.buffer = buf;
    var jitter = o.jitter == null ? 0.06 : o.jitter;
    src.playbackRate.value = (o.rate || 1) * (1 + (Math.random() * 2 - 1) * jitter);
    var g = ctx.createGain(); g.gain.value = o.vol == null ? 0.8 : o.vol;
    var node = g;
    if (o.pan && ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = PL.clamp(o.pan, -1, 1); g.connect(p); node = p; }
    src.connect(g); node.connect(master);
    var when = ctx.currentTime + (o.delay || 0);
    if (o.fadeIn) { g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(o.vol == null ? 0.8 : o.vol, when + o.fadeIn); }
    src.start(when, o.offset || 0);
    if (o.duration) {
      var end = when + o.duration;
      g.gain.setValueAtTime(o.vol == null ? 0.8 : o.vol, Math.max(when, end - 0.25));
      g.gain.linearRampToValueAtTime(0, end); src.stop(end + 0.05);
    }
    return { src: src, gain: g, stop: function (fade) { try { var t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + (fade || 0.15)); src.stop(t + (fade || 0.15) + 0.05); } catch (e) {} } };
  }

  // Continuous loops whose volume / rate follow the simulation.
  function loop(group, vol, rate) {
    if (!ctx || ctx.state !== 'running') return;
    var L = loops[group];
    if (!L) {
      var buf = buffers[GROUPS[group][0]]; if (!buf) return;
      var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      var g = ctx.createGain(); g.gain.value = 0;
      src.connect(g); g.connect(master); src.start(0, Math.random() * buf.duration * 0.8);
      L = loops[group] = { src: src, gain: g };
    }
    var t = ctx.currentTime;
    L.gain.gain.setTargetAtTime(muted ? 0 : Math.max(0, vol), t, 0.08);
    if (rate) L.src.playbackRate.setTargetAtTime(rate, t, 0.1);
  }

  PL.sfx = { init: init, play: play, loop: loop, get ready() { return !!ctx; }, get running() { return !!ctx && ctx.state === 'running'; }, mute: function (m) { muted = !!m; } };
})(typeof window !== 'undefined' ? window : globalThis);
