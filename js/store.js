/* Planet Lab: shared lab shelf. One JSON blob on textdb.dev (same pattern as Terra / Sea of Thought).
   ?store=test (or ?preview=1) uses a separate test bucket. Falls back to localStorage when offline.
   Every record is re-validated on read and on write. */
(function (root) {
  'use strict';
  var PL = root.PL;
  var TEST_URL = 'https://textdb.dev/api/data/planet-lab-preview-test-5e1b7c30';
  var LIVE_URL = 'https://textdb.dev/api/data/planet-lab-shelf-a83f2d9c61e4';
  var LOCAL_KEY = 'planetlab:shelf:v1', MAX = 500;

  function str(v, n) { return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, n) : ''; }
  var BADGES = { world_first: 1, mythic: 1, secret: 1, unique: 1 };
  function cleanItem(it) {
    if (!it || typeof it !== 'object') return null;
    var id = str(it.id, 40), ts = +it.ts, n = +it.n, spec = PL.cleanSpec(it.spec);
    if (!id || !spec || !isFinite(ts)) return null;
    var badge = BADGES[it.badge] ? it.badge : '';
    return { id: id, n: isFinite(n) ? n | 0 : 0, ts: Math.round(ts), name: str(it.name, 24) || spec.name || 'Unnamed', author: str(it.author, 20) || 'someone', visitor: str(it.visitor, 40), badge: badge, spec: spec };
  }
  function cleanList(a) {
    var seen = {}, out = [];
    if (!Array.isArray(a)) return out;
    a.forEach(function (x) { var c = cleanItem(x); if (c && !seen[c.id]) { seen[c.id] = 1; out.push(c); } });
    return out.sort(function (x, y) { return x.n - y.n || x.ts - y.ts; });
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function visitorId() {
    try { var v = localStorage.getItem('planetlab:visitor'); if (!v) { v = uid(); localStorage.setItem('planetlab:visitor', v); } return v; } catch (e) { return 'anon'; }
  }
  function pickUrl() {
    var q = ''; try { q = location.search || ''; } catch (e) {}
    return (/[?&]store=test\b/.test(q) || /[?&]preview=1\b/.test(q)) ? TEST_URL : LIVE_URL;
  }

  var LOCAL_COUNTS_KEY = 'planetlab:counts:v1';
  function cleanCounts(obj) {
    var out = {};
    if (!obj || typeof obj !== 'object') return out;
    Object.keys(obj).forEach(function (k) {
      if (PL.TYPE && PL.TYPE[k]) {
        var v = Math.max(0, Math.round(+obj[k] || 0));
        if (v > 0) out[k] = v;
      }
    });
    return out;
  }
  function mergeCounts(a, b) {
    var out = cleanCounts(a), cb = cleanCounts(b);
    Object.keys(cb).forEach(function (k) { out[k] = Math.max(out[k] || 0, cb[k]); });
    return out;
  }

  function open() {
    var url = pickUrl(), forceLocal = /[?&]local=1\b/.test((root.location && location.search) || '');
    function lRead() { try { return cleanList(JSON.parse(localStorage.getItem(LOCAL_KEY))); } catch (e) { return []; } }
    function lWrite(l) { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(l.slice(-MAX))); } catch (e) {} }
    function lcRead() { try { return cleanCounts(JSON.parse(localStorage.getItem(LOCAL_COUNTS_KEY))); } catch (e) { return {}; } }
    function lcWrite(c) { try { localStorage.setItem(LOCAL_COUNTS_KEY, JSON.stringify(cleanCounts(c))); } catch (e) {} }
    async function rReadRaw() {
      var r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('read ' + r.status);
      var t = (await r.text()).trim(); if (!t) return { items: [], counts: {} };
      var j; try { j = JSON.parse(t); } catch (e) { throw new Error('bad json'); }
      return { items: cleanList(j && j.items), counts: cleanCounts(j && j.counts) };
    }
    async function rWriteRaw(list, counts) {
      var payload = { v: 1, items: list.slice(-MAX) };
      var cc = cleanCounts(counts);
      if (Object.keys(cc).length) payload.counts = cc;
      var r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) });
      if (!r.ok) throw new Error('write ' + r.status);
    }
    function merge(a, b) {
      var map = {}; a.concat(b).forEach(function (x) { map[x.id] = x; });
      return cleanList(Object.keys(map).map(function (k) { return map[k]; }));
    }
    return {
      url: url, isTest: url === TEST_URL, forceLocal: forceLocal, visitor: visitorId(),
      async listWithMode() {
        if (forceLocal) return { items: lRead(), counts: lcRead(), mode: 'local' };
        try {
          var raw = await rReadRaw();
          lWrite(merge(lRead().filter(function (x) { return x._local; }), raw.items));
          var mc = mergeCounts(lcRead(), raw.counts);
          lcWrite(mc);
          return { items: raw.items, counts: raw.counts, mode: 'remote' };
        } catch (e) {
          return { items: lRead(), counts: lcRead(), mode: 'local' };
        }
      },
      async list() {
        var r = await this.listWithMode();
        return r.items;
      },
      async add(rec) {
        var mine = cleanItem(Object.assign({ id: uid(), ts: Date.now(), n: 0, visitor: visitorId() }, rec));
        if (!mine) return { ok: false, error: 'bad record' };
        if (!forceLocal) {
          for (var attempt = 0; attempt < 3; attempt++) {
            try {
              var fresh = await rReadRaw();
              mine.n = fresh.items.reduce(function (m, x) { return Math.max(m, x.n); }, 0) + 1;
              var all = merge(fresh.items, [mine]);
              await rWriteRaw(all, fresh.counts);
              var check = await rReadRaw();
              if (check.items.some(function (x) { return x.id === mine.id; })) {
                lWrite(check.items); lcWrite(mergeCounts(lcRead(), check.counts));
                return { ok: true, item: mine, all: check.items, counts: check.counts, mode: 'remote' };
              }
            } catch (e) { /* retry */ }
          }
        }
        var local = merge(lRead(), [mine]); lWrite(local);
        return { ok: true, item: mine, all: local, counts: lcRead(), mode: 'local' };
      },
      async recordCount(typeId) {
        if (!PL.TYPE || !PL.TYPE[typeId]) return { ok: false };
        var lc = lcRead(); lc[typeId] = (lc[typeId] || 0) + 1; lcWrite(lc);
        if (!forceLocal) {
          for (var attempt = 0; attempt < 2; attempt++) {
            try {
              var fresh = await rReadRaw();
              var nextC = cleanCounts(fresh.counts);
              nextC[typeId] = (nextC[typeId] || 0) + 1;
              await rWriteRaw(fresh.items, nextC);
              lcWrite(mergeCounts(lc, nextC));
              return { ok: true, items: fresh.items, counts: nextC, mode: 'remote' };
            } catch (e) { /* retry */ }
          }
        }
        return { ok: true, items: lRead(), counts: lc, mode: 'local' };
      },
      async remove(id) {
        if (!id) return { ok: false };
        if (!forceLocal) {
          for (var attempt = 0; attempt < 2; attempt++) {
            try {
              var fresh = await rReadRaw();
              var next = fresh.items.filter(function (x) { return x.id !== id; });
              await rWriteRaw(next, fresh.counts);
              lWrite(next);
              return { ok: true, all: next, counts: fresh.counts, mode: 'remote' };
            } catch (e) { /* retry */ }
          }
        }
        var loc = lRead().filter(function (x) { return x.id !== id; });
        lWrite(loc);
        return { ok: true, all: loc, counts: lcRead(), mode: 'local' };
      },
      async clear() {
        if (!forceLocal) {
          try { await rWriteRaw([], {}); lWrite([]); lcWrite({}); return { ok: true, all: [], counts: {}, mode: 'remote' }; } catch (e) {}
        }
        lWrite([]); lcWrite({});
        return { ok: true, all: [], counts: {}, mode: 'local' };
      }
    };
  }

  PL.openStore = open; PL.cleanShelfList = cleanList; PL.visitorId = visitorId;
})(typeof window !== 'undefined' ? window : globalThis);
