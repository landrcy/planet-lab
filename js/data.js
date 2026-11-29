/* Planet Lab: ingredients (real space stuff), discovery types (+ super secret recipes), and mixing rules. */
(function (root) {
  'use strict';
  var PL = root.PL;

  // Swatch art: CSS backgrounds layered over each ingredient colour.
  var W = 'rgba(255,255,255,';
  function gas(c) { return 'radial-gradient(circle at 30% 30%,' + W + '.6) 0 15%,transparent 16%),radial-gradient(circle at 68% 62%,' + W + '.45) 0 11%,transparent 12%),radial-gradient(circle at 40% 78%,' + W + '.35) 0 7%,transparent 8%),' + c; }
  function sparkle(c) { return 'radial-gradient(circle at 25% 30%,#fff 0 5%,transparent 6%),radial-gradient(circle at 70% 25%,#fff8 0 4%,transparent 5%),radial-gradient(circle at 60% 70%,#fff 0 6%,transparent 7%),radial-gradient(circle at 30% 75%,#a8741a 0 4%,transparent 5%),radial-gradient(circle at 82% 52%,#a8741a 0 3%,transparent 4%),' + c; }
  function cloud(c) { return 'radial-gradient(ellipse at 35% 45%,' + W + '.55) 0 22%,transparent 23%),radial-gradient(ellipse at 62% 55%,' + W + '.4) 0 25%,transparent 26%),radial-gradient(ellipse at 50% 30%,' + W + '.3) 0 18%,transparent 19%),' + c; }
  function glow(c) { return 'radial-gradient(circle at 50% 50%,#fff 0 18%,' + c + ' 55%,' + PL.shade(c, -0.15) + ' 100%)'; }
  function ice(c) { return 'linear-gradient(135deg,transparent 0 30%,' + W + '.7) 30% 38%,transparent 38% 52%,' + W + '.5) 52% 57%,transparent 57%),' + c; }
  function speck(c, d) { d = d || PL.shade(c, -0.3); return 'radial-gradient(circle at 25% 30%,' + d + ' 0 6%,transparent 7%),radial-gradient(circle at 70% 40%,' + d + ' 0 5%,transparent 6%),radial-gradient(circle at 45% 72%,' + d + ' 0 7%,transparent 8%),radial-gradient(circle at 80% 78%,' + d + ' 0 4%,transparent 5%),' + c; }
  function metal(c) { return 'linear-gradient(135deg,' + PL.shade(c, 0.45) + ' 0%,' + c + ' 35%,' + PL.shade(c, -0.25) + ' 60%,' + PL.shade(c, 0.35) + ' 100%)'; }
  function lava(c) { return 'radial-gradient(ellipse at 30% 35%,#ffd34a 0 14%,transparent 15%),radial-gradient(ellipse at 68% 64%,#ffb03a 0 18%,transparent 19%),radial-gradient(circle at 75% 25%,#ffd34a 0 8%,transparent 9%),' + c; }
  function facet(c) { return 'conic-gradient(from 30deg at 45% 55%,#565b66,#2b2e35,#6b717d,#30333a,#4a4f59,#565b66)'; }

  // tool: 'beaker' (mini beaker pour), 'dropper' (glass pipette drops), 'scoop' (lab scoop chunks/crystals/dust)
  var ING = [
    // basics
    { id: 'hydrogen', name: 'Hydrogen', tab: 'basics', tool: 'beaker', color: '#ffb3c7', css: gas('#ffb3c7'), buoy: -1, snd: 'fizz', p: { gas: 1, fuel: 1, mass: .3 }, fact: 'About 74% of all the normal matter in the universe is hydrogen.' },
    { id: 'helium', name: 'Helium', tab: 'basics', tool: 'beaker', color: '#ffe08a', css: gas('#ffe08a'), buoy: -1, snd: 'fizz', p: { gas: 1, mass: .3 }, fact: 'Most helium was made in the first few minutes after the Big Bang.' },
    { id: 'stardust', name: 'Stardust', tab: 'basics', tool: 'scoop', kind: 'dust', color: '#f6c453', css: sparkle('#f6c453'), buoy: .3, sparkle: 1, p: { dust: 1, rock: .3, mass: .3 }, fact: 'Tiny grains blown out of dying stars. Your atoms were made this way.' },
    { id: 'nebula', name: 'Nebula Gas', tab: 'basics', tool: 'beaker', color: '#c9a7ff', css: cloud('#c9a7ff'), buoy: -.6, snd: 'fizz', p: { gas: .6, cloud: 1, mass: .2 }, fact: 'Nebulae are giant clouds of gas and dust where new stars are born.' },
    { id: 'plasma', name: 'Plasma', tab: 'basics', tool: 'beaker', color: '#ff7a59', css: glow('#ff7a59'), buoy: -.4, glow: 1, p: { heat: 1, fuel: .6, mass: .2 }, fact: 'Gas so hot its electrons are torn off. Stars are made of it.' },
    { id: 'light', name: 'Light', tab: 'basics', tool: 'dropper', color: '#fff3b8', css: glow('#fff3b8'), buoy: -.8, glow: 1, sparkle: 1, p: { light: 1, heat: .3 }, fact: 'Sunlight takes about 8 minutes to reach Earth.' },
    // ices & gases
    { id: 'water', name: 'Water Ice', tab: 'ices', tool: 'scoop', kind: 'ice', color: '#8fd3ff', css: ice('#8fd3ff'), buoy: .2, snd: 'ice', p: { ice: 1, water: 1, mass: .5 }, fact: 'Water ice is all over the outer solar system, even in shadowed craters on the Moon.' },
    { id: 'methane', name: 'Methane', tab: 'ices', tool: 'dropper', color: '#6ad1c4', css: gas('#6ad1c4'), buoy: -.5, snd: 'fizz', p: { gas: .6, ice: .5, blue: 1, mass: .4 }, fact: 'Methane in their air is what turns Uranus and Neptune blue.' },
    { id: 'ammonia', name: 'Ammonia', tab: 'ices', tool: 'dropper', color: '#e4eeb4', css: cloud('#e4eeb4'), buoy: -.3, snd: 'fizz', p: { gas: .5, ice: .5, mass: .4 }, fact: 'Jupiter\u2019s top layer of clouds is made of ammonia ice crystals.' },
    { id: 'comet', name: 'Comet Ice', tab: 'ices', tool: 'scoop', kind: 'ice', color: '#cfe6fb', css: speck(ice('#cfe6fb'), '#7d8fa3'), buoy: .1, snd: 'ice', p: { ice: 1, comet: 1, dust: .3, mass: .4 }, fact: 'Comets are dirty snowballs left over from when the planets formed.' },
    { id: 'frost', name: 'CO\u2082 Frost', tab: 'ices', tool: 'scoop', kind: 'ice', color: '#eef3fa', css: ice('#eef3fa'), buoy: .1, snd: 'ice', p: { ice: .8, mass: .4 }, fact: 'Mars has polar caps of frozen carbon dioxide (dry ice).' },
    // rock & metal
    { id: 'rock', name: 'Silicate Rock', tab: 'rock', tool: 'scoop', kind: 'chunk', color: '#c49a6c', css: speck('#c49a6c'), buoy: .8, p: { rock: 1, mass: 1 }, fact: 'Silicate rock is silicon and oxygen bonded together. It makes up most of Earth\u2019s crust and mantle.' },
    { id: 'iron', name: 'Iron-Nickel', tab: 'rock', tool: 'scoop', kind: 'chunk', color: '#8a8f98', css: metal('#8a8f98'), buoy: 1, snd: 'metal', p: { metal: 1, mass: 1.4 }, fact: 'Earth\u2019s core is iron and nickel, about as hot as the surface of the Sun.' },
    { id: 'magma', name: 'Magma', tab: 'rock', tool: 'beaker', color: '#ff6a3d', css: lava('#e2452a'), buoy: .6, glow: 1, p: { rock: .6, heat: .8, lava: 1, mass: .9 }, fact: 'Io, a moon of Jupiter, has over 400 active volcanoes.' },
    { id: 'carbon', name: 'Carbon', tab: 'rock', tool: 'scoop', kind: 'gem', color: '#3a3d45', css: facet(), buoy: .5, p: { carbon: 1, mass: .8 }, fact: 'Squeeze carbon hard enough and it becomes diamond. Some planets might be mostly diamond.' },
    { id: 'sulfur', name: 'Sulfur', tab: 'rock', tool: 'scoop', kind: 'dust', color: '#f3d34a', css: speck('#f3d34a', '#c79a1d'), buoy: .4, p: { rock: .4, lava: .5, mass: .6 }, fact: 'Sulfur paints Io yellow and fills the clouds of Venus with acid.' },
    // exotic
    { id: 'darkmatter', name: 'Dark Matter', tab: 'exotic', tool: 'dropper', color: '#25204a', css: speck('#25204a', '#5a4fa0'), buoy: .2, p: { dark: 1, mass: 2 }, fact: 'Nobody can see it, but there is about five times more of it than normal matter.' },
    { id: 'darkenergy', name: 'Dark Energy', tab: 'exotic', tool: 'beaker', color: '#3a1c6e', css: glow('#3a1c6e').replace('#fff 0 18%', '#9a6bff 0 14%'), buoy: -1, glow: 1, p: { energy: 1 }, fact: 'About 70% of the universe. It pushes everything apart faster and faster.' },
    { id: 'antimatter', name: 'Antimatter', tab: 'exotic', tool: 'dropper', color: '#ff3fb4', css: glow('#ff3fb4'), buoy: 0, glow: 1, p: { anti: 1 }, fact: 'When antimatter touches normal matter, both vanish in a flash of pure energy.' },
    { id: 'neutron', name: 'Neutron Star Matter', tab: 'exotic', tool: 'dropper', color: '#dfe9ff', css: 'radial-gradient(circle at 50% 50%,#fff 0 22%,#c9dbff 23% 34%,#dfe9ff 35% 100%)', buoy: 1, glow: 1, p: { neutron: 1, mass: 3 }, fact: 'One teaspoon of neutron star weighs about as much as a mountain.' },
    { id: 'strange', name: 'Strange Matter', tab: 'exotic', tool: 'dropper', color: '#7be3a0', css: 'linear-gradient(135deg,#7be3a0,#6ec6ff 35%,#c79bff 65%,#7be3a0)', buoy: .6, p: { strange: 1, mass: 2.5 }, fact: 'A theoretical soup of quarks that might hide inside the densest stars.' },
    { id: 'mhydrogen', name: 'Metallic Hydrogen', tab: 'exotic', tool: 'beaker', color: '#c3c8d3', css: metal('#c3c8d3'), buoy: .4, snd: 'metal', p: { gas: .7, metal: .4, fuel: .4, mass: .8 }, fact: 'Under crushing pressure deep inside Jupiter, hydrogen becomes a liquid metal.' },
    { id: 'gold', name: 'Kilonova Gold', tab: 'exotic', tool: 'scoop', kind: 'dust', color: '#f2b630', css: metal('#f2b630'), buoy: .9, snd: 'metal', sparkle: 1, p: { gold: 1, metal: .6, mass: 1.2 }, fact: 'Much of the universe\u2019s gold may be forged when two neutron stars collide.' }
  ];
  var BY = {}; ING.forEach(function (g) { BY[g.id] = g; });

  var TABS = [{ id: 'basics', name: 'basics' }, { id: 'ices', name: 'ices & gases' }, { id: 'rock', name: 'rock & metal' }, { id: 'exotic', name: 'exotic' }];

  // Discovery book entries. order = book order. secret = super-secret recipes with rare unlock animations.
  var TYPES = [
    { id: 'rocky_planet', name: 'rocky planet', hint: 'rock and metal, swirled into a ball', desc: 'Solid ground, a metal heart, and plenty of craters.' },
    { id: 'ocean_planet', name: 'ocean planet', hint: 'rock, with a lot of water', desc: 'Blue seas, green land, drifting clouds. Feels familiar.' },
    { id: 'ice_world', name: 'ice world', hint: 'mostly frozen stuff', desc: 'A frozen shell cracked like a frosted window.' },
    { id: 'lava_world', name: 'lava world', hint: 'something molten', desc: 'A crust floating on glowing rivers of magma.' },
    { id: 'gas_giant', name: 'gas giant', hint: 'lots of light gases', desc: 'Bands of wind wider than whole planets.' },
    { id: 'ice_giant', name: 'ice giant', hint: 'a gas giant, but blue', desc: 'Methane skies over a slushy, icy deep.' },
    { id: 'diamond_planet', name: 'diamond planet', hint: 'squeeze a lot of carbon', desc: 'A world crystallised into one enormous gem.' },
    { id: 'gold_world', name: 'gold world', hint: 'rich. really rich.', desc: 'Forged from the leftovers of colliding neutron stars.' },
    { id: 'star', name: 'star', hint: 'fuel plus fire', desc: 'A ball of plasma fusing hydrogen into light.' },
    { id: 'white_dwarf', name: 'white dwarf', hint: 'a star with no hydrogen left', desc: 'The hot, glowing core a star leaves behind.' },
    { id: 'neutron_star', name: 'neutron star', hint: 'a teaspoon weighs a mountain', desc: 'A city-sized ball heavier than the Sun.' },
    { id: 'pulsar', name: 'pulsar', hint: 'a neutron star, spun fast', desc: 'A cosmic lighthouse sweeping beams across space.' },
    { id: 'strange_star', name: 'strange star', hint: 'something strange', desc: 'Made of loose quarks. Maybe. Nobody is sure these exist.' },
    { id: 'black_hole', name: 'black hole', hint: 'heavy and dark', desc: 'Not even light gets out. The disk glows as it falls in.' },
    { id: 'galaxy', name: 'galaxy', hint: 'dark matter and stardust, swirled hard', desc: 'Billions of tiny stars, caught in a glass ball.' },
    { id: 'nebula', name: 'nebula', hint: 'gas clouds, barely mixed', desc: 'A star nursery, bottled.' },
    { id: 'comet', name: 'comet', hint: 'a dirty snowball', desc: 'Ice and dust with a tail that always points away from the light.' },
    { id: 'asteroid', name: 'asteroid', hint: 'don\u2019t swirl the rock', desc: 'A lumpy leftover that never quite became a planet.' },
    { id: 'wormhole', name: 'wormhole', hint: 'strange matter meets dark energy', desc: 'A shortcut through space. Please don\u2019t fall in.' },
    { id: 'antistar', name: 'antistar', hint: 'nothing but antimatter', desc: 'A mirror-star. Don\u2019t let it touch anything.' },
    { id: 'annihilation', name: 'annihilation', hint: 'matter, meet antimatter', desc: 'Matter + antimatter = pure energy. Beaker\u2019s empty now.' },
    // Super secret combinations (rare unlock animations!)
    { id: 'dyson_sphere', name: 'dyson sphere', secret: true, rareAnim: 'dyson', hint: 'cage a star in double iron, double gold, and metallic hydrogen', desc: 'A whole star wrapped in gleaming brass collector rings.' },
    { id: 'quasar', name: 'quasar', secret: true, rareAnim: 'quasar', hint: 'double dark matter & neutron matter, fed plasma, light, and dark energy', desc: 'A supermassive black hole outshining an entire galaxy.' },
    { id: 'living_earth', name: 'pale blue dot', secret: true, rareAnim: 'earth', hint: 'rock, iron, magma, carbon, double water, stardust, and light', desc: 'A living blue world with a tiny cratered moon in tow.' },
    { id: 'supernova', name: 'supernova', secret: true, rareAnim: 'supernova', hint: 'a star packed with helium, iron, gold, sulfur, nebula, and stardust', desc: 'A dying giant exploding into a rainbow of brand-new elements.' },
    { id: 'cosmic_egg', name: 'cosmic marble', secret: true, rareAnim: 'cosmos', hint: 'ten different cosmic ingredients swirled together with light and dark', desc: 'An entire miniature universe, spinning quietly in glass.' }
  ];
  var TYPE = {}; TYPES.forEach(function (t) { TYPE[t.id] = t; });

  function counts(list) { var c = {}; list.forEach(function (id) { c[id] = (c[id] || 0) + 1; }); return c; }
  function recipeKey(list) { return (list || []).slice().sort().join('+'); }
  function props(list) {
    var P = { gas: 0, fuel: 0, mass: 0, dust: 0, rock: 0, cloud: 0, heat: 0, light: 0, ice: 0, water: 0, blue: 0, comet: 0, metal: 0, lava: 0, carbon: 0, dark: 0, energy: 0, anti: 0, neutron: 0, strange: 0, gold: 0 };
    list.forEach(function (id) { var p = BY[id].p; for (var k in p) P[k] += p[k]; });
    return P;
  }

  // Annihilation check happens when ingredients go in; this classifies a finished pour.
  function classify(list, swirl) {
    var c = counts(list), P = props(list), n = list.length;
    var distinct = Object.keys(c).length;
    var solids = P.rock + P.metal + P.carbon + P.gold;
    var fuel = P.fuel + P.heat * 0.5 + P.light * 0.5;
    var out = { type: 'asteroid', variant: '' };
    function T(t, v) { out.type = t; out.variant = v || ''; return out; }
    if (!n) return out;
    if (c.antimatter) return T(c.antimatter === n ? 'antistar' : 'annihilation');

    // --- Super secret recipes (checked first so deliberate combos always reward the finder!) ---
    if (distinct >= 10 && c.light && (c.darkmatter || c.darkenergy) && swirl >= 0.35) return T('cosmic_egg');
    if ((c.darkmatter || 0) >= 2 && (c.neutron || 0) >= 2 && c.plasma && c.light && c.darkenergy && swirl >= 0.5) return T('quasar');
    if (c.hydrogen && c.plasma && c.light && (c.iron || 0) >= 2 && (c.gold || 0) >= 2 && c.mhydrogen && swirl >= 0.45) return T('dyson_sphere');
    if (c.rock && c.iron && (c.water || 0) >= 2 && c.magma && c.carbon && c.light && c.stardust && swirl >= 0.35) return T('living_earth');
    if (c.hydrogen && c.helium && c.plasma && c.iron && c.gold && c.sulfur && c.nebula && c.stardust && swirl >= 0.45) return T('supernova');

    // --- Standard recipes ---
    if (c.darkenergy && c.strange) return T('wormhole');
    if (c.neutron && c.darkmatter) return T('black_hole');
    if (P.mass >= 11 && (c.darkmatter || c.neutron || c.strange)) return T('black_hole');
    if ((c.darkmatter || 0) >= 1 && (c.stardust || 0) >= 1 && swirl >= 0.65 && solids < 2.5) return T('galaxy');
    if (c.neutron) return T(swirl >= 0.7 ? 'pulsar' : 'neutron_star');
    if (c.strange) return T('strange_star');
    if (c.darkenergy && c.darkenergy * 2 >= n) return T('nebula', 'dispersed');
    if (c.hydrogen && fuel >= 2.3 && fuel >= solids + P.ice) {
      var heat = P.heat + P.light;
      return T('star', n >= 6 || heat >= 3 ? 'blue' : n <= 3 && heat < 1.5 ? 'red' : 'yellow');
    }
    if (!c.hydrogen && (c.helium || c.carbon) && (P.light + P.heat) >= 1 && solids < 2 && !P.ice) return T('white_dwarf');
    if (c.nebula && solids < 1 && swirl < 0.45) return T('nebula');
    if (c.comet && solids <= 1.5 && n <= 4) return T('comet');
    if (solids >= 0.9 && (n <= 1 || swirl < 0.12)) return T('asteroid');
    if (P.gas >= 1.5 && P.gas >= solids + P.ice * 0.6) return T(P.blue >= 1 || P.ice >= 1.2 ? 'ice_giant' : 'gas_giant');
    if (c.gold && c.gold * 3 >= n) return T('gold_world');
    if (c.carbon && c.carbon * 3 >= n) return T('diamond_planet');
    if (P.lava >= 1 && P.lava >= P.ice) return T('lava_world');
    if (P.water >= 1 && solids >= 0.9) return T('ocean_planet');
    if (P.ice >= 1 && P.ice >= solids) return T('ice_world');
    if (solids >= 0.9) return T('rocky_planet');
    if (P.gas >= 1) return T('gas_giant');
    if (P.light || P.cloud) return T('nebula');
    if (P.ice) return T('ice_world');
    return T('asteroid');
  }

  var SYL_A = ['ve', 'lo', 'ka', 'zu', 'mi', 'or', 'an', 'te', 'sy', 'qua', 'ny', 'ba', 'ri', 'ox', 'el', 'ju', 'pi', 'sa', 'ha', 'no', 'cy', 'dra', 'li', 'mo'];
  var SYL_B = ['ra', 'lix', 'ton', 'mus', 'ria', 'pa', 'dus', 'nae', 'ka', 'ros', 'vin', 'ly', 'tos', 'ber', 'nox', 'sia', 'thea', 'mir', 'gon', 'ka'];
  var SUFFIX = ['', '', '', ' prime', ' minor', ' b', ' ii', ' vii', ' major', '-9', '-4'];
  function autoName(seed) {
    var r = PL.rng(seed ^ 0x9e3779b9);
    var s = SYL_A[(r() * SYL_A.length) | 0] + (r() < 0.45 ? SYL_A[(r() * SYL_A.length) | 0] : '') + SYL_B[(r() * SYL_B.length) | 0];
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return s + SUFFIX[(r() * SUFFIX.length) | 0];
  }

  function ingColors(list, filter) {
    var out = [];
    list.forEach(function (id) { var g = BY[id]; if (!filter || filter(g)) out.push(g.color); });
    return out;
  }

  // Build the persistent spec (deterministic visuals from seed + palette).
  function makeSpec(list, swirl, mixAmt, pourBands, fixedSeed) {
    var cls = classify(list, swirl), type = cls.type, P = props(list), c = counts(list);
    var seed = fixedSeed != null ? fixedSeed >>> 0 : (PL.hashStr(list.join(',') + ':' + Date.now() + ':' + Math.random()) >>> 0);
    var r = PL.rng(seed);
    var avg = PL.avgColor(ingColors(list));
    var pal = [], bands = (pourBands || []).slice(0, 14), rings = null, size = 0.8;
    var rockish = ingColors(list, function (g) { return g.p.rock || g.p.metal || g.p.carbon || g.p.dust; });
    var rockAvg = rockish.length ? PL.avgColor(rockish) : avg;
    switch (type) {
      case 'rocky_planet': { var b = PL.mixHex(rockAvg, '#b88a63', 0.25); pal = [b, PL.shade(b, -0.16), PL.shade(b, -0.32), PL.shade(b, 0.28), P.ice ? '#f4f8ff' : '']; size = 0.62 + Math.min(list.length, 12) * 0.022; break; }
      case 'ocean_planet': { var sea = PL.mixHex('#4aa8f0', avg, 0.2), land = PL.mixHex(rockAvg, '#7cc576', 0.55); pal = [sea, PL.shade(sea, 0.3), land, PL.shade(land, -0.18), '#ffffff']; size = 0.72 + Math.min(list.length, 12) * 0.018; break; }
      case 'ice_world': { var ib = PL.mixHex(avg, '#e8f4ff', 0.6); pal = [ib, PL.shade(ib, -0.1), '#8fc0ea', '#ffffff']; size = 0.66 + Math.min(list.length, 12) * 0.018; break; }
      case 'lava_world': { var cr = PL.mixHex(avg, '#3b2a2a', 0.72); pal = [cr, PL.shade(cr, 0.14), '#ff6a3d', '#ffc94a']; size = 0.66 + Math.min(list.length, 12) * 0.018; break; }
      case 'gas_giant': { pal = [avg, PL.shade(avg, 0.3), PL.shade(avg, -0.2), PL.mixHex('#e2725b', avg, 0.3)]; size = 0.95; break; }
      case 'ice_giant': { var ig = PL.mixHex(avg, '#6fd0e8', 0.55); pal = [ig, PL.shade(ig, 0.25), PL.shade(ig, -0.12), '#ffffff']; bands = bands.map(function (h) { return PL.mixHex(h, ig, 0.7); }); size = 0.88; break; }
      case 'diamond_planet': pal = ['#e9f7ff', '#cfeaff', '#f4ecff', '#bfe3f7', '#ffffff']; size = 0.7; break;
      case 'gold_world': pal = ['#f2b630', '#ffd86b', '#c98a1c', '#fff1b8']; size = 0.7; break;
      case 'star': { var sc = cls.variant === 'blue' ? '#9fd0ff' : cls.variant === 'red' ? '#ff8a5c' : '#ffd55c'; pal = [sc, PL.shade(sc, 0.4), PL.shade(sc, -0.14)]; size = cls.variant === 'blue' ? 1.0 : cls.variant === 'red' ? 0.72 : 0.88; break; }
      case 'white_dwarf': pal = ['#f4f8ff', '#dfe9ff', '#ffffff']; size = 0.5; break;
      case 'neutron_star': case 'pulsar': pal = ['#dfe9ff', '#b8cdfa', '#ffffff', '#8fb3ff']; size = 0.46; break;
      case 'strange_star': pal = ['#7be3a0', '#5fc6d8', '#a98bf0', '#d8ffe6']; size = 0.6; break;
      case 'black_hole': pal = ['#16171c', '#ff9f43', '#ffd36b', '#ff6a3d']; size = 0.55; break;
      case 'galaxy': pal = ['#fff2c4', '#a98bf0', '#7fb8ff', '#1d2140']; size = 0.9; break;
      case 'nebula': { var nc = ingColors(list, function (g) { return !g.p.rock && !g.p.metal; }); if (nc.length < 2) nc = nc.concat(['#c9a7ff', '#ff9ad0']); pal = ['#1d2140'].concat(nc.slice(0, 5)); size = 0.9; break; }
      case 'comet': pal = ['#cfdde9', '#93a9bb', '#bfe6ff', '#ffffff']; size = 0.4; break;
      case 'asteroid': { var ab = PL.mixHex('#9a948c', rockAvg, 0.35); pal = [ab, PL.shade(ab, -0.18), PL.shade(ab, -0.34), PL.shade(ab, 0.22)]; size = 0.42 + Math.min(list.length, 8) * 0.025; break; }
      case 'wormhole': pal = ['#1d2140', '#a98bf0', '#7be3c4', '#ff8fd1', '#ffffff']; size = 0.85; break;
      case 'antistar': pal = ['#ff3fb4', '#ff9ad8', '#c21f86']; size = 0.85; break;
      // Super secrets
      case 'dyson_sphere': pal = ['#ffd55c', '#fff0a6', '#f29e2e', '#d6a650', '#6ef2e8', '#8c94a3']; size = 0.72; break;
      case 'quasar': pal = ['#12101f', '#b57bff', '#fff2b8', '#ff63c3', '#7de2ff']; size = 0.54; break;
      case 'living_earth': pal = ['#3998e8', '#68c3f7', '#67c275', '#429656', '#ffffff', '#d7dce3']; size = 0.76; break;
      case 'supernova': pal = ['#ffffff', '#ff7fb0', '#7de2ff', '#ffd966', '#b88aff']; size = 0.82; break;
      case 'cosmic_egg': pal = ['#131730', '#fff1b8', '#a98bf0', '#70d6ff', '#ff9ad0', '#7be3a0']; size = 0.92; break;
      default: pal = [avg];
    }
    pal = pal.filter(function (x) { return x !== ''; });
    if (!bands.length) bands = [pal[0], pal[1] || pal[0]];
    var ringable = { gas_giant: 1, ice_giant: 1, rocky_planet: 1, ice_world: 1, diamond_planet: 1, gold_world: 1, ocean_planet: 1, lava_world: 1 };
    var ringStuff = P.ice + P.dust + (c.ammonia || 0);
    if (ringable[type] && ringStuff >= 1 && swirl >= (type === 'gas_giant' || type === 'ice_giant' ? 0.3 : 0.55)) {
      var rc = ringStuff > 1.5 && P.ice > P.dust ? ['#dceaf5', '#b9d3e6', '#eef5fb'] : ['#e9dcc5', '#cdb89a', '#f3eadb'];
      rings = { inner: 1.3 + r() * 0.12, outer: 1.75 + r() * 0.35 + Math.min(swirl, 1.5) * 0.08, cols: rc };
    }
    return {
      v: 1, type: type, variant: cls.variant, seed: seed % 2147483647, size: Math.round(size * 100) / 100,
      tilt: Math.round((12 + r() * 18) * (r() < 0.5 ? -1 : 1)), spin: Math.round((0.05 + Math.min(swirl, 2) * 0.05 + (type === 'pulsar' ? 0.5 : 0)) * 1000) / 1000,
      swirl: Math.round(Math.min(swirl, 3) * 100) / 100, mix: Math.round(PL.clamp(mixAmt || 0, 0, 1) * 100) / 100,
      pal: pal.slice(0, 8), bands: bands, rings: rings, ing: list.slice(0, 16), name: autoName(seed)
    };
  }

  // Validate a spec from the network (anything malformed is dropped or clamped).
  var HEX = /^#[0-9a-f]{6}$/i;
  function cleanSpec(s) {
    if (!s || typeof s !== 'object' || !TYPE[s.type] || s.type === 'annihilation') return null;
    function cols(a, n) { return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string' && HEX.test(x); }).slice(0, n) : []; }
    var pal = cols(s.pal, 8); if (!pal.length) return null;
    var out = {
      v: 1, type: s.type, variant: typeof s.variant === 'string' ? s.variant.slice(0, 12) : '',
      seed: (Math.abs(+s.seed) | 0) || 1, size: PL.clamp(+s.size || 0.8, 0.3, 1.1), tilt: PL.clamp(+s.tilt || 0, -40, 40),
      spin: PL.clamp(+s.spin || 0.08, 0.01, 1.2), swirl: PL.clamp(+s.swirl || 0, 0, 3), mix: PL.clamp(+s.mix || 0, 0, 1),
      pal: pal, bands: cols(s.bands, 14), rings: null,
      ing: Array.isArray(s.ing) ? s.ing.filter(function (x) { return BY[x]; }).slice(0, 16) : [],
      name: typeof s.name === 'string' ? s.name.replace(/[\u0000-\u001f]/g, '').slice(0, 24) : ''
    };
    if (!out.bands.length) out.bands = [pal[0]];
    if (s.rings && typeof s.rings === 'object') {
      var rc = cols(s.rings.cols, 4);
      if (rc.length) out.rings = { inner: PL.clamp(+s.rings.inner || 1.3, 1.05, 2), outer: PL.clamp(+s.rings.outer || 1.9, 1.2, 2.4), cols: rc };
    }
    return out;
  }

  var PRESETS = {
    rocky_planet: [['rock', 'iron', 'rock', 'stardust'], 0.8], ocean_planet: [['rock', 'water', 'water', 'iron'], 0.8],
    ice_world: [['water', 'frost', 'water'], 0.8], lava_world: [['magma', 'rock', 'sulfur'], 0.8],
    gas_giant: [['hydrogen', 'helium', 'hydrogen', 'ammonia', 'stardust'], 0.9], ice_giant: [['hydrogen', 'methane', 'methane', 'helium'], 0.9],
    diamond_planet: [['carbon', 'carbon', 'rock'], 0.8], gold_world: [['gold', 'gold', 'rock'], 0.8],
    star: [['hydrogen', 'plasma', 'light', 'hydrogen'], 0.8], white_dwarf: [['helium', 'light', 'carbon'], 0.8],
    neutron_star: [['neutron', 'iron'], 0.3], pulsar: [['neutron', 'plasma'], 1.2], strange_star: [['strange', 'plasma'], 0.8],
    black_hole: [['darkmatter', 'neutron'], 0.8], galaxy: [['darkmatter', 'stardust', 'stardust', 'light'], 1.2],
    nebula: [['nebula', 'stardust', 'light', 'hydrogen'], 0.2], comet: [['comet', 'stardust'], 0.5], asteroid: [['rock', 'iron'], 0],
    wormhole: [['strange', 'darkenergy'], 0.8], antistar: [['antimatter', 'antimatter'], 0.8],
    dyson_sphere: [['hydrogen', 'plasma', 'light', 'iron', 'iron', 'gold', 'gold', 'mhydrogen'], 0.9],
    quasar: [['darkmatter', 'darkmatter', 'neutron', 'neutron', 'plasma', 'light', 'darkenergy'], 1.0],
    living_earth: [['rock', 'iron', 'water', 'water', 'magma', 'carbon', 'light', 'stardust'], 0.8],
    supernova: [['hydrogen', 'helium', 'plasma', 'iron', 'gold', 'sulfur', 'nebula', 'stardust'], 0.9],
    cosmic_egg: [['hydrogen', 'helium', 'stardust', 'nebula', 'plasma', 'light', 'water', 'rock', 'darkmatter', 'darkenergy'], 1.0]
  };
  function presetSpec(type, seed) {
    var p = PRESETS[type]; if (!p) return null;
    var list = p[0], bands = list.map(function (id) { return BY[id].color; });
    var s = makeSpec(list, p[1], 0.3, bands, seed || (PL.hashStr(type) % 100000 + 7));
    return s;
  }

  PL.ING = ING; PL.ING_BY = BY; PL.presetSpec = presetSpec; PL.PRESETS = PRESETS; PL.TABS = TABS; PL.TYPES = TYPES; PL.TYPE = TYPE;
  PL.classify = classify; PL.makeSpec = makeSpec; PL.cleanSpec = cleanSpec; PL.autoName = autoName; PL.counts = counts; PL.recipeKey = recipeKey;
})(typeof window !== 'undefined' ? window : globalThis);
