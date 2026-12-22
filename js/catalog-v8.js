/* Planet Lab v8: 40 brand-new, 100% unique Pop-Culture Planets across Star Wars,
   Sci-Fi Cinema, Video Games, Anime & Cartoons, and Classic Pop Culture
   (bringing Planet Lab to 250 total cosmic bodies!). */
(function (root) {
  'use strict';
  var PL = root.PL;
  if (!PL || !PL.V6_LIST) return;

  function mk(id, tier, origin, name, rareAnim, desc, pal, size, mass, temp, grav, req, opts) {
    opts = opts || {};
    var parts = [];
    Object.keys(req).forEach(function (k) {
      var n = req[k];
      parts.push((n > 1 ? n + '\u00d7 ' : '') + k);
    });
    var conds = [];
    if (opts.temp && opts.temp !== 'ambient') conds.push(opts.temp);
    if (opts.press === 'crush') conds.push('gravity crush');
    if (opts.minSw) conds.push('swirl ' + (opts.minSw >= 1.1 ? 'high' : 'well'));
    if (opts.maxSw != null) conds.push('gentle swirl');
    var autoHint = opts.hint || ('mix ' + parts.join(', ') + (conds.length ? ' (' + conds.join(' + ') + ')' : ''));
    return {
      id: id,
      tier: tier,
      secret: tier === 'secret',
      mythic: tier === 'mythic',
      easter: true,
      origin: origin || 'Pop Culture',
      name: name,
      rareAnim: rareAnim || (tier === 'mythic' ? 'cosmos' : tier === 'secret' ? 'dyson' : ''),
      hint: autoHint,
      desc: desc,
      pal: pal,
      size: size,
      tel: { mass: mass, temp: temp, grav: grav },
      recipe: {
        req: req,
        temp: opts.temp || null,
        press: opts.press || null,
        minSw: opts.minSw || 0,
        maxSw: opts.maxSw != null ? opts.maxSw : null,
        minDist: opts.minDist || 0
      },
      noRing: opts.noRing !== false
    };
  }

  var V8 = [
    // =========================================================================
    // BATCH 1: Star Wars & Sci-Fi Cinema Icons (10)
    // =========================================================================
    mk('tatooine_twin_suns', 'standard', 'Star Wars / Sci-Fi', 'twin-sun desert world', '',
      'An endless golden-ochre desert world crowned by twin blazing suns rising over dunes and a tiny sandcrawler.',
      ['#e8b46a', '#c47b3a', '#ffe066', '#ff8c42'], 0.8, '0.91 M\u2295', '326 K', '1.0 g',
      { rock: 2, silicon: 2, light: 2, solarwind: 1 }, { temp: 'flame', maxSw: 0.55 }),

    mk('hoth_ice_world', 'standard', 'Star Wars / Sci-Fi', 'frost trench world', '',
      'A snow-blind glacial world carved with frozen defense trenches, a glowing shield dome, and striding walkers.',
      ['#e8f4fc', '#9cc8e8', '#4a7fa8', '#7cf0ff'], 0.78, '0.84 M\u2295', '213 K', '1.1 g',
      { frost: 3, iron: 2, nitrogen: 1, magflux: 1 }, { temp: 'cryo', maxSw: 0.5 }),

    mk('endor_forest_moon', 'standard', 'Star Wars / Sci-Fi', 'redwood canopy moon', '',
      'A lush emerald forest moon ringed with towering redwood canopies and tiny lantern-lit treetop huts.',
      ['#388e5c', '#1e5b3a', '#8c5a32', '#ffe082'], 0.72, '0.24 M\u2295', '284 K', '0.85 g',
      { oxygen: 2, water: 1, carbon: 2, rock: 1, light: 1 }, { temp: 'ambient', maxSw: 0.55 }),

    mk('naboo_palace_world', 'standard', 'Star Wars / Sci-Fi', 'emerald palace world', '',
      'A serene azure-and-meadow world crowned by golden domed palaces above a glowing cyan plasma core.',
      ['#38a3b8', '#68c47a', '#f2c166', '#64f5ff'], 0.8, '1.02 M\u2295', '291 K', '1.0 g',
      { water: 2, plasma: 2, gold: 1, oxygen: 1 }, { temp: 'ambient', minSw: 0.65 }),

    mk('krypton_crystal_world', 'mythic', 'Comics / Sci-Fi', 'kryptonite shard world', 'cosmos',
      'A fracturing dark-steel world bursting with blazing neon-green crystal spires and floating emerald shards.',
      ['#2b3340', '#22ff66', '#a8ffbf', '#0e7a34'], 0.84, '3.6 M\u2295', '310 K', '2.5 g',
      { uranium: 2, silicon: 2, obsidian: 2, graviton: 2, plasma: 1 }, { press: 'crush', minSw: 0.9 }),

    mk('oa_lantern_core', 'mythic', 'Comics / Sci-Fi', 'emerald willpower world', 'cosmos',
      'An obsidian-and-jade citadel world encircled by a luminous emerald willpower ring and glowing lantern core.',
      ['#10b981', '#064e3b', '#6ee7b7', '#ffffff'], 0.84, '4.2 M\u2295', '295 K', '1.4 g',
      { aether: 2, light: 2, magflux: 2, primordial: 2, iron: 1 }, { temp: 'ambient', minSw: 1.0 }),

    mk('asgard_bifrost_realm', 'mythic', 'Comics / Fantasy', 'rainbow-bridge realm', 'cosmos',
      'A flat-topped golden-spired cosmic island floating in space, linked to the stars by a shimmering rainbow bridge.',
      ['#fbbf24', '#b45309', '#64748b', '#38bdf8'], 0.86, '2.4 M\u2295', '289 K', '1.2 g',
      { gold: 3, light: 2, aether: 2, rock: 1, solarwind: 1 }, { temp: 'ambient', minSw: 0.8 }),

    mk('knowhere_skull_station', 'secret', 'Comics / Sci-Fi', 'celestial skull world', 'dyson',
      'The colossal stone skull of an ancient cosmic titan turned into a neon-lit deep-space mining outpost.',
      ['#9ca3af', '#4b5563', '#38f2ff', '#d946ef'], 0.84, '0.18 M\u2295', '145 K', '0.42 g',
      { rock: 2, obsidian: 2, nebula: 2, iron: 1, light: 1 }, { press: 'crush', maxSw: 0.55 }),

    mk('lv426_derelict_moon', 'secret', 'Sci-Fi Cinema', 'xenomorph storm moon', 'dyson',
      'A brooding slate-teal storm moon wreathed in eerie acid-green mist with a crescent derelict ship on its ridge.',
      ['#364958', '#1b2836', '#a3ff12', '#7097a8'], 0.78, '0.68 M\u2295', '238 K', '0.86 g',
      { sulfur: 2, methane: 2, iron: 2, darkmatter: 1 }, { temp: 'cryo', minSw: 0.75 }),

    mk('millers_wave_world', 'secret', 'Sci-Fi Cinema', 'tidal mountain world', 'dyson',
      'A shallow mirror-ocean world swept by a mile-high curving wall of water beneath a glinting black hole.',
      ['#3b82f6', '#bae6fd', '#0f172a', '#fde68a'], 0.82, '1.3 M\u2295', '285 K', '1.3 g',
      { water: 3, graviton: 2, tachyon: 1, darkmatter: 1 }, { minSw: 0.95 }),

    // =========================================================================
    // BATCH 2: Video Game Worlds (10)
    // =========================================================================
    mk('popstar_kirby_world', 'standard', 'Video Games', 'five-point star world', '',
      'A cheerful glossy golden five-pointed star planet dotted with pastel meadows and an orbiting pink warp star.',
      ['#ffe047', '#f59e0b', '#ff80b5', '#7dd3fc'], 0.82, '0.55 M\u2295', '294 K', '0.7 g',
      { gold: 2, stardust: 2, light: 1, oxygen: 1 }, { temp: 'ambient', maxSw: 0.55 }),

    mk('mario_galaxy_planet', 'standard', 'Video Games', 'warp-pipe garden world', '',
      'A pocket-sized green planetoid sporting a chunky warp pipe, red polka-dot toadstool, and orbiting star bits.',
      ['#4ade80', '#16a34a', '#ef4444', '#fde047'], 0.78, '0.02 M\u2295', '292 K', '0.95 g',
      { rock: 1, water: 1, oxygen: 1, stardust: 2, gold: 1 }, { temp: 'ambient', minSw: 0.65 }),

    mk('sackboy_craft_world', 'standard', 'Video Games', 'stitched fabric planet', '',
      'A cozy patchwork denim-and-burlap craft planet held together with chunky X-stitches, buttons, and paper trees.',
      ['#60a5fa', '#d9a76a', '#ef4444', '#f8fafc'], 0.8, '0.04 M\u2295', '293 K', '0.8 g',
      { carbon: 2, silicon: 1, water: 1, stardust: 1, oxygen: 1 }, { temp: 'ambient', maxSw: 0.45 }),

    mk('majora_moon', 'secret', 'Video Games', 'looming grinning moon', 'dyson',
      'An ominous pockmarked stone moon with fiery amber eyes, furrowed rocky brows, and a massive toothy grimace.',
      ['#8c8279', '#574e47', '#ff5722', '#fff3c4'], 0.84, '0.12 M\u2295', '270 K', '0.9 g',
      { rock: 3, magma: 2, tachyon: 1, darkmatter: 1 }, { temp: 'flame', press: 'crush' }),

    mk('destiny_traveler_orb', 'secret', 'Video Games', 'cracked light sphere', 'dyson',
      'A colossal pearlescent white sphere etched with sacred rings, leaking luminous azure light from its fractured base.',
      ['#f8fafc', '#cbd5e1', '#38bdf8', '#fef08a'], 0.86, '1.0 M\u2295', '280 K', '1.0 g',
      { light: 3, aether: 2, silicon: 2, zeropoint: 1 }, { temp: 'ambient', maxSw: 0.4 }),

    mk('timber_hearth_mini', 'standard', 'Video Games', 'campfire pine planet', '',
      'A cozy miniature pine-covered world with bubbling blue geysers, a wooden launch tower, and a crackling campfire.',
      ['#3b7a57', '#60a5fa', '#d97706', '#fef08a'], 0.76, '0.004 M\u2295', '286 K', '0.6 g',
      { rock: 2, water: 2, magma: 1, oxygen: 1 }, { temp: 'ambient', maxSw: 0.45 }),

    mk('end_island_world', 'secret', 'Video Games', 'obsidian pillar world', 'dyson',
      'A pale yellow stone island floating in the void, ringed by tall black obsidian towers with pulsing magenta crystals.',
      ['#ede4a6', '#1e1b2e', '#ec4899', '#a855f7'], 0.82, '0.08 M\u2295', '120 K', '0.8 g',
      { obsidian: 3, rock: 2, aether: 2, darkenergy: 1 }, { temp: 'ambient', maxSw: 0.55 }),

    mk('zebes_metroid_world', 'secret', 'Video Games', 'crateria cavern world', 'dyson',
      'A jagged violet-and-moss cavern planet riddled with glowing tunnels and orbited by a translucent jelly-metroid.',
      ['#5b3a70', '#38a169', '#f97316', '#7fffe0'], 0.8, '1.6 M\u2295', '276 K', '1.4 g',
      { rock: 2, magma: 2, nebula: 1, primordial: 2 }, { temp: 'flame', minSw: 0.75 }),

    mk('pokeball_planet', 'standard', 'Video Games', 'capture sphere world', '',
      'A gleaming crimson-and-white split planet bound by a thick charcoal belt and a glowing center capture button.',
      ['#ef4444', '#ffffff', '#1f2329', '#7dd3fc'], 0.78, '0.15 M\u2295', '290 K', '1.0 g',
      { iron: 2, silicon: 2, light: 1, magma: 1 }, { temp: 'ambient', maxSw: 0.5 }),

    mk('pacman_maze_planet', 'standard', 'Video Games', 'arcade maze world', '',
      'A midnight-indigo globe wrapped in glowing electric-blue maze tracks, chomping yellow wedges, and neon ghosts.',
      ['#111827', '#2563eb', '#facc15', '#f43f5e'], 0.8, '0.25 M\u2295', '295 K', '0.9 g',
      { silicon: 2, magflux: 2, light: 2, gold: 1 }, { temp: 'ambient', minSw: 0.75 }),

    // =========================================================================
    // BATCH 3: Anime & Cartoon Icons (10)
    // =========================================================================
    mk('king_kai_planet', 'standard', 'Anime & Cartoons', 'tiny gravity planet', '',
      'An absurdly tiny bright-green grassy sphere with a winding yellow road, a pink domed bungalow, and a red coupe.',
      ['#65c466', '#f472b6', '#facc15', '#ef4444'], 0.68, '10x grav', '294 K', '10.0 g',
      { rock: 1, oxygen: 2, graviton: 2, water: 1 }, { press: 'crush', maxSw: 0.5 }),

    mk('planet_vegeta_world', 'secret', 'Anime & Cartoons', 'crimson warrior world', 'dyson',
      'A fierce blood-red world bristling with jagged mesas, ringed in golden battle-aura energy and streaking attack pods.',
      ['#c92a2a', '#7f1d1d', '#fde047', '#f97316'], 0.84, '10.0 M\u2295', '318 K', '10.0 g',
      { iron: 2, magma: 2, graviton: 2, plasma: 2 }, { temp: 'superheat', press: 'crush' }),

    mk('hueco_mundo_crescent', 'secret', 'Anime & Cartoons', 'endless crescent world', 'dyson',
      'A stark pale-dune twilight world beneath a massive inverted white crescent moon and gleaming fortress dome.',
      ['#e2e8f0', '#1e293b', '#94a3b8', '#ffffff'], 0.8, '0.88 M\u2295', '242 K', '1.0 g',
      { silicon: 2, darkmatter: 2, light: 2, aether: 1 }, { temp: 'cryo', maxSw: 0.45 }),

    mk('grand_line_world', 'standard', 'Anime & Cartoons', 'red-line ocean world', '',
      'A bright cerulean ocean globe split vertically by a jagged crimson cliff belt and crossed by a golden sea route.',
      ['#0ea5e9', '#dc2626', '#facc15', '#ffffff'], 0.82, '1.15 M\u2295', '297 K', '1.0 g',
      { water: 3, rock: 2, solarwind: 1, gold: 1 }, { temp: 'ambient', minSw: 0.7 }),

    mk('gem_homeworld', 'mythic', 'Anime & Cartoons', 'fractured gem world', 'cosmos',
      'A radiant pastel-cyan and rose-quartz planet split into two halves bridged by dazzling prismatic diamond beams.',
      ['#67e8f9', '#f472b6', '#fef08a', '#ffffff'], 0.86, '2.8 M\u2295', '288 K', '1.2 g',
      { silicon: 3, carbon: 2, light: 2, aether: 2, darkenergy: 1 }, { press: 'crush', minSw: 0.85 }),

    mk('ooo_crater_earth', 'secret', 'Anime & Cartoons', 'chunk-bitten earth', 'dyson',
      'A cheerful candy-and-forest Earth with a colossal circular crater bite blown cleanly out of one hemisphere.',
      ['#38bdf8', '#4ade80', '#f472b6', '#fde047'], 0.82, '0.82 M\u2295', '289 K', '0.95 g',
      { water: 2, oxygen: 2, uranium: 2, primordial: 1 }, { temp: 'flame', minSw: 0.65 }),

    mk('retro_ring_station', 'standard', 'Anime & Cartoons', 'retro tube planet', '',
      'A mint-and-crimson retro-future globe wrapped in glass transport tubes with a sleek seafoam delivery rocket.',
      ['#5eead4', '#e11d48', '#fef08a', '#cbd5e1'], 0.8, '1.0 M\u2295', '291 K', '1.0 g',
      { iron: 2, helium: 2, silicon: 1, plasma: 1 }, { temp: 'ambient', minSw: 0.8 }),

    mk('cyber_blood_moon', 'secret', 'Anime & Cartoons', 'neon-grid lunar world', 'dyson',
      'A crisp cratered moon bathed in electric magenta-and-cyan cyberpunk scanlines and holographic crescent rings.',
      ['#cbd5e1', '#f43f5e', '#22d3ee', '#1e1b4b'], 0.8, '0.012 M\u2295', '190 K', '0.16 g',
      { rock: 2, magflux: 2, plasma: 2, silicon: 1 }, { temp: 'cryo', minSw: 0.8 }),

    mk('bathhouse_sea_world', 'standard', 'Anime & Cartoons', 'endless rail-sea world', '',
      'A glassy sky-mirror ocean world crowned by a scarlet-roofed bathhouse and a miniature train skimming the waves.',
      ['#7dd3fc', '#dc2626', '#fde047', '#1e293b'], 0.8, '0.96 M\u2295', '290 K', '1.0 g',
      { water: 3, light: 2, aether: 1, iron: 1 }, { temp: 'ambient', maxSw: 0.45 }),

    mk('four_star_dragon_orb', 'mythic', 'Anime & Cartoons', 'four-star wish sphere', 'cosmos',
      'A translucent luminous amber-orange crystal orb holding four glowing crimson stars suspended inside its heart.',
      ['#ff9f1c', '#ffbf69', '#e63946', '#fff3b0'], 0.84, '7 Wishes', '305 K', '1.0 g',
      { gold: 2, light: 3, aether: 2, stardust: 2, primordial: 1 }, { temp: 'flame', maxSw: 0.45 }),

    // =========================================================================
    // BATCH 4: Classic Sci-Fi, Tabletop & Pop-Culture Icons (10)
    // =========================================================================
    mk('vulcan_forge_world', 'standard', 'Sci-Fi Classics', 'copper logic world', '',
      'A rust-copper arid desert planet with twin sculpted mesas, crisp heat bands, and a gleaming delta starship.',
      ['#d97757', '#9a3412', '#fed7aa', '#94a3b8'], 0.8, '1.25 M\u2295', '334 K', '1.4 g',
      { iron: 2, rock: 2, sulfur: 1, light: 1 }, { temp: 'flame', maxSw: 0.55 }),

    mk('magrathea_custom_world', 'secret', 'Sci-Fi Classics', 'custom-built planet', 'dyson',
      'A luxury designer planet half-finished on the factory floor: lush coastlines on the left, golden girders on the right.',
      ['#38bdf8', '#4ade80', '#facc15', '#475569'], 0.82, '1.0 M\u2295', '288 K', '1.0 g',
      { iron: 2, silicon: 2, gold: 2, water: 1, oxygen: 1 }, { temp: 'ambient', maxSw: 0.5 }),

    mk('sakaar_trash_world', 'secret', 'Comics / Sci-Fi', 'junkyard portal world', 'dyson',
      'A patchwork scrap-metal world crowned by a neon gladiator spire while swirling rainbow wormholes open overhead.',
      ['#a16207', '#ef4444', '#38bdf8', '#c084fc'], 0.84, '1.1 M\u2295', '302 K', '1.0 g',
      { iron: 2, rock: 2, nebula: 2, tachyon: 1, plasma: 1 }, { temp: 'ambient', minSw: 0.9 }),

    mk('vormir_eclipse_world', 'mythic', 'Comics / Sci-Fi', 'obsidian eclipse world', 'cosmos',
      'A brooding violet-black mountain world locked beneath a ghostly twin-ringed purple eclipse and golden soul-glow.',
      ['#1e1b4b', '#6d28d9', '#f59e0b', '#e9d5ff'], 0.84, '1.4 M\u2295', '220 K', '1.0 g',
      { obsidian: 2, darkmatter: 2, aether: 2, gold: 2, zeropoint: 1 }, { temp: 'cryo', maxSw: 0.45 }),

    mk('apokolips_firepits', 'secret', 'Comics / Sci-Fi', 'fire-pit iron world', 'dyson',
      'A brutal armored charcoal-iron world carved with geometric metal trenches erupting with blazing orange fire pits.',
      ['#27272a', '#52525b', '#f97316', '#fde047'], 0.84, '4.5 M\u2295', '680 K', '2.2 g',
      { iron: 3, obsidian: 2, magma: 2, sulfur: 1 }, { temp: 'superheat', press: 'crush' }),

    mk('catan_hex_planet', 'standard', 'Tabletop / Pop Culture', 'settler hex planet', '',
      'A cozy hexagonal-tile boardgame planet of wheat, forest, brick, sheep, and ore hexes with tiny orbiting dice.',
      ['#facc15', '#22c55e', '#ea580c', '#94a3b8'], 0.8, '10 VP', '291 K', '1.0 g',
      { rock: 2, carbon: 1, water: 1, gold: 1, oxygen: 1 }, { temp: 'ambient', maxSw: 0.5 }),

    mk('brick_stud_planet', 'standard', 'Toys / Pop Culture', 'toy-brick planet', '',
      'A cheerful primary-colored planet built from chunky interlocking plastic bricks and glossy cylindrical top studs.',
      ['#ef4444', '#facc15', '#2563eb', '#22c55e'], 0.78, '0.03 M\u2295', '293 K', '0.8 g',
      { carbon: 2, silicon: 2, iron: 1, light: 1 }, { press: 'crush', maxSw: 0.5 }),

    mk('companion_core_orb', 'secret', 'Video Games', 'personality core orb', 'dyson',
      'A sleek white-and-gunmetal spherical core with curved grip handles, a glowing blue optic eye, and a pink heart.',
      ['#f1f5f9', '#475569', '#38bdf8', '#f472b6'], 0.8, '0.005 M\u2295', '295 K', '0.4 g',
      { iron: 2, silicon: 2, magflux: 2, zeropoint: 1 }, { temp: 'ambient', maxSw: 0.5 }),

    mk('golden_triforce_world', 'mythic', 'Video Games', 'three-triangle relic world', 'cosmos',
      'A radiant emerald-and-azure legend world crowned by three floating golden equilateral triangles blazing with light.',
      ['#22c55e', '#0284c7', '#fde047', '#ffffff'], 0.86, '1.0 M\u2295', '290 K', '1.0 g',
      { gold: 3, light: 2, primordial: 2, aether: 2, water: 1 }, { temp: 'ambient', maxSw: 0.5 }),

    mk('checker_loop_planet', 'standard', 'Video Games', 'checkerboard loop world', '',
      'A hyper-fast green-and-checkerboard canyon world topped with a giant vertical loop-de-loop and floating gold rings.',
      ['#22c55e', '#b45309', '#fde047', '#38bdf8'], 0.82, '0.75 M\u2295', '294 K', '0.9 g',
      { rock: 2, oxygen: 1, gold: 2, solarwind: 1 }, { temp: 'ambient', minSw: 1.0 })
  ];

  V8.forEach(function (e) {
    PL.V6_LIST.push(e);
    PL.V6_BY[e.id] = e;
  });

  // Rebuild specificity-sorted matchers across ALL V6 + V7 + V8 entries so the most specific recipe always wins!
  function specificity(entry) {
    var r = entry.recipe, scoops = 0;
    Object.keys(r.req).forEach(function (k) { scoops += r.req[k]; });
    var tierBoost = entry.tier === 'mythic' ? 200 : entry.tier === 'secret' ? 100 : 0;
    return tierBoost + scoops * 10 + (r.temp ? 5 : 0) + (r.press ? 5 : 0) + (r.minSw ? 2 : 0) + (r.maxSw != null ? 2 : 0);
  }
  function matches(entry, c, swirl, E, distinct) {
    var r = entry.recipe;
    if (r.temp && E.temp !== r.temp) return false;
    if (r.press && E.pressure !== r.press) return false;
    if (r.minSw && swirl < r.minSw) return false;
    if (r.maxSw != null && swirl > r.maxSw) return false;
    if (r.minDist && distinct < r.minDist) return false;
    for (var k in r.req) if ((c[k] || 0) < r.req[k]) return false;
    return true;
  }
  function matchTier(list, c, swirl, E, distinct) {
    for (var i = 0; i < list.length; i++) if (matches(list[i], c, swirl, E, distinct)) return list[i].id;
    return null;
  }

  var ALL = PL.V6_LIST;
  var SORTED_MYTHIC = ALL.filter(function (e) { return e.tier === 'mythic'; }).sort(function (a, b) { return specificity(b) - specificity(a); });
  var SORTED_SECRET = ALL.filter(function (e) { return e.tier === 'secret'; }).sort(function (a, b) { return specificity(b) - specificity(a); });
  var SORTED_STD = ALL.filter(function (e) { return e.tier === 'standard'; }).sort(function (a, b) { return specificity(b) - specificity(a); });

  PL.V8_LIST = V8;
  PL.v6MatchMythic = function (c, swirl, E, distinct) { return matchTier(SORTED_MYTHIC, c, swirl, E, distinct); };
  PL.v6MatchSecret = function (c, swirl, E, distinct) { return matchTier(SORTED_SECRET, c, swirl, E, distinct); };
  PL.v6MatchStd = function (c, swirl, E, distinct) { return matchTier(SORTED_STD, c, swirl, E, distinct); };
})(typeof window !== 'undefined' ? window : globalThis);
