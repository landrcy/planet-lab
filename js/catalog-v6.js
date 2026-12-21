/* Planet Lab v6: 100 additional unique real-space, exotic, megastructure, and fictional/Easter-egg
   cosmic bodies (bringing Planet Lab to 160 total bodies!).
   Each entry has a declarative recipe so matching and preset generation share one source of truth. */
(function (root) {
  'use strict';
  var PL = root.PL;

  // Compact helper to declare a v6 cosmic body:
  // [id, tier, easter, name, rareAnim, desc, pal, size, mass, temp, grav, req, opts]
  // opts: { temp, press, minSw, maxSw, minDist, noRing, origin, hint }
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
      origin: opts.origin || (easter ? 'Sci-Fi / Easter Egg' : (tier === 'mythic' ? 'Theoretical / Cosmic' : 'Real Space')),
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

  var V6 = [
    // =========================================================================
    // FAMILY A: Real Solar System & Weird Exoplanets (18)
    // =========================================================================
    mk('haumea', 'standard', false, 'haumea', '', 'A fast-spinning rugby-ball dwarf planet wearing an icy ring and two tiny moons.',
      ['#e9f4ff', '#b8cde0', '#c4796a', '#ffffff'], 0.72, '0.0007 M\u2295', '45 K', '0.04 g',
      { water: 2, frost: 1, rock: 1 }, { temp: 'cryo', minSw: 1.15, hint: 'cryo-chill 2\u00d7 water, frost, and rock \u2014 then spin it super fast' }),

    mk('mimas_crater', 'standard', false, 'crater moon', '', 'An icy moon scarred by one giant concave basin with a central peak \u2014 nature\u2019s Death Star.',
      ['#cfd8e3', '#9aa6b8', '#707c8f', '#eef4fa'], 0.66, '0.00001 M\u2295', '64 K', '0.006 g',
      { water: 1, rock: 1, iron: 1, frost: 1 }, { temp: 'cryo', press: 'crush', hint: 'cryo-crush water, rock, iron, and frost' }),

    mk('pluto_heart', 'standard', false, 'heart dwarf', '', 'A distant icy dwarf planet wearing a pale nitrogen glacier heart beside its twin moon Charon.',
      ['#d69c78', '#9e5c42', '#f7ece1', '#b4bcc9'], 0.68, '0.0022 M\u2295', '44 K', '0.06 g',
      { nitrogen: 2, rock: 1, methane: 1 }, { temp: 'cryo', hint: 'cryo-chill 2\u00d7 liquid nitrogen, rock, and methane' }),

    mk('io_volcano', 'standard', false, 'volcanic moon', '', 'The most volcanic world known, erupting towering umbrella plumes of glowing sulfur into space.',
      ['#f5d44c', '#d99826', '#ff622e', '#6e3d1e'], 0.68, '0.015 M\u2295', '130 K', '0.18 g',
      { sulfur: 2, magma: 1, rock: 1 }, { temp: 'flame', hint: 'roast 2\u00d7 sulfur, magma, and rock over a flame' }),

    mk('enceladus_jets', 'standard', false, 'tiger-stripe moon', '', 'A mirror-white ice moon spraying dramatic blue water geysers from four glowing polar trenches.',
      ['#f0f7ff', '#c9e5fa', '#4cc3ff', '#ffffff'], 0.64, '0.00002 M\u2295', '75 K', '0.01 g',
      { water: 2, nitrogen: 1, magma: 1 }, { temp: 'cryo', hint: 'cryo-chill 2\u00d7 water, liquid nitrogen, and warm magma' }),

    mk('saturn_hex', 'standard', false, 'hex-pole giant', '', 'A golden ringed giant crowned with a mysterious, crisp six-sided jet stream at its north pole.',
      ['#f2d59b', '#d9a75f', '#4ea8c9', '#fff4d6'], 0.9, '95 M\u2295', '134 K', '1.06 g',
      { hydrogen: 2, helium: 1, ammonia: 2, magflux: 1 }, { minSw: 0.9, hint: 'swirl 2\u00d7 hydrogen, helium, 2\u00d7 ammonia, and magnetic flux' }),

    mk('titan_haze', 'standard', false, 'haze moon', '', 'Shrouded in golden-orange smog hiding glossy dark lakes of liquid methane underneath.',
      ['#e8a048', '#c7752a', '#2e4756', '#ffd285'], 0.72, '0.022 M\u2295', '94 K', '0.14 g',
      { nitrogen: 2, methane: 2, rock: 1 }, { hint: 'mix 2\u00d7 liquid nitrogen, 2\u00d7 methane, and rock' }),

    mk('miranda_patch', 'standard', false, 'patchwork moon', '', 'A scrambled jigsaw moon stitched back together with twenty-kilometer-tall jagged ice cliffs.',
      ['#b5bec9', '#7d8899', '#e3ebf5', '#555d6b'], 0.66, '0.00001 M\u2295', '60 K', '0.008 g',
      { rock: 2, water: 1, frost: 1, graviton: 1 }, { press: 'crush', hint: 'crush 2\u00d7 rock, water, frost, and a graviton drop' }),

    mk('contact_binary', 'standard', false, 'rubber duck comet', '', 'Two ancient icy lobes gently fused at the neck like a cosmic snowman tumbling through the outer dark.',
      ['#8f8984', '#635e5a', '#cfe8ff', '#b8b0a8'], 0.66, '1\u00d710\u00b9\u00b3 kg', '110 K', '0.0001 g',
      { comet: 2, rock: 1, frost: 1 }, { maxSw: 0.45, hint: 'gently mix 2\u00d7 comet ice, rock, and frost' }),

    mk('oumuamua', 'standard', false, 'interstellar cigar', '', 'A long reddish tumbling shard visiting from another star system, drifting silently past.',
      ['#b85c48', '#7d3426', '#e08b72', '#d6f0ff'], 0.64, '4\u00d710\u2079 kg', '220 K', '0.00001 g',
      { comet: 1, rock: 1, iron: 1, solarwind: 1 }, { maxSw: 0.4, hint: 'gently mix comet ice, rock, iron, and solar wind' }),

    mk('iron_rain_world', 'standard', false, 'iron-rain world', '', 'So scorched on one side that iron vaporizes and falls as molten silver rain along its twilight edge.',
      ['#ff6a3d', '#2b2438', '#d5dde8', '#ffd266'], 0.86, '0.9 M\u2643', '2,400 K', '1.4 g',
      { hydrogen: 2, iron: 2, magma: 1 }, { temp: 'superheat', hint: 'superheat 2\u00d7 hydrogen, 2\u00d7 iron, and magma' }),

    mk('cotton_candy_planet', 'standard', false, 'super-puff world', '', 'A planet as big as Jupiter with the density of cotton candy \u2014 billowing pink and lavender clouds.',
      ['#ffb8de', '#d8b4ff', '#fff0fa', '#9be4ff'], 0.92, '3.2 M\u2295', '420 K', '0.08 g',
      { hydrogen: 2, helium: 2, nebula: 2 }, { temp: 'flame', hint: 'warm 2\u00d7 hydrogen, 2\u00d7 helium, and 2\u00d7 nebula gas over a flame' }),

    mk('glass_rain_world', 'standard', false, 'glass-rain world', '', 'A vivid cobalt-blue gas world where howling winds whip razor-sharp shards of molten glass sideways.',
      ['#2d74e8', '#5fa8ff', '#c9f2ff', '#1b479c'], 0.86, '1.1 M\u2643', '1,200 K', '2.1 g',
      { hydrogen: 2, methane: 1, obsidian: 2 }, { temp: 'flame', minSw: 0.9, hint: 'flame-swirl 2\u00d7 hydrogen, methane, and 2\u00d7 obsidian' }),

    mk('tatooine_world', 'secret', false, 'circumbinary world', 'binary', 'A warm ringed desert world with twin suns rising side by side over endless canyons.',
      ['#e8b36d', '#c47b3f', '#ffd55c', '#ff8c42'], 0.78, '0.33 M\u2643', '310 K', '0.95 g',
      { rock: 2, stardust: 2, hydrogen: 2, plasma: 1, light: 2 }, { temp: 'flame', minSw: 0.7, hint: 'flame-swirl 2\u00d7 rock, 2\u00d7 stardust, 2\u00d7 hydrogen, plasma, and 2\u00d7 light' }),

    mk('super_saturn', 'secret', false, 'super-saturn', 'dyson', 'A giant ringed world whose colossal multi-band ring system stretches two hundred times wider than Saturn\u2019s.',
      ['#d69b63', '#f2d9a6', '#b88856', '#7ac7e8'], 0.88, '20 M\u2643', '340 K', '4.2 g',
      { hydrogen: 2, helium: 2, stardust: 2, water: 2, ammonia: 1, graviton: 1 }, { minSw: 1.1, hint: 'high-swirl 2\u00d7 hydrogen, 2\u00d7 helium, 2\u00d7 stardust, 2\u00d7 water, ammonia, and graviton' }),

    mk('evaporating_world', 'standard', false, 'disintegrating world', '', 'A scorching rocky planet crumbling apart in real time, trailing a luminous dust comet tail behind it.',
      ['#ff7a42', '#4a3a3a', '#ffd86b', '#d9b589'], 0.7, '0.02 M\u2295', '1,900 K', '0.12 g',
      { rock: 2, magma: 1, stardust: 2, solarwind: 1 }, { temp: 'superheat', hint: 'superheat 2\u00d7 rock, magma, 2\u00d7 stardust, and solar wind' }),

    mk('hycean_world', 'standard', false, 'hycean steam world', '', 'A deep ocean super-Earth wrapped in a thick, glowing hydrogen-steam sky.',
      ['#2658b8', '#44a8e8', '#a6f2ff', '#ffffff'], 0.8, '8.6 M\u2295', '345 K', '1.8 g',
      { water: 2, hydrogen: 2, rock: 1, oxygen: 1 }, { temp: 'flame', hint: 'warm 2\u00d7 water, 2\u00d7 hydrogen, rock, and oxygen over a flame' }),

    mk('double_planet', 'standard', false, 'double planet', '', 'Two matched worlds locked in an eternal close waltz, sharing a thin shimmering bridge of clouds.',
      ['#4aa8f0', '#67c275', '#e88b7a', '#f2d59b'], 0.74, '1.6 M\u2295', '285 K', '0.9 g',
      { rock: 2, water: 2, graviton: 1, oxygen: 1 }, { minSw: 0.75, hint: 'swirl 2\u00d7 rock, 2\u00d7 water, graviton, and oxygen' }),

    // =========================================================================
    // FAMILY B: Real Exotic Stars, Binaries & Stellar Phenomena (16)
    // =========================================================================
    mk('wolf_rayet', 'secret', false, 'wolf-rayet pinwheel', 'supernova', 'A furious massive star spinning out an enormous golden-orange pinwheel of carbon dust.',
      ['#9fd8ff', '#ffffff', '#ff9b42', '#ffd85c'], 0.76, '25 M\u2609', '85,000 K', '8 g',
      { helium: 2, carbon: 2, plasma: 2, solarwind: 2, stardust: 1 }, { temp: 'superheat', minSw: 1.1, hint: 'superheat & high-swirl 2\u00d7 helium, 2\u00d7 carbon, 2\u00d7 plasma, 2\u00d7 solar wind, stardust' }),

    mk('thorne_zytkow', 'mythic', false, 'thorne-\u017cytkow star', 'eden', 'A bloated red supergiant that swallowed a neutron star \u2014 its blazing cyan heart still pulses inside.',
      ['#ff5e3a', '#ff9e59', '#d6f4ff', '#6ef7ff'], 0.9, '18 M\u2609', '3,400 K', '0.05 g',
      { hydrogen: 2, helium: 2, plasma: 2, neutron: 2, graviton: 2, magflux: 1 }, { temp: 'superheat', press: 'crush', hint: 'superheat & crush 2\u00d7 hydrogen, 2\u00d7 helium, 2\u00d7 plasma, 2\u00d7 neutron, 2\u00d7 graviton, magnetic flux' }),

    mk('vampire_star', 'standard', false, 'vampire binary', '', 'A hungry white-hot dwarf siphoning a bright crimson stream of plasma straight off its giant neighbor.',
      ['#ff6a45', '#ffb066', '#d6f2ff', '#ffffff'], 0.76, '2.4 M\u2609', '14,000 K', '45 g',
      { hydrogen: 1, helium: 1, plasma: 2, graviton: 1 }, { temp: 'flame', minSw: 0.7, hint: 'flame-swirl hydrogen, helium, 2\u00d7 plasma, and graviton' }),

    mk('black_widow_pulsar', 'secret', false, 'black widow pulsar', 'quasar', 'A millisecond pulsar blasting twin radiation cones that slowly vaporize its tiny companion star.',
      ['#c9e8ff', '#6ef7ff', '#b875ff', '#ff8c42'], 0.68, '2.1 M\u2609', '900k K', '2\u00d710\u00b9\u00b9 g',
      { neutron: 2, magflux: 2, plasma: 1, solarwind: 2, graviton: 1 }, { minSw: 1.1, hint: 'high-swirl 2\u00d7 neutron, 2\u00d7 magnetic flux, plasma, 2\u00d7 solar wind, graviton' }),

    mk('t_tauri_star', 'standard', false, 'protostar disk', '', 'A newborn baby star still wrapped in a dusty protoplanetary disk with fresh planet-carved tracks.',
      ['#ffe078', '#ff9b4a', '#c9935b', '#7de2ff'], 0.78, '0.8 M\u2609', '4,500 K', '12 g',
      { hydrogen: 1, nebula: 1, stardust: 2, light: 1 }, { minSw: 0.7, hint: 'swirl hydrogen, nebula gas, 2\u00d7 stardust, and light' }),

    mk('carbon_star', 'standard', false, 'ruby carbon star', '', 'A deep crimson giant exhaling concentric clouds of soot and microscopic diamond dust.',
      ['#c92438', '#ff5268', '#382a36', '#ffd6e0'], 0.86, '2.2 M\u2609', '2,800 K', '0.03 g',
      { hydrogen: 1, carbon: 2, plasma: 1, helium: 1 }, { temp: 'flame', hint: 'flame-heat hydrogen, 2\u00d7 carbon, plasma, and helium' }),

    mk('black_dwarf', 'secret', false, 'black dwarf', 'crystal', 'A cold crystalline diamond-and-iron corpse of a star \u2014 the universe isn\u2019t even old enough for one yet.',
      ['#232630', '#3a4052', '#6e7a94', '#c9e8ff'], 0.64, '0.7 M\u2609', '5 K', '400k g',
      { carbon: 2, helium: 2, tachyon: 2, nitrogen: 1, iron: 1 }, { temp: 'cryo', press: 'crush', hint: 'cryo-crush 2\u00d7 carbon, 2\u00d7 helium, 2\u00d7 tachyon, nitrogen, and iron' }),

    mk('quasi_star', 'mythic', false, 'quasi-star', 'ouroboros', 'A theoretical primordial super-giant powered from within by a roaring black hole at its core.',
      ['#fff2b8', '#ff9f43', '#14151f', '#b875ff'], 0.92, '1,000 M\u2609', '4,000 K', '0.1 g',
      { hydrogen: 2, plasma: 2, darkmatter: 2, neutron: 2, graviton: 1, light: 2 }, { temp: 'superheat', press: 'crush', hint: 'superheat & crush 2\u00d7 hydrogen, 2\u00d7 plasma, 2\u00d7 dark matter, 2\u00d7 neutron, graviton, 2\u00d7 light' }),

    mk('boson_star', 'mythic', false, 'boson star', 'bose', 'A translucent ghostly star woven purely from overlapping quantum waves \u2014 no atoms, no solid crust.',
      ['#c8f6ff', '#d9b8ff', '#80e8ff', '#ffffff'], 0.78, '1.8 M\u2609', '0.01 K', 'Quantum',
      { zeropoint: 2, strange: 2, light: 2, magflux: 1, graviton: 2 }, { temp: 'cryo', press: 'crush', hint: 'cryo-crush 2\u00d7 zero-point, 2\u00d7 strange, 2\u00d7 light, magnetic flux, 2\u00d7 graviton' }),

    mk('gravastar', 'mythic', false, 'gravastar', 'singularity', 'A bubble of pure dark energy sealed inside an ultra-thin mirrored shell \u2014 a black hole without a singularity.',
      ['#241645', '#d9b8ff', '#6ef7ff', '#ffd85c'], 0.76, '12 M\u2609', '0.001 K', 'Extreme',
      { darkenergy: 2, zeropoint: 2, obsidian: 2, neutron: 1, graviton: 2 }, { temp: 'cryo', press: 'crush', hint: 'cryo-crush 2\u00d7 dark energy, 2\u00d7 zero-point, 2\u00d7 obsidian, neutron, 2\u00d7 graviton' }),

    mk('herbig_haro', 'standard', false, 'herbig-haro jets', '', 'Twin razor-sharp supersonic plasma arrows blasting out of a newborn star\u2019s dark dust cocoon.',
      ['#2b2538', '#5ef2b3', '#ff70c6', '#fff2b8'], 0.74, '1.2 M\u2609', '12,000 K', '0.01 g',
      { nebula: 1, plasma: 1, solarwind: 2, stardust: 1 }, { temp: 'flame', hint: 'flame-heat nebula gas, plasma, 2\u00d7 solar wind, and stardust' }),

    mk('nova_shell', 'standard', false, 'classical nova', '', 'A white dwarf bursting in a sudden bright firework ring of turquoise and coral gas.',
      ['#ffffff', '#6ef2d6', '#ff7b9c', '#ffd86b'], 0.74, '1.1 M\u2609', '50,000 K', '300k g',
      { helium: 2, plasma: 1, light: 2, sulfur: 1 }, { temp: 'superheat', hint: 'superheat 2\u00d7 helium, plasma, 2\u00d7 light, and sulfur' }),

    mk('zombie_star', 'standard', false, 'zombie star', '', 'A white dwarf that survived its own supernova and now rockets sideways across the galaxy.',
      ['#c9e8ff', '#74b8ff', '#ff7a42', '#ffd85c'], 0.7, '0.9 M\u2609', '28,000 K', '250k g',
      { helium: 1, carbon: 1, iron: 1, uranium: 1, plasma: 1 }, { temp: 'superheat', hint: 'superheat helium, carbon, iron, uranium, and plasma' }),

    mk('triple_star', 'secret', false, 'three-body system', 'binary', 'Three colorful suns locked in a dizzying chaotic dance, painting braided trails of starlight.',
      ['#ffd85c', '#ff7b47', '#74c4ff', '#fff4cc'], 0.78, '3.6 M\u2609', '5,800 K', 'Chaotic',
      { hydrogen: 2, plasma: 2, light: 2, graviton: 2, solarwind: 1 }, { minSw: 1.0, hint: 'high-swirl 2\u00d7 hydrogen, 2\u00d7 plasma, 2\u00d7 light, 2\u00d7 graviton, and solar wind' }),

    mk('tabbys_star', 'secret', false, 'tabby\u2019s star', 'dyson', 'A mysteriously flickering star orbited by jagged clouds of dust \u2014 or is it alien megastructures?',
      ['#fff0a6', '#ffd25c', '#2a2e38', '#6ef2e8'], 0.76, '1.4 M\u2609', '6,750 K', '22 g',
      { hydrogen: 2, light: 2, stardust: 2, silicon: 2, comet: 1 }, { minSw: 0.7, hint: 'swirl 2\u00d7 hydrogen, 2\u00d7 light, 2\u00d7 stardust, 2\u00d7 quantum circuit, comet ice' }),

    mk('magnetar_flare', 'secret', false, 'magnetar flare', 'grb', 'A starquake snaps a magnetar\u2019s crust, unleashing a blinding tsunami arc of violet-gold gamma light.',
      ['#e0f4ff', '#6ef7ff', '#c978ff', '#ffd85c'], 0.72, '1.6 M\u2609', '10\u2079 K', '2\u00d710\u00b9\u00b9 g',
      { neutron: 1, magflux: 2, plasma: 2, uranium: 1, light: 1 }, { temp: 'superheat', hint: 'superheat neutron, 2\u00d7 magnetic flux, 2\u00d7 plasma, uranium, and light' }),

    // =========================================================================
    // FAMILY C: Iconic Real Nebulae (14)
    // =========================================================================
    mk('butterfly_nebula', 'standard', false, 'butterfly nebula', '', 'Colossal magenta and cyan gas wings sweeping three light-years wide from a pinched dark waist.',
      ['#ff6bc9', '#6ef2ff', '#ffd86b', '#221833'], 0.86, '2.5 M\u2609', '250k K', '<0.001 g',
      { nebula: 2, plasma: 1, oxygen: 1, light: 1 }, { temp: 'flame', hint: 'flame-heat 2\u00d7 nebula gas, plasma, oxygen, and light' }),

    mk('cats_eye_nebula', 'standard', false, 'cat\u2019s eye nebula', '', 'Eleven overlapping lacy shells of turquoise and rose light woven around a dying central star.',
      ['#151a30', '#5ef2c8', '#ff6b9d', '#ffd86b'], 0.88, '1.8 M\u2609', '80,000 K', '<0.001 g',
      { nebula: 2, oxygen: 1, sulfur: 1, magflux: 1 }, { minSw: 0.6, hint: 'swirl 2\u00d7 nebula gas, oxygen, sulfur, and magnetic flux' }),

    mk('hourglass_nebula', 'standard', false, 'hourglass nebula', '', 'An etched neon-emerald and crimson hourglass with a glowing pale-blue eye staring from its waist.',
      ['#ff5e7e', '#6bf28d', '#7ce8ff', '#ffffff'], 0.84, '1.4 M\u2609', '45,000 K', '<0.001 g',
      { nebula: 2, nitrogen: 1, oxygen: 1, tachyon: 1 }, { hint: 'mix 2\u00d7 nebula gas, liquid nitrogen, oxygen, and tachyon spark' }),

    mk('crab_nebula', 'standard', false, 'crab nebula', '', 'A tangled fiery-red web of supernova filaments surrounding a bright turquoise pulsar heart.',
      ['#171a2e', '#ff6442', '#6ef7ff', '#ffd86b'], 0.88, '4.6 M\u2609', '20,000 K', '<0.001 g',
      { nebula: 2, neutron: 1, sulfur: 1, iron: 1 }, { hint: 'mix 2\u00d7 nebula gas, neutron matter, sulfur, and iron' }),

    mk('horsehead_nebula', 'secret', false, 'horsehead nebula', 'pillars', 'A towering dark silhouette of a rearing cosmic horse sculpted against a glowing crimson curtain.',
      ['#ff5e8c', '#ff9ec4', '#1d1626', '#ffd88a'], 0.88, '30 M\u2609', '40 K', '<0.001 g',
      { nebula: 2, darkmatter: 1, stardust: 2, hydrogen: 2, obsidian: 1 }, { maxSw: 0.45, hint: 'gently mix 2\u00d7 nebula, dark matter, 2\u00d7 stardust, 2\u00d7 hydrogen, and obsidian' }),

    mk('helix_nebula', 'standard', false, 'helix nebula', '', 'A colossal cosmic eye ringed by thousands of glowing scarlet and aqua comet-like knots.',
      ['#15182e', '#5ee6ff', '#ff6454', '#ffe078'], 0.88, '1.2 M\u2609', '120k K', '<0.001 g',
      { nebula: 2, oxygen: 2, helium: 1 }, { minSw: 0.65, hint: 'swirl 2\u00d7 nebula gas, 2\u00d7 oxygen, and helium' }),

    mk('ring_nebula', 'standard', false, 'smoke ring nebula', '', 'A tilted rainbow-banded cosmic smoke ring exhaled gently by a fading star.',
      ['#52b8ff', '#62e89d', '#ffd85c', '#ff6b78'], 0.86, '0.6 M\u2609', '100k K', '<0.001 g',
      { nebula: 2, helium: 2, light: 1 }, { minSw: 0.6, hint: 'swirl 2\u00d7 nebula gas, 2\u00d7 helium, and light' }),

    mk('red_rectangle', 'secret', false, 'red rectangle nebula', 'crystal', 'A mysteriously geometric crimson-and-gold X-shaped ladder glowing in deep space.',
      ['#ff4d5a', '#ff9c4a', '#ffd86b', '#ffffff'], 0.82, '2.0 M\u2609', '6,000 K', '<0.001 g',
      { nebula: 2, carbon: 2, light: 2, silicon: 1, plasma: 1 }, { temp: 'flame', hint: 'flame-heat 2\u00d7 nebula, 2\u00d7 carbon, 2\u00d7 light, quantum circuit, and plasma' }),

    mk('jellyfish_nebula', 'standard', false, 'jellyfish nebula', '', 'A translucent rose-and-aqua cosmic jellyfish bell trailing rippling tentacles of stardust.',
      ['#ff7ab8', '#70e0ff', '#c9a7ff', '#ffffff'], 0.84, '12 M\u2609', '15,000 K', '<0.001 g',
      { nebula: 2, water: 1, primordial: 1, light: 1 }, { hint: 'mix 2\u00d7 nebula gas, water, primordial seed, and light' }),

    mk('boomerang_nebula', 'standard', false, 'boomerang nebula', '', 'The coldest known place in the universe at 1 Kelvin \u2014 an icy blue crystalline bowtie.',
      ['#bfeaff', '#6ec6ff', '#e8f9ff', '#9aa6ff'], 0.84, '3.0 M\u2609', '1 K', '<0.001 g',
      { nebula: 2, nitrogen: 2, frost: 1 }, { temp: 'cryo', hint: 'cryo-chill 2\u00d7 nebula gas, 2\u00d7 liquid nitrogen, and frost' }),

    mk('veil_nebula', 'standard', false, 'veil nebula', '', 'Sweeping delicate ribbons of electric cyan, coral, and gold lace drifting after an ancient blast.',
      ['#15182c', '#5ce8ff', '#ff7a98', '#ffd86b'], 0.88, '20 M\u2609', '30,000 K', '<0.001 g',
      { nebula: 2, solarwind: 1, oxygen: 1, sulfur: 1 }, { minSw: 0.7, hint: 'swirl 2\u00d7 nebula, solar wind, oxygen, and sulfur' }),

    mk('bok_globule', 'standard', false, 'bok globule', '', 'A dense ink-black cloud with golden backlit edges hiding baby stars cooking inside.',
      ['#15141c', '#2c2838', '#ffb347', '#fff2b8'], 0.76, '15 M\u2609', '10 K', '<0.001 g',
      { nebula: 1, darkmatter: 1, carbon: 1, stardust: 1 }, { maxSw: 0.4, hint: 'gently mix nebula, dark matter, carbon, and stardust' }),

    mk('carina_cliffs', 'secret', false, 'cosmic cliffs', 'pillars', 'Towering golden mountains of cosmic dust carved beneath an ocean of sparkling six-point stars.',
      ['#172747', '#e89b4a', '#ffd27a', '#7ce8ff'], 0.9, '200 M\u2609', '8,000 K', '<0.001 g',
      { nebula: 2, stardust: 2, rock: 1, gold: 1, light: 2, solarwind: 1 }, { hint: 'mix 2\u00d7 nebula, 2\u00d7 stardust, rock, gold, 2\u00d7 light, and solar wind' }),

    mk('owl_nebula', 'standard', false, 'owl nebula', '', 'A soft glowing emerald-teal cloud orb with two round dark owl eyes peeking quietly out.',
      ['#56d9c4', '#9bf5d8', '#1d3b40', '#fff4c2'], 0.84, '0.7 M\u2609', '95,000 K', '<0.001 g',
      { nebula: 2, methane: 1, oxygen: 1, frost: 1 }, { maxSw: 0.45, hint: 'gently mix 2\u00d7 nebula, methane, oxygen, and frost' }),

    // =========================================================================
    // FAMILY D: Bizarre Real Galaxies & Deep-Space Phenomena (14)
    // =========================================================================
    mk('hoags_object', 'secret', false, 'hoag\u2019s object', 'cosmos', 'A baffling ring galaxy: a perfect detached ring of hot blue stars circling a lone golden core.',
      ['#131730', '#ffd86b', '#66c2ff', '#ffffff'], 0.9, '7\u00d710\u00b9\u00b9 M\u2609', '10\u2074 K', 'Galactic',
      { darkmatter: 2, stardust: 2, light: 2, hydrogen: 2, graviton: 1 }, { minSw: 1.1, hint: 'high-swirl 2\u00d7 dark matter, 2\u00d7 stardust, 2\u00d7 light, 2\u00d7 hydrogen, and graviton' }),

    mk('sombrero_galaxy', 'standard', false, 'sombrero galaxy', '', 'A luminous golden halo sliced edge-on by a crisp, wide equatorial brim of dark cosmic dust.',
      ['#fff0b8', '#f2b85c', '#26212e', '#c9a7ff'], 0.86, '8\u00d710\u00b9\u00b9 M\u2609', '10\u2074 K', 'Galactic',
      { darkmatter: 1, stardust: 2, carbon: 1, light: 1 }, { minSw: 0.9, hint: 'swirl dark matter, 2\u00d7 stardust, carbon, and light' }),

    mk('cartwheel_galaxy', 'standard', false, 'cartwheel galaxy', '', 'A bullseye collision galaxy with glowing radial wagon-wheel spokes linking hub to rim.',
      ['#151830', '#6ef2ff', '#ff9ad0', '#ffd86b'], 0.88, '3\u00d710\u00b9\u00b9 M\u2609', '10\u2074 K', 'Galactic',
      { darkmatter: 1, stardust: 2, graviton: 1, plasma: 1 }, { minSw: 1.0, hint: 'high-swirl dark matter, 2\u00d7 stardust, graviton, and plasma' }),

    mk('antennae_galaxies', 'secret', false, 'colliding galaxies', 'cosmos', 'Two spiraling galaxies smashing head-on, flinging sweeping pink-and-blue tidal antennae into space.',
      ['#14172e', '#ff7eb8', '#70c8ff', '#fff2b8'], 0.9, '2\u00d710\u00b9\u00b2 M\u2609', '10\u2074 K', 'Galactic',
      { darkmatter: 2, stardust: 2, nebula: 2, graviton: 2, plasma: 1 }, { minSw: 1.0, hint: 'high-swirl 2\u00d7 dark matter, 2\u00d7 stardust, 2\u00d7 nebula, 2\u00d7 graviton, plasma' }),

    mk('jellyfish_galaxy', 'standard', false, 'jellyfish galaxy', '', 'A speeding galaxy stripped by cosmic wind, trailing long blue star-forming tentacles behind it.',
      ['#151a34', '#ffd878', '#5ec8ff', '#c99eff'], 0.86, '4\u00d710\u00b9\u00b9 M\u2609', '10\u2074 K', 'Galactic',
      { darkmatter: 1, stardust: 2, solarwind: 2, hydrogen: 1 }, { minSw: 0.8, hint: 'swirl dark matter, 2\u00d7 stardust, 2\u00d7 solar wind, and hydrogen' }),

    mk('globular_cluster', 'standard', false, 'globular cluster', '', 'A glittering diamond snowball packing hundreds of thousands of ancient golden stars into one orb.',
      ['#141830', '#fff4cc', '#ffd86b', '#9fd8ff'], 0.86, '10\u2076 M\u2609', '5,000 K', 'Cluster',
      { stardust: 3, light: 2, graviton: 1 }, { hint: 'mix 3\u00d7 stardust, 2\u00d7 light, and graviton' }),

    mk('einstein_cross', 'secret', false, 'einstein cross', 'chrono', 'One distant quasar warped by gravity into four glowing mirrored cyan lights around a golden lens.',
      ['#14162c', '#ffd86b', '#6ef7ff', '#c9a7ff'], 0.86, '10\u00b9\u00b2 M\u2609', '10\u2077 K', 'Lensed',
      { darkmatter: 2, light: 2, graviton: 2, darkenergy: 1, tachyon: 1 }, { hint: 'mix 2\u00d7 dark matter, 2\u00d7 light, 2\u00d7 graviton, dark energy, and tachyon' }),

    mk('einstein_ring', 'standard', false, 'einstein ring', '', 'A perfect glowing circle of bent starlight wrapped around a massive lensing galaxy.',
      ['#151830', '#6ef7ff', '#ffd86b', '#ffffff'], 0.84, '10\u00b9\u00b9 M\u2609', '10\u2074 K', 'Lensed',
      { darkmatter: 1, light: 2, graviton: 1 }, { minSw: 0.6, hint: 'swirl dark matter, 2\u00d7 light, and graviton' }),

    mk('blazar', 'secret', false, 'blazar', 'grb', 'A supermassive black hole firing its blinding relativistic jet straight down your telescope.',
      ['#ffffff', '#6ef7ff', '#b875ff', '#161426'], 0.78, '5\u00d710\u2079 M\u2609', '10\u2078 K', '\u221e',
      { darkmatter: 2, neutron: 1, plasma: 2, light: 2, solarwind: 1 }, { temp: 'superheat', hint: 'superheat 2\u00d7 dark matter, neutron, 2\u00d7 plasma, 2\u00d7 light, and solar wind' }),

    mk('microquasar', 'standard', false, 'microquasar', '', 'A compact stellar black hole stealing blue gas from a companion and firing corkscrew mini-jets.',
      ['#151621', '#74c4ff', '#ff9b42', '#6ef7ff'], 0.74, '14 M\u2609', '10\u2076 K', '\u221e',
      { darkmatter: 1, neutron: 1, hydrogen: 1, plasma: 1 }, { minSw: 0.9, hint: 'swirl dark matter, neutron, hydrogen, and plasma' }),

    mk('cosmic_string', 'mythic', false, 'cosmic string', 'web', 'A theoretical subatomic crack left over from the dawn of time, vibrating across warped space.',
      ['#121428', '#ff8ac4', '#6ef7ff', '#ffd85c'], 0.88, '10\u00b2\u00b9 kg/m', '2.7 K', 'Topological',
      { zeropoint: 2, darkenergy: 2, tachyon: 2, graviton: 1, strange: 1 }, { press: 'crush', minSw: 1.0, hint: 'crush & high-swirl 2\u00d7 zero-point, 2\u00d7 dark energy, 2\u00d7 tachyon, graviton, strange' }),

    mk('vacuum_decay', 'mythic', false, 'false vacuum bubble', 'bigbang', 'An expanding bubble of lower-energy physics rewriting the laws of reality at the speed of light.',
      ['#c98aff', '#ff70c6', '#6ef7ff', '#ffffff'], 0.86, '0 \u2192 \u221e', 'Phase Shift', 'Rewriting',
      { zeropoint: 2, darkenergy: 2, strange: 2, uranium: 1, tachyon: 1 }, { temp: 'superheat', press: 'crush', hint: 'superheat & crush 2\u00d7 zero-point, 2\u00d7 dark energy, 2\u00d7 strange, uranium, tachyon' }),

    mk('alcubierre_warp', 'mythic', false, 'warp bubble', 'chrono', 'A spacetime-surfing craft contracting space in front and expanding it behind to outrun light.',
      ['#6ef7ff', '#b88aff', '#ffffff', '#ffd85c'], 0.82, 'Negative', '2.7 K', 'Warped',
      { zeropoint: 2, darkenergy: 2, tachyon: 2, silicon: 2, magflux: 1 }, { minSw: 1.1, hint: 'high-swirl 2\u00d7 zero-point, 2\u00d7 dark energy, 2\u00d7 tachyon, 2\u00d7 quantum circuit, mag flux' }),

    mk('primordial_bh', 'standard', false, 'micro black hole', '', 'An atom-sized ancient black hole sizzling away in a shower of pastel Hawking radiation sparkles.',
      ['#14151f', '#ff8ac4', '#6ef7ff', '#fff0a6'], 0.64, '10\u00b9\u00b2 kg', '10\u00b9\u00b9 K', 'Hawking',
      { darkmatter: 1, graviton: 1, zeropoint: 1 }, { press: 'crush', hint: 'crush dark matter, graviton, and zero-point vacuum' }),

    // =========================================================================
    // FAMILY E: Real-Physics Sci-Fi Megastructures (10)
    // =========================================================================
    mk('dyson_swarm', 'secret', false, 'dyson swarm', 'dyson', 'Thousands of gleaming solar-sail collector kites swarming in tilted orbits around a blazing star.',
      ['#ffd55c', '#fff2b8', '#6ef2e8', '#d6a650'], 0.78, '1.0 M\u2609', '5,778 K', '28 g',
      { hydrogen: 2, plasma: 1, light: 2, silicon: 2, gold: 1 }, { minSw: 0.8, hint: 'swirl 2\u00d7 hydrogen, plasma, 2\u00d7 light, 2\u00d7 quantum circuit, and gold' }),

    mk('matrioshka_brain', 'mythic', false, 'matrioshka brain', 'chrono', 'Four nested concentric holographic Dyson shells computing entire simulated universes from one star.',
      ['#6ef7ff', '#b88aff', '#ffd85c', '#ff70c6'], 0.86, '1.2 M\u2609', '300 / 6000 K', 'Mega-AI',
      { silicon: 3, gold: 2, plasma: 2, light: 2, zeropoint: 1, magflux: 1 }, { minSw: 0.9, hint: 'swirl 3\u00d7 quantum circuit, 2\u00d7 gold, 2\u00d7 plasma, 2\u00d7 light, zero-point, magnetic flux' }),

    mk('shkadov_thruster', 'secret', false, 'shkadov thruster', 'dyson', 'A colossal silver mirror parked beside a star, reflecting starlight to steer an entire solar system.',
      ['#ffd55c', '#d5dde8', '#6ef7ff', '#ff9b42'], 0.8, '1.0 M\u2609', '5,800 K', 'Thrusting',
      { hydrogen: 2, plasma: 1, iron: 2, silicon: 1, solarwind: 2 }, { hint: 'mix 2\u00d7 hydrogen, plasma, 2\u00d7 iron, quantum circuit, and 2\u00d7 solar wind' }),

    mk('alderson_disk', 'mythic', false, 'alderson disk', 'ringworld', 'A colossal planetary platter wide as a solar system, with a sun bobbing gently through its center hole.',
      ['#ffd55c', '#4aa8f0', '#67c275', '#e8b974', '#e8f4ff'], 0.88, '3,000 M\u2609', '290 K', '1.0 g',
      { rock: 2, iron: 2, water: 2, primordial: 2, hydrogen: 2, graviton: 2, silicon: 1 }, { minSw: 1.0, hint: 'high-swirl 2\u00d7 rock, 2\u00d7 iron, 2\u00d7 water, 2\u00d7 primordial, 2\u00d7 hydrogen, 2\u00d7 graviton, circuit' }),

    mk('oneill_cylinder', 'standard', false, 'o\u2019neill cylinder', '', 'A spinning glass-and-steel space habitat tube with lush parks inside and gleaming sunlight mirrors.',
      ['#d6dde8', '#67c275', '#4aa8f0', '#ffd86b'], 0.76, '10\u00b9\u00b3 kg', '295 K', '1.0 g (spin)',
      { iron: 2, silicon: 1, water: 1, primordial: 1 }, { minSw: 0.7, hint: 'swirl 2\u00d7 iron, quantum circuit, water, and primordial seed' }),

    mk('stanford_torus', 'standard', false, 'space wheel', '', 'A classic spoked white-and-gold rotating wheel station spinning gently to make artificial gravity.',
      ['#eef3fa', '#d6a650', '#6fd0e8', '#8a94a6'], 0.76, '10\u00b9\u2070 kg', '294 K', '1.0 g (spin)',
      { iron: 2, silicon: 1, oxygen: 1, light: 1 }, { minSw: 0.8, hint: 'swirl 2\u00d7 iron, quantum circuit, oxygen, and light' }),

    mk('topopolis', 'secret', false, 'cosmic noodle', 'ringworld', 'A continuous habitable space-tube braided into a graceful trefoil knot looping around a star.',
      ['#d5dde8', '#67c275', '#4aa8f0', '#ffd55c'], 0.84, '0.2 M\u2609', '293 K', '1.0 g',
      { iron: 2, silicon: 2, water: 1, primordial: 1, oxygen: 1, graviton: 1 }, { minSw: 1.0, hint: 'high-swirl 2\u00d7 iron, 2\u00d7 circuit, water, primordial, oxygen, and graviton' }),

    mk('orbital_ring', 'standard', false, 'orbital ring world', '', 'A lush world girdled by a gleaming mechanical ring anchored to the ground by four space elevators.',
      ['#4aa8f0', '#67c275', '#dce3ed', '#6ef7ff'], 0.78, '1.1 M\u2295', '289 K', '1.0 g',
      { rock: 1, water: 1, iron: 2, silicon: 1, carbon: 1 }, { minSw: 0.7, hint: 'swirl rock, water, 2\u00d7 iron, quantum circuit, and carbon' }),

    mk('penrose_engine', 'mythic', false, 'black hole bomb', 'ouroboros', 'A spinning black hole trapped inside a mirrored geodesic cage amplifying energy to blinding levels.',
      ['#14151f', '#b875ff', '#ffd85c', '#6ef7ff'], 0.82, '18 M\u2609', '10\u2079 K', 'Amplified',
      { darkmatter: 2, neutron: 1, silicon: 2, gold: 2, light: 2, magflux: 1 }, { press: 'crush', hint: 'crush 2\u00d7 dark matter, neutron, 2\u00d7 circuit, 2\u00d7 gold, 2\u00d7 light, magnetic flux' }),

    mk('kardashev_spire', 'mythic', false, 'kardashev citadel', 'dyson', 'A floating golden-obsidian crystal prism civilization built around a miniature captured singularity.',
      ['#262038', '#ffd85c', '#6ef7ff', '#ff70c6'], 0.84, '4.5 M\u2609', '300 K', 'Artificial',
      { obsidian: 2, gold: 2, silicon: 2, zeropoint: 2, graviton: 1, aether: 1 }, { minSw: 0.8, hint: 'swirl 2\u00d7 obsidian, 2\u00d7 gold, 2\u00d7 circuit, 2\u00d7 zero-point, graviton, cosmic aether' }),

    // =========================================================================
    // FAMILY F: Fictional Planets, Sci-Fi Icons & Easter Eggs! (28)
    // =========================================================================
    mk('death_star', 'secret', true, 'battle moon', 'deathstar', 'That\u2019s no moon \u2014 an armored steel battle station with an equatorial trench and green superlaser dish.',
      ['#9ea6b2', '#6f7785', '#4c525e', '#6bff5e'], 0.78, '9\u00d710\u00b9\u2077 kg', '295 K', '0.9 g',
      { iron: 2, silicon: 2, uranium: 1, plasma: 1, light: 1, obsidian: 1 }, { hint: '2\u00d7 iron, 2\u00d7 quantum circuit, uranium, plasma, light, and obsidian' }),

    mk('starkiller_base', 'mythic', true, 'star-eater world', 'grb', 'A snowy pine-covered world split wide open by a glowing crimson trench that drains whole stars.',
      ['#eef5fc', '#528c68', '#ff3b3b', '#ffae42'], 0.82, '1.4 M\u2295', '250 / 10\u2077 K', '1.1 g',
      { iron: 2, silicon: 2, frost: 2, plasma: 2, uranium: 2, darkenergy: 1 }, { temp: 'cryo', press: 'crush', hint: 'cryo-crush 2\u00d7 iron, 2\u00d7 circuit, 2\u00d7 frost, 2\u00d7 plasma, 2\u00d7 uranium, dark energy' }),

    mk('halo_ring', 'secret', true, 'sacred ring', 'ringworld', 'A gleaming titanium band floating freely in space, lined inside with emerald forests and rivers.',
      ['#c9d4e3', '#52b86e', '#4aa8f0', '#6ef7ff'], 0.82, '10\u00b9\u2078 kg', '290 K', '0.98 g',
      { iron: 2, silicon: 2, water: 1, primordial: 2, oxygen: 1, aether: 1 }, { minSw: 0.9, hint: 'swirl 2\u00d7 iron, 2\u00d7 circuit, water, 2\u00d7 primordial, oxygen, cosmic aether' }),

    mk('borg_cube', 'secret', true, 'assimilator cube', 'borg', 'A relentless geometric dark-steel cube humming with emerald circuit lattices. Resistance is futile.',
      ['#363c45', '#23272e', '#5eff68', '#8cf794'], 0.76, '10\u00b9\u00b2 kg', '312 K', 'Artificial',
      { iron: 2, silicon: 3, uranium: 1, darkmatter: 1 }, { press: 'crush', hint: 'crush 2\u00d7 iron, 3\u00d7 quantum circuit, uranium, and dark matter' }),

    mk('cybertron', 'secret', true, 'mecha planet', 'dyson', 'A living world of interlocking golden-silver armor plates and glowing cyan energon trenches.',
      ['#b8c2d1', '#ffd85c', '#5ce8ff', '#5c6678'], 0.8, '1.8 M\u2295', '340 K', '1.2 g',
      { iron: 2, gold: 2, silicon: 2, magflux: 1, plasma: 1 }, { press: 'crush', hint: 'crush 2\u00d7 iron, 2\u00d7 gold, 2\u00d7 quantum circuit, magnetic flux, and plasma' }),

    mk('coruscant', 'secret', true, 'city planet', 'dyson', 'An entire world wrapped from pole to pole in gleaming golden skyscrapers and orbital traffic lanes.',
      ['#303952', '#ffd266', '#ff9b4a', '#7de2ff'], 0.8, '1.2 M\u2295', '296 K', '1.0 g',
      { rock: 2, iron: 2, silicon: 2, light: 2, oxygen: 1 }, { minSw: 0.6, hint: 'swirl 2\u00d7 rock, 2\u00d7 iron, 2\u00d7 circuit, 2\u00d7 light, and oxygen' }),

    mk('pandora_world', 'secret', true, 'bioluminescent moon', 'eden', 'A twilight jungle moon glowing with neon-magenta forests and floating mountain islands overhead.',
      ['#24426e', '#32b89d', '#ff6be0', '#6ef7ff'], 0.8, '0.72 M\u2295', '298 K', '0.8 g',
      { primordial: 2, water: 1, oxygen: 1, magflux: 2, aether: 1, rock: 1 }, { hint: 'mix 2\u00d7 primordial, water, oxygen, 2\u00d7 magnetic flux, cosmic aether, rock' }),

    mk('arrakis_dune', 'standard', true, 'spice planet', '', 'An endless ochre-gold sand world glittering with blue spice storms and twin desert moons.',
      ['#e8b064', '#c97838', '#42b8ff', '#ffe0a6'], 0.76, '0.92 M\u2295', '332 K', '0.9 g',
      { rock: 2, stardust: 2, aether: 1 }, { temp: 'flame', hint: 'flame-bake 2\u00d7 rock, 2\u00d7 stardust, and cosmic aether' }),

    mk('mustafar_forge', 'standard', true, 'volcanic forge world', '', 'A pitch-black basalt world split by blazing lava rivers and topped with tiny steel refinery towers.',
      ['#241d21', '#ff5a26', '#ffd24a', '#9ea6b2'], 0.74, '0.68 M\u2295', '1,650 K', '0.85 g',
      { magma: 2, iron: 2, obsidian: 1, silicon: 1 }, { temp: 'superheat', hint: 'superheat 2\u00d7 magma, 2\u00d7 iron, obsidian, and quantum circuit' }),

    mk('kamino_storm', 'standard', true, 'storm ocean world', '', 'An endless stormy slate-blue ocean dotted with sleek white stilt-dome cities under crackling clouds.',
      ['#2b4c70', '#4f7ea8', '#eef6ff', '#7ce8ff'], 0.78, '1.3 M\u2295', '284 K', '1.05 g',
      { water: 3, oxygen: 1, silicon: 1, magflux: 1 }, { minSw: 0.9, hint: 'swirl 3\u00d7 water, oxygen, quantum circuit, and magnetic flux' }),

    mk('discworld_turtle', 'mythic', true, 'turtle discworld', 'eden', 'A flat green-and-blue world with rim waterfalls, carried by four tiny elephants atop a giant cosmic sea turtle.',
      ['#4aa8f0', '#67c275', '#a6b0bd', '#529c68', '#d9a066'], 0.88, 'Chelonian', '292 K', 'Narrativium',
      { rock: 2, water: 2, primordial: 2, aether: 2, graviton: 1, stardust: 1 }, { temp: 'ambient', hint: 'ambient mix of 2\u00d7 rock, 2\u00d7 water, 2\u00d7 primordial, 2\u00d7 cosmic aether, graviton, stardust' }),

    mk('voxel_world', 'secret', true, 'blocky cube world', 'crystal', 'A crisp isometric cube planet built from stepped green grass blocks, pouring waterfalls, and square clouds.',
      ['#67c258', '#9c6e46', '#4aa8f0', '#ffffff'], 0.78, '64\u00b3 Blocks', '293 K', '1.0 g (square)',
      { rock: 2, water: 1, primordial: 1, silicon: 1, aether: 2 }, { press: 'crush', hint: 'crush 2\u00d7 rock, water, primordial, quantum circuit, and 2\u00d7 cosmic aether' }),

    mk('cheese_moon', 'standard', true, 'swiss cheese moon', '', 'They said the Moon wasn\u2019t made of cheese \u2014 this one definitely is, wedge slice and tiny flag included.',
      ['#ffd447', '#e6a825', '#fff0a6', '#ff5964'], 0.7, 'Delicious', '278 K', '0.16 g',
      { sulfur: 1, rock: 1, ammonia: 1, aether: 1 }, { hint: 'mix sulfur, rock, ammonia, and cosmic aether' }),

    mk('snowglobe_world', 'secret', true, 'cosmic snowglobe', 'bose', 'A glass orb perched on a cozy red-and-gold stand with miniature pines and gently falling snow.',
      ['#e8f6ff', '#52a868', '#e04f5f', '#ffd86b'], 0.84, 'Cozy', '268 K', '0.5 g',
      { water: 2, frost: 2, primordial: 1, gold: 1, aether: 1 }, { temp: 'cryo', hint: 'cryo-chill 2\u00d7 water, 2\u00d7 frost, primordial, gold, and cosmic aether' }),

    mk('candy_planet', 'standard', true, 'swirl candy planet', '', 'A glossy peppermint-and-cotton-candy spiral world ringed with frosted sprinkles.',
      ['#ff8ac4', '#ffffff', '#7ce8ff', '#ffd86b'], 0.76, 'Sweet', '295 K', '0.8 g',
      { hydrogen: 1, water: 1, stardust: 1, aether: 2 }, { minSw: 0.85, hint: 'swirl hydrogen, water, stardust, and 2\u00d7 cosmic aether' }),

    mk('clockwork_world', 'secret', true, 'clockwork planet', 'chrono', 'An ornate brass-and-ivory mechanical sphere driven by interlocking spinning cogwheels and ticking hands.',
      ['#e6b84c', '#c78c28', '#fff5dc', '#70c8ff'], 0.78, '2.0 M\u2295', '300 K', '1.0 g',
      { gold: 2, iron: 2, silicon: 1, tachyon: 2, aether: 1 }, { hint: 'mix 2\u00d7 gold, 2\u00d7 iron, circuit, 2\u00d7 tachyon spark, and cosmic aether' }),

    mk('origami_world', 'standard', true, 'origami planet', '', 'A crisp folded pastel paper polyhedron orbited by two tiny folded paper cranes.',
      ['#fff0d6', '#ff9ec4', '#8fe3ff', '#b8f2c2'], 0.74, 'Paper-Light', '293 K', '0.1 g',
      { carbon: 1, light: 1, aether: 2, oxygen: 1 }, { maxSw: 0.5, hint: 'gently mix carbon, light, 2\u00d7 cosmic aether, and oxygen' }),

    mk('hollow_earth', 'secret', true, 'hollow world', 'earth', 'A cutaway planet revealing a sunlit inner miniature star and lush inverted cavern jungle.',
      ['#4aa8f0', '#67c275', '#a66b46', '#ffd85c'], 0.82, '0.6 M\u2295', '294 K', 'Inverted',
      { rock: 2, water: 2, primordial: 2, light: 1, aether: 1, zeropoint: 1 }, { hint: 'mix 2\u00d7 rock, 2\u00d7 water, 2\u00d7 primordial, light, cosmic aether, and zero-point' }),

    mk('tardis_rift', 'mythic', true, 'time box anomaly', 'tardis', 'Bigger on the inside \u2014 a tiny cobalt-blue box tumbling through a swirling electric-blue time vortex.',
      ['#1a478a', '#3585e8', '#6ef7ff', '#ffffff'], 0.84, 'Bigger Inside', 'Temporal', 'Timeless',
      { tachyon: 2, zeropoint: 2, darkenergy: 1, silicon: 2, aether: 2, light: 1 }, { minSw: 1.0, hint: 'high-swirl 2\u00d7 tachyon, 2\u00d7 zero-point, dark energy, 2\u00d7 circuit, 2\u00d7 aether, light' }),

    mk('nyan_comet', 'secret', true, 'rainbow trail comet', 'supernova', 'A joyful pink-frosted cosmic comet streaking across space trailing a wavy six-color rainbow ribbon.',
      ['#ff9ec4', '#ffd85c', '#6ef7ff', '#b88aff'], 0.74, 'Meow', '300 K', '0.01 g',
      { comet: 2, light: 2, stardust: 2, aether: 2 }, { minSw: 0.7, hint: 'swirl 2\u00d7 comet ice, 2\u00d7 light, 2\u00d7 stardust, and 2\u00d7 cosmic aether' }),

    mk('unicron_maw', 'mythic', true, 'planet eater', 'ouroboros', 'A horned bronze-and-gunmetal mechanical colossus with a blazing furnace maw built to devour worlds.',
      ['#d98236', '#505866', '#ff5226', '#ffd85c'], 0.88, '8.5 M\u2295', '1,800 K', '3.5 g',
      { iron: 2, gold: 2, silicon: 2, magma: 2, darkmatter: 2, aether: 1 }, { temp: 'superheat', press: 'crush', hint: 'superheat & crush 2\u00d7 iron, 2\u00d7 gold, 2\u00d7 circuit, 2\u00d7 magma, 2\u00d7 dark matter, aether' }),

    mk('planet_nine', 'secret', true, 'hidden planet nine', 'cosmos', 'A ghostly translucent ice giant half-cloaked in dashed tracking reticles out beyond Neptune.',
      ['#8fc8ff', '#5280c9', '#d9f2ff', '#ffd86b'], 0.82, '6.2 M\u2295', '47 K', '1.4 g',
      { methane: 2, nitrogen: 2, darkmatter: 2, graviton: 1, aether: 1 }, { temp: 'cryo', hint: 'cryo-chill 2\u00d7 methane, 2\u00d7 nitrogen, 2\u00d7 dark matter, graviton, cosmic aether' }),

    mk('lava_lamp_world', 'standard', true, 'lava lamp world', '', 'A retro glowing glass orb filled with lazily rising and merging neon-coral wax blobs.',
      ['#261842', '#ff6496', '#ffb347', '#c98aff'], 0.8, 'Groovy', '335 K', 'Buoyant',
      { magma: 1, water: 1, light: 1, aether: 1 }, { temp: 'flame', hint: 'flame-warm magma, water, light, and cosmic aether' }),

    mk('disco_planet', 'standard', true, 'disco ball world', '', 'A faceted mirror-mosaic sphere spinning pastel spotlight dots across the entire laboratory.',
      ['#eef4fc', '#ff9ec4', '#7ce8ff', '#ffd85c'], 0.74, 'Funky', '295 K', '1.0 g',
      { carbon: 1, gold: 1, light: 2, aether: 1 }, { minSw: 1.0, hint: 'high-swirl carbon, gold, 2\u00d7 light, and cosmic aether' }),

    mk('aquarium_world', 'standard', true, 'cosmic terrarium', '', 'A crystal bubble ocean drifting with swaying kelp, coral arches, and tiny glowing fish.',
      ['#5ec8f2', '#2680c9', '#ff8578', '#6be08d'], 0.78, '0.4 M\u2295', '293 K', '0.6 g',
      { water: 2, primordial: 2, aether: 1 }, { hint: 'mix 2\u00d7 water, 2\u00d7 primordial seed, and cosmic aether' }),

    mk('bonsai_asteroid', 'secret', true, 'rose asteroid b-612', 'earth', 'A tiny cratered asteroid crowned by one blooming red rose under glass and a miniature volcano.',
      ['#c9a682', '#9e7c5a', '#ff4d6d', '#5ec270'], 0.72, 'Tiny', '292 K', '0.001 g',
      { rock: 2, primordial: 2, water: 1, light: 1, magma: 1, aether: 1 }, { maxSw: 0.45, hint: 'gently mix 2\u00d7 rock, 2\u00d7 primordial, water, light, magma, and cosmic aether' }),

    mk('glitch_planet', 'mythic', true, 'glitch anomaly', 'borg', 'A reality-broken world sliced into horizontally shifted RGB static strips and flickering pixels.',
      ['#ff3b9a', '#00f0ff', '#ffe600', '#1f2329'], 0.8, 'NaN M\u2295', '0xFFF K', 'ERR g',
      { silicon: 2, zeropoint: 2, tachyon: 1, strange: 2, aether: 2 }, { minSw: 1.1, hint: 'high-swirl 2\u00d7 circuit, 2\u00d7 zero-point, tachyon, 2\u00d7 strange, 2\u00d7 cosmic aether' }),

    mk('glass_cathedral', 'mythic', true, 'stained-glass star', 'chrono', 'A luminous kaleidoscope mandala of jewel-toned stained glass petals set in bold charcoal leadwork.',
      ['#ff6b9d', '#6ef7ff', '#ffd85c', '#b88aff', '#6be08d'], 0.86, 'Radiant', '4,200 K', 'Harmonic',
      { carbon: 2, obsidian: 2, light: 3, gold: 2, aether: 2 }, { minSw: 0.8, hint: 'swirl 2\u00d7 carbon, 2\u00d7 obsidian, 3\u00d7 light, 2\u00d7 gold, and 2\u00d7 cosmic aether' })
  ];

  // Build canonical preset [list, swirl, env] from each declarative recipe
  function presetFromRecipe(entry) {
    var rec = entry.recipe, list = [];
    Object.keys(rec.req).forEach(function (k) {
      for (var i = 0; i < rec.req[k]; i++) list.push(k);
    });
    var sw = 0.8;
    if (rec.maxSw != null) sw = Math.max(0.15, rec.maxSw - 0.15);
    else if (rec.minSw > 0) sw = Math.max(0.8, rec.minSw + 0.15);
    var env = { temp: rec.temp || 'ambient', pressure: rec.press || 'normal' };
    return (env.temp !== 'ambient' || env.pressure !== 'normal') ? [list, Math.round(sw * 100) / 100, env] : [list, Math.round(sw * 100) / 100];
  }

  // Specificity score so more specific recipes ALWAYS win over simpler subsets!
  function specificity(entry) {
    var r = entry.recipe, scoops = 0;
    Object.keys(r.req).forEach(function (k) { scoops += r.req[k]; });
    var tierBoost = entry.tier === 'mythic' ? 200 : entry.tier === 'secret' ? 100 : 0;
    return tierBoost + scoops * 10 + (r.temp ? 5 : 0) + (r.press ? 5 : 0) + (r.minSw ? 2 : 0) + (r.maxSw != null ? 2 : 0);
  }

  var BY_ID = {};
  V6.forEach(function (e) { BY_ID[e.id] = e; });
  var SORTED_MYTHIC = V6.filter(function (e) { return e.tier === 'mythic'; }).sort(function (a, b) { return specificity(b) - specificity(a); });
  var SORTED_SECRET = V6.filter(function (e) { return e.tier === 'secret'; }).sort(function (a, b) { return specificity(b) - specificity(a); });
  var SORTED_STD = V6.filter(function (e) { return e.tier === 'standard'; }).sort(function (a, b) { return specificity(b) - specificity(a); });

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

  PL.V6_LIST = V6;
  PL.V6_BY = BY_ID;
  PL.V6_PRESET = presetFromRecipe;
  PL.v6MatchMythic = function (c, swirl, E, distinct) { return matchTier(SORTED_MYTHIC, c, swirl, E, distinct); };
  PL.v6MatchSecret = function (c, swirl, E, distinct) { return matchTier(SORTED_SECRET, c, swirl, E, distinct); };
  PL.v6MatchStd = function (c, swirl, E, distinct) { return matchTier(SORTED_STD, c, swirl, E, distinct); };
})(typeof window !== 'undefined' ? window : globalThis);
