/* Planet Lab v7: 50 brand-new, 100% unique real-space, biome, impossible-physics,
   toy/food/craft, and pop-culture cosmic bodies (bringing Planet Lab to 210 total!).
   Extends PL.V6_LIST, PL.V6_BY, and specificity matchers automatically. */
(function (root) {
  'use strict';
  var PL = root.PL;
  if (!PL || !PL.V6_LIST) return;

  function mk(id, tier, easter, name, rareAnim, desc, pal, size, mass, temp, grav, req, opts) {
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
      easter: !!easter,
      origin: opts.origin || (easter ? 'Playful / Easter Egg' : (tier === 'mythic' ? 'Impossible Physics' : 'Real Space / Biome')),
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

  var V7 = [
    // =========================================================================
    // FAMILY 1: Exotic Real Worlds & Extreme Exoplanets (12)
    // =========================================================================
    mk('trappist_chain', 'standard', false, 'seven-sister world', '', 'A crimson-lit exoplanet whose sky holds a necklace of six sibling worlds locked in orbital resonance.',
      ['#e86f5c', '#4a9ec9', '#ffd166', '#9e3848'], 0.78, '0.92 M\u2295', '255 K', '0.93 g',
      { rock: 2, water: 2, stardust: 2, light: 1 }, { temp: 'ambient', minSw: 0.75 }),

    mk('corot_lava_ocean', 'standard', false, 'magma-tide world', '', 'Tidally locked: a blinding molten magma sea on its dayside meets jagged obsidian glaciers on the nightside.',
      ['#ff6b2b', '#ffd54f', '#2c3040', '#9bd4ff'], 0.78, '4.8 M\u2295', '2,200 K', '1.9 g',
      { magma: 2, obsidian: 2, frost: 1, rock: 1 }, { temp: 'superheat', maxSw: 0.45 }),

    mk('j1407_ring_halo', 'secret', false, 'eclipse ring giant', 'dyson', 'A turquoise-gold giant wrapped in deeply nested concentric ring gaps carved by a tiny shepherd moon.',
      ['#4cc9b0', '#f4d37e', '#1f5c6e', '#fff4d1'], 0.86, '14 M\u2643', '290 K', '3.1 g',
      { hydrogen: 2, methane: 2, silicon: 2, gold: 1, graviton: 1 }, { minSw: 1.05 }),

    mk('sub_neptune_cloud', 'standard', false, 'amber cloud world', '', 'Banded butterscotch-and-cobalt skies piled high with towering anvil thunderheads crackling with lightning.',
      ['#e5a44d', '#3e6bb5', '#fff2cc', '#7ce8ff'], 0.84, '5.4 M\u2295', '380 K', '1.45 g',
      { hydrogen: 2, ammonia: 2, magflux: 1, water: 1 }, { temp: 'flame', minSw: 0.7 }),

    mk('venus_super_rot', 'standard', false, 'chevron cloud world', '', 'A thick acid-gold atmosphere swept by a colossal sideways Y-shaped chevron cloud wave.',
      ['#f7d979', '#d99b38', '#995c1e', '#fff6cf'], 0.76, '0.82 M\u2295', '737 K', '0.90 g',
      { sulfur: 2, carbon: 2, oxygen: 1 }, { temp: 'flame', minSw: 0.85 }),

    mk('mercury_tail', 'standard', false, 'sodium-tail planet', '', 'A cratered iron-core planet streaming a glowing golden comet tail of vaporized sodium blown by solar wind.',
      ['#b5b9c4', '#7e8494', '#ffe066', '#ffb703'], 0.68, '0.055 M\u2295', '440 K', '0.38 g',
      { iron: 2, rock: 1, solarwind: 2, sulfur: 1 }, { temp: 'superheat' }),

    mk('ceres_bright_spots', 'standard', false, 'brine-spot dwarf', '', 'A charcoal-grey dwarf world crowned by dazzling white salt-crystal domes sparkling inside Occator Crater.',
      ['#696f7a', '#484d57', '#ffffff', '#aee7ff'], 0.66, '0.00016 M\u2295', '168 K', '0.029 g',
      { rock: 2, silicon: 1, water: 1, frost: 1 }, { temp: 'cryo', maxSw: 0.45 }),

    mk('phobos_grooves', 'standard', false, 'grooved potato moon', '', 'An irregular lumpy moon etched with parallel railroad-track tidal fractures and one oversized Stickney crater.',
      ['#9c8d82', '#6e6057', '#c4b4a8', '#453c36'], 0.64, '1\u00d710\u00b9\u2076 kg', '233 K', '0.0006 g',
      { rock: 2, iron: 1, graviton: 1 }, { press: 'crush', maxSw: 0.45 }),

    mk('europa_subsurface', 'standard', false, 'cracked ocean moon', '', 'An ivory ice shell crisscrossed by rust-red cracks with a cutaway revealing a glowing abyssal ocean below.',
      ['#f2ece1', '#b86c52', '#268bd2', '#6ef0ff'], 0.72, '0.008 M\u2295', '102 K', '0.13 g',
      { water: 2, frost: 2, iron: 1, primordial: 1 }, { temp: 'cryo' }),

    mk('chariklo_centaur', 'standard', false, 'ringed asteroid', '', 'A craggy, non-spherical icy centaur asteroid improbably wearing two razor-thin shimmering rings.',
      ['#8a7e77', '#59514d', '#d4f1ff', '#9be2ff'], 0.66, '7\u00d710\u00b9\u2078 kg', '70 K', '0.005 g',
      { comet: 2, rock: 2, stardust: 1 }, { temp: 'cryo', minSw: 0.9 }),

    mk('hot_neptune_comet', 'standard', false, 'bleeding gas world', '', 'An electric-blue Neptune skimming its star, losing a sweeping turquoise plume of evaporating gas.',
      ['#2676f2', '#4fd4ff', '#b8f7ff', '#163f91'], 0.82, '22 M\u2295', '1,100 K', '1.15 g',
      { hydrogen: 2, methane: 2, solarwind: 2 }, { temp: 'superheat', minSw: 0.7 }),

    mk('carbon_graphite', 'secret', false, 'emerald diamond crust', 'dyson', 'A dark-graphite world bursting with sharp glowing emerald-diamond mountain spires jutting into space.',
      ['#2d3340', '#19c37d', '#8efcd1', '#ffffff'], 0.78, '6.5 M\u2295', '980 K', '2.4 g',
      { carbon: 3, silicon: 2, obsidian: 1, graviton: 1 }, { press: 'crush', temp: 'flame' }),

    // =========================================================================
    // FAMILY 2: Bizarre Living & Biome Planets (10)
    // =========================================================================
    mk('coral_reef_world', 'standard', false, 'living reef world', '', 'A warm crystal-aqua ocean planet crowned by giant coral branches poking above the waves.',
      ['#28b8c9', '#ff7597', '#ff9f43', '#fff2b2'], 0.76, '1.1 M\u2295', '298 K', '0.96 g',
      { water: 2, oxygen: 2, primordial: 1, silicon: 1 }, { temp: 'ambient', minSw: 0.55 }),

    mk('mushroom_cap_world', 'standard', false, 'mycelium moon', '', 'A twilight violet planet sprouting giant spotted red-and-lavender toadstools around its rim.',
      ['#4b3d78', '#ef476f', '#c77dff', '#fff1d0'], 0.74, '0.62 M\u2295', '282 K', '0.72 g',
      { primordial: 2, nebula: 1, rock: 1, water: 1 }, { maxSw: 0.5 }),

    mk('floating_islands_world', 'secret', false, 'sky-archipelago world', 'eden', 'An azure air-core world orbited by chunky grass-topped sky islands spilling shimmering waterfalls into space.',
      ['#7bd3ff', '#5ec962', '#a8764c', '#ffffff'], 0.8, '0.88 M\u2295', '290 K', '0.82 g',
      { water: 2, rock: 2, oxygen: 2, graviton: 1, primordial: 1 }, { temp: 'ambient', minSw: 0.75 }),

    mk('sakura_blossom_world', 'standard', false, 'blossom world', '', 'A soft spring planet crowned with lush cherry-blossom trees shedding an endless orbiting ring of pink petals.',
      ['#a8e6cf', '#ff9ebb', '#ffd6e0', '#8d5b4c'], 0.76, '0.95 M\u2295', '289 K', '0.94 g',
      { primordial: 2, oxygen: 1, water: 1, light: 1 }, { minSw: 0.7 }),

    mk('giant_tree_world', 'secret', false, 'world-tree planet', 'eden', 'A mossy planet pierced by a towering cosmic Yggdrasil tree whose leafy golden canopy reaches into orbit.',
      ['#4ea854', '#8b5a2b', '#ffd166', '#90e0ef'], 0.8, '1.3 M\u2295', '292 K', '1.05 g',
      { primordial: 2, carbon: 2, water: 2, light: 1, aether: 1 }, { temp: 'ambient' }),

    mk('honeycomb_hive_world', 'standard', false, 'hex-hive planet', '', 'An amber-gold world tiled in crisp hexagonal honeycomb cells oozing golden nectar while tiny space-bees orbit.',
      ['#ffb703', '#fb8500', '#ffe699', '#3d2817'], 0.76, '0.78 M\u2295', '305 K', '0.84 g',
      { gold: 2, primordial: 1, sulfur: 1, oxygen: 1 }, { temp: 'ambient' }),

    mk('sandglass_desert', 'standard', false, 'mesa canyon world', '', 'A sunlit terracotta planet carved with stepped red-rock mesas, stone arches, and swirling dust devils.',
      ['#e07a5f', '#f2cc8f', '#b54836', '#fff1d6'], 0.74, '0.84 M\u2295', '328 K', '0.88 g',
      { rock: 2, silicon: 2, solarwind: 1 }, { temp: 'flame' }),

    mk('aurora_jellyfish_world', 'standard', false, 'sky-jelly ocean', '', 'A deep indigo atmospheric ocean where glowing neon pink and cyan sky-jellyfish drift in the clouds.',
      ['#2d2a6e', '#ff6bd6', '#56f0ff', '#a89cff'], 0.8, '2.4 M\u2295', '240 K', '1.2 g',
      { methane: 2, primordial: 1, magflux: 1, aether: 1 }, { temp: 'ambient' }),

    mk('frozen_lantern_world', 'standard', false, 'ice-lantern moon', '', 'A crystal-blue frozen moon holding warm glowing amber magma lanterns suspended beneath its ice shell.',
      ['#c9f0ff', '#7ac7eb', '#ff9f1c', '#fff3b0'], 0.72, '0.41 M\u2295', '155 K', '0.52 g',
      { frost: 2, magma: 1, light: 2 }, { temp: 'cryo' }),

    mk('biolum_jungle_moon', 'standard', false, 'neon canopy world', '', 'A midnight-emerald moon laced with glowing electric-mint river veins and towering fern fronds.',
      ['#153d38', '#38f2af', '#00b4d8', '#b8fff0'], 0.74, '0.67 M\u2295', '296 K', '0.76 g',
      { primordial: 2, oxygen: 1, magflux: 1, light: 1 }, { temp: 'ambient', maxSw: 0.55 }),

    // =========================================================================
    // FAMILY 3: Impossible Cosmic Physics & Mythic Wonders (10)
    // =========================================================================
    mk('kugelblitz_star', 'mythic', false, 'kugelblitz core', 'grb', 'A pitch-black singularity forged purely from six converging laser beams of blinding concentrated light.',
      ['#12141c', '#fff3a1', '#ffbe0b', '#ffffff'], 0.84, '10\u00b2\u2070 kg', '10\u00b9\u2079 K', '\u221e g',
      { light: 3, plasma: 2, zeropoint: 2, graviton: 1 }, { temp: 'superheat', press: 'crush', minSw: 1.0 }),

    mk('tesseract_world', 'mythic', false, '4d hypercube world', 'cosmos', 'A continuously folding four-dimensional hypercube pulsing with impossible cyan and magenta vertices.',
      ['#56f0ff', '#ff6bd6', '#a87bff', '#1e1b36'], 0.84, '4D mass', '0 K', 'i g',
      { silicon: 2, tachyon: 2, zeropoint: 2, aether: 2 }, { minSw: 0.9 }),

    mk('mobius_planet', 'mythic', false, 'm\u00f6bius ribbon world', 'cosmos', 'An impossible one-sided twisted loop of oceans and continents where a tiny moon circles forever on a single face.',
      ['#46a8f0', '#69d17b', '#ffd166', '#f2e8cf'], 0.84, '1.0 M\u2295', '288 K', '1.0 g',
      { water: 2, rock: 2, aether: 2, tachyon: 2, graviton: 1 }, { minSw: 1.0 }),

    mk('klein_bottle_core', 'mythic', false, 'klein anomaly', 'multiverse', 'A translucent studio-glass Klein bottle looping swirling violet starlight seamlessly back inside itself.',
      ['#c77dff', '#7b2cbf', '#e0fbfc', '#ff9ebb'], 0.82, '0.0 M\u2295', '2.7 K', '0 g',
      { silicon: 2, aether: 2, nebula: 2, zeropoint: 1, darkenergy: 1 }, { temp: 'cryo' }),

    mk('planck_star', 'mythic', false, 'planck bounce core', 'bose', 'An incandescent quantum crystal core bouncing back outward from inside a caged black-hole horizon.',
      ['#ffffff', '#70e4ff', '#ff5ca8', '#151824'], 0.82, '10\u2078 kg', '10\u00b3\u00b2 K', '10\u00b9\u2075 g',
      { neutron: 2, zeropoint: 2, strange: 2, light: 2 }, { press: 'crush', minSw: 0.95 }),

    mk('cosmic_compass', 'secret', false, 'pulsar astrolabe', 'dyson', 'An antique brass-and-ivory armillary sphere with spinning golden meridian rings around a glowing pulsar heart.',
      ['#f2c14e', '#c98a2b', '#7be3ff', '#fff9e6'], 0.84, '1.4 M\u2609', '8,000 K', '2\u00d710\u00b9\u00b9 g',
      { gold: 2, iron: 2, neutron: 1, light: 1, aether: 1 }, { minSw: 0.85 }),

    mk('prism_nebula_world', 'secret', false, 'refraction prism', 'cosmos', 'A razor-sharp floating glass prism splitting a crisp starbeam into a vibrant fan of rainbow light.',
      ['#e6f8ff', '#ff595e', '#ffca3a', '#1982c4'], 0.8, '0.3 M\u2295', '180 K', '0.2 g',
      { silicon: 2, light: 2, frost: 1, aether: 1 }, { temp: 'ambient' }),

    mk('yin_yang_binary', 'secret', false, 'tidal harmony orb', 'binary', 'Luminous pearl-white and starry obsidian hemispheres locked in a perpetually swirling cosmic yin-yang.',
      ['#fffdf7', '#1f2329', '#7be3ff', '#ffd166'], 0.8, '2.0 M\u2295', '273 K', '1.0 g',
      { light: 2, darkmatter: 2, aether: 1, water: 1 }, { minSw: 0.8 }),

    mk('echo_mirror_world', 'mythic', false, 'mirror dimension', 'cosmos', 'Split right down the meridian: a sunny blue-green Earth on the left, an inverted neon wireframe realm on the right.',
      ['#4ea8de', '#64cc78', '#ff3b9a', '#151326'], 0.84, '\u00b11.0 M\u2295', '288 K', '\u00b11 g',
      { water: 2, rock: 2, darkmatter: 2, silicon: 2, aether: 1 }, { press: 'crush' }),

    mk('gravity_lens_orb', 'mythic', false, 'spacetime grid well', 'cosmos', 'A crystalline lensing orb nestled inside a deep 3D glowing neon spacetime grid funnel.',
      ['#38bdf8', '#c084fc', '#f8fafc', '#13162b'], 0.86, '50 M\u2609', '3 K', '10\u2079 g',
      { graviton: 3, darkmatter: 2, light: 2, zeropoint: 1 }, { press: 'crush', minSw: 0.8 }),

    // =========================================================================
    // FAMILY 4: Playful Toy, Food & Craft Worlds (10)
    // =========================================================================
    mk('ramen_bowl_world', 'standard', true, 'cosmic ramen bowl', '', 'A glossy red-and-black ceramic bowl brimming with golden broth, wavy noodles, narutomaki, egg, and chopsticks.',
      ['#e63946', '#ffd166', '#fff8e7', '#2b2d42'], 0.78, '0.0001 M\u2295', '355 K', '0.05 g',
      { water: 2, magma: 1, carbon: 1, oxygen: 1 }, { temp: 'flame', maxSw: 0.55 }),

    mk('boba_tea_planet', 'standard', true, 'boba milk-tea orb', '', 'A creamy caramel milk-tea planet with glossy dark tapioca pearls bouncing at the bottom and a giant striped straw.',
      ['#e8c39e', '#b57c4a', '#3d251e', '#ff8fab'], 0.76, '0.0002 M\u2295', '278 K', '0.04 g',
      { water: 2, frost: 1, carbon: 2 }, { temp: 'cryo', maxSw: 0.55 }),

    mk('pizza_planet', 'standard', true, 'pepperoni pie world', '', 'A golden-crust cheesy pizza planet topped with crisp pepperoni and basil, with one slice gently lifting into orbit.',
      ['#f4a261', '#ffe066', '#d62828', '#52b788'], 0.78, '0.0003 M\u2295', '420 K', '0.06 g',
      { sulfur: 1, magma: 1, carbon: 2, oxygen: 1 }, { temp: 'flame', minSw: 0.65 }),

    mk('gumball_machine', 'standard', true, 'cosmic gumball orb', '', 'A clear studio-glass globe packed with bright glossy gumballs perched on a cherry-red retro pedestal.',
      ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'], 0.78, '0.0005 M\u2295', '294 K', '0.08 g',
      { silicon: 2, light: 1, iron: 1, carbon: 1 }, { temp: 'ambient' }),

    mk('rubiks_planet', 'secret', true, 'puzzle cube world', 'dyson', 'A vibrant 3\u00d73 isometric Rubik\u2019s cube world whose middle slice smoothly twists through six bold colors.',
      ['#e63946', '#1d70f2', '#ffca3a', '#43aa8b'], 0.8, '0.002 M\u2295', '293 K', '0.12 g',
      { silicon: 2, carbon: 2, light: 2, magflux: 1 }, { minSw: 0.85 }),

    mk('d20_icosahedron', 'secret', true, 'critical d20 world', 'dyson', 'A faceted metallic-violet twenty-sided tabletop die floating in starlight with a glowing golden 20.',
      ['#7c3aed', '#a78bfa', '#fde047', '#3b1d7a'], 0.8, '20 M\u2295', '295 K', '1.20 g',
      { obsidian: 2, gold: 2, silicon: 1, aether: 1 }, { press: 'crush' }),

    mk('yarn_ball_world', 'standard', true, 'knitted yarn planet', '', 'A cozy coral-and-cream ball of wound yarn pierced by crossed wooden knitting needles and an orbiting thread.',
      ['#ff758f', '#ffccd5', '#c97b4b', '#fff0f3'], 0.74, '0.0001 M\u2295', '296 K', '0.03 g',
      { nebula: 2, carbon: 1, primordial: 1 }, { minSw: 0.9 }),

    mk('pinata_star', 'standard', true, 'fiesta pi\u00f1ata star', '', 'A joyful seven-pointed spiked crepe-paper star pi\u00f1ata fluttering rainbow paper streamers and confetti.',
      ['#ff4d94', '#ffbe0b', '#3a86ff', '#06d6a0'], 0.78, '0.0002 M\u2295', '298 K', '0.05 g',
      { helium: 2, light: 2, stardust: 1 }, { minSw: 0.85 }),

    mk('vinyl_record_world', 'standard', true, 'cosmic vinyl disc', '', 'A glossy grooved black LP record with a coral label spinning beneath a metallic tonearm as music notes drift off.',
      ['#262936', '#ff6b6b', '#ffd166', '#e2e8f0'], 0.82, '0.0004 M\u2295', '292 K', '0.07 g',
      { obsidian: 2, carbon: 1, iron: 1, solarwind: 1 }, { minSw: 1.05 }),

    mk('lava_cake_world', 'standard', true, 'molten brownie moon', '', 'A rich chocolate frosted moon dusted with sugar, oozing a warm glowing caramel-lava river with a mint sprig on top.',
      ['#5c3317', '#ff9f1c', '#fff8eb', '#4cc964'], 0.74, '0.0002 M\u2295', '345 K', '0.05 g',
      { carbon: 2, magma: 2, frost: 1 }, { temp: 'flame' }),

    // =========================================================================
    // FAMILY 5: Iconic Sci-Fi & Pop-Culture Easter Eggs (8)
    // =========================================================================
    mk('treasure_planet_orb', 'secret', true, 'celestial map sphere', 'dyson', 'An etched golden-brass orb engraved with glowing holographic turquoise star-map circuits and rotating seams.',
      ['#e8b948', '#a6741e', '#48f0e8', '#fff3c4'], 0.82, '1.5 M\u2295', '300 K', '1.1 g',
      { gold: 2, silicon: 2, aether: 1, light: 1, magflux: 1 }, { minSw: 0.7 }),

    mk('namek_world', 'secret', true, 'emerald triple-sun world', 'binary', 'A vivid mint-green ocean planet with turquoise continents, blue-green Ajissa trees, and three bright suns.',
      ['#5eead4', '#22c55e', '#fde047', '#f59e0b'], 0.8, '1.15 M\u2295', '296 K', '1.0 g',
      { water: 2, oxygen: 2, primordial: 2, light: 2 }, { temp: 'flame', minSw: 0.65 }),

    mk('gallifrey_citadel', 'secret', true, 'burnt-orange citadel', 'cosmos', 'A burnt-orange world crowned by a shining glass-domed citadel surrounded by rotating circular time-glyphs.',
      ['#e06d38', '#a83c1c', '#ffe8a3', '#a6f4ff'], 0.82, '1.4 M\u2295', '302 K', '1.1 g',
      { rock: 2, silicon: 2, tachyon: 2, gold: 1 }, { temp: 'ambient', minSw: 0.75 }),

    mk('solaris_ocean', 'secret', true, 'thinking plasma sea', 'cosmos', 'An opalescent sentient ocean planet sculpting smooth, shifting geometric wave spires out of its own living sea.',
      ['#7b61ff', '#ff7eb6', '#64dfdf', '#ffffff'], 0.82, '2.2 M\u2295', '286 K', '1.3 g',
      { water: 2, plasma: 2, aether: 2, primordial: 1 }, { maxSw: 0.5 }),

    mk('ego_living_planet', 'secret', true, 'bearded living world', 'cosmos', 'A cobalt-and-violet living planet laced with glowing cyan circuitry, bright celestial eyes, and a silver stardust beard.',
      ['#3b4cca', '#7b2cbf', '#48f0ff', '#e2e8f0'], 0.84, '3.1 M\u2295', '290 K', '1.0 g',
      { primordial: 2, magflux: 2, stardust: 2, aether: 1 }, { temp: 'ambient' }),

    mk('paper_lantern_moon', 'standard', true, 'festival lantern world', '', 'A glowing ribbed vermilion paper sky lantern capped in gold trim, trailing fireflies and a swaying silk tassel.',
      ['#ef4444', '#f97316', '#fde047', '#fff7ed'], 0.76, '0.0001 M\u2295', '330 K', '0.02 g',
      { light: 2, helium: 1, gold: 1, carbon: 1 }, { temp: 'flame', maxSw: 0.55 }),

    mk('tetris_block_world', 'secret', true, 'tetromino core world', 'dyson', 'A spherical core assembled out of interlocking colorful Tetris pieces with a fresh glowing tetromino dropping in.',
      ['#38bdf8', '#facc15', '#a855f7', '#ef4444'], 0.8, '0.4 M\u2295', '290 K', '0.5 g',
      { silicon: 2, iron: 2, light: 1, graviton: 1 }, { press: 'crush', minSw: 0.6 }),

    mk('pixel_planet_8bit', 'secret', true, '8-bit sprite world', 'dyson', 'A chunky retro 16\u00d716 pixel-art Earth rendered in crisp stair-step squares with blocky white clouds and a 3-pixel moon.',
      ['#3b82f6', '#4ade80', '#ffffff', '#fde047'], 0.78, '8 bits', '288 K', '1.0 g',
      { silicon: 3, water: 1, rock: 1, oxygen: 1 }, { maxSw: 0.5 })
  ];

  // Clean out accidental zero entries like neon: 0
  V7.forEach(function (e) {
    Object.keys(e.recipe.req).forEach(function (k) {
      if (!e.recipe.req[k]) delete e.recipe.req[k];
    });
    PL.V6_LIST.push(e);
    PL.V6_BY[e.id] = e;
  });

  // Rebuild specificity-sorted matchers across ALL V6 + V7 entries so the most specific recipe always wins!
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

  PL.V7_LIST = V7;
  PL.v6MatchMythic = function (c, swirl, E, distinct) { return matchTier(SORTED_MYTHIC, c, swirl, E, distinct); };
  PL.v6MatchSecret = function (c, swirl, E, distinct) { return matchTier(SORTED_SECRET, c, swirl, E, distinct); };
  PL.v6MatchStd = function (c, swirl, E, distinct) { return matchTier(SORTED_STD, c, swirl, E, distinct); };
})(typeof window !== 'undefined' ? window : globalThis);
