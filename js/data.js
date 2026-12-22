/* Planet Lab v5: 33 real-astronomy & exotic ingredients across 5 tabs, 60 cosmic bodies
   (36 standard + 14 secret + 10 super-rare mythic), lab environment conditions (temp/pressure),
   Zero-Point antimatter containment, deterministic cosmic telemetry, and mixing rules. */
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
  function facet(a, b, c) { return 'conic-gradient(from 30deg at 45% 55%,' + (a || '#565b66') + ',' + (b || '#2b2e35') + ',' + (c || '#6b717d') + ',' + (b || '#30333a') + ',' + (a || '#4a4f59') + ',' + (a || '#565b66') + ')'; }
  function ringsCss(c, ring) { return 'repeating-radial-gradient(circle at 50% 50%,' + ring + ' 0 5px,transparent 5px 11px),' + c; }

  // tool: 'beaker' (mini beaker pour), 'dropper' (glass pipette drops), 'scoop' (lab scoop chunks/crystals/dust)
  var ING = [
    // basics (7)
    { id: 'hydrogen', name: 'Hydrogen', tab: 'basics', tool: 'beaker', color: '#ffb3c7', css: gas('#ffb3c7'), buoy: -1, snd: 'fizz', p: { gas: 1, fuel: 1, mass: .3 }, fact: 'About 74% of all the normal matter in the universe is hydrogen.' },
    { id: 'helium', name: 'Helium', tab: 'basics', tool: 'beaker', color: '#ffe08a', css: gas('#ffe08a'), buoy: -1, snd: 'fizz', p: { gas: 1, mass: .3 }, fact: 'Most helium was made in the first few minutes after the Big Bang.' },
    { id: 'stardust', name: 'Stardust', tab: 'basics', tool: 'scoop', kind: 'dust', color: '#f6c453', css: sparkle('#f6c453'), buoy: .3, sparkle: 1, p: { dust: 1, rock: .3, mass: .3 }, fact: 'Tiny grains blown out of dying stars. Your atoms were made this way.' },
    { id: 'nebula', name: 'Nebula Gas', tab: 'basics', tool: 'beaker', color: '#c9a7ff', css: cloud('#c9a7ff'), buoy: -.6, snd: 'fizz', p: { gas: .6, cloud: 1, mass: .2 }, fact: 'Nebulae are giant clouds of gas and dust where new stars are born.' },
    { id: 'plasma', name: 'Plasma', tab: 'basics', tool: 'beaker', color: '#ff7a59', css: glow('#ff7a59'), buoy: -.4, glow: 1, p: { heat: 1, fuel: .6, mass: .2 }, fact: 'Gas so hot its electrons are torn off. Stars are made of it.' },
    { id: 'light', name: 'Light', tab: 'basics', tool: 'dropper', color: '#fff3b8', css: glow('#fff3b8'), buoy: -.8, glow: 1, sparkle: 1, p: { light: 1, heat: .3 }, fact: 'Sunlight takes about 8 minutes to reach Earth.' },
    { id: 'solarwind', name: 'Solar Wind', tab: 'basics', tool: 'beaker', color: '#ffd27a', css: 'linear-gradient(120deg,#fff3c4 0%,#ffd27a 42%,#ff9b6a 100%)', buoy: -.9, glow: 1, snd: 'fizz', p: { wind: 1, fuel: .4, light: .3, mass: .1 }, fact: 'A supersonic stream of charged particles blown off stars that paints planetary auroras.' },

    // ices & gases (7)
    { id: 'water', name: 'Water Ice', tab: 'ices', tool: 'scoop', kind: 'ice', color: '#8fd3ff', css: ice('#8fd3ff'), buoy: .2, snd: 'ice', p: { ice: 1, water: 1, mass: .5 }, fact: 'Water ice is all over the outer solar system, even in shadowed craters on the Moon.' },
    { id: 'methane', name: 'Methane', tab: 'ices', tool: 'dropper', color: '#6ad1c4', css: gas('#6ad1c4'), buoy: -.5, snd: 'fizz', p: { gas: .6, ice: .5, blue: 1, mass: .4 }, fact: 'Methane in their air is what turns Uranus and Neptune blue.' },
    { id: 'ammonia', name: 'Ammonia', tab: 'ices', tool: 'dropper', color: '#e4eeb4', css: cloud('#e4eeb4'), buoy: -.3, snd: 'fizz', p: { gas: .5, ice: .5, mass: .4 }, fact: 'Jupiter\u2019s top layer of clouds is made of ammonia ice crystals.' },
    { id: 'comet', name: 'Comet Ice', tab: 'ices', tool: 'scoop', kind: 'ice', color: '#cfe6fb', css: speck(ice('#cfe6fb'), '#7d8fa3'), buoy: .1, snd: 'ice', p: { ice: 1, comet: 1, dust: .3, mass: .4 }, fact: 'Comets are dirty snowballs left over from when the planets formed.' },
    { id: 'frost', name: 'CO\u2082 Frost', tab: 'ices', tool: 'scoop', kind: 'ice', color: '#eef3fa', css: ice('#eef3fa'), buoy: .1, snd: 'ice', p: { ice: .8, mass: .4 }, fact: 'Mars has polar caps of frozen carbon dioxide (dry ice).' },
    { id: 'nitrogen', name: 'Liquid Nitrogen', tab: 'ices', tool: 'beaker', color: '#a8e4ff', css: cloud(ice('#a8e4ff')), buoy: -.2, snd: 'ice', p: { ice: 1.1, cryo: 1, mass: .4 }, fact: 'Pluto\u2019s giant heart-shaped glacier is made of slowly convecting nitrogen ice.' },
    { id: 'oxygen', name: 'Oxygen', tab: 'ices', tool: 'beaker', color: '#9ee8ff', css: gas('#9ee8ff'), buoy: -.7, snd: 'fizz', p: { gas: .7, air: 1, mass: .3 }, fact: 'Breathable oxygen in a planet\u2019s sky is one of astronomy\u2019s strongest clues for life.' },

    // rock & metal (7)
    { id: 'rock', name: 'Silicate Rock', tab: 'rock', tool: 'scoop', kind: 'chunk', color: '#c49a6c', css: speck('#c49a6c'), buoy: .8, p: { rock: 1, mass: 1 }, fact: 'Silicate rock is silicon and oxygen bonded together. It makes up most of Earth\u2019s crust and mantle.' },
    { id: 'iron', name: 'Iron-Nickel', tab: 'rock', tool: 'scoop', kind: 'chunk', color: '#8a8f98', css: metal('#8a8f98'), buoy: 1, snd: 'metal', p: { metal: 1, mass: 1.4 }, fact: 'Earth\u2019s core is iron and nickel, about as hot as the surface of the Sun.' },
    { id: 'magma', name: 'Magma', tab: 'rock', tool: 'beaker', color: '#ff6a3d', css: lava('#e2452a'), buoy: .6, glow: 1, p: { rock: .6, heat: .8, lava: 1, mass: .9 }, fact: 'Io, a moon of Jupiter, has over 400 active volcanoes.' },
    { id: 'carbon', name: 'Carbon', tab: 'rock', tool: 'scoop', kind: 'gem', color: '#3a3d45', css: facet(), buoy: .5, p: { carbon: 1, mass: .8 }, fact: 'Squeeze carbon hard enough and it becomes diamond. Some planets might be mostly diamond.' },
    { id: 'sulfur', name: 'Sulfur', tab: 'rock', tool: 'scoop', kind: 'dust', color: '#f3d34a', css: speck('#f3d34a', '#c79a1d'), buoy: .4, p: { rock: .4, lava: .5, mass: .6 }, fact: 'Sulfur paints Io yellow and fills the clouds of Venus with acid.' },
    { id: 'uranium', name: 'Uranium', tab: 'rock', tool: 'scoop', kind: 'chunk', color: '#8ef05a', css: glow('#8ef05a'), buoy: .95, glow: 1, snd: 'metal', p: { metal: .9, rad: 1, heat: .5, mass: 2.0 }, fact: 'Radioactive decay deep underground keeps rocky worlds warm for billions of years.' },
    { id: 'obsidian', name: 'Obsidian', tab: 'rock', tool: 'scoop', kind: 'gem', color: '#33284a', css: facet('#54427a', '#1d172c', '#7c65a8'), buoy: .7, p: { rock: .8, glass: 1, dark: .25, mass: 1.1 }, fact: 'Volcanic glass formed when lava cools so fast crystals never get time to grow.' },

    // exotic (7)
    { id: 'darkmatter', name: 'Dark Matter', tab: 'exotic', tool: 'dropper', color: '#25204a', css: speck('#25204a', '#5a4fa0'), buoy: .2, p: { dark: 1, mass: 2 }, fact: 'Nobody can see it, but there is about five times more of it than normal matter.' },
    { id: 'darkenergy', name: 'Dark Energy', tab: 'exotic', tool: 'beaker', color: '#3a1c6e', css: glow('#3a1c6e').replace('#fff 0 18%', '#9a6bff 0 14%'), buoy: -1, glow: 1, p: { energy: 1 }, fact: 'About 70% of the universe. It pushes everything apart faster and faster.' },
    { id: 'antimatter', name: 'Antimatter', tab: 'exotic', tool: 'dropper', color: '#ff3fb4', css: glow('#ff3fb4'), buoy: 0, glow: 1, p: { anti: 1 }, fact: 'Touches normal matter and vanishes in a flash \u2014 unless Zero-Point Vacuum contains it first!' },
    { id: 'neutron', name: 'Neutron Star Matter', tab: 'exotic', tool: 'dropper', color: '#dfe9ff', css: 'radial-gradient(circle at 50% 50%,#fff 0 22%,#c9dbff 23% 34%,#dfe9ff 35% 100%)', buoy: 1, glow: 1, p: { neutron: 1, mass: 3 }, fact: 'One teaspoon of neutron star weighs about as much as a mountain.' },
    { id: 'strange', name: 'Strange Matter', tab: 'exotic', tool: 'dropper', color: '#7be3a0', css: 'linear-gradient(135deg,#7be3a0,#6ec6ff 35%,#c79bff 65%,#7be3a0)', buoy: .6, p: { strange: 1, mass: 2.5 }, fact: 'A theoretical soup of quarks that might hide inside the densest stars.' },
    { id: 'mhydrogen', name: 'Metallic Hydrogen', tab: 'exotic', tool: 'beaker', color: '#c3c8d3', css: metal('#c3c8d3'), buoy: .4, snd: 'metal', p: { gas: .7, metal: .4, fuel: .4, mass: .8 }, fact: 'Under crushing pressure deep inside Jupiter, hydrogen becomes a liquid metal.' },
    { id: 'gold', name: 'Kilonova Gold', tab: 'exotic', tool: 'scoop', kind: 'dust', color: '#f2b630', css: metal('#f2b630'), buoy: .9, snd: 'metal', sparkle: 1, p: { gold: 1, metal: .6, mass: 1.2 }, fact: 'Much of the universe\u2019s gold may be forged when two neutron stars collide.' },

    // catalysts (7)
    { id: 'primordial', name: 'Primordial Seed', tab: 'catalysts', tool: 'dropper', color: '#5cd68d', css: sparkle('#5cd68d'), buoy: .15, sparkle: 1, p: { life: 1, water: .3, mass: .3 }, fact: 'Organic amino acids and complex molecules that kickstart living worlds.' },
    { id: 'graviton', name: 'Graviton Drop', tab: 'catalysts', tool: 'dropper', color: '#6b63ff', css: ringsCss('#463cc9', 'rgba(182,175,255,0.55)'), buoy: 1, glow: 1, p: { grav: 1, mass: 3.5 }, fact: 'Hypothetical ripples of pure gravity that warp space and tug worlds into tight orbits.' },
    { id: 'tachyon', name: 'Tachyon Spark', tab: 'catalysts', tool: 'dropper', color: '#6ef7ff', css: glow('#6ef7ff'), buoy: -.9, glow: 1, sparkle: 1, p: { time: 1, light: .5 }, fact: 'Theoretical particles traveling faster than light, weaving strange loops in time.' },
    { id: 'magflux', name: 'Magnetic Flux', tab: 'catalysts', tool: 'dropper', color: '#4da6ff', css: ringsCss('#3982e8', 'rgba(255,255,255,0.55)'), buoy: -.3, glow: 1, p: { mag: 1, energy: .3 }, fact: 'Invisible magnetic cages that shield atmospheres and power cosmic lighthouses.' },
    { id: 'zeropoint', name: 'Zero-Point Vacuum', tab: 'catalysts', tool: 'dropper', color: '#d9b8ff', css: 'radial-gradient(circle at 50% 50%,#fff 0 18%,#d9b8ff 42%,#7c5ce6 100%)', buoy: -.5, glow: 1, sparkle: 1, p: { void: 1, energy: .5 }, fact: 'Even empty space hums with quantum energy. Add it first to contain Antimatter safely!' },
    { id: 'silicon', name: 'Quantum Circuit', tab: 'catalysts', tool: 'scoop', kind: 'gem', color: '#54e6b8', css: 'linear-gradient(135deg,#253242 0%,#364f61 45%,#54e6b8 50%,#2d4252 55%,#1f2a38 100%)', buoy: .65, sparkle: 1, snd: 'metal', p: { tech: 1, metal: .4, mass: .5 }, fact: 'Precision starship-grade circuitry for forging megastructures and sci-fi stations.' },
    { id: 'aether', name: 'Cosmic Aether', tab: 'catalysts', tool: 'dropper', color: '#ff9ef5', css: 'radial-gradient(circle at 35% 35%,#fff 0 16%,#ff9ef5 48%,#8a5cff 100%)', buoy: -.6, glow: 1, sparkle: 1, p: { myth: 1, energy: .4 }, fact: 'A pinch of pure imagination dust \u2014 unlocks whimsical worlds and secret cosmic Easter eggs.' }
  ];
  var BY = {}; ING.forEach(function (g) { BY[g.id] = g; });

  var TABS = [
    { id: 'basics', name: 'basics' },
    { id: 'ices', name: 'ices & gases' },
    { id: 'rock', name: 'rock & metal' },
    { id: 'exotic', name: 'exotic' },
    { id: 'catalysts', name: 'catalysts' }
  ];

  // 60 Discovery Book entries: 36 standard, 14 secret, 10 super-rare mythic!
  var TYPES = [
    // --- Standard (36) ---
    { id: 'rocky_planet', tier: 'standard', name: 'rocky planet', hint: 'rock and metal, swirled into a ball', desc: 'Solid ground, a metal heart, and plenty of craters.' },
    { id: 'ocean_planet', tier: 'standard', name: 'ocean planet', hint: 'rock, with a lot of water', desc: 'Blue seas, green land, drifting clouds. Feels familiar.' },
    { id: 'desert_world', tier: 'standard', name: 'desert world', hint: 'bake dry rock and stardust over a lab flame', desc: 'Endless red-gold dunes, wind-carved canyons, and dry skies.' },
    { id: 'jungle_world', tier: 'standard', name: 'jungle world', hint: 'primordial seed, water, oxygen, and rock', desc: 'Thick emerald canopies and misty turquoise rivers from pole to pole.' },
    { id: 'toxic_world', tier: 'standard', name: 'toxic world', hint: 'sulfur and ammonia over a rocky core', desc: 'Acid-green lakes steaming beneath thick yellow-green smog.' },
    { id: 'ice_world', tier: 'standard', name: 'ice world', hint: 'mostly frozen stuff', desc: 'A frozen shell cracked like a frosted window.' },
    { id: 'cryo_moon', tier: 'standard', name: 'cryo moon', hint: 'cryo-chill liquid nitrogen, water ice, and rock', desc: 'A sub-zero moon venting towering geysers of frost into space.' },
    { id: 'eyeball_planet', tier: 'standard', name: 'eyeball planet', hint: 'water, frost, light, and rock \u2014 barely swirled', desc: 'Tidally locked: one warm ocean pupil staring out of a frozen glacier shell.' },
    { id: 'aurora_world', tier: 'standard', name: 'aurora world', hint: 'magnetic flux meets solar wind and sky gases', desc: 'Glowing emerald and violet curtains dancing across both poles.' },
    { id: 'lava_world', tier: 'standard', name: 'lava world', hint: 'something molten', desc: 'A crust floating on glowing rivers of magma.' },
    { id: 'obsidian_world', tier: 'standard', name: 'obsidian world', hint: 'plenty of obsidian, or flash-chill magma in cryo', desc: 'A mirror-dark world of razor-sharp volcanic glass facets.' },
    { id: 'radioactive_world', tier: 'standard', name: 'radioactive world', hint: 'pack a rocky core with uranium', desc: 'Cracked dark stone veined with softly humming green uranium fissures.' },
    { id: 'rogue_planet', tier: 'standard', name: 'rogue planet', hint: 'dark matter, rock, and liquid nitrogen in cryo', desc: 'A starless wanderer drifting alone through the velvet dark.' },
    { id: 'gas_giant', tier: 'standard', name: 'gas giant', hint: 'lots of light gases', desc: 'Bands of wind wider than whole planets.' },
    { id: 'ice_giant', tier: 'standard', name: 'ice giant', hint: 'a gas giant, but blue', desc: 'Methane skies over a slushy, icy deep.' },
    { id: 'hot_jupiter', tier: 'standard', name: 'hot jupiter', hint: 'roast a gas giant over the burner flame', desc: 'A scorched crimson giant trailing a glowing tail of boiling gas.' },
    { id: 'brown_dwarf', tier: 'standard', name: 'brown dwarf', hint: 'crush hydrogen, helium, and metallic hydrogen under high gravity', desc: 'Too heavy to be a planet, too cool to ignite into a true star.' },
    { id: 'diamond_planet', tier: 'standard', name: 'diamond planet', hint: 'squeeze a lot of carbon', desc: 'A world crystallised into one enormous gem.' },
    { id: 'gold_world', tier: 'standard', name: 'gold world', hint: 'rich. really rich.', desc: 'Forged from the leftovers of colliding neutron stars.' },
    { id: 'star', tier: 'standard', name: 'star', hint: 'fuel plus fire', desc: 'A ball of plasma fusing hydrogen into light.' },
    { id: 'red_giant', tier: 'standard', name: 'red giant', hint: 'an aging star rich in helium over a burner flame', desc: 'A bloated amber-crimson giant swollen to hundreds of times its youth.' },
    { id: 'blue_hypergiant', tier: 'standard', name: 'blue hypergiant', hint: 'double hydrogen, double plasma, and light on superheat', desc: 'A blinding sapphire colossus burning fast and fierce.' },
    { id: 'white_dwarf', tier: 'standard', name: 'white dwarf', hint: 'a star with no hydrogen left', desc: 'The hot, glowing core a star leaves behind.' },
    { id: 'neutron_star', tier: 'standard', name: 'neutron star', hint: 'a teaspoon weighs a mountain', desc: 'A city-sized ball heavier than the Sun.' },
    { id: 'pulsar', tier: 'standard', name: 'pulsar', hint: 'a neutron star, spun fast', desc: 'A cosmic lighthouse sweeping beams across space.' },
    { id: 'magnetar', tier: 'standard', name: 'magnetar', hint: 'neutron star matter supercharged with magnetic flux', desc: 'A neutron star wrapped in the strongest magnetic cage in the cosmos.' },
    { id: 'strange_star', tier: 'standard', name: 'strange star', hint: 'something strange', desc: 'Made of loose quarks. Maybe. Nobody is sure these exist.' },
    { id: 'black_hole', tier: 'standard', name: 'black hole', hint: 'heavy and dark', desc: 'Not even light gets out. The disk glows as it falls in.' },
    { id: 'galaxy', tier: 'standard', name: 'galaxy', hint: 'dark matter and stardust, swirled hard', desc: 'Billions of tiny stars, caught in a glass ball.' },
    { id: 'nebula', tier: 'standard', name: 'nebula', hint: 'gas clouds, barely mixed', desc: 'A star nursery, bottled.' },
    { id: 'planetary_nebula', tier: 'standard', name: 'planetary nebula', hint: 'nebula gas, helium, light, and carbon or oxygen', desc: 'A glowing rose-and-teal shell breathed out by a dying star.' },
    { id: 'comet', tier: 'standard', name: 'comet', hint: 'a dirty snowball', desc: 'Ice and dust with a tail that always points away from the light.' },
    { id: 'asteroid', tier: 'standard', name: 'asteroid', hint: 'don\u2019t swirl the rock', desc: 'A lumpy leftover that never quite became a planet.' },
    { id: 'wormhole', tier: 'standard', name: 'wormhole', hint: 'strange matter meets dark energy', desc: 'A shortcut through space. Please don\u2019t fall in.' },
    { id: 'antistar', tier: 'standard', name: 'antistar', hint: 'nothing but antimatter', desc: 'A mirror-star. Don\u2019t let it touch anything.' },
    { id: 'annihilation', tier: 'standard', name: 'annihilation', hint: 'matter, meet uncontained antimatter', desc: 'Matter + antimatter = pure energy. Beaker\u2019s empty now.' },

    // --- Secret (14) ---
    { id: 'dyson_sphere', tier: 'secret', secret: true, rareAnim: 'dyson', name: 'dyson sphere', hint: 'cage a star in double iron, double gold, and metallic hydrogen', desc: 'A whole star wrapped in gleaming brass collector rings.' },
    { id: 'quasar', tier: 'secret', secret: true, rareAnim: 'quasar', name: 'quasar', hint: 'double dark matter & neutron matter, fed plasma, light, and dark energy', desc: 'A supermassive black hole outshining an entire galaxy.' },
    { id: 'living_earth', tier: 'secret', secret: true, rareAnim: 'earth', name: 'pale blue dot', hint: 'rock, iron, magma, carbon, double water, stardust, and light', desc: 'A living blue world with a tiny cratered moon in tow.' },
    { id: 'supernova', tier: 'secret', secret: true, rareAnim: 'supernova', name: 'supernova', hint: 'a star packed with helium, iron, gold, sulfur, nebula, and stardust', desc: 'A dying giant exploding into a rainbow of brand-new elements.' },
    { id: 'cosmic_egg', tier: 'secret', secret: true, rareAnim: 'cosmos', name: 'cosmic marble', hint: 'ten different cosmic ingredients swirled together with light and dark', desc: 'An entire miniature universe, spinning quietly in glass.' },
    { id: 'ringworld', tier: 'secret', secret: true, rareAnim: 'ringworld', name: 'ringworld', hint: 'double iron & rock, water, oxygen, primordial seed, light, solar wind, swirled well', desc: 'A colossal engineered ribbon of oceans and clouds circling its own tiny sun.' },
    { id: 'binary_stars', tier: 'secret', secret: true, rareAnim: 'binary', name: 'binary stars', hint: 'double hydrogen, double plasma, double light, helium, and a graviton drop, swirled fast', desc: 'Two twin suns locked in an eternal waltz, trading ribbons of golden plasma.' },
    { id: 'white_hole', tier: 'secret', secret: true, rareAnim: 'whitehole', name: 'white hole', hint: 'double light, double dark energy, tachyon spark, neutron matter, and zero-point vacuum', desc: 'Time-reversed gravity: nothing can enter, only pure radiance pours out.' },
    { id: 'crystal_citadel', tier: 'secret', secret: true, rareAnim: 'crystal', name: 'crystal citadel', hint: 'crush double carbon, double obsidian, double frost, light, and magnetic flux', desc: 'A world grown into cathedral spires of faceted amethyst and ice.' },
    { id: 'shattered_planet', tier: 'secret', secret: true, rareAnim: 'shatter', name: 'shattered planet', hint: 'superheat double rock, double iron, double magma, uranium, and a graviton drop', desc: 'A fractured world whose drifting crust orbits an exposed molten heart.' },
    { id: 'kilonova', tier: 'secret', secret: true, rareAnim: 'kilonova', name: 'kilonova', hint: 'double neutron matter, double gold, plasma, uranium, and a graviton drop, swirled hard', desc: 'Two dead stars spiraling together in a blizzard of freshly minted gold.' },
    { id: 'biosphere_ark', tier: 'secret', secret: true, rareAnim: 'ark', name: 'biosphere ark', hint: 'double primordial seed, double water, oxygen, obsidian, gold, and light', desc: 'A botanical sanctuary sealed under gleaming orbital glass domes.' },
    { id: 'storm_titan', tier: 'secret', secret: true, rareAnim: 'storm', name: 'storm titan', hint: 'double hydrogen, methane & ammonia, metallic hydrogen, plasma, and magnetic flux, swirled fast', desc: 'A hyper-electric indigo giant crowned with three raging lightning vortices.' },
    { id: 'phantom_nebula', tier: 'secret', secret: true, rareAnim: 'pillars', name: 'pillars of creation', hint: 'double nebula, double stardust, double light, oxygen, nitrogen, primordial seed \u2014 gently mixed', desc: 'Towering golden dust columns cradling newborn starlight inside glass.' },

    // --- Mythic / Super-Duper-Rare (10) ---
    { id: 'ouroboros_singularity', tier: 'mythic', mythic: true, rareAnim: 'ouroboros', name: 'twin black holes', hint: 'crush double dark matter, neutron matter & gravitons with obsidian and dark energy, high swirl', desc: 'Two event horizons devouring each other, sending ripples through spacetime itself.' },
    { id: 'time_crystal_star', tier: 'mythic', mythic: true, rareAnim: 'chrono', name: 'chronosphere', hint: 'cryo-cool double tachyons & light with gold, carbon, magnetic flux, and zero-point vacuum', desc: 'A prismatic time-crystal heart ticking inside golden clockwork astrolabe rings.' },
    { id: 'void_leviathan', tier: 'mythic', mythic: true, rareAnim: 'abyss', name: 'eye of the abyss', hint: 'ambient swirl of double dark matter & obsidian, strange, dark energy, solar wind, graviton, nebula', desc: 'Stare into the nebula long enough, and a cosmic iris blinks back.' },
    { id: 'antimatter_heart', tier: 'mythic', mythic: true, rareAnim: 'singularity', name: 'contained singularity', hint: 'put zero-point vacuum in FIRST, then double antimatter & plasma, magnetic flux, tachyon \u2014 crush it', desc: 'An impossible star of pure antimatter suspended inside a hexagonal quantum cage.' },
    { id: 'galactic_web', tier: 'mythic', mythic: true, rareAnim: 'web', name: 'cosmic web', hint: 'hard-swirl double dark matter, dark energy, nebula, stardust & light with graviton and zero-point', desc: 'Hundreds of millions of light-years of glowing supercluster filaments bottled in glass.' },
    { id: 'primordial_eden', tier: 'mythic', mythic: true, rareAnim: 'eden', name: 'gaia prime', hint: 'ambient swirl of double primordial, oxygen & water plus rock, iron, magma, carbon, light, solar wind, magnetic flux', desc: 'A mythical garden paradise with golden rings, twin moons, and emerald auroras.' },
    { id: 'bose_nova', tier: 'mythic', mythic: true, rareAnim: 'bose', name: 'absolute zero star', hint: 'cryo-freeze & crush double nitrogen, frost & strange matter with zero-point, helium & tachyon (low swirl)', desc: 'A quantum condensate star chilled to the edge of stillness, humming with wave interference.' },
    { id: 'hypernova_crown', tier: 'mythic', mythic: true, rareAnim: 'grb', name: 'gamma ray burst', hint: 'superheat & hard-swirl double uranium, plasma & solar wind with neutron, gold, hydrogen & magnetic flux', desc: 'The brightest detonation since the dawn of time, piercing space with twin spiral beams.' },
    { id: 'multiverse_bubble', tier: 'mythic', mythic: true, rareAnim: 'multiverse', name: 'multiverse foam', hint: 'hard-swirl double zero-point, tachyons & strange with dark energy, dark matter, light, nebula, primordial & graviton', desc: 'Seven iridescent baby universes bumping gently inside a single glass sphere.' },
    { id: 'omega_architect', tier: 'mythic', mythic: true, rareAnim: 'bigbang', name: 'the big bang', hint: '16+ distinct ingredients including zero-point, tachyon, graviton, light & dark energy \u2014 superheat, crush, max swirl', desc: 'Everything, everywhere, all at once. The spark that starts a brand-new universe.' }
  ];
  if (PL.V6_LIST && PL.V6_LIST.length) {
    PL.V6_LIST.forEach(function (v) { TYPES.push(v); });
  }
  var TYPE = {}; TYPES.forEach(function (t) { TYPE[t.id] = t; });

  var RANKS = [
    [0, 'Lab Intern'],
    [15, 'Beaker Apprentice'],
    [35, 'Planetary Chemist'],
    [70, 'Stellar Alchemist'],
    [110, 'Cosmic Architect'],
    [155, 'Mythic Forgemaster'],
    [205, 'Reality Weaver'],
    [250, 'Grand Demiurge']
  ];
  function rankFor(n) {
    var cur = RANKS[0][1];
    for (var i = 0; i < RANKS.length; i++) if (n >= RANKS[i][0]) cur = RANKS[i][1];
    return cur;
  }

  var TEMPS = { cryo: 1, ambient: 1, flame: 1, superheat: 1 };
  var PRESS = { normal: 1, crush: 1 };
  function cleanEnv(env) {
    env = env || {};
    return {
      temp: TEMPS[env.temp] ? env.temp : 'ambient',
      pressure: PRESS[env.pressure] ? env.pressure : 'normal'
    };
  }

  function counts(list) { var c = {}; list.forEach(function (id) { c[id] = (c[id] || 0) + 1; }); return c; }
  function recipeKey(list, env) {
    var base = (list || []).slice().sort().join('+');
    var e = cleanEnv(env);
    var suffix = (e.temp !== 'ambient' ? '|' + e.temp : '') + (e.pressure !== 'normal' ? '|' + e.pressure : '');
    return base + suffix;
  }
  function props(list) {
    var P = {
      gas: 0, fuel: 0, mass: 0, dust: 0, rock: 0, cloud: 0, heat: 0, light: 0, ice: 0, water: 0,
      blue: 0, comet: 0, metal: 0, lava: 0, carbon: 0, dark: 0, energy: 0, anti: 0, neutron: 0,
      strange: 0, gold: 0, wind: 0, cryo: 0, air: 0, rad: 0, glass: 0, life: 0, grav: 0, time: 0, mag: 0, void: 0,
      tech: 0, myth: 0
    };
    list.forEach(function (id) {
      var g = BY[id]; if (!g) return;
      var p = g.p; for (var k in p) P[k] = (P[k] || 0) + p[k];
    });
    return P;
  }

  // Classify a finished pour using ingredients, swirl intensity, and lab environment (temp & pressure).
  function classify(list, swirl, env) {
    var c = counts(list), P = props(list), n = list.length;
    var E = cleanEnv(env);
    var distinct = Object.keys(c).length;
    var solids = P.rock + P.metal + P.carbon + P.gold;
    var fuel = P.fuel + P.heat * 0.5 + P.light * 0.5 + (E.temp === 'superheat' ? 0.6 : E.temp === 'flame' ? 0.25 : 0);
    var out = { type: 'asteroid', variant: '' };
    function T(t, v) { out.type = t; out.variant = v || ''; return out; }
    if (!n) return out;

    // --- Antimatter safety & Zero-Point Containment ---
    if (c.antimatter) {
      if (c.antimatter === n) return T('antistar');
      var contained = !!c.zeropoint && c.antimatter <= 4;
      if (!contained) return T('annihilation');
      // Contained antimatter can unlock Mythics!
      if (distinct >= 16 && c.zeropoint && c.tachyon && c.graviton && c.light && c.darkenergy && E.temp === 'superheat' && E.pressure === 'crush' && swirl >= 1.35) {
        return T('omega_architect');
      }
      if (c.zeropoint && c.antimatter >= 2 && (c.plasma || 0) >= 2 && c.magflux && c.tachyon && E.pressure === 'crush' && swirl >= 0.6) {
        return T('antimatter_heart');
      }
      if (c.strange && c.darkenergy) return T('wormhole');
      return T('antistar');
    }

    // --- MYTHIC / SUPER-DUPER-RARE RECIPES (checked first!) ---
    if (distinct >= 16 && c.zeropoint && c.tachyon && c.graviton && c.light && c.darkenergy && E.temp === 'superheat' && E.pressure === 'crush' && swirl >= 1.35) {
      return T('omega_architect');
    }
    if ((c.zeropoint || 0) >= 2 && (c.tachyon || 0) >= 2 && (c.strange || 0) >= 2 && c.darkenergy && c.darkmatter && c.light && c.nebula && c.primordial && c.graviton && swirl >= 1.0) {
      return T('multiverse_bubble');
    }
    if ((c.darkmatter || 0) >= 2 && (c.neutron || 0) >= 2 && (c.graviton || 0) >= 2 && c.obsidian && c.darkenergy && E.pressure === 'crush' && swirl >= 1.1) {
      return T('ouroboros_singularity');
    }
    if ((c.tachyon || 0) >= 2 && (c.light || 0) >= 2 && c.gold && c.carbon && c.magflux && c.zeropoint && E.temp === 'cryo' && swirl >= 0.8) {
      return T('time_crystal_star');
    }
    if ((c.darkmatter || 0) >= 2 && (c.obsidian || 0) >= 2 && c.strange && c.darkenergy && c.solarwind && c.graviton && c.nebula && E.temp === 'ambient' && swirl >= 0.9) {
      return T('void_leviathan');
    }
    if ((c.darkmatter || 0) >= 2 && (c.darkenergy || 0) >= 2 && (c.nebula || 0) >= 2 && (c.stardust || 0) >= 2 && (c.light || 0) >= 2 && c.graviton && c.zeropoint && swirl >= 1.2) {
      return T('galactic_web');
    }
    if ((c.primordial || 0) >= 2 && (c.oxygen || 0) >= 2 && (c.water || 0) >= 2 && c.rock && c.iron && c.magma && c.carbon && c.light && c.solarwind && c.magflux && E.temp === 'ambient' && swirl >= 0.7) {
      return T('primordial_eden');
    }
    if ((c.nitrogen || 0) >= 2 && (c.frost || 0) >= 2 && (c.strange || 0) >= 2 && c.zeropoint && c.helium && c.tachyon && E.temp === 'cryo' && E.pressure === 'crush' && swirl <= 0.45) {
      return T('bose_nova');
    }
    if ((c.uranium || 0) >= 2 && (c.plasma || 0) >= 2 && (c.solarwind || 0) >= 2 && c.neutron && c.gold && c.hydrogen && c.magflux && E.temp === 'superheat' && swirl >= 1.0) {
      return T('hypernova_crown');
    }
    if (PL.v6MatchMythic) {
      var vm = PL.v6MatchMythic(c, swirl, E, distinct);
      if (vm) return T(vm);
    }

    // --- SECRET RECIPES (specific secrets checked before cosmic_egg!) ---
    if ((c.darkmatter || 0) >= 2 && (c.neutron || 0) >= 2 && c.plasma && c.light && c.darkenergy && swirl >= 0.5) return T('quasar');
    if (c.hydrogen && c.plasma && c.light && (c.iron || 0) >= 2 && (c.gold || 0) >= 2 && c.mhydrogen && swirl >= 0.45) return T('dyson_sphere');
    if (c.rock && c.iron && (c.water || 0) >= 2 && c.magma && c.carbon && c.light && c.stardust && swirl >= 0.35) return T('living_earth');
    if (c.hydrogen && c.helium && c.plasma && c.iron && c.gold && c.sulfur && c.nebula && c.stardust && swirl >= 0.45) return T('supernova');
    if ((c.iron || 0) >= 2 && (c.rock || 0) >= 2 && c.water && c.oxygen && c.primordial && c.light && c.solarwind && swirl >= 0.8) return T('ringworld');
    if ((c.hydrogen || 0) >= 2 && (c.plasma || 0) >= 2 && (c.light || 0) >= 2 && c.graviton && c.helium && swirl >= 0.9) return T('binary_stars');
    if ((c.light || 0) >= 2 && (c.darkenergy || 0) >= 2 && c.tachyon && c.neutron && c.zeropoint && swirl >= 0.6) return T('white_hole');
    if ((c.carbon || 0) >= 2 && (c.obsidian || 0) >= 2 && (c.frost || 0) >= 2 && c.light && c.magflux && E.pressure === 'crush' && swirl >= 0.5) return T('crystal_citadel');
    if ((c.rock || 0) >= 2 && (c.iron || 0) >= 2 && (c.magma || 0) >= 2 && c.uranium && c.graviton && E.temp === 'superheat') return T('shattered_planet');
    if ((c.neutron || 0) >= 2 && (c.gold || 0) >= 2 && c.plasma && c.uranium && c.graviton && swirl >= 0.8) return T('kilonova');
    if ((c.primordial || 0) >= 2 && (c.water || 0) >= 2 && c.oxygen && c.obsidian && c.gold && c.light && swirl >= 0.5) return T('biosphere_ark');
    if ((c.hydrogen || 0) >= 2 && (c.methane || 0) >= 2 && (c.ammonia || 0) >= 2 && c.magflux && c.plasma && c.mhydrogen && swirl >= 1.0) return T('storm_titan');
    if ((c.nebula || 0) >= 2 && (c.stardust || 0) >= 2 && (c.light || 0) >= 2 && c.oxygen && c.nitrogen && c.primordial && swirl <= 0.45) return T('phantom_nebula');
    if (PL.v6MatchSecret) {
      var vs = PL.v6MatchSecret(c, swirl, E, distinct);
      if (vs) return T(vs);
    }
    if (distinct >= 10 && c.light && (c.darkmatter || c.darkenergy) && swirl >= 0.35) return T('cosmic_egg');

    // --- V6 SPECIFIC STANDARD RECIPES (checked before broad v5 fallbacks) ---
    if (PL.v6MatchStd) {
      var vst = PL.v6MatchStd(c, swirl, E, distinct);
      if (vst) return T(vst);
    }

    // --- 36 CORE STANDARD RECIPES ---
    if (c.darkenergy && c.strange) return T('wormhole');
    if (c.neutron && c.darkmatter) return T('black_hole');
    if (P.mass >= 11 && (c.darkmatter || c.neutron || c.strange || c.graviton)) return T('black_hole');
    if ((c.darkmatter || 0) >= 1 && (c.stardust || 0) >= 1 && swirl >= 0.65 && solids < 2.5) return T('galaxy');
    if (c.neutron && c.magflux) return T('magnetar');
    if (c.neutron) return T(swirl >= 0.7 ? 'pulsar' : 'neutron_star');
    if (c.strange) return T('strange_star');
    if (c.darkenergy && c.darkenergy * 2 >= n) return T('nebula', 'dispersed');

    // Stars & Stellar evolution
    if ((c.hydrogen || 0) >= 2 && (c.plasma || 0) >= 2 && c.light && E.temp === 'superheat') return T('blue_hypergiant');
    if (c.hydrogen && c.plasma && (c.helium || 0) >= 1 && ((c.helium || 0) >= 2 || E.temp === 'flame')) return T('red_giant');
    if ((c.hydrogen || 0) >= 2 && c.helium && c.mhydrogen && !c.plasma && (E.pressure === 'crush' || !c.light)) return T('brown_dwarf');
    if (c.hydrogen && fuel >= 2.3 && fuel >= solids + P.ice) {
      var heat = P.heat + P.light + (E.temp === 'superheat' ? 1.5 : 0);
      return T('star', n >= 6 || heat >= 3 ? 'blue' : n <= 3 && heat < 1.5 ? 'red' : 'yellow');
    }
    if (!c.hydrogen && (c.helium || c.carbon) && (P.light + P.heat) >= 1 && solids < 2 && !P.ice && !c.nebula) return T('white_dwarf');
    if (c.nebula && c.helium && c.light && (c.carbon || c.oxygen)) return T('planetary_nebula');
    if (c.nebula && solids < 1 && swirl < 0.45) return T('nebula');

    // Special exotic/environmental planets
    if (c.magflux && c.solarwind && (c.oxygen || c.water || c.nitrogen)) return T('aurora_world');
    if (c.rock && c.darkmatter && (c.nitrogen || E.temp === 'cryo')) return T('rogue_planet');
    if (c.primordial && c.water && c.oxygen && solids >= 0.8) return T('jungle_world');
    if (c.water && c.frost && c.light && c.rock && swirl <= 0.45) return T('eyeball_planet');
    if (c.nitrogen && (c.water || c.frost) && (E.temp === 'cryo' || solids >= 0.8)) return T('cryo_moon');

    // Comets & asteroids
    if (c.comet && solids <= 1.5 && n <= 4) return T('comet');
    if (solids >= 0.9 && (n <= 1 || swirl < 0.12)) return T('asteroid');

    // Gas / Ice giants / Hot Jupiter
    if (P.gas >= 1.5 && P.gas >= solids + P.ice * 0.6) {
      if (E.temp === 'flame' || E.temp === 'superheat' || (c.plasma && c.solarwind)) return T('hot_jupiter');
      return T(P.blue >= 1 || P.ice >= 1.2 ? 'ice_giant' : 'gas_giant');
    }

    // Specialized terrestrial worlds
    if (c.gold && c.gold * 3 >= n) return T('gold_world');
    if (c.carbon && c.carbon * 3 >= n) return T('diamond_planet');
    if (c.uranium && (c.uranium * 3 >= n || (c.uranium >= 2 && solids >= 1.5))) return T('radioactive_world');
    if ((c.obsidian && c.obsidian * 3 >= n) || (c.obsidian && c.magma && E.temp === 'cryo') || (c.magma && E.temp === 'cryo' && solids >= 1)) return T('obsidian_world');
    if (c.sulfur && c.ammonia && solids >= 0.8) return T('toxic_world');
    if (P.lava >= 1 && P.lava >= P.ice) return T('lava_world');
    if (P.water >= 1 && solids >= 0.9) return T('ocean_planet');
    if (solids >= 1.2 && !P.water && !P.ice && (E.temp === 'flame' || E.temp === 'superheat' || (c.stardust && c.light && c.rock))) return T('desert_world');
    if (P.ice >= 1 && P.ice >= solids) return T('ice_world');
    if (solids >= 0.9) return T('rocky_planet');
    if (P.gas >= 1) return T(E.temp === 'flame' || E.temp === 'superheat' ? 'hot_jupiter' : 'gas_giant');
    if (P.light || P.cloud) return T('nebula');
    if (P.ice) return T('ice_world');
    return T('asteroid');
  }

  var SYL_A = ['ve', 'lo', 'ka', 'zu', 'mi', 'or', 'an', 'te', 'sy', 'qua', 'ny', 'ba', 'ri', 'ox', 'el', 'ju', 'pi', 'sa', 'ha', 'no', 'cy', 'dra', 'li', 'mo', 'ae', 'zeph', 'sol', 'nyx', 'kro', 'tha'];
  var SYL_B = ['ra', 'lix', 'ton', 'mus', 'ria', 'pa', 'dus', 'nae', 'ka', 'ros', 'vin', 'ly', 'tos', 'ber', 'nox', 'sia', 'thea', 'mir', 'gon', 'vor', 'this', 'ion', 'ara'];
  var SUFFIX = ['', '', '', ' prime', ' minor', ' b', ' ii', ' vii', ' major', '-9', '-4', ' omega', ' x'];
  function autoName(seed) {
    var r = PL.rng(seed ^ 0x9e3779b9);
    var s = SYL_A[(r() * SYL_A.length) | 0] + (r() < 0.45 ? SYL_A[(r() * SYL_A.length) | 0] : '') + SYL_B[(r() * SYL_B.length) | 0];
    s = s.charAt(0).toUpperCase() + s.slice(1);
    return s + SUFFIX[(r() * SUFFIX.length) | 0];
  }

  function ingColors(list, filter) {
    var out = [];
    list.forEach(function (id) { var g = BY[id]; if (g && (!filter || filter(g))) out.push(g.color); });
    return out;
  }

  // Deterministic physical telemetry for Result Card & Shelf Inspect.
  function telemetry(spec) {
    var r = PL.rng((spec.seed || 1) ^ 0x51f15e);
    var t = TYPE[spec.type] || { tier: 'standard' };
    var E = cleanEnv(spec.env);
    var c = counts(spec.ing || []);
    var mass = '1.0 M\u2295', temp = '290 K', grav = '1.0 g';

    switch (spec.type) {
      case 'rocky_planet': mass = (0.3 + r() * 2.4).toFixed(1) + ' M\u2295'; temp = Math.round(190 + r() * 170) + ' K'; grav = (0.4 + r() * 1.1).toFixed(1) + ' g'; break;
      case 'ocean_planet': case 'living_earth': mass = (0.8 + r() * 1.4).toFixed(1) + ' M\u2295'; temp = Math.round(274 + r() * 26) + ' K'; grav = (0.85 + r() * 0.45).toFixed(2) + ' g'; break;
      case 'desert_world': mass = (0.5 + r() * 1.3).toFixed(1) + ' M\u2295'; temp = Math.round(340 + r() * 140) + ' K'; grav = (0.6 + r() * 0.7).toFixed(1) + ' g'; break;
      case 'jungle_world': mass = (0.9 + r() * 1.2).toFixed(1) + ' M\u2295'; temp = Math.round(295 + r() * 22) + ' K'; grav = (0.9 + r() * 0.4).toFixed(2) + ' g'; break;
      case 'toxic_world': mass = (0.7 + r() * 1.5).toFixed(1) + ' M\u2295'; temp = Math.round(460 + r() * 280) + ' K'; grav = (0.8 + r() * 0.6).toFixed(1) + ' g'; break;
      case 'ice_world': case 'cryo_moon': mass = (0.04 + r() * 0.6).toFixed(2) + ' M\u2295'; temp = Math.round(55 + r() * 75) + ' K'; grav = (0.12 + r() * 0.5).toFixed(2) + ' g'; break;
      case 'eyeball_planet': mass = (0.9 + r() * 1.3).toFixed(1) + ' M\u2295'; temp = '90 / 310 K'; grav = (0.9 + r() * 0.5).toFixed(1) + ' g'; break;
      case 'aurora_world': mass = (1.1 + r() * 1.8).toFixed(1) + ' M\u2295'; temp = Math.round(210 + r() * 80) + ' K'; grav = (1.0 + r() * 0.7).toFixed(1) + ' g'; break;
      case 'lava_world': case 'shattered_planet': mass = (0.8 + r() * 1.9).toFixed(1) + ' M\u2295'; temp = Math.round(1450 + r() * 900) + ' K'; grav = (0.9 + r() * 0.8).toFixed(1) + ' g'; break;
      case 'obsidian_world': case 'crystal_citadel': mass = (1.4 + r() * 2.6).toFixed(1) + ' M\u2295'; temp = Math.round(240 + r() * 260) + ' K'; grav = (1.3 + r() * 1.1).toFixed(1) + ' g'; break;
      case 'radioactive_world': mass = (1.8 + r() * 2.5).toFixed(1) + ' M\u2295'; temp = Math.round(520 + r() * 340) + ' K'; grav = (1.6 + r() * 1.1).toFixed(1) + ' g'; break;
      case 'rogue_planet': mass = (0.6 + r() * 4.5).toFixed(1) + ' M\u2295'; temp = Math.round(28 + r() * 32) + ' K'; grav = (0.7 + r() * 1.4).toFixed(1) + ' g'; break;
      case 'gas_giant': case 'storm_titan': mass = (0.6 + r() * 4.2).toFixed(1) + ' M\u2643'; temp = Math.round(120 + r() * 110) + ' K'; grav = (2.1 + r() * 3.8).toFixed(1) + ' g'; break;
      case 'ice_giant': mass = (12 + r() * 16).toFixed(0) + ' M\u2295'; temp = Math.round(58 + r() * 35) + ' K'; grav = (0.9 + r() * 0.5).toFixed(1) + ' g'; break;
      case 'hot_jupiter': mass = (1.1 + r() * 3.5).toFixed(1) + ' M\u2643'; temp = Math.round(1600 + r() * 1200) + ' K'; grav = (2.4 + r() * 2.5).toFixed(1) + ' g'; break;
      case 'brown_dwarf': mass = Math.round(18 + r() * 52) + ' M\u2643'; temp = Math.round(900 + r() * 1200) + ' K'; grav = Math.round(35 + r() * 65) + ' g'; break;
      case 'diamond_planet': case 'gold_world': mass = (2.2 + r() * 4.5).toFixed(1) + ' M\u2295'; temp = Math.round(450 + r() * 800) + ' K'; grav = (1.8 + r() * 1.7).toFixed(1) + ' g'; break;
      case 'star': case 'binary_stars': mass = (0.6 + r() * 4.8).toFixed(1) + ' M\u2609'; temp = Math.round(4200 + r() * 14000).toLocaleString() + ' K'; grav = Math.round(20 + r() * 30) + ' g'; break;
      case 'red_giant': mass = (1.2 + r() * 6.0).toFixed(1) + ' M\u2609'; temp = Math.round(3100 + r() * 900).toLocaleString() + ' K'; grav = '0.02 g'; break;
      case 'blue_hypergiant': mass = Math.round(45 + r() * 95) + ' M\u2609'; temp = Math.round(32000 + r() * 16000).toLocaleString() + ' K'; grav = '4.5 g'; break;
      case 'white_dwarf': mass = (0.55 + r() * 0.8).toFixed(2) + ' M\u2609'; temp = Math.round(16000 + r() * 24000).toLocaleString() + ' K'; grav = '350k g'; break;
      case 'neutron_star': case 'pulsar': case 'magnetar': case 'strange_star': mass = (1.4 + r() * 0.7).toFixed(2) + ' M\u2609'; temp = '600k K'; grav = '2\u00d710\u00b9\u00b9 g'; break;
      case 'black_hole': case 'ouroboros_singularity': mass = Math.round(8 + r() * 60) + ' M\u2609'; temp = '60 nK'; grav = '\u221e'; break;
      case 'quasar': mass = (1.2 + r() * 9.5).toFixed(1) + '\u00d710\u2079 M\u2609'; temp = '10\u2077 K'; grav = '\u221e'; break;
      case 'white_hole': mass = '-' + Math.round(6 + r() * 22) + ' M\u2609'; temp = '10\u2079 K'; grav = '-\u221e'; break;
      case 'galaxy': mass = '1.2\u00d710\u00b9\u00b2 M\u2609'; temp = '10\u2074 K'; grav = 'Galactic'; break;
      case 'nebula': case 'planetary_nebula': case 'phantom_nebula': mass = Math.round(4 + r() * 400) + ' M\u2609'; temp = Math.round(8000 + r() * 14000).toLocaleString() + ' K'; grav = '<0.001 g'; break;
      case 'comet': case 'asteroid': mass = (1 + r() * 9).toFixed(1) + '\u00d710\u00b9\u2075 kg'; temp = Math.round(90 + r() * 110) + ' K'; grav = '0.002 g'; break;
      case 'wormhole': mass = 'Exotic'; temp = '2.7 K'; grav = 'Warped'; break;
      case 'antistar': case 'antimatter_heart': mass = (1.1 + r() * 2.5).toFixed(1) + ' M\u2609'; temp = '9,400 K'; grav = '28 g'; break;
      case 'dyson_sphere': case 'ringworld': mass = '1.0 M\u2609'; temp = '294 K'; grav = '1.00 g'; break;
      case 'biosphere_ark': case 'primordial_eden': mass = '1.08 M\u2295'; temp = '292 K'; grav = '0.98 g'; break;
      case 'supernova': case 'kilonova': case 'hypernova_crown': mass = Math.round(14 + r() * 40) + ' M\u2609'; temp = '10\u00b9\u2070 K'; grav = 'Unbound'; break;
      case 'cosmic_egg': case 'galactic_web': mass = '10\u00b2\u00b2 M\u2609'; temp = '2.73 K'; grav = 'Cosmic'; break;
      case 'time_crystal_star': mass = '0.88 M\u2609'; temp = '0.04 K'; grav = 'Temporal'; break;
      case 'void_leviathan': mass = 'Unknown'; temp = '1.9 K'; grav = 'Abyssal'; break;
      case 'bose_nova': mass = '0.42 M\u2609'; temp = '0.0001 K'; grav = 'Quantum'; break;
      case 'multiverse_bubble': mass = '7\u00d7 Cosmos'; temp = '2.73 K'; grav = 'Layered'; break;
      case 'omega_architect': mass = 'All Matter'; temp = '10\u00b3\u00b2 K'; grav = 'Genesis'; break;
      default:
        if (PL.V6_BY && PL.V6_BY[spec.type]) {
          var v6t = PL.V6_BY[spec.type].tel;
          mass = v6t.mass; temp = v6t.temp; grav = v6t.grav;
        }
        break;
    }
    mass = String(mass).replace(/M([\u2295\u2643\u2609])/g, 'M\u2005$1');

    var traits = [];
    if (t.easter) traits.push('easter egg');
    if (spec.rings) traits.push('rings');
    if (E.temp === 'cryo') traits.push('cryo-chilled');
    else if (E.temp === 'flame') traits.push('flame-forged');
    else if (E.temp === 'superheat') traits.push('superheated');
    if (E.pressure === 'crush') traits.push('gravity-crushed');
    if (c.zeropoint) traits.push('zero-point field');
    if (c.magflux || spec.type === 'magnetar' || spec.type === 'aurora_world') traits.push('magnetosphere');
    if (c.primordial || spec.type === 'living_earth' || spec.type === 'jungle_world' || spec.type === 'biosphere_ark' || spec.type === 'primordial_eden') traits.push('biosphere');
    if (c.uranium || spec.type === 'radioactive_world') traits.push('radioactive');
    if (spec.type === 'living_earth') traits.push('1 moon');
    if (spec.type === 'primordial_eden' || spec.type === 'biosphere_ark') traits.push('twin moons');

    return {
      mass: mass, temp: temp, grav: grav,
      tier: t.tier || (t.mythic ? 'mythic' : t.secret ? 'secret' : 'standard'),
      easter: !!t.easter,
      origin: t.origin || (t.easter ? 'Sci-Fi / Easter Egg' : 'Real Space'),
      traits: traits.slice(0, 4)
    };
  }

  // Build the persistent spec (deterministic visuals from seed + palette + lab env).
  function makeSpec(list, swirl, mixAmt, pourBands, fixedSeed, env) {
    var E = cleanEnv(env);
    var cls = classify(list, swirl, E), type = cls.type, P = props(list), c = counts(list);
    var seed = fixedSeed != null ? fixedSeed >>> 0 : (PL.hashStr(list.join(',') + ':' + E.temp + ':' + E.pressure + ':' + Date.now() + ':' + Math.random()) >>> 0);
    var r = PL.rng(seed);
    var avg = PL.avgColor(ingColors(list));
    var pal = [], bands = (pourBands || []).slice(0, 14), rings = null, size = 0.8;
    var rockish = ingColors(list, function (g) { return g.p.rock || g.p.metal || g.p.carbon || g.p.dust; });
    var rockAvg = rockish.length ? PL.avgColor(rockish) : avg;

    switch (type) {
      case 'rocky_planet': { var b = PL.mixHex(rockAvg, '#b88a63', 0.25); pal = [b, PL.shade(b, -0.16), PL.shade(b, -0.32), PL.shade(b, 0.28), P.ice ? '#f4f8ff' : '']; size = 0.62 + Math.min(list.length, 14) * 0.02; break; }
      case 'ocean_planet': { var sea = PL.mixHex('#4aa8f0', avg, 0.2), land = PL.mixHex(rockAvg, '#7cc576', 0.55); pal = [sea, PL.shade(sea, 0.3), land, PL.shade(land, -0.18), '#ffffff']; size = 0.72 + Math.min(list.length, 14) * 0.016; break; }
      case 'desert_world': pal = ['#e9b974', '#d48d4b', '#b86a35', '#f6d8a4', '#9e5328']; size = 0.7; break;
      case 'jungle_world': pal = ['#2d9e6b', '#4ac982', '#1c704c', '#3ec5d6', '#ffffff']; size = 0.76; break;
      case 'toxic_world': pal = ['#6e7844', '#a7d646', '#d8f560', '#444d2a', '#c9e670']; size = 0.72; break;
      case 'ice_world': { var ib = PL.mixHex(avg, '#e8f4ff', 0.6); pal = [ib, PL.shade(ib, -0.1), '#8fc0ea', '#ffffff']; size = 0.66 + Math.min(list.length, 14) * 0.016; break; }
      case 'cryo_moon': pal = ['#d6f1ff', '#a8d8f5', '#68a6d6', '#ffffff', '#e8fbff']; size = 0.62; break;
      case 'eyeball_planet': pal = ['#e8f4ff', '#bfe0f7', '#358be6', '#56c278', '#2266b8']; size = 0.72; break;
      case 'aurora_world': pal = ['#39598a', '#5582ba', '#e6f2ff', '#5ef2b3', '#b88aff']; size = 0.76; break;
      case 'lava_world': { var cr = PL.mixHex(avg, '#3b2a2a', 0.72); pal = [cr, PL.shade(cr, 0.14), '#ff6a3d', '#ffc94a']; size = 0.66 + Math.min(list.length, 14) * 0.016; break; }
      case 'obsidian_world': pal = ['#251e36', '#3a2e54', '#171224', '#a078ff', '#e4d4ff']; size = 0.68; break;
      case 'radioactive_world': pal = ['#2c332d', '#3e4a40', '#8ef05a', '#d8ff78', '#52b830']; size = 0.7; break;
      case 'rogue_planet': pal = ['#1f2538', '#2f3954', '#4d6b8a', '#7ce0d6', '#9b8aff']; size = 0.72; break;
      case 'gas_giant': { pal = [avg, PL.shade(avg, 0.3), PL.shade(avg, -0.2), PL.mixHex('#e2725b', avg, 0.3)]; size = 0.95; break; }
      case 'ice_giant': { var ig = PL.mixHex(avg, '#6fd0e8', 0.55); pal = [ig, PL.shade(ig, 0.25), PL.shade(ig, -0.12), '#ffffff']; bands = bands.map(function (h) { return PL.mixHex(h, ig, 0.7); }); size = 0.88; break; }
      case 'hot_jupiter': pal = ['#e04f38', '#ff9b4a', '#9c2620', '#ffd86b', '#ff6d3b']; size = 0.94; break;
      case 'brown_dwarf': pal = ['#6e3545', '#9c4e5b', '#47202b', '#e68c5c', '#c7684e']; size = 0.9; break;
      case 'diamond_planet': pal = ['#e9f7ff', '#cfeaff', '#f4ecff', '#bfe3f7', '#ffffff']; size = 0.7; break;
      case 'gold_world': pal = ['#f2b630', '#ffd86b', '#c98a1c', '#fff1b8']; size = 0.7; break;
      case 'star': { var sc = cls.variant === 'blue' ? '#9fd0ff' : cls.variant === 'red' ? '#ff8a5c' : '#ffd55c'; pal = [sc, PL.shade(sc, 0.4), PL.shade(sc, -0.14)]; size = cls.variant === 'blue' ? 1.0 : cls.variant === 'red' ? 0.72 : 0.88; break; }
      case 'red_giant': pal = ['#ff6a3d', '#ffb05c', '#c93420', '#ffe08a']; size = 1.04; break;
      case 'blue_hypergiant': pal = ['#74b8ff', '#d6ecff', '#3a7ce8', '#ffffff']; size = 1.04; break;
      case 'white_dwarf': pal = ['#f4f8ff', '#dfe9ff', '#ffffff']; size = 0.5; break;
      case 'neutron_star': case 'pulsar': pal = ['#dfe9ff', '#b8cdfa', '#ffffff', '#8fb3ff']; size = 0.46; break;
      case 'magnetar': pal = ['#c7e6ff', '#8ea8ff', '#ffffff', '#6ef7ff', '#c98aff']; size = 0.48; break;
      case 'strange_star': pal = ['#7be3a0', '#5fc6d8', '#a98bf0', '#d8ffe6']; size = 0.6; break;
      case 'black_hole': pal = ['#16171c', '#ff9f43', '#ffd36b', '#ff6a3d']; size = 0.55; break;
      case 'galaxy': pal = ['#fff2c4', '#a98bf0', '#7fb8ff', '#1d2140']; size = 0.9; break;
      case 'nebula': { var nc = ingColors(list, function (g) { return !g.p.rock && !g.p.metal; }); if (nc.length < 2) nc = nc.concat(['#c9a7ff', '#ff9ad0']); pal = ['#1d2140'].concat(nc.slice(0, 5)); size = 0.9; break; }
      case 'planetary_nebula': pal = ['#181c36', '#6ef2d6', '#ff8ac4', '#ffd86b', '#ffffff']; size = 0.9; break;
      case 'comet': pal = ['#cfdde9', '#93a9bb', '#bfe6ff', '#ffffff']; size = 0.4; break;
      case 'asteroid': { var ab = PL.mixHex('#9a948c', rockAvg, 0.35); pal = [ab, PL.shade(ab, -0.18), PL.shade(ab, -0.34), PL.shade(ab, 0.22)]; size = 0.42 + Math.min(list.length, 8) * 0.025; break; }
      case 'wormhole': pal = ['#1d2140', '#a98bf0', '#7be3c4', '#ff8fd1', '#ffffff']; size = 0.85; break;
      case 'antistar': pal = ['#ff3fb4', '#ff9ad8', '#c21f86']; size = 0.85; break;

      // Secrets (14)
      case 'dyson_sphere': pal = ['#ffd55c', '#fff0a6', '#f29e2e', '#d6a650', '#6ef2e8', '#8c94a3']; size = 0.72; break;
      case 'quasar': pal = ['#12101f', '#b57bff', '#fff2b8', '#ff63c3', '#7de2ff']; size = 0.54; break;
      case 'living_earth': pal = ['#3998e8', '#68c3f7', '#67c275', '#429656', '#ffffff', '#d7dce3']; size = 0.76; break;
      case 'supernova': pal = ['#ffffff', '#ff7fb0', '#7de2ff', '#ffd966', '#b88aff']; size = 0.82; break;
      case 'cosmic_egg': pal = ['#131730', '#fff1b8', '#a98bf0', '#70d6ff', '#ff9ad0', '#7be3a0']; size = 0.92; break;
      case 'ringworld': pal = ['#ffd55c', '#fff2b8', '#3c9ee8', '#67c275', '#d6a650', '#9ea6b5']; size = 0.76; break;
      case 'binary_stars': pal = ['#ff9b4a', '#ffe38a', '#70c4ff', '#d6f2ff', '#fff8d6']; size = 0.78; break;
      case 'white_hole': pal = ['#ffffff', '#fff2b8', '#7de2ff', '#d2b8ff', '#ffd55c']; size = 0.56; break;
      case 'crystal_citadel': pal = ['#c8a6ff', '#7ce8ff', '#926ae6', '#f5ecff', '#5ec8f2']; size = 0.74; break;
      case 'shattered_planet': pal = ['#ff9b3d', '#ffe066', '#5a5054', '#383036', '#8ef05a']; size = 0.74; break;
      case 'kilonova': pal = ['#fff5cc', '#ffd54a', '#ff6bc9', '#9d7bff', '#7ce8ff']; size = 0.78; break;
      case 'biosphere_ark': pal = ['#38a3e8', '#60cc7e', '#328f52', '#e8f9ff', '#ffd86b', '#d9b8ff']; size = 0.78; break;
      case 'storm_titan': pal = ['#38428c', '#5b68c4', '#262b63', '#7ce8ff', '#ffe478']; size = 0.96; break;
      case 'phantom_nebula': pal = ['#16182e', '#e8a85c', '#69c6d6', '#b584e6', '#fff2b8']; size = 0.92; break;

      // Mythics (10)
      case 'ouroboros_singularity': pal = ['#111019', '#ff8c42', '#b875ff', '#ffe078', '#6ef7ff']; size = 0.76; break;
      case 'time_crystal_star': pal = ['#7cf5ff', '#f0c4ff', '#ffd85c', '#ffffff', '#6b8bff']; size = 0.72; break;
      case 'void_leviathan': pal = ['#120e24', '#8e5aff', '#ff70c6', '#ffd86b', '#6ef7ff']; size = 0.92; break;
      case 'antimatter_heart': pal = ['#ff3fb4', '#ffb8e6', '#ffffff', '#6ef7ff', '#c9a7ff']; size = 0.72; break;
      case 'galactic_web': pal = ['#111428', '#ffd86b', '#b88aff', '#70d6ff', '#ff9ad0']; size = 0.94; break;
      case 'primordial_eden': pal = ['#2d9fe8', '#68d4f7', '#58c973', '#2d9450', '#ffffff', '#ffd86b']; size = 0.8; break;
      case 'bose_nova': pal = ['#c8f6ff', '#7be3ff', '#b9a6ff', '#ffffff', '#5cc2e8']; size = 0.74; break;
      case 'hypernova_crown': pal = ['#ffffff', '#6ef7ff', '#ffd85c', '#ff6bc9', '#8ef05a']; size = 0.68; break;
      case 'multiverse_bubble': pal = ['#12152c', '#ff8ac4', '#70d6ff', '#ffd86b', '#7be3a0', '#c9a7ff']; size = 0.94; break;
      case 'omega_architect': pal = ['#ffffff', '#fff0a6', '#ff8ac4', '#70d6ff', '#b88aff', '#7be3a0']; size = 0.84; break;
      default:
        if (PL.V6_BY && PL.V6_BY[type]) {
          pal = PL.V6_BY[type].pal.slice();
          size = PL.V6_BY[type].size;
        } else {
          pal = [avg];
        }
        break;
    }
    pal = pal.filter(function (x) { return x !== ''; });
    if (!bands.length) bands = [pal[0], pal[1] || pal[0]];

    var ringable = {
      gas_giant: 1, ice_giant: 1, hot_jupiter: 1, brown_dwarf: 1, storm_titan: 1,
      rocky_planet: 1, desert_world: 1, jungle_world: 1, toxic_world: 1, aurora_world: 1,
      ice_world: 1, cryo_moon: 1, obsidian_world: 1, radioactive_world: 1, rogue_planet: 1,
      diamond_planet: 1, gold_world: 1, ocean_planet: 1, lava_world: 1
    };
    var ringStuff = P.ice + P.dust + (c.ammonia || 0);
    if (type === 'primordial_eden') {
      rings = { inner: 1.32, outer: 1.88, cols: ['#ffe89e', '#f2c14e', '#fff5cc'] };
    } else if (ringable[type] && ringStuff >= 1 && swirl >= (type === 'gas_giant' || type === 'ice_giant' ? 0.3 : 0.55)) {
      var rc = ringStuff > 1.5 && P.ice > P.dust ? ['#dceaf5', '#b9d3e6', '#eef5fb'] : ['#e9dcc5', '#cdb89a', '#f3eadb'];
      rings = { inner: 1.3 + r() * 0.12, outer: 1.75 + r() * 0.35 + Math.min(swirl, 1.5) * 0.08, cols: rc };
    }
    var spec = {
      v: 1, type: type, variant: cls.variant, seed: seed % 2147483647, size: Math.round(size * 100) / 100,
      tilt: Math.round((12 + r() * 18) * (r() < 0.5 ? -1 : 1)),
      spin: Math.round((0.05 + Math.min(swirl, 2) * 0.05 + (type === 'pulsar' || type === 'magnetar' ? 0.45 : 0)) * 1000) / 1000,
      swirl: Math.round(Math.min(swirl, 3) * 100) / 100, mix: Math.round(PL.clamp(mixAmt || 0, 0, 1) * 100) / 100,
      pal: pal.slice(0, 8), bands: bands, rings: rings, ing: list.slice(0, 20), name: autoName(seed)
    };
    if (E.temp !== 'ambient' || E.pressure !== 'normal') spec.env = E;
    return spec;
  }

  // Validate a spec from the network (legacy specs without env remain 100% compatible).
  var HEX = /^#[0-9a-f]{6}$/i;
  function cleanSpec(s) {
    if (!s || typeof s !== 'object' || !TYPE[s.type] || s.type === 'annihilation') return null;
    function cols(a, n) { return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string' && HEX.test(x); }).slice(0, n) : []; }
    var pal = cols(s.pal, 8); if (!pal.length) return null;
    var out = {
      v: 1, type: s.type, variant: typeof s.variant === 'string' ? s.variant.slice(0, 12) : '',
      seed: (Math.abs(+s.seed) | 0) || 1, size: PL.clamp(+s.size || 0.8, 0.3, 1.15), tilt: PL.clamp(+s.tilt || 0, -40, 40),
      spin: PL.clamp(+s.spin || 0.08, 0.01, 1.2), swirl: PL.clamp(+s.swirl || 0, 0, 3), mix: PL.clamp(+s.mix || 0, 0, 1),
      pal: pal, bands: cols(s.bands, 14), rings: null,
      ing: Array.isArray(s.ing) ? s.ing.filter(function (x) { return BY[x]; }).slice(0, 20) : [],
      name: typeof s.name === 'string' ? s.name.replace(/[\u0000-\u001f]/g, '').slice(0, 24) : ''
    };
    if (!out.bands.length) out.bands = [pal[0]];
    if (s.rings && typeof s.rings === 'object') {
      var rc = cols(s.rings.cols, 4);
      if (rc.length) out.rings = { inner: PL.clamp(+s.rings.inner || 1.3, 1.05, 2), outer: PL.clamp(+s.rings.outer || 1.9, 1.2, 2.4), cols: rc };
    }
    if (s.env && typeof s.env === 'object') {
      var ce = cleanEnv(s.env);
      if (ce.temp !== 'ambient' || ce.pressure !== 'normal') out.env = ce;
    }
    return out;
  }

  // Verified presets for all 159 non-annihilation cosmic bodies: [ingredients, swirl, optional env].
  var PRESETS = {
    // 35 Standard
    rocky_planet: [['rock', 'iron', 'rock', 'stardust'], 0.8],
    ocean_planet: [['rock', 'water', 'water', 'iron'], 0.8],
    desert_world: [['rock', 'rock', 'stardust', 'light'], 0.8, { temp: 'flame', pressure: 'normal' }],
    jungle_world: [['primordial', 'water', 'oxygen', 'rock', 'light'], 0.8],
    toxic_world: [['sulfur', 'ammonia', 'rock', 'sulfur'], 0.8],
    ice_world: [['water', 'frost', 'water'], 0.8],
    cryo_moon: [['nitrogen', 'water', 'rock'], 0.7, { temp: 'cryo', pressure: 'normal' }],
    eyeball_planet: [['water', 'frost', 'light', 'rock'], 0.3],
    aurora_world: [['magflux', 'solarwind', 'oxygen', 'water', 'rock'], 0.8],
    lava_world: [['magma', 'rock', 'sulfur'], 0.8],
    obsidian_world: [['obsidian', 'obsidian', 'magma', 'rock'], 0.8, { temp: 'cryo', pressure: 'normal' }],
    radioactive_world: [['uranium', 'uranium', 'rock', 'iron'], 0.8],
    rogue_planet: [['rock', 'darkmatter', 'nitrogen', 'iron'], 0.7, { temp: 'cryo', pressure: 'normal' }],
    gas_giant: [['hydrogen', 'helium', 'hydrogen', 'ammonia', 'stardust'], 0.9],
    ice_giant: [['hydrogen', 'methane', 'methane', 'helium'], 0.9],
    hot_jupiter: [['hydrogen', 'helium', 'hydrogen', 'ammonia'], 0.9, { temp: 'flame', pressure: 'normal' }],
    brown_dwarf: [['hydrogen', 'hydrogen', 'helium', 'mhydrogen'], 0.8, { temp: 'ambient', pressure: 'crush' }],
    diamond_planet: [['carbon', 'carbon', 'rock'], 0.8],
    gold_world: [['gold', 'gold', 'rock'], 0.8],
    star: [['hydrogen', 'plasma', 'light', 'hydrogen'], 0.8],
    red_giant: [['hydrogen', 'helium', 'helium', 'plasma'], 0.8, { temp: 'flame', pressure: 'normal' }],
    blue_hypergiant: [['hydrogen', 'hydrogen', 'plasma', 'plasma', 'light'], 0.9, { temp: 'superheat', pressure: 'normal' }],
    white_dwarf: [['helium', 'light', 'carbon'], 0.8],
    neutron_star: [['neutron', 'iron'], 0.3],
    pulsar: [['neutron', 'plasma'], 1.2],
    magnetar: [['neutron', 'magflux', 'plasma'], 1.0],
    strange_star: [['strange', 'plasma'], 0.8],
    black_hole: [['darkmatter', 'neutron'], 0.8],
    galaxy: [['darkmatter', 'stardust', 'stardust', 'light'], 1.2],
    nebula: [['nebula', 'stardust', 'light', 'hydrogen'], 0.2],
    planetary_nebula: [['nebula', 'helium', 'light', 'oxygen'], 0.3],
    comet: [['comet', 'stardust'], 0.5],
    asteroid: [['rock', 'iron'], 0],
    wormhole: [['strange', 'darkenergy'], 0.8],
    antistar: [['antimatter', 'antimatter'], 0.8],

    // 14 Secret
    dyson_sphere: [['hydrogen', 'plasma', 'light', 'iron', 'iron', 'gold', 'gold', 'mhydrogen'], 0.9],
    quasar: [['darkmatter', 'darkmatter', 'neutron', 'neutron', 'plasma', 'light', 'darkenergy'], 1.0],
    living_earth: [['rock', 'iron', 'water', 'water', 'magma', 'carbon', 'light', 'stardust'], 0.8],
    supernova: [['hydrogen', 'helium', 'plasma', 'iron', 'gold', 'sulfur', 'nebula', 'stardust'], 0.9],
    cosmic_egg: [['hydrogen', 'helium', 'stardust', 'nebula', 'plasma', 'light', 'water', 'rock', 'darkmatter', 'darkenergy'], 1.0],
    ringworld: [['iron', 'iron', 'rock', 'rock', 'water', 'oxygen', 'primordial', 'light', 'solarwind'], 1.0],
    binary_stars: [['hydrogen', 'hydrogen', 'plasma', 'plasma', 'light', 'light', 'graviton', 'helium'], 1.1],
    white_hole: [['light', 'light', 'darkenergy', 'darkenergy', 'tachyon', 'neutron', 'zeropoint'], 0.9],
    crystal_citadel: [['carbon', 'carbon', 'obsidian', 'obsidian', 'frost', 'frost', 'light', 'magflux'], 0.8, { temp: 'ambient', pressure: 'crush' }],
    shattered_planet: [['rock', 'rock', 'iron', 'iron', 'magma', 'magma', 'uranium', 'graviton'], 0.7, { temp: 'superheat', pressure: 'normal' }],
    kilonova: [['neutron', 'neutron', 'gold', 'gold', 'plasma', 'uranium', 'graviton'], 1.0],
    biosphere_ark: [['primordial', 'primordial', 'water', 'water', 'oxygen', 'obsidian', 'gold', 'light'], 0.8],
    storm_titan: [['hydrogen', 'hydrogen', 'methane', 'methane', 'ammonia', 'ammonia', 'magflux', 'plasma', 'mhydrogen'], 1.2],
    phantom_nebula: [['nebula', 'nebula', 'stardust', 'stardust', 'light', 'light', 'oxygen', 'nitrogen', 'primordial'], 0.3],

    // 10 Mythic / Super-Duper-Rare
    ouroboros_singularity: [['darkmatter', 'darkmatter', 'neutron', 'neutron', 'graviton', 'graviton', 'obsidian', 'darkenergy'], 1.3, { temp: 'ambient', pressure: 'crush' }],
    time_crystal_star: [['tachyon', 'tachyon', 'light', 'light', 'gold', 'carbon', 'magflux', 'zeropoint'], 1.0, { temp: 'cryo', pressure: 'normal' }],
    void_leviathan: [['darkmatter', 'darkmatter', 'obsidian', 'obsidian', 'strange', 'darkenergy', 'solarwind', 'graviton', 'nebula'], 1.1, { temp: 'ambient', pressure: 'normal' }],
    antimatter_heart: [['zeropoint', 'antimatter', 'antimatter', 'plasma', 'plasma', 'magflux', 'tachyon'], 0.9, { temp: 'ambient', pressure: 'crush' }],
    galactic_web: [['darkmatter', 'darkmatter', 'darkenergy', 'darkenergy', 'nebula', 'nebula', 'stardust', 'stardust', 'light', 'light', 'graviton', 'zeropoint'], 1.4],
    primordial_eden: [['primordial', 'primordial', 'oxygen', 'oxygen', 'water', 'water', 'rock', 'iron', 'magma', 'carbon', 'light', 'solarwind', 'magflux'], 1.0, { temp: 'ambient', pressure: 'normal' }],
    bose_nova: [['nitrogen', 'nitrogen', 'frost', 'frost', 'strange', 'strange', 'zeropoint', 'helium', 'tachyon'], 0.3, { temp: 'cryo', pressure: 'crush' }],
    hypernova_crown: [['uranium', 'uranium', 'plasma', 'plasma', 'solarwind', 'solarwind', 'neutron', 'gold', 'hydrogen', 'magflux'], 1.2, { temp: 'superheat', pressure: 'normal' }],
    multiverse_bubble: [['zeropoint', 'zeropoint', 'tachyon', 'tachyon', 'strange', 'strange', 'darkenergy', 'darkmatter', 'light', 'nebula', 'primordial', 'graviton'], 1.2],
    omega_architect: [['hydrogen', 'helium', 'stardust', 'nebula', 'plasma', 'light', 'solarwind', 'water', 'oxygen', 'rock', 'iron', 'gold', 'darkmatter', 'darkenergy', 'graviton', 'tachyon', 'zeropoint'], 1.5, { temp: 'superheat', pressure: 'crush' }]
  };
  if (PL.V6_LIST && PL.V6_PRESET) {
    PL.V6_LIST.forEach(function (v) { PRESETS[v.id] = PL.V6_PRESET(v); });
  }

  function presetSpec(type, seed) {
    var p = PRESETS[type]; if (!p) return null;
    var list = p[0], bands = list.map(function (id) { return BY[id].color; });
    return makeSpec(list, p[1], 0.3, bands, seed || (PL.hashStr(type) % 100000 + 7), p[2]);
  }

  PL.ING = ING; PL.ING_BY = BY; PL.presetSpec = presetSpec; PL.PRESETS = PRESETS; PL.TABS = TABS; PL.TYPES = TYPES; PL.TYPE = TYPE;
  PL.classify = classify; PL.makeSpec = makeSpec; PL.cleanSpec = cleanSpec; PL.cleanEnv = cleanEnv; PL.autoName = autoName;
  PL.counts = counts; PL.recipeKey = recipeKey; PL.telemetry = telemetry; PL.rankFor = rankFor;
})(typeof window !== 'undefined' ? window : globalThis);
