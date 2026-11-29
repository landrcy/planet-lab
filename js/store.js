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
  var BADGES = { world_first: 1, secret: 1, unique: 1 };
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

  function open() {
    var url = pickUrl(), forceLocal = /[?&]local=1\b/.test((root.location && location.search) || '');
    function lRead() { try { return cleanList(JSON.parse(localStorage.getItem(LOCAL_KEY))); } catch (e) { return []; } }
    function lWrite(l) { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(l.slice(-MAX))); } catch (e) {} }
    async function rRead() {
      var r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('read ' + r.status);
      var t = (await r.text()).trim(); if (!t) return [];
      var j; try { j = JSON.parse(t); } catch (e) { throw new Error('bad json'); }
      return cleanList(j && j.items);
    }
    async function rWrite(list) {
      var r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ v: 1, items: list.slice(-MAX) }) });
      if (!r.ok) throw new Error('write ' + r.status);
    }
    function merge(a, b) {
      var map = {}; a.concat(b).forEach(function (x) { map[x.id] = x; });
      return cleanList(Object.keys(map).map(function (k) { return map[k]; }));
    }
    return {
      url: url, isTest: url === TEST_URL, forceLocal: forceLocal, visitor: visitorId(),
      async listWithMode() {
        if (forceLocal) return { items: lRead(), mode: 'local' };
        try { var l = await rRead(); lWrite(merge(lRead().filter(function (x) { return x._local; }), l)); return { items: l, mode: 'remote' }; }
        catch (e) { return { items: lRead(), mode: 'local' }; }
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
              var fresh = await rRead();
              mine.n = fresh.reduce(function (m, x) { return Math.max(m, x.n); }, 0) + 1;
              var all = merge(fresh, [mine]);
              await rWrite(all);
              var check = await rRead();
              if (check.some(function (x) { return x.id === mine.id; })) { lWrite(check); return { ok: true, item: mine, all: check, mode: 'remote' }; }
            } catch (e) { /* retry */ }
          }
        }
        var local = merge(lRead(), [mine]); lWrite(local);
        return { ok: true, item: mine, all: local, mode: 'local' };
      },
      async remove(id) {
        if (!id) return { ok: false };
        if (!forceLocal) {
          for (var attempt = 0; attempt < 2; attempt++) {
            try {
              var fresh = await rRead();
              var next = fresh.filter(function (x) { return x.id !== id; });
              await rWrite(next);
              lWrite(next);
              return { ok: true, all: next, mode: 'remote' };
            } catch (e) { /* retry */ }
          }
        }
        var loc = lRead().filter(function (x) { return x.id !== id; });
        lWrite(loc);
        return { ok: true, all: loc, mode: 'local' };
      },
      async clear() {
        if (!forceLocal) {
          try { await rWrite([]); lWrite([]); return { ok: true, all: [], mode: 'remote' }; } catch (e) {}
        }
        lWrite([]);
        return { ok: true, all: [], mode: 'local' };
      }
    };
  }

  PL.openStore = open; PL.cleanShelfList = cleanList; PL.visitorId = visitorId;
})(typeof window !== 'undefined' ? window : globalThis);
