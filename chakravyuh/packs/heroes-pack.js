window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 5 GIANT / HULK & BEAST MORPH FORMS ==================== */
  C.GIANT_MORPHS = [
    {
      id: 'giant_hulk', icon: '💪', name: 'Maha-Titan Giant', nameHi: 'महा-जाइंट (हल्क रूप)',
      descEn: '3x Giant size, earth-shaking slam, 2.8x melee & +180 shield!',
      descHi: '3 गुना विशाल शरीर, ज़मीन हिलाने वाला स्मैश, 2.8x ताक़त और +180 कवच!',
      scale: 2.6, speedMult: 1.25, dmgMult: 2.8, smashRadius: 11, flying: false, duration: 16,
      colors: { main: 0x16a34a, accent: 0x4ade80, eye: 0xfef08a }, form: 'hulk'
    },
    {
      id: 'morph_gorilla', icon: '🦍', name: 'Kong Gorilla Beast', nameHi: 'विशाल गोरिल्ला रूप',
      descEn: 'Giant Silverback Gorilla — double-fist shockwave & leap slam!',
      descHi: 'विशाल गोरिल्ला रूप — ज़बरदस्त घूँसा शॉकवेव और छलांग हमला!',
      scale: 2.5, speedMult: 1.35, dmgMult: 2.6, smashRadius: 10, flying: false, duration: 16,
      colors: { main: 0x1f2937, accent: 0x94a3b8, eye: 0xff3b5c }, form: 'gorilla'
    },
    {
      id: 'morph_bat', icon: '🦇', name: 'Shadow Giant Bat', nameHi: 'विशाल चमगादड़ रूप',
      descEn: 'Fly high with giant wings & fire ultrasonic shockwaves!',
      descHi: 'बड़े पंखों से आसमान में उड़कर अल्ट्रासोनिक हमला करें!',
      scale: 2.1, speedMult: 1.68, dmgMult: 2.2, smashRadius: 9, flying: true, duration: 16,
      colors: { main: 0x1e1b4b, accent: 0xa855f7, eye: 0xff2b55 }, form: 'bat'
    },
    {
      id: 'morph_monkey', icon: '🐒', name: 'Maha-Vanar Warrior', nameHi: 'महा-वानर योद्धा रूप',
      descEn: 'Hyper-agile giant Vanar — super jump, tail whip & Gada smash!',
      descHi: 'सुपर तेज़ वानर रूप — ऊँची छलांग और महा-गदा स्मैश!',
      scale: 2.35, speedMult: 1.55, dmgMult: 2.5, smashRadius: 10, flying: false, duration: 16,
      colors: { main: 0x92400e, accent: 0xf59e0b, eye: 0xfef08a }, form: 'monkey'
    },
    {
      id: 'morph_dino', icon: '🦖', name: 'Alpha T-Rex Dinosaur', nameHi: 'अल्फ़ा टी-रेक्स डायनासोर',
      descEn: 'Colossal T-Rex — fire roar breath, chomp & stomp crush!',
      descHi: 'विशाल डायनासोर — आग उगलती दहाड़ और पैरों से कुचलने की ताक़त!',
      scale: 2.85, speedMult: 1.38, dmgMult: 3.1, smashRadius: 12.5, flying: false, duration: 16,
      colors: { main: 0x15803d, accent: 0xf97316, eye: 0xfacc15 }, form: 'dino'
    }
  ];

  /* ==================== 300 FREE PLAYABLE 3D HEROES (EXACT 75 PER SEASON) ==================== */
  const ARCHETYPES = [
    { type: 'commander', role: 'Tactical Commander', roleHi: 'कमांडर', emblem: '⭐', martial: 'commando', speed: 1.06, dmg: 1.22, hp: 1.18, power: 'airstrike', pLbl: 'STRIKE' },
    { type: 'robot', role: 'Cyber Mecha Unit', roleHi: 'रोबोट योद्धा', emblem: '🤖', martial: 'mecha', speed: 1.04, dmg: 1.30, hp: 1.30, power: 'shockwave', pLbl: 'EMP' },
    { type: 'animal', role: 'Beast Humanoid', roleHi: 'ह्यूमनॉइड बीस्ट', emblem: '🦁', martial: 'kushti', speed: 1.16, dmg: 1.26, hp: 1.22, power: 'fury', pLbl: 'ROAR' },
    { type: 'dino', role: 'Dino Hybrid', roleHi: 'डायनासोर योद्धा', emblem: '🦖', martial: 'feral', speed: 1.12, dmg: 1.34, hp: 1.34, power: 'shockwave', pLbl: 'STOMP' },
    { type: 'alien', role: 'Cosmic Ally', roleHi: 'एलियन मित्र', emblem: '👽', martial: 'astral', speed: 1.14, dmg: 1.24, hp: 1.12, power: 'rapidfire', pLbl: 'PLASMA' },
    { type: 'daku', role: 'Rebel Outlaw', roleHi: 'डाकू बाग़ी', emblem: '🗡️', martial: 'brawler', speed: 1.15, dmg: 1.25, hp: 1.15, power: 'fury', pLbl: 'AMBUSH' },
    { type: 'ninja', role: 'Shadow Martial Artist', roleHi: 'निंजा कराटे', emblem: '🥷', martial: 'karate', speed: 1.24, dmg: 1.22, hp: 1.05, power: 'rapidfire', pLbl: 'DASH' },
    { type: 'heavy', role: 'Titan Tank Guardian', roleHi: 'महाबली कवच', emblem: '🛡️', martial: 'kushti', speed: 1.00, dmg: 1.28, hp: 1.40, power: 'shield', pLbl: 'AEGIS' },
    { type: 'mystic', role: 'Astral Sage', roleHi: 'दिव्य साधक', emblem: '🔮', martial: 'kungfu', speed: 1.10, dmg: 1.26, hp: 1.12, power: 'heal', pLbl: 'HEAL+' }
  ];

  const ANIMAL_SPECIES = ['Shera Lion', 'Bagheera Panther', 'Vayu Wolf', 'Garud Eagle', 'Nagraj Cobra', 'Gajraj Rhino', 'Bhallu Bear', 'Baaz Falcon', 'Cheeta Runner', 'Vaanar King', 'Shark Fang', 'Cheetah Claw'];
  const DINO_SPECIES = ['Rex Titan', 'Raptor Blade', 'Tricera Shield', 'Spino Fury', 'Ptero Sky', 'Ankylo Armor', 'Stego Spike', 'Carno Flame', 'Draco Dino', 'Bronto Smash'];

  const SEASON_ROSTER_POOLS = {
    cdb: {
      prefixes: ['Agent', 'Major', 'Captain', 'Inspector', 'Commando', 'Sniper', 'Shadow', 'Iron', 'Storm', 'Viper', 'Cyber', 'Delta', 'Eagle', 'Ghost', 'Garuda'],
      roots: ['Rudra', 'Veer', 'Vikrant', 'Shakti', 'Raghav', 'Zoya', 'Karan', 'Meera', 'Rohan', 'Surya', 'Dev', 'Aarav', 'Naina', 'Bheem', 'Rana', 'Keshav', 'Daksh', 'Yash', 'Tara', 'Samar', 'Jwala', 'Rishi', 'Nikhil', 'Ananya', 'Pratap'],
      palettes: [
        { armor: '#1c2b4a', accent: '#38e8ff', visor: '#00ffd5', skin: '#dca47e' },
        { armor: '#1e293b', accent: '#ff3b5c', visor: '#ffe380', skin: '#d89d76' },
        { armor: '#273549', accent: '#f5c451', visor: '#38e8ff', skin: '#c98e68' },
        { armor: '#163832', accent: '#2ee59d', visor: '#a6f4ff', skin: '#e2ae88' },
        { armor: '#312042', accent: '#b56dff', visor: '#00ffd5', skin: '#d69c75' }
      ]
    },
    ballcity: {
      prefixes: ['Neon', 'Mecha', 'Cyber', 'Volt', 'Nova', 'Quantum', 'Astro', 'Laser', 'Hyper', 'Omega', 'Pulse', 'Zero', 'Chrome', 'Star', 'Vortex'],
      roots: ['Kaze', 'TitanX', 'Striker', 'Vex', 'Orion', 'Lyra', 'Zephyr', 'Cyborg', 'Blade', 'Rift', 'Nebula', 'Krypton', 'Axon', 'Flux', 'Sora', 'Draco', 'Krono', 'Blaze', 'Vector', 'Matrix', 'Cosmo', 'Helix', 'Valkyrie', 'Photon', 'Apex'],
      palettes: [
        { armor: '#120d26', accent: '#ff2be6', visor: '#38e8ff', skin: '#e0b090' },
        { armor: '#2e163d', accent: '#38e8ff', visor: '#ffae42', skin: '#99b3cc' },
        { armor: '#0d2638', accent: '#00ffd5', visor: '#fff066', skin: '#d8a47f' },
        { armor: '#1c1938', accent: '#f43f5e', visor: '#22d3ee', skin: '#c9d6e8' },
        { armor: '#091f2e', accent: '#a855f7', visor: '#4ade80', skin: '#b4c5d8' }
      ]
    },
    yug: {
      prefixes: ['Agni', 'Van', 'Shail', 'Primal', 'Jungle', 'Gufa', 'Pashan', 'Vayu', 'Garud', 'Rudra', 'Bhumi', 'Tufan', 'Tej', 'Nadi', 'Hima'],
      roots: ['Dhanush', 'Rakshak', 'Yoddha', 'Shikari', 'Bhim', 'Kaal', 'Mahi', 'Tara', 'Surya', 'Kesar', 'Birsa', 'Rani', 'Raja', 'Pawan', 'Chandra', 'Dhruv', 'Vira', 'Naga', 'Simha', 'Gaja', 'Ketu', 'Bala', 'Sena', 'Kavi', 'Muni'],
      palettes: [
        { armor: '#5c1f0e', accent: '#ff7b24', visor: '#ffe46b', skin: '#d6976c' },
        { armor: '#194524', accent: '#5cff77', visor: '#ffe36b', skin: '#c78a60' },
        { armor: '#4a3210', accent: '#f5c451', visor: '#38e8ff', skin: '#dc9f72' },
        { armor: '#3b2416', accent: '#fb923c', visor: '#fef08a', skin: '#b8764c' },
        { armor: '#1e3a2f', accent: '#34d399', visor: '#fcd34d', skin: '#d49a72' }
      ]
    },
    adim: {
      prefixes: ['Vajra', 'Mayavi', 'Swarna', 'Maharaja', 'Chakra', 'Surya', 'Aadi', 'Dev', 'Astra', 'Veer', 'Shiva', 'Rana', 'Rajput', 'Kshatriya', 'Bramha'],
      roots: ['Senani', 'Rishi', 'Kavach', 'Samrat', 'Sena', 'Pati', 'Doot', 'Rakshak', 'Yogi', 'Tantrik', 'Bala', 'Ketu', 'Dhanur', 'Khadga', 'Gada', 'Chakri', 'Tejas', 'Ojas', 'Pralay', 'Yama', 'Indra', 'Varun', 'Kubera', 'Ashva', 'Nandi'],
      palettes: [
        { armor: '#422014', accent: '#f5c451', visor: '#38e8ff', skin: '#c9885e' },
        { armor: '#271247', accent: '#b56dff', visor: '#00ffd5', skin: '#d8a178' },
        { armor: '#5c410d', accent: '#ffe36b', visor: '#ffffff', skin: '#d6996e' },
        { armor: '#4a121b', accent: '#fbbf24', visor: '#38bdf8', skin: '#d4956b' },
        { armor: '#1e2c45', accent: '#f59e0b', visor: '#67e8f9', skin: '#cca07a' }
      ]
    }
  };

  function generateSeasonHeroes() {
    const usedNames = new Set(Object.values(C.CHARACTERS).map((c) => c.name));

    C.SEASONS.forEach((season) => {
      const pool = SEASON_ROSTER_POOLS[season.id];
      if (!pool) return;
      let idx = 0;

      while (season.heroes.length < 75) {
        const arch = ARCHETYPES[idx % ARCHETYPES.length];
        const pal = pool.palettes[(idx + season.heroes.length) % pool.palettes.length];
        let name = '';
        let species = null;

        if (arch.type === 'animal') {
          const sp = ANIMAL_SPECIES[idx % ANIMAL_SPECIES.length];
          name = `${pool.prefixes[idx % pool.prefixes.length]} ${sp}`;
          species = sp.toLowerCase();
        } else if (arch.type === 'dino') {
          const sp = DINO_SPECIES[idx % DINO_SPECIES.length];
          name = `${pool.prefixes[(idx * 3) % pool.prefixes.length]} ${sp}`;
          species = sp.toLowerCase();
        } else {
          const pref = pool.prefixes[idx % pool.prefixes.length];
          const root = pool.roots[(Math.floor(idx / pool.prefixes.length) * 3 + idx) % pool.roots.length];
          name = `${pref} ${root}`;
        }

        // Guarantee 100% unique hero display name across all 300 heroes
        let suffix = 2;
        const baseName = name;
        while (usedNames.has(name)) {
          name = `${baseName} ${suffix++}`;
        }
        usedNames.add(name);

        const hid = `${season.id}_h${String(season.heroes.length + 1).padStart(2, '0')}`;
        const jitter = ((idx % 7) - 3) * 0.02;

        C.CHARACTERS[hid] = {
          id: hid,
          procedural: true,
          name,
          nameHi: name,
          role: arch.role,
          roleHi: arch.roleHi,
          season: season.id,
          playable: true,
          bodyType: arch.type,
          species,
          martialStyle: arch.martial,
          speedMod: Number(Math.max(0.96, arch.speed + jitter).toFixed(2)),
          dmgMod: Number(Math.max(1.05, arch.dmg + jitter).toFixed(2)),
          hpMod: Number(Math.max(0.98, arch.hp - jitter * 0.5).toFixed(2)),
          powerLabel: arch.pLbl,
          powerType: arch.power,
          colors: {
            armor: pal.armor,
            accent: pal.accent,
            visor: pal.visor,
            skin: arch.type === 'alien' ? '#4ade80' : arch.type === 'robot' ? '#94a3b8' : arch.type === 'dino' ? '#65a30d' : pal.skin
          },
          emblem: arch.emblem,
          scale: arch.type === 'heavy' || arch.type === 'dino' ? 2.52 : 2.34
        };

        season.heroes.push(hid);
        idx++;
      }
    });
  }

  generateSeasonHeroes();
})(window.CHAKRA);
