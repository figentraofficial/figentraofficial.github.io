/* ==========================================================================
   VARNOVYA: ASTRAGUARD v4 — ULTIMATE MULTIVERSE RUNNER DATA
   8 Original Heroes + 68 New 3D Heroes (76 Free Total) + Custom Dress Studio
   15 Original Worlds + 90 New Realistic Multi-Color Worlds (105 Unique Total)
   Unlimited Guns, Bows/Astras, Blades, Colorful Bombs, 20 Vehicles/Planes & 5 Giants
   ========================================================================== */

(function (global) {
  'use strict';

  const V4_CONFIG = {
    worldSegmentMeters: 420,
    bossEveryNWorlds: 3,
    inputBufferMs: 145,
    coyoteTimeMs: 115,
    slowMoDurationMs: 260,
    slowMoFactor: 0.42,
    closeCallRadius: 1.95,
    attackFireIntervalMs: 280,
    feverTargetCombo: 18,
    feverDurationSec: 10.0
  };

  /* ---------------- 1. ORIGINAL 8 FREE HEROES (100% PRESERVED) ---------------- */
  const BASE_HEROES = [
    {
      id: 'veer',
      name: 'Commander Veer',
      title: 'Astra Shield Warrior',
      category: 'original',
      img: './heroes/veer.jpg',
      imgFallbacks: ['./heroes/veer.png', './heroes/veer.jpeg', './heroes/commander-veer.jpg', './heroes/Veer.jpg', './icon-192.png'],
      powerName: 'Astra Shield Blast',
      powerType: 'shield_throw',
      powerIcon: '🛡️',
      powerDesc: 'Golden energy shield fenk kar aliens aur obstacles tod deta hai!',
      powerColor: '#FFD166',
      powerAccent: '#FF9F1C',
      visual: { skin: '#D69E73', hair: '#1A1614', suitPrimary: '#1E2D45', suitSecondary: '#D4A84B', boots: '#1B2028', cape: '#8F1D24', accessory: 'shield', scale: 1.0 },
      stats: { speed: 1.02, jump: 1.02 }
    },
    {
      id: 'raktkaal',
      name: 'Raktkaal',
      title: 'Crimson Titan',
      category: 'original',
      img: './heroes/raktkaal.jpg',
      imgFallbacks: ['./heroes/raktkaal.png', './heroes/raktkaal.jpeg', './heroes/Raktkaal.jpg', './icon-192.png'],
      powerName: 'Rakt Shockwave Smash',
      powerType: 'ground_smash',
      powerIcon: '💥',
      powerDesc: 'Zameen par mukka maar kar red shockwave se saamne sab khatam karta hai!',
      powerColor: '#EF233C',
      powerAccent: '#FF6B35',
      visual: { skin: '#B51724', hair: '#190B0C', suitPrimary: '#242428', suitSecondary: '#D90429', boots: '#16161A', cape: null, accessory: 'heavy_fists', scale: 1.18 },
      stats: { speed: 0.98, jump: 1.05 }
    },
    {
      id: 'garud',
      name: 'Garud Man',
      title: 'Golden Sky Guardian',
      category: 'original',
      img: './heroes/garud.jpg',
      imgFallbacks: ['./heroes/garud.png', './heroes/garudman.jpg', './heroes/garud-man.jpg', './heroes/Garud.jpg', './icon-192.png'],
      powerName: 'Garud Feather Blades',
      powerType: 'feather_storm',
      powerIcon: '🦅',
      powerDesc: 'Tez golden pankh-blades chhod kar aasmaan aur zameen ke aliens gira deta hai!',
      powerColor: '#F4C430',
      powerAccent: '#FFF3B0',
      visual: { skin: '#C88D62', hair: '#1C1814', suitPrimary: '#24211D', suitSecondary: '#E5B43B', boots: '#2C2318', cape: null, accessory: 'gold_wings', scale: 1.04 },
      stats: { speed: 1.05, jump: 1.12 }
    },
    {
      id: 'blueshadow',
      name: 'Blue Shadow',
      title: 'Volt Assassin',
      category: 'original',
      img: './heroes/blueshadow.jpg',
      imgFallbacks: ['./heroes/blueshadow.png', './heroes/blue-shadow.jpg', './heroes/blue_shadow.jpg', './heroes/BlueShadow.jpg', './icon-192.png'],
      powerName: 'Plasma Dagger Slash',
      powerType: 'plasma_slash',
      powerIcon: '⚡',
      powerDesc: 'Twin electric blue blades se bijli ki tarah dushmano ko cheer deti hai!',
      powerColor: '#38BDF8',
      powerAccent: '#60A5FA',
      visual: { skin: '#E0AC88', hair: '#1D4ED8', suitPrimary: '#111827', suitSecondary: '#38BDF8', boots: '#0F172A', cape: '#0EA5E9', accessory: 'twin_blades', scale: 0.96, slim: true },
      stats: { speed: 1.08, jump: 1.05 }
    },
    {
      id: 'turtle',
      name: 'Turtle Man',
      title: 'Vajra Shell Defender',
      category: 'original',
      img: './heroes/turtle.jpg',
      imgFallbacks: ['./heroes/turtle.png', './heroes/turtleman.jpg', './heroes/turtle-man.jpg', './heroes/Turtle.jpg', './icon-192.png'],
      powerName: 'Vajra Shell Spin',
      powerType: 'shell_spin',
      powerIcon: '🐢',
      powerDesc: 'Ghoomta hua armored shell blast chhod kar poori lane saaf kar deta hai!',
      powerColor: '#2EC4B6',
      powerAccent: '#A7F3D0',
      visual: { skin: '#4E8B57', hair: '#1A2E1A', suitPrimary: '#244A32', suitSecondary: '#D4A84B', boots: '#1F2937', cape: null, accessory: 'shell', scale: 1.06 },
      stats: { speed: 1.0, jump: 1.0 }
    },
    {
      id: 'crow',
      name: 'Crow Man',
      title: 'Sonic Shadow Master',
      category: 'original',
      img: './heroes/crow.jpg',
      imgFallbacks: ['./heroes/crow.png', './heroes/crowman.jpg', './heroes/crow-man.jpg', './heroes/Crow.jpg', './icon-192.png'],
      powerName: 'Kaan-Faad Crow Screech',
      powerType: 'sonic_screech',
      powerIcon: '🐦‍⬛',
      powerDesc: 'Bhayankar chillane ki sonic wave aur kauwon ke jhund se aliens ko uda deta hai!',
      powerColor: '#A855F7',
      powerAccent: '#E9D5FF',
      visual: { skin: '#C9B8AE', hair: '#09090B', suitPrimary: '#13131A', suitSecondary: '#6D28D9', boots: '#09090B', cape: '#181822', accessory: 'crow_wings', scale: 1.03 },
      stats: { speed: 1.04, jump: 1.06 }
    },
    {
      id: 'chinta',
      name: 'Chinta Man',
      title: 'Quantum Tech Striker',
      category: 'original',
      img: './heroes/chinta.jpg',
      imgFallbacks: ['./heroes/chinta.png', './heroes/chintaman.jpg', './heroes/chinta-man.jpg', './heroes/Chinta.jpg', './icon-192.png'],
      powerName: 'Quantum Laser Barrage',
      powerType: 'quantum_laser',
      powerIcon: '🔴',
      powerDesc: 'High-power red-gold quantum laser bursts se aliens ko turant bhasm karta hai!',
      powerColor: '#FF3B30',
      powerAccent: '#FFD166',
      visual: { skin: '#C99068', hair: '#1A1A1A', suitPrimary: '#9E1B24', suitSecondary: '#D4A84B', boots: '#1F1F24', cape: null, accessory: 'tech_helmet', scale: 1.0 },
      stats: { speed: 1.06, jump: 1.04 }
    },
    {
      id: 'flygirl',
      name: 'Fly Girl',
      title: 'Prism Wing Fairy',
      category: 'original',
      img: './heroes/flygirl.jpg',
      imgFallbacks: ['./heroes/flygirl.png', './heroes/fly-girl.jpg', './heroes/fly_girl.jpg', './heroes/FlyGirl.jpg', './icon-192.png'],
      powerName: 'Prism Wing Pulse',
      powerType: 'sonic_wing',
      powerIcon: '🦋',
      powerDesc: 'Chamakte pankhon se sonic energy wave chhod kar enemies udati aur gold kheenchti hai!',
      powerColor: '#EC4899',
      powerAccent: '#38BDF8',
      visual: { skin: '#E2AC8A', hair: '#1E1B4B', suitPrimary: '#1E293B', suitSecondary: '#38BDF8', boots: '#111827', cape: null, accessory: 'butterfly_wings', scale: 0.95, slim: true },
      stats: { speed: 1.07, jump: 1.1 }
    }
  ];

  /* ---------------- 2. 68 NEW FREE 3D HEROES (TOTAL 76 HEROES!) ---------------- */
  const EXTRA_HERO_ARCHETYPES = [
    { cat: 'warrior', role: 'Desi Commando', pType: 'shield_throw', pIcon: '🛡️', acc: 'shield', names: ['Vikramaditya', 'Surya Yoddha', 'Rudra Pratap', 'Arjun Sen', 'Bhairav Singh', 'Prithvi Raj', 'Rana Shakti', 'Veer Bhadra', 'Karan Blaze', 'Mahavir Guard', 'Agni Dev', 'Vayu Putra'] },
    { cat: 'ninja', role: 'Shadow Ninja', pType: 'plasma_slash', pIcon: '⚡', acc: 'twin_blades', names: ['Kaali Shadow', 'Viper Ninja', 'Nisha Volt', 'Rohan Katana', 'Kira Phantom', 'Zoya Strike', 'Daksh Blade', 'Tara Storm', 'Shivaay Edge', 'Meera Flash', 'Kabir Ghost', 'Rhea Cyber'] },
    { cat: 'robot', role: 'Cyber Mech', pType: 'quantum_laser', pIcon: '🤖', acc: 'tech_helmet', names: ['Astra-Bot X1', 'Titan Prime', 'Vajra Mech', 'Nova Cyborg', 'Mecha Garuda', 'Omega Drone', 'Bolt Android', 'Iron Rakshak', 'Quantum-9', 'Hyper Core', 'Aero Synth', 'Pulse Guard'] },
    { cat: 'beast', role: 'Primal Beast', pType: 'ground_smash', pIcon: '🦁', acc: 'heavy_fists', names: ['Sheru White Lion', 'Bhaalu Titan', 'Cheeta Runner', 'Vanar King', 'T-Rex Rexy', 'Rhino Crusher', 'Wolf Fang', 'Tiger Claw', 'Panther Fury', 'Bear Juggernaut', 'Cobra Striker', 'Mammoth Rage'] },
    { cat: 'sky', role: 'Sky Flyer', pType: 'feather_storm', pIcon: '🦅', acc: 'gold_wings', names: ['Baaz Sky', 'Pawan Wing', 'Neel Pakshi', 'Aakash Falcon', 'Solar Angel', 'Night Owl', 'Storm Hawk', 'Prism Fairy', 'Vayu Devi', 'Eagle Knight'] },
    { cat: 'mystic', role: 'Divine Mystic', pType: 'sonic_screech', pIcon: '🔱', acc: 'crow_wings', names: ['Trishul Sage', 'Kaal Tantrik', 'Naga Lord', 'Chandra Mystic', 'Indra Bolt', 'Surya Rishi', 'Maya Sorcerer', 'Ganga Spirit', 'Kailash Yogi', 'Brahma Knight'] }
  ];

  const SUIT_PALETTES = [
    ['#1E3A8A', '#38BDF8', '#FFD166'],
    ['#7F1D1D', '#F97316', '#FEF08A'],
    ['#14532D', '#22C55E', '#A3E635'],
    ['#4C1D95', '#A855F7', '#F472B6'],
    ['#1E293B', '#F59E0B', '#38BDF8'],
    ['#0F766E', '#2DD4BF', '#FDE047'],
    ['#831843', '#EC4899', '#67E8F9'],
    ['#3F3F46', '#EF4444', '#FFFFFF']
  ];
  const SKIN_TONES = ['#E0AC88', '#D69E73', '#C6865A', '#E8BEA0', '#B87A52'];

  const HEROES = BASE_HEROES.slice();
  let hSerial = 1;
  EXTRA_HERO_ARCHETYPES.forEach((arch) => {
    arch.names.forEach((nm, idx) => {
      const pal = SUIT_PALETTES[(hSerial + idx) % SUIT_PALETTES.length];
      const skin = arch.cat === 'robot' ? '#94A3B8' : SKIN_TONES[hSerial % SKIN_TONES.length];
      const isSlim = arch.cat === 'ninja' || nm.includes('Devi') || nm.includes('Fairy') || nm.includes('Meera') || nm.includes('Nisha') || nm.includes('Zoya') || nm.includes('Kira') || nm.includes('Tara') || nm.includes('Rhea');
      HEROES.push({
        id: 'hero_v4_' + String(hSerial).padStart(2, '0'),
        name: nm,
        title: arch.role,
        category: arch.cat,
        procedural: true,
        emblem: arch.pIcon,
        powerName: nm.split(' ')[0] + ' Ultra Blast',
        powerType: arch.pType,
        powerIcon: arch.pIcon,
        powerDesc: 'Unlimited ' + arch.role + ' energy blast — sab villains aur barriers khatam!',
        powerColor: pal[1],
        powerAccent: pal[2],
        visual: {
          skin,
          hair: idx % 3 === 0 ? pal[1] : '#18181B',
          suitPrimary: pal[0],
          suitSecondary: pal[1],
          boots: '#0F172A',
          cape: idx % 2 === 0 ? pal[2] : null,
          accessory: arch.acc,
          scale: arch.cat === 'beast' ? 1.14 : (isSlim ? 0.96 : 1.02),
          slim: isSlim
        },
        stats: {
          speed: Number((1.0 + (idx % 5) * 0.02).toFixed(2)),
          jump: Number((1.0 + ((idx + 2) % 5) * 0.025).toFixed(2))
        }
      });
      hSerial++;
    });
  });

  /* ---------------- 3. CUSTOM DRESS STUDIO PRESETS ---------------- */
  const DRESS_COLORS = [
    '#1E2D45', '#DC2626', '#16A34A', '#2563EB', '#7C3AED', '#EA580C',
    '#0D9488', '#DB2777', '#F59E0B', '#111827', '#F8FAFC', '#06B6D4'
  ];
  const DRESS_ACCESSORIES = [
    { id: 'default', name: 'Hero Default', icon: '✨' },
    { id: 'shield', name: 'Golden Shield', icon: '🛡️' },
    { id: 'gold_wings', name: 'Garud Wings', icon: '🦅' },
    { id: 'butterfly_wings', name: 'Prism Wings', icon: '🦋' },
    { id: 'crow_wings', name: 'Shadow Wings', icon: '🐦‍⬛' },
    { id: 'twin_blades', name: 'Plasma Blades', icon: '⚡' },
    { id: 'tech_helmet', name: 'Cyber Helmet', icon: '🤖' },
    { id: 'shell', name: 'Vajra Shell', icon: '🐢' }
  ];

  /* ---------------- 4. UNLIMITED WEAPONS (GUNS, BOWS/ASTRAS, BLADES, COLORFUL BOMBS) ---------------- */
  const WEAPONS = [
    { id: 'hero_power', cat: 'hero', icon: '⚡', name: 'Hero Signature Power', dmg: 2, fireMs: 320, spread: 1, radius: 2.2, color: '#FFD166', sfx: 'hero' },
    // Guns (Unlimited)
    { id: 'gun_ak47', cat: 'gun', icon: '🔫', name: 'AK-47 Dragon', dmg: 2, fireMs: 170, spread: 1, radius: 1.8, color: '#F59E0B', sfx: 'rifle' },
    { id: 'gun_m416', cat: 'gun', icon: '🔫', name: 'M416 Glacier', dmg: 2, fireMs: 150, spread: 1, radius: 1.8, color: '#38BDF8', sfx: 'rifle' },
    { id: 'gun_shotgun', cat: 'gun', icon: '🔫', name: 'M1887 Triple Shot', dmg: 2, fireMs: 340, spread: 3, radius: 2.8, color: '#EF4444', sfx: 'shotgun' },
    { id: 'gun_awm', cat: 'gun', icon: '🎯', name: 'AWM Sniper Rail', dmg: 4, fireMs: 420, spread: 1, radius: 2.2, color: '#22C55E', sfx: 'sniper' },
    { id: 'gun_minigun', cat: 'gun', icon: '🔥', name: 'Gatling Minigun', dmg: 1, fireMs: 110, spread: 2, radius: 2.0, color: '#F97316', sfx: 'lmg' },
    { id: 'gun_plasma', cat: 'gun', icon: '⚡', name: 'Plasma Laser Cannon', dmg: 3, fireMs: 220, spread: 1, radius: 2.6, color: '#A855F7', sfx: 'laser' },
    // Bows & Divine Astras (Unlimited)
    { id: 'bow_gandiva', cat: 'astra', icon: '🏹', name: 'Gandiva Divya Dhanush', dmg: 3, fireMs: 260, spread: 3, radius: 2.5, color: '#FACC15', sfx: 'bow' },
    { id: 'bow_agni', cat: 'astra', icon: '🏹', name: 'Agni Baan Fire Bow', dmg: 3, fireMs: 280, spread: 2, radius: 2.8, color: '#FF5722', sfx: 'bow' },
    { id: 'astra_chakra', cat: 'astra', icon: '☸️', name: 'Sudarshan Chakra', dmg: 4, fireMs: 300, spread: 1, radius: 3.4, color: '#FFD700', sfx: 'astra' },
    { id: 'astra_trishul', cat: 'astra', icon: '🔱', name: 'Mahadev Trishul Bolt', dmg: 4, fireMs: 320, spread: 1, radius: 3.6, color: '#38E8FF', sfx: 'trishul' },
    { id: 'astra_vajra', cat: 'astra', icon: '⚡', name: 'Indra Vajra Storm', dmg: 3, fireMs: 290, spread: 3, radius: 3.2, color: '#60A5FA', sfx: 'astra' },
    // Blades (Unlimited)
    { id: 'blade_katana', cat: 'blade', icon: '⚔️', name: 'Agni Katana Wave', dmg: 3, fireMs: 240, spread: 1, radius: 3.0, color: '#FB7185', sfx: 'blade' },
    { id: 'blade_axe', cat: 'blade', icon: '🪓', name: 'Parashu Battle Axe', dmg: 3, fireMs: 290, spread: 1, radius: 3.2, color: '#F97316', sfx: 'blade' },
    { id: 'blade_kunai', cat: 'blade', icon: '🔪', name: 'Triple Shadow Kunai', dmg: 2, fireMs: 200, spread: 3, radius: 2.2, color: '#38BDF8', sfx: 'blade' }
  ];

  const BOMBS = [
    { id: 'bomb_rainbow', icon: '💣', name: 'Rainbow Nova Bomb', radius: 9.5, color: '#FF2BE6', color2: '#38E8FF', fx: 'rainbow' },
    { id: 'bomb_fire', icon: '🔥', name: 'Agni Fire Pillar Bomb', radius: 9.0, color: '#F97316', color2: '#FEF08A', fx: 'fire' },
    { id: 'bomb_frost', icon: '❄️', name: 'Himalaya Frost Bomb', radius: 9.2, color: '#38BDF8', color2: '#E0F2FE', fx: 'frost' },
    { id: 'bomb_plasma', icon: '🟣', name: 'Plasma Vortex Bomb', radius: 10.0, color: '#A855F7', color2: '#22D3EE', fx: 'plasma' },
    { id: 'bomb_venom', icon: '🟢', name: 'Venom Shock Bomb', radius: 9.0, color: '#22C55E', color2: '#A3E635', fx: 'venom' },
    { id: 'bomb_solar', icon: '☀️', name: 'Solar Supernova Bomb', radius: 11.0, color: '#FACC15', color2: '#EF4444', fx: 'solar' }
  ];

  /* ---------------- 5. 20 VEHICLES & AIRCRAFT (SUBWAY SURFERS STYLE RUNNER RIDES!) ---------------- */
  const VEHICLES = [
    { id: 'none', cat: 'foot', icon: '🏃', name: 'On Foot (Hero Run)', speedMult: 1.0, flying: false, smash: false, color: '#38BDF8', accent: '#FFD166' },
    // Cars
    { id: 'car_thar', cat: 'car', icon: '🚙', name: 'Mahindra Thar 4x4', speedMult: 1.18, flying: false, smash: false, color: '#1E293B', accent: '#EF4444' },
    { id: 'car_rolls', cat: 'car', icon: '🚘', name: 'Rolls-Royce Phantom', speedMult: 1.22, flying: false, smash: false, color: '#F8FAFC', accent: '#F5C451' },
    { id: 'car_jaguar', cat: 'car', icon: '🏎️', name: 'Jaguar F-Type GT', speedMult: 1.28, flying: false, smash: false, color: '#065F46', accent: '#34D399' },
    { id: 'car_cybertruck', cat: 'car', icon: '🛻', name: 'Tesla Cybertruck', speedMult: 1.24, flying: false, smash: true, color: '#94A3B8', accent: '#38E8FF' },
    { id: 'car_neon', cat: 'car', icon: '🏎️', name: 'Neon Super-Car', speedMult: 1.30, flying: false, smash: false, color: '#4C1D95', accent: '#FF2BE6' },
    { id: 'car_scorpio', cat: 'car', icon: '🚙', name: 'Black Scorpio N', speedMult: 1.20, flying: false, smash: false, color: '#0F172A', accent: '#F59E0B' },
    // Bikes
    { id: 'bike_hayabusa', cat: 'bike', icon: '🏍️', name: 'Hayabusa Superbike', speedMult: 1.32, flying: false, smash: false, color: '#DC2626', accent: '#FFFFFF' },
    { id: 'bike_bullet', cat: 'bike', icon: '🏍️', name: 'Royal Bullet 350', speedMult: 1.22, flying: false, smash: false, color: '#18181B', accent: '#F5C451' },
    { id: 'bike_tron', cat: 'bike', icon: '🏍️', name: 'Neon Light-Cycle', speedMult: 1.34, flying: false, smash: false, color: '#0F172A', accent: '#38E8FF' },
    { id: 'bike_dirt', cat: 'bike', icon: '🏍️', name: 'Jungle Dirt Bike', speedMult: 1.25, flying: false, smash: false, color: '#F97316', accent: '#22C55E' },
    // Tanks (Smash Obstacles!)
    { id: 'tank_arjun', cat: 'tank', icon: '🚜', name: 'Arjun Battle Tank', speedMult: 1.12, flying: false, smash: true, color: '#3F6212', accent: '#F59E0B' },
    { id: 'tank_plasma', cat: 'tank', icon: '🚜', name: 'Cyber Plasma Tank', speedMult: 1.18, flying: false, smash: true, color: '#1E1B4B', accent: '#FF2BE6' },
    // Helicopters (Fly & Dodge Sky Lanes!)
    { id: 'heli_apache', cat: 'helicopter', icon: '🚁', name: 'Apache Attack Heli', speedMult: 1.28, flying: true, smash: false, color: '#1F2937', accent: '#EF4444' },
    { id: 'heli_blackhawk', cat: 'helicopter', icon: '🚁', name: 'Blackhawk Stealth Heli', speedMult: 1.26, flying: true, smash: false, color: '#0F172A', accent: '#38E8FF' },
    { id: 'heli_garuda', cat: 'helicopter', icon: '🚁', name: 'Garuda Assault Chopper', speedMult: 1.30, flying: true, smash: false, color: '#166534', accent: '#FACC15' },
    // Aeroplanes & Flying Bikes/Cars
    { id: 'plane_tejas', cat: 'aeroplane', icon: '✈️', name: 'Tejas Fighter Jet', speedMult: 1.38, flying: true, smash: false, color: '#334155', accent: '#38BDF8' },
    { id: 'plane_jumbo', cat: 'aeroplane', icon: '🛫', name: 'Sky Jumbo Aeroplane', speedMult: 1.32, flying: true, smash: false, color: '#F8FAFC', accent: '#DC2626' },
    { id: 'fly_car', cat: 'flying_car', icon: '🛸', name: 'Sky-Tesla Flying Car', speedMult: 1.34, flying: true, smash: false, color: '#1E293B', accent: '#38E8FF' },
    { id: 'fly_bike', cat: 'flying_bike', icon: '🚀', name: 'Hover Jet Sky-Bike', speedMult: 1.36, flying: true, smash: false, color: '#581C87', accent: '#FF2BE6' }
  ];

  /* ---------------- 6. 5 GIANT / BEAST MORPHS ---------------- */
  const GIANT_MORPHS = [
    { id: 'none', icon: '👤', name: 'Normal Hero Form', scale: 1.0, flying: false, smash: false, form: 'normal', colors: { main: '#38BDF8', accent: '#FFD166', eye: '#FFFFFF' } },
    { id: 'giant_hulk', icon: '💪', name: 'Maha-Titan Giant', scale: 1.85, flying: false, smash: true, form: 'hulk', colors: { main: '#16A34A', accent: '#4ADE80', eye: '#FEF08A' } },
    { id: 'giant_gorilla', icon: '🦍', name: 'Kong Gorilla Beast', scale: 1.8, flying: false, smash: true, form: 'gorilla', colors: { main: '#292524', accent: '#78716C', eye: '#EF4444' } },
    { id: 'giant_bat', icon: '🦇', name: 'Night Giant Bat', scale: 1.65, flying: true, smash: true, form: 'bat', colors: { main: '#3B0764', accent: '#A855F7', eye: '#F43F5E' } },
    { id: 'giant_monkey', icon: '🐒', name: 'Maha-Vanar Warrior', scale: 1.75, flying: false, smash: true, form: 'monkey', colors: { main: '#B45309', accent: '#F59E0B', eye: '#FEF08A' } },
    { id: 'giant_dino', icon: '🦖', name: 'Alpha T-Rex Dino', scale: 1.9, flying: false, smash: true, form: 'dino', colors: { main: '#15803D', accent: '#FACC15', eye: '#FF3B30' } }
  ];

  /* ---------------- 7. UNIQUE DIVINE & TREASURE PICKUPS ---------------- */
  const UNIQUE_PICKUPS = {
    trishul: { id: 'trishul', name: 'Divya Trishul', icon: '🔱', duration: 8.5, color: '#FFD700', desc: 'Auto-Lightning Trishul Aura — sab kuch bhasm!' },
    magnet: { id: 'magnet', name: 'Swarna Magnet', icon: '🧲', duration: 10.0, color: '#EF4444', desc: 'Teeno lanes ka Sona & Heere khud aayenge!' },
    kavach: { id: 'kavach', name: 'Vajra Kavach', icon: '🛡️', duration: 14.0, color: '#38BDF8', desc: 'Suraksha Shield — 1 fatal takkar se bachaav!' },
    jetpack: { id: 'jetpack', name: 'Vayu Jetpack', icon: '🚀', duration: 7.0, color: '#F97316', desc: 'Aasmaan mein udo aur Gold line looto!' },
    double_gold: { id: 'double_gold', name: '2X Sona Shakti', icon: '💎', duration: 12.0, color: '#A855F7', desc: 'Double Score aur Double Sona!' }
  };

  /* ---------------- 8. 15 ORIGINAL LIVING WORLDS + 90 NEW REALISTIC WORLDS = 105 UNIQUE LOCATIONS ---------------- */
  const BASE_WORLDS = [
    {
      id: 'indian_village', index: 1, name: 'Indian Village', hindiTag: 'Gaon, Jhopdi, Nadi & Naav', icon: '🏡', audioTheme: 'village', weather: 'clear',
      road: { textureType: 'dirt_village', primary: '#A8845A', secondary: '#866440', shoulderColor: '#4A8C38', lineColor: '#F5E6C8', propStyle: 'village' },
      lighting: { skyTop: '#2B82E0', skyHorizon: '#AEE0FA', fogColor: '#C5E4F7', fogDensity: 0.0052, ambientColor: '#FFF7E6', ambientIntensity: 1.05, sunColor: '#FFE8AD', sunIntensity: 1.48, rimColor: '#FFB347', rimIntensity: 0.72 },
      villains: [
        { name: 'Alien Scout', color: '#39FF14', accent: '#1E293B', attackType: 'lane_swerve', telegraphText: 'ALIEN SCOUT SWERVE!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Wild Bull Charge', color: '#4A3222', accent: '#E5E5E5', attackType: 'mud_rush', telegraphText: 'BULL CHARGE!', dodgeHint: 'JUMP YA ATTACK!', isAlien: false }
      ]
    },
    {
      id: 'desi_town', index: 2, name: 'Desi Town', hindiTag: 'Bazaar, Dukaan & Auto', icon: '🛺', audioTheme: 'town', weather: 'clear',
      road: { textureType: 'asphalt_town', primary: '#494E57', secondary: '#363A42', shoulderColor: '#B5895A', lineColor: '#F3C64F', propStyle: 'town' },
      lighting: { skyTop: '#3385E0', skyHorizon: '#F6CFA3', fogColor: '#DFC7AB', fogDensity: 0.0055, ambientColor: '#FFF3DC', ambientIntensity: 1.0, sunColor: '#FFDF99', sunIntensity: 1.42, rimColor: '#F59E0B', rimIntensity: 0.75 },
      villains: [
        { name: 'Rogue Auto Drone', color: '#FACC15', accent: '#16A34A', attackType: 'side_charge', telegraphText: 'ROGUE AUTO RUSH!', dodgeHint: 'ATTACK YA SIDE!', isAlien: true },
        { name: 'Market Mech Alien', color: '#22C55E', accent: '#7C3AED', attackType: 'beam_sweep', telegraphText: 'ALIEN BEAM!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'mega_city', index: 3, name: 'Mega City', hindiTag: 'Buildings, Cars & Highway', icon: '🏙️', audioTheme: 'city', weather: 'clear',
      road: { textureType: 'highway_city', primary: '#2F343D', secondary: '#23272F', shoulderColor: '#64748B', lineColor: '#F8FAFC', propStyle: 'city' },
      lighting: { skyTop: '#2563EB', skyHorizon: '#BFDBFE', fogColor: '#A5C7E8', fogDensity: 0.0052, ambientColor: '#EEF5FF', ambientIntensity: 1.02, sunColor: '#FFF6E0', sunIntensity: 1.45, rimColor: '#60A5FA', rimIntensity: 0.8 },
      villains: [
        { name: 'Alien Tank Car', color: '#DC2626', accent: '#111827', attackType: 'lane_swerve', telegraphText: 'HIGHWAY ALIEN!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Sky Drone Hunter', color: '#38BDF8', accent: '#1E293B', attackType: 'sky_dive', telegraphText: 'DRONE DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'stone_age', index: 4, name: 'Aadi Pashan Kaal', hindiTag: 'Bridge, Patthar, Jaanwar & Naav', icon: '🦕', audioTheme: 'stoneage', weather: 'dust',
      road: { textureType: 'stone_trail', primary: '#8A735C', secondary: '#695542', shoulderColor: '#5B7A3A', lineColor: '#D6C0A5', propStyle: 'stoneage' },
      lighting: { skyTop: '#3B7DD6', skyHorizon: '#F4C58D', fogColor: '#DBC09D', fogDensity: 0.0058, ambientColor: '#FFECD4', ambientIntensity: 0.98, sunColor: '#FFC980', sunIntensity: 1.42, rimColor: '#F97316', rimIntensity: 0.82 },
      villains: [
        { name: 'Rolling Stone Titan', color: '#6B5B4D', accent: '#F97316', attackType: 'rolling_boulder', telegraphText: 'GIANT BOULDER!', dodgeHint: 'ATTACK YA DODGE!', isAlien: false },
        { name: 'Prehistoric Alien', color: '#84CC16', accent: '#713F12', attackType: 'leap_ambush', telegraphText: 'JUNGLE ALIEN LEAP!', dodgeHint: 'ATTACK YA JUMP!', isAlien: true }
      ]
    },
    {
      id: 'dense_jungle', index: 5, name: 'Dense Jungle', hindiTag: 'Ped, Nadi, Hathi & Jharna', icon: '🌴', audioTheme: 'jungle', weather: 'rain',
      road: { textureType: 'jungle_mud', primary: '#69523A', secondary: '#3E6B2D', shoulderColor: '#2E6B28', lineColor: '#99C24D', propStyle: 'jungle' },
      lighting: { skyTop: '#1E7A62', skyHorizon: '#A8E6BE', fogColor: '#7DB892', fogDensity: 0.0062, ambientColor: '#E0F7DF', ambientIntensity: 0.95, sunColor: '#EAFCB8', sunIntensity: 1.38, rimColor: '#4ADE80', rimIntensity: 0.78 },
      villains: [
        { name: 'Venom Alien Stalker', color: '#10B981', accent: '#FACC15', attackType: 'ground_grab', telegraphText: 'VENOM AMBUSH!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true },
        { name: 'Jungle Wing Beast', color: '#65A30D', accent: '#DC2626', attackType: 'sky_dive', telegraphText: 'SKY BEAST DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'himalaya_snow', index: 6, name: 'Snowy Himalayas', hindiTag: 'Barf, Pahad, Yak & Cabin', icon: '🏔️', audioTheme: 'snow', weather: 'snow',
      road: { textureType: 'snow_ice', primary: '#DCEAF5', secondary: '#A5C2DC', shoulderColor: '#EFF6FF', lineColor: '#3B82F6', propStyle: 'snow' },
      lighting: { skyTop: '#1E4ED8', skyHorizon: '#E0F2FE', fogColor: '#CCE2F5', fogDensity: 0.0058, ambientColor: '#F0F9FF', ambientIntensity: 1.05, sunColor: '#FFFFFF', sunIntensity: 1.45, rimColor: '#38BDF8', rimIntensity: 0.85 },
      villains: [
        { name: 'Frost Yeti Alien', color: '#93C5FD', accent: '#1E3A8A', attackType: 'charge_ram', telegraphText: 'FROST YETI CHARGE!', dodgeHint: 'ATTACK YA JUMP!', isAlien: true },
        { name: 'Ice Shard Drone', color: '#38BDF8', accent: '#E0F2FE', attackType: 'beam_sweep', telegraphText: 'ICE LASER!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'thar_desert', index: 7, name: 'Thar Desert', hindiTag: 'Registan, Oont, Qila & Oasis', icon: '🐪', audioTheme: 'desert', weather: 'dust',
      road: { textureType: 'desert_sand', primary: '#D9A760', secondary: '#BC843D', shoulderColor: '#E5BD7C', lineColor: '#FFF0C9', propStyle: 'desert' },
      lighting: { skyTop: '#2563EB', skyHorizon: '#FDE68A', fogColor: '#EBD09B', fogDensity: 0.0055, ambientColor: '#FFF7DF', ambientIntensity: 1.02, sunColor: '#FFE8A3', sunIntensity: 1.5, rimColor: '#F59E0B', rimIntensity: 0.85 },
      villains: [
        { name: 'Sand Worm Alien', color: '#D97706', accent: '#7C2D12', attackType: 'ground_erupt', telegraphText: 'SAND ALIEN ERUPT!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true },
        { name: 'Desert Raider Bot', color: '#B45309', accent: '#FACC15', attackType: 'side_charge', telegraphText: 'DESERT RAIDER!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true }
      ]
    },
    {
      id: 'ancient_kingdom', index: 8, name: 'Royal Kingdom', hindiTag: 'Mahal, Ghode, Rath & Mashal', icon: '🏰', audioTheme: 'kingdom', weather: 'clear',
      road: { textureType: 'royal_cobble', primary: '#9A8672', secondary: '#756454', shoulderColor: '#C4A564', lineColor: '#F5D88B', propStyle: 'kingdom' },
      lighting: { skyTop: '#3569B8', skyHorizon: '#FDBA74', fogColor: '#DEC09E', fogDensity: 0.0056, ambientColor: '#FFF0DC', ambientIntensity: 0.98, sunColor: '#FFD68A', sunIntensity: 1.42, rimColor: '#F59E0B', rimIntensity: 0.85 },
      villains: [
        { name: 'Shadow Knight', color: '#334155', accent: '#EF4444', attackType: 'cavalry_charge', telegraphText: 'SHADOW KNIGHT!', dodgeHint: 'ATTACK YA DODGE!', isAlien: false },
        { name: 'Cursed Archer Drone', color: '#7C3AED', accent: '#FDE047', attackType: 'arrow_rain', telegraphText: 'ARROW VOLLEY!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'ocean_bridge', index: 9, name: 'Ocean Highway', hindiTag: 'Samundar, Jahaj, Lighthouse', icon: '🌊', audioTheme: 'ocean', weather: 'rain',
      road: { textureType: 'ocean_bridge', primary: '#475569', secondary: '#334155', shoulderColor: '#0284C7', lineColor: '#E0F2FE', propStyle: 'ocean' },
      lighting: { skyTop: '#0284C7', skyHorizon: '#BAE6FD', fogColor: '#8ED8F8', fogDensity: 0.005, ambientColor: '#E5F7FF', ambientIntensity: 1.02, sunColor: '#FFF7D6', sunIntensity: 1.48, rimColor: '#38BDF8', rimIntensity: 0.82 },
      villains: [
        { name: 'Kraken Alien Tentacle', color: '#0E7490', accent: '#22D3EE', attackType: 'ground_grab', telegraphText: 'SEA ALIEN STRIKE!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true },
        { name: 'Sea Bomber UFO', color: '#0284C7', accent: '#F43F5E', attackType: 'sky_dive', telegraphText: 'OCEAN UFO DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'haunted_forest', index: 10, name: 'Haunted Forest', hindiTag: 'Bhootiya Haveli & Chamgadar', icon: '👻', audioTheme: 'haunted', weather: 'storm',
      road: { textureType: 'haunted_dirt', primary: '#3A324A', secondary: '#262033', shoulderColor: '#4C365C', lineColor: '#C084FC', propStyle: 'haunted' },
      lighting: { skyTop: '#160E2E', skyHorizon: '#5B21B6', fogColor: '#352254', fogDensity: 0.0082, ambientColor: '#D4C4FC', ambientIntensity: 0.88, sunColor: '#C4B5FD', sunIntensity: 1.15, rimColor: '#C084FC', rimIntensity: 0.98 },
      villains: [
        { name: 'Phantom Alien', color: '#9333EA', accent: '#4ADE80', attackType: 'fog_jumpscare', telegraphText: 'PHANTOM ATTACK!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true },
        { name: 'Cursed Pumpkin', color: '#EA580C', accent: '#FDE047', attackType: 'pumpkin_roll', telegraphText: 'ROLLING PUMPKIN!', dodgeHint: 'JUMP YA ATTACK!', isAlien: false }
      ]
    },
    {
      id: 'volcano_valley', index: 11, name: 'Volcano Valley', hindiTag: 'Jwalamukhi, Lava & Aag', icon: '🌋', audioTheme: 'volcano', weather: 'embers',
      road: { textureType: 'lava_stone', primary: '#382B2B', secondary: '#241B1B', shoulderColor: '#EA580C', lineColor: '#FB923C', propStyle: 'volcano' },
      lighting: { skyTop: '#591212', skyHorizon: '#F97316', fogColor: '#7A2818', fogDensity: 0.0072, ambientColor: '#FED7AA', ambientIntensity: 0.92, sunColor: '#FB923C', sunIntensity: 1.4, rimColor: '#EF4444', rimIntensity: 1.1 },
      villains: [
        { name: 'Magma Alien Golem', color: '#DC2626', accent: '#FDE047', attackType: 'ground_erupt', telegraphText: 'MAGMA ALIEN!', dodgeHint: 'ATTACK YA JUMP!', isAlien: true },
        { name: 'Fire Meteor Drone', color: '#F97316', accent: '#FEF08A', attackType: 'sky_dive', telegraphText: 'METEOR DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'cyber_city', index: 12, name: 'Cyber City', hindiTag: 'Neon Towers & Hover Cars', icon: '🌃', audioTheme: 'cyber', weather: 'rain',
      road: { textureType: 'cyber_grid', primary: '#1E263D', secondary: '#13192B', shoulderColor: '#06B6D4', lineColor: '#F472B6', propStyle: 'cyber' },
      lighting: { skyTop: '#152B63', skyHorizon: '#4338CA', fogColor: '#25356B', fogDensity: 0.0068, ambientColor: '#BAE6FD', ambientIntensity: 0.94, sunColor: '#38BDF8', sunIntensity: 1.28, rimColor: '#F472B6', rimIntensity: 1.15 },
      villains: [
        { name: 'Cyber Alien Enforcer', color: '#06B6D4', accent: '#EC4899', attackType: 'lane_swerve', telegraphText: 'CYBER ALIEN!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Laser Sweeper Bot', color: '#EC4899', accent: '#38BDF8', attackType: 'beam_sweep', telegraphText: 'LASER SWEEP!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'robot_factory', index: 13, name: 'Robotic Factory', hindiTag: 'Mechs, Steel & Drones', icon: '🤖', audioTheme: 'robot', weather: 'embers',
      road: { textureType: 'metal_deck', primary: '#475569', secondary: '#334155', shoulderColor: '#F59E0B', lineColor: '#FACC15', propStyle: 'robot' },
      lighting: { skyTop: '#334155', skyHorizon: '#94A3B8', fogColor: '#64748B', fogDensity: 0.0062, ambientColor: '#F1F5F9', ambientIntensity: 0.96, sunColor: '#FEF08A', sunIntensity: 1.35, rimColor: '#F59E0B', rimIntensity: 0.95 },
      villains: [
        { name: 'Crusher Mech', color: '#64748B', accent: '#EF4444', attackType: 'boxing_punch', telegraphText: 'MECH PUNCH!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true },
        { name: 'Drill Alien Bot', color: '#F59E0B', accent: '#111827', attackType: 'ground_drill', telegraphText: 'DRILL BOT!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'alien_planet', index: 14, name: 'Alien Planet', hindiTag: 'Crystals, Aliens & UFOs', icon: '👽', audioTheme: 'alien', weather: 'storm',
      road: { textureType: 'alien_crystal', primary: '#322659', secondary: '#231942', shoulderColor: '#10B981', lineColor: '#34D399', propStyle: 'alien' },
      lighting: { skyTop: '#1E3A8A', skyHorizon: '#059669', fogColor: '#1D4D4F', fogDensity: 0.0065, ambientColor: '#A7F3D0', ambientIntensity: 0.96, sunColor: '#6EE7B7', sunIntensity: 1.32, rimColor: '#A855F7', rimIntensity: 1.05 },
      villains: [
        { name: 'Xeno Warlord Alien', color: '#22C55E', accent: '#A855F7', attackType: 'side_charge', telegraphText: 'XENO ALIEN CHARGE!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Gravity UFO', color: '#A855F7', accent: '#34D399', attackType: 'gravity_pull', telegraphText: 'UFO GRAVITY PULL!', dodgeHint: 'BLAST WITH POWER!', isAlien: true }
      ]
    },
    {
      id: 'deep_space', index: 15, name: 'Deep Space', hindiTag: 'Antariksh, Spaceship & Aliens', icon: '🚀', audioTheme: 'space', weather: 'stars',
      road: { textureType: 'space_highway', primary: '#1A2442', secondary: '#0F172A', shoulderColor: '#38BDF8', lineColor: '#FFD166', propStyle: 'space' },
      lighting: { skyTop: '#060B1E', skyHorizon: '#282366', fogColor: '#111638', fogDensity: 0.0052, ambientColor: '#E2E8F0', ambientIntensity: 0.92, sunColor: '#E0F2FE', sunIntensity: 1.35, rimColor: '#38BDF8', rimIntensity: 1.1 },
      villains: [
        { name: 'Star Alien Raider', color: '#39FF14', accent: '#38BDF8', attackType: 'lane_swerve', telegraphText: 'SPACE ALIEN!', dodgeHint: 'POWER SE UDAO!', isAlien: true },
        { name: 'Alien Warship Drone', color: '#F43F5E', accent: '#FFD166', attackType: 'sky_dive', telegraphText: 'SPACESHIP ATTACK!', dodgeHint: 'SLIDE YA BLAST!', isAlien: true }
      ]
    }
  ];

  // Expand 15 Base Worlds into 105 Unique Named Realistic Worlds (Zero Duplicate Names!)
  const REGION_PREFIXES = [
    ['Howrah', 'हावड़ा'], ['Kashi', 'काशी'], ['Jaipur', 'जयपुर'], ['Ladakh', 'लद्दाख'],
    ['Sundarban', 'सुंदरबन'], ['Mumbai', 'मुंबई']
  ];
  const SPECIAL_STYLES = ['railway', 'airport', 'village', 'city', 'kingdom', 'jungle'];

  const WORLDS = BASE_WORLDS.slice();
  let wIdx = 16;
  REGION_PREFIXES.forEach(([regEn, regHi], rIdx) => {
    BASE_WORLDS.forEach((bw, bIdx) => {
      const cloned = JSON.parse(JSON.stringify(bw));
      cloned.id = bw.id + '_r' + (rIdx + 1) + '_' + wIdx;
      cloned.index = wIdx;
      cloned.name = regEn + ' ' + bw.name;
      cloned.hindiTag = regHi + ' • ' + bw.hindiTag;
      if (bIdx === 1 && rIdx % 2 === 0) {
        cloned.name = regEn + ' Railway Phatak';
        cloned.hindiTag = regHi + ' • रेलवे फाटक व ट्रेन';
        cloned.icon = '🚂';
        cloned.road.propStyle = 'railway';
      } else if (bIdx === 2 && rIdx % 2 === 1) {
        cloned.name = regEn + ' Airport Runway';
        cloned.hindiTag = regHi + ' • एयरपोर्ट व एयरोप्लेन';
        cloned.icon = '✈️';
        cloned.road.propStyle = 'airport';
      }
      // Subtle curve intensity & weather variety per world
      cloned.curveFactor = ((wIdx % 4) - 1.5) * 0.35;
      WORLDS.push(cloned);
      wIdx++;
    });
  });

  const BOSS = {
    name: 'MWOSA',
    title: 'Immortal Multiverse Overlord',
    baseHp: 6,
    durationSeconds: 18,
    color: '#1E1B24',
    armorColor: '#D4A84B',
    eyeColor: '#FF2A2A'
  };

  function getHero(id) {
    return HEROES.find((h) => h.id === id) || HEROES[0];
  }
  function getWorldByIndex(idx) {
    const len = WORLDS.length;
    return WORLDS[((idx % len) + len) % len];
  }
  function getWorldById(id) {
    return WORLDS.find((w) => w.id === id) || WORLDS[0];
  }
  function getWeapon(id) {
    return WEAPONS.find((w) => w.id === id) || WEAPONS[0];
  }
  function getBomb(id) {
    return BOMBS.find((b) => b.id === id) || BOMBS[0];
  }
  function getVehicle(id) {
    return VEHICLES.find((v) => v.id === id) || VEHICLES[0];
  }
  function getMorph(id) {
    return GIANT_MORPHS.find((m) => m.id === id) || GIANT_MORPHS[0];
  }

  function buildProceduralAvatarDataUrl(hero) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const v = hero.visual || {};
    const g = ctx.createRadialGradient(64, 58, 8, 64, 64, 64);
    g.addColorStop(0, (hero.powerColor || '#38BDF8') + '88');
    g.addColorStop(1, '#0F172A');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = v.suitPrimary || '#1E293B';
    ctx.beginPath(); ctx.roundRect(32, 68, 64, 52, 14); ctx.fill();
    ctx.strokeStyle = v.suitSecondary || '#FFD166'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = v.skin || '#D69E73';
    ctx.beginPath(); ctx.arc(64, 44, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.hair || '#111827';
    ctx.beginPath(); ctx.arc(64, 38, 21, Math.PI, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(hero.emblem || hero.powerIcon || '⚡', 64, 102);
    return c.toDataURL('image/png');
  }

  const avatarCache = {};
  function attachHeroImage(imgEl, hero) {
    if (hero.procedural || !hero.img) {
      if (!avatarCache[hero.id]) avatarCache[hero.id] = buildProceduralAvatarDataUrl(hero);
      imgEl.src = avatarCache[hero.id];
      return;
    }
    const sources = [hero.img].concat(hero.imgFallbacks || []);
    let ptr = 0;
    imgEl.src = sources[0];
    imgEl.onerror = function () {
      ptr += 1;
      if (ptr < sources.length) imgEl.src = sources[ptr];
      else imgEl.onerror = null;
    };
  }

  global.ASTRA_DATA = {
    V4_CONFIG,
    V3_CONFIG: V4_CONFIG,
    V2_CONFIG: V4_CONFIG,
    HEROES,
    DRESS_COLORS,
    DRESS_ACCESSORIES,
    WEAPONS,
    BOMBS,
    VEHICLES,
    GIANT_MORPHS,
    UNIQUE_PICKUPS,
    WORLDS,
    BOSS,
    getHero,
    getWorldByIndex,
    getWorldById,
    getWeapon,
    getBomb,
    getVehicle,
    getMorph,
    attachHeroImage
  };
})(window);
