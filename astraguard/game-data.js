/* ==========================================================================
   VARNOVYA: ASTRAGUARD v3 — PRO MULTIVERSE DATA
   8 Sculpted Humanoid Heroes (Unlimited Signature Attacks), 15 Living Worlds,
   Unique Divine Pickups (Trishul, Kavach, Magnet, Jetpack), Aliens & MWOSA
   ========================================================================== */

(function (global) {
  'use strict';

  const V3_CONFIG = {
    worldSegmentMeters: 420,
    bossEveryNWorlds: 3,
    inputBufferMs: 145,
    coyoteTimeMs: 115,
    slowMoDurationMs: 260,
    slowMoFactor: 0.42,
    closeCallRadius: 1.95,
    attackFireIntervalMs: 360 // Unlimited real power — zero ammo limit!
  };

  /* ---------------- 8 FREE HEROES (REAL UNLIMITED POWERS) ---------------- */
  const HEROES = [
    {
      id: 'veer',
      name: 'Commander Veer',
      title: 'Astra Shield Warrior',
      img: './heroes/veer.jpg',
      imgFallbacks: ['./heroes/veer.png', './heroes/veer.jpeg', './heroes/commander-veer.jpg', './heroes/Veer.jpg', './icon-192.png'],
      powerName: 'Astra Shield Blast',
      powerType: 'shield_throw',
      powerIcon: '🛡️',
      powerDesc: 'Golden energy shield fenk kar aliens aur obstacles tod deta hai!',
      powerColor: '#FFD166',
      powerAccent: '#FF9F1C',
      visual: {
        skin: '#D69E73',
        hair: '#1A1614',
        suitPrimary: '#1E2D45',
        suitSecondary: '#D4A84B',
        boots: '#1B2028',
        cape: '#8F1D24',
        accessory: 'shield',
        scale: 1.0
      },
      stats: { speed: 1.02, jump: 1.02 }
    },
    {
      id: 'raktkaal',
      name: 'Raktkaal',
      title: 'Crimson Titan',
      img: './heroes/raktkaal.jpg',
      imgFallbacks: ['./heroes/raktkaal.png', './heroes/raktkaal.jpeg', './heroes/Raktkaal.jpg', './icon-192.png'],
      powerName: 'Rakt Shockwave Smash',
      powerType: 'ground_smash',
      powerIcon: '💥',
      powerDesc: 'Zameen par mukka maar kar red shockwave se saamne sab khatam karta hai!',
      powerColor: '#EF233C',
      powerAccent: '#FF6B35',
      visual: {
        skin: '#B51724',
        hair: '#190B0C',
        suitPrimary: '#242428',
        suitSecondary: '#D90429',
        boots: '#16161A',
        cape: null,
        accessory: 'heavy_fists',
        scale: 1.18
      },
      stats: { speed: 0.98, jump: 1.05 }
    },
    {
      id: 'garud',
      name: 'Garud Man',
      title: 'Golden Sky Guardian',
      img: './heroes/garud.jpg',
      imgFallbacks: ['./heroes/garud.png', './heroes/garudman.jpg', './heroes/garud-man.jpg', './heroes/Garud.jpg', './icon-192.png'],
      powerName: 'Garud Feather Blades',
      powerType: 'feather_storm',
      powerIcon: '🦅',
      powerDesc: 'Tez golden pankh-blades chhod kar aasmaan aur zameen ke aliens gira deta hai!',
      powerColor: '#F4C430',
      powerAccent: '#FFF3B0',
      visual: {
        skin: '#C88D62',
        hair: '#1C1814',
        suitPrimary: '#24211D',
        suitSecondary: '#E5B43B',
        boots: '#2C2318',
        cape: null,
        accessory: 'gold_wings',
        scale: 1.04
      },
      stats: { speed: 1.05, jump: 1.12 }
    },
    {
      id: 'blueshadow',
      name: 'Blue Shadow',
      title: 'Volt Assassin',
      img: './heroes/blueshadow.jpg',
      imgFallbacks: ['./heroes/blueshadow.png', './heroes/blue-shadow.jpg', './heroes/blue_shadow.jpg', './heroes/BlueShadow.jpg', './icon-192.png'],
      powerName: 'Plasma Dagger Slash',
      powerType: 'plasma_slash',
      powerIcon: '⚡',
      powerDesc: 'Twin electric blue blades se bijli ki tarah dushmano ko cheer deti hai!',
      powerColor: '#38BDF8',
      powerAccent: '#60A5FA',
      visual: {
        skin: '#E0AC88',
        hair: '#1D4ED8',
        suitPrimary: '#111827',
        suitSecondary: '#38BDF8',
        boots: '#0F172A',
        cape: '#0EA5E9',
        accessory: 'twin_blades',
        scale: 0.96,
        slim: true
      },
      stats: { speed: 1.08, jump: 1.05 }
    },
    {
      id: 'turtle',
      name: 'Turtle Man',
      title: 'Vajra Shell Defender',
      img: './heroes/turtle.jpg',
      imgFallbacks: ['./heroes/turtle.png', './heroes/turtleman.jpg', './heroes/turtle-man.jpg', './heroes/Turtle.jpg', './icon-192.png'],
      powerName: 'Vajra Shell Spin',
      powerType: 'shell_spin',
      powerIcon: '🐢',
      powerDesc: 'Ghoomta hua armored shell blast chhod kar poori lane saaf kar deta hai!',
      powerColor: '#2EC4B6',
      powerAccent: '#A7F3D0',
      visual: {
        skin: '#4E8B57',
        hair: '#1A2E1A',
        suitPrimary: '#244A32',
        suitSecondary: '#D4A84B',
        boots: '#1F2937',
        cape: null,
        accessory: 'shell',
        scale: 1.06
      },
      stats: { speed: 1.0, jump: 1.0 }
    },
    {
      id: 'crow',
      name: 'Crow Man',
      title: 'Sonic Shadow Master',
      img: './heroes/crow.jpg',
      imgFallbacks: ['./heroes/crow.png', './heroes/crowman.jpg', './heroes/crow-man.jpg', './heroes/Crow.jpg', './icon-192.png'],
      powerName: 'Kaan-Faad Crow Screech',
      powerType: 'sonic_screech',
      powerIcon: '🐦‍⬛',
      powerDesc: 'Bhayankar chillane ki sonic wave aur kauwon ke jhund se aliens ko uda deta hai!',
      powerColor: '#A855F7',
      powerAccent: '#E9D5FF',
      visual: {
        skin: '#C9B8AE',
        hair: '#09090B',
        suitPrimary: '#13131A',
        suitSecondary: '#6D28D9',
        boots: '#09090B',
        cape: '#181822',
        accessory: 'crow_wings',
        scale: 1.03
      },
      stats: { speed: 1.04, jump: 1.06 }
    },
    {
      id: 'chinta',
      name: 'Chinta Man',
      title: 'Quantum Tech Striker',
      img: './heroes/chinta.jpg',
      imgFallbacks: ['./heroes/chinta.png', './heroes/chintaman.jpg', './heroes/chinta-man.jpg', './heroes/Chinta.jpg', './icon-192.png'],
      powerName: 'Quantum Laser Barrage',
      powerType: 'quantum_laser',
      powerIcon: '🔴',
      powerDesc: 'High-power red-gold quantum laser bursts se aliens ko turant bhasm karta hai!',
      powerColor: '#FF3B30',
      powerAccent: '#FFD166',
      visual: {
        skin: '#C99068',
        hair: '#1A1A1A',
        suitPrimary: '#9E1B24',
        suitSecondary: '#D4A84B',
        boots: '#1F1F24',
        cape: null,
        accessory: 'tech_helmet',
        scale: 1.0
      },
      stats: { speed: 1.06, jump: 1.04 }
    },
    {
      id: 'flygirl',
      name: 'Fly Girl',
      title: 'Prism Wing Fairy',
      img: './heroes/flygirl.jpg',
      imgFallbacks: ['./heroes/flygirl.png', './heroes/fly-girl.jpg', './heroes/fly_girl.jpg', './heroes/FlyGirl.jpg', './icon-192.png'],
      powerName: 'Prism Wing Pulse',
      powerType: 'sonic_wing',
      powerIcon: '🦋',
      powerDesc: 'Chamakte pankhon se sonic energy wave chhod kar enemies udati aur gold kheenchti hai!',
      powerColor: '#EC4899',
      powerAccent: '#38BDF8',
      visual: {
        skin: '#E2AC8A',
        hair: '#1E1B4B',
        suitPrimary: '#1E293B',
        suitSecondary: '#38BDF8',
        boots: '#111827',
        cape: null,
        accessory: 'butterfly_wings',
        scale: 0.95,
        slim: true
      },
      stats: { speed: 1.07, jump: 1.1 }
    }
  ];

  /* ---------------- UNIQUE DIVINE & TREASURE PICKUPS ---------------- */
  const UNIQUE_PICKUPS = {
    trishul: {
      id: 'trishul',
      name: 'Divya Trishul',
      icon: '🔱',
      duration: 8.5,
      color: '#FFD700',
      desc: 'Auto-Lightning Trishul Aura — sab kuch bhasm!'
    },
    magnet: {
      id: 'magnet',
      name: 'Swarna Magnet',
      icon: '🧲',
      duration: 10.0,
      color: '#EF4444',
      desc: 'Teeno lanes ka Sona & Heere khud aayenge!'
    },
    kavach: {
      id: 'kavach',
      name: 'Vajra Kavach',
      icon: '🛡️',
      duration: 14.0,
      color: '#38BDF8',
      desc: 'Suraksha Shield — 1 fatal takkar se bachaav!'
    },
    jetpack: {
      id: 'jetpack',
      name: 'Vayu Jetpack',
      icon: '🚀',
      duration: 7.0,
      color: '#F97316',
      desc: 'Aasmaan mein udo aur Gold line looto!'
    },
    double_gold: {
      id: 'double_gold',
      name: '2X Sona Shakti',
      icon: '💎',
      duration: 12.0,
      color: '#A855F7',
      desc: 'Double Score aur Double Sona!'
    }
  };

  /* ---------------- 15 LIVING MULTIVERSE LOCATIONS ---------------- */
  const WORLDS = [
    {
      id: 'indian_village',
      index: 1,
      name: 'Indian Village',
      hindiTag: 'Gaon, Jhopdi, Nadi & Naav',
      icon: '🏡',
      audioTheme: 'village',
      road: { textureType: 'dirt_village', primary: '#9C7A54', secondary: '#7D5C3B', shoulderColor: '#4A7C34', lineColor: '#C9AD82', propStyle: 'village' },
      lighting: { skyTop: '#3A8FD6', skyHorizon: '#F9D69B', fogColor: '#DFC59B', fogDensity: 0.0075, ambientColor: '#FFF3DA', ambientIntensity: 0.92, sunColor: '#FFE09E', sunIntensity: 1.45, rimColor: '#FFB347', rimIntensity: 0.7 },
      villains: [
        { name: 'Alien Scout', color: '#39FF14', accent: '#1E293B', attackType: 'lane_swerve', telegraphText: 'ALIEN SCOUT SWERVE!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Wild Bull Charge', color: '#4A3222', accent: '#E5E5E5', attackType: 'mud_rush', telegraphText: 'BULL CHARGE!', dodgeHint: 'JUMP YA ATTACK!', isAlien: false }
      ]
    },
    {
      id: 'desi_town',
      index: 2,
      name: 'Desi Town',
      hindiTag: 'Bazaar, Dukaan & Auto',
      icon: '🛺',
      audioTheme: 'town',
      road: { textureType: 'asphalt_town', primary: '#494E57', secondary: '#363A42', shoulderColor: '#B5895A', lineColor: '#F3C64F', propStyle: 'town' },
      lighting: { skyTop: '#4A8FE2', skyHorizon: '#F6CFA3', fogColor: '#D6BE9F', fogDensity: 0.0078, ambientColor: '#FFF0D4', ambientIntensity: 0.88, sunColor: '#FFD993', sunIntensity: 1.38, rimColor: '#F59E0B', rimIntensity: 0.75 },
      villains: [
        { name: 'Rogue Auto Drone', color: '#FACC15', accent: '#16A34A', attackType: 'side_charge', telegraphText: 'ROGUE AUTO RUSH!', dodgeHint: 'ATTACK YA SIDE!', isAlien: true },
        { name: 'Market Mech Alien', color: '#22C55E', accent: '#7C3AED', attackType: 'beam_sweep', telegraphText: 'ALIEN BEAM!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'mega_city',
      index: 3,
      name: 'Mega City',
      hindiTag: 'Buildings, Cars & Highway',
      icon: '🏙️',
      audioTheme: 'city',
      road: { textureType: 'highway_city', primary: '#2F343D', secondary: '#23272F', shoulderColor: '#6B7280', lineColor: '#F8FAFC', propStyle: 'city' },
      lighting: { skyTop: '#2563EB', skyHorizon: '#BFDBFE', fogColor: '#93B4D8', fogDensity: 0.007, ambientColor: '#E8F1FF', ambientIntensity: 0.9, sunColor: '#FFF6E0', sunIntensity: 1.42, rimColor: '#60A5FA', rimIntensity: 0.8 },
      villains: [
        { name: 'Alien Tank Car', color: '#DC2626', accent: '#111827', attackType: 'lane_swerve', telegraphText: 'HIGHWAY ALIEN!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Sky Drone Hunter', color: '#38BDF8', accent: '#1E293B', attackType: 'sky_dive', telegraphText: 'DRONE DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'stone_age',
      index: 4,
      name: 'Aadi Pashan Kaal',
      hindiTag: 'Bridge, Patthar, Jaanwar & Naav',
      icon: '🦕',
      audioTheme: 'stoneage',
      road: { textureType: 'stone_trail', primary: '#7E6A56', secondary: '#5C4B3B', shoulderColor: '#5B6E3A', lineColor: '#A9927D', propStyle: 'stoneage' },
      lighting: { skyTop: '#C26A38', skyHorizon: '#F4C089', fogColor: '#CFA27A', fogDensity: 0.0085, ambientColor: '#FFE4C4', ambientIntensity: 0.88, sunColor: '#FFBA70', sunIntensity: 1.4, rimColor: '#F97316', rimIntensity: 0.85 },
      villains: [
        { name: 'Rolling Stone Titan', color: '#6B5B4D', accent: '#F97316', attackType: 'rolling_boulder', telegraphText: 'GIANT BOULDER!', dodgeHint: 'ATTACK YA DODGE!', isAlien: false },
        { name: 'Prehistoric Alien', color: '#84CC16', accent: '#713F12', attackType: 'leap_ambush', telegraphText: 'JUNGLE ALIEN LEAP!', dodgeHint: 'ATTACK YA JUMP!', isAlien: true }
      ]
    },
    {
      id: 'dense_jungle',
      index: 5,
      name: 'Dense Jungle',
      hindiTag: 'Ped, Nadi, Hathi & Jharna',
      icon: '🌴',
      audioTheme: 'jungle',
      road: { textureType: 'jungle_mud', primary: '#5E4934', secondary: '#3E5B2D', shoulderColor: '#2D5A27', lineColor: '#84A942', propStyle: 'jungle' },
      lighting: { skyTop: '#1E6B52', skyHorizon: '#A8E0B4', fogColor: '#5F936C', fogDensity: 0.009, ambientColor: '#D9F5D8', ambientIntensity: 0.85, sunColor: '#E5F7B4', sunIntensity: 1.32, rimColor: '#4ADE80', rimIntensity: 0.78 },
      villains: [
        { name: 'Venom Alien Stalker', color: '#10B981', accent: '#FACC15', attackType: 'ground_grab', telegraphText: 'VENOM AMBUSH!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true },
        { name: 'Jungle Wing Beast', color: '#65A30D', accent: '#DC2626', attackType: 'sky_dive', telegraphText: 'SKY BEAST DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'himalaya_snow',
      index: 6,
      name: 'Snowy Himalayas',
      hindiTag: 'Barf, Pahad, Yak & Cabin',
      icon: '🏔️',
      audioTheme: 'snow',
      road: { textureType: 'snow_ice', primary: '#D8E6F2', secondary: '#A5C2DC', shoulderColor: '#EFF6FF', lineColor: '#60A5FA', propStyle: 'snow' },
      lighting: { skyTop: '#1E40AF', skyHorizon: '#E0F2FE', fogColor: '#C5DCF0', fogDensity: 0.008, ambientColor: '#F0F9FF', ambientIntensity: 0.96, sunColor: '#FFFFFF', sunIntensity: 1.4, rimColor: '#38BDF8', rimIntensity: 0.85 },
      villains: [
        { name: 'Frost Yeti Alien', color: '#93C5FD', accent: '#1E3A8A', attackType: 'charge_ram', telegraphText: 'FROST YETI CHARGE!', dodgeHint: 'ATTACK YA JUMP!', isAlien: true },
        { name: 'Ice Shard Drone', color: '#38BDF8', accent: '#E0F2FE', attackType: 'beam_sweep', telegraphText: 'ICE LASER!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'thar_desert',
      index: 7,
      name: 'Thar Desert',
      hindiTag: 'Registan, Oont, Qila & Oasis',
      icon: '🐪',
      audioTheme: 'desert',
      road: { textureType: 'desert_sand', primary: '#D9A760', secondary: '#BC843D', shoulderColor: '#E5BD7C', lineColor: '#F6E0B5', propStyle: 'desert' },
      lighting: { skyTop: '#2563EB', skyHorizon: '#FDE68A', fogColor: '#E6C282', fogDensity: 0.0072, ambientColor: '#FFF5D6', ambientIntensity: 0.95, sunColor: '#FFE499', sunIntensity: 1.5, rimColor: '#F59E0B', rimIntensity: 0.85 },
      villains: [
        { name: 'Sand Worm Alien', color: '#D97706', accent: '#7C2D12', attackType: 'ground_erupt', telegraphText: 'SAND ALIEN ERUPT!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true },
        { name: 'Desert Raider Bot', color: '#B45309', accent: '#FACC15', attackType: 'side_charge', telegraphText: 'DESERT RAIDER!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true }
      ]
    },
    {
      id: 'ancient_kingdom',
      index: 8,
      name: 'Royal Kingdom',
      hindiTag: 'Mahal, Ghode, Rath & Mashal',
      icon: '🏰',
      audioTheme: 'kingdom',
      road: { textureType: 'royal_cobble', primary: '#8B7968', secondary: '#695A4C', shoulderColor: '#B89B5E', lineColor: '#E5C67B', propStyle: 'kingdom' },
      lighting: { skyTop: '#7C3AED', skyHorizon: '#FDBA74', fogColor: '#C89E7E', fogDensity: 0.0078, ambientColor: '#FFEBD2', ambientIntensity: 0.88, sunColor: '#FFCA7A', sunIntensity: 1.38, rimColor: '#F59E0B', rimIntensity: 0.85 },
      villains: [
        { name: 'Shadow Knight', color: '#334155', accent: '#EF4444', attackType: 'cavalry_charge', telegraphText: 'SHADOW KNIGHT!', dodgeHint: 'ATTACK YA DODGE!', isAlien: false },
        { name: 'Cursed Archer Drone', color: '#7C3AED', accent: '#FDE047', attackType: 'arrow_rain', telegraphText: 'ARROW VOLLEY!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'ocean_bridge',
      index: 9,
      name: 'Ocean Highway',
      hindiTag: 'Samundar, Jahaj, Lighthouse',
      icon: '🌊',
      audioTheme: 'ocean',
      road: { textureType: 'ocean_bridge', primary: '#475569', secondary: '#334155', shoulderColor: '#0284C7', lineColor: '#E0F2FE', propStyle: 'ocean' },
      lighting: { skyTop: '#0284C7', skyHorizon: '#BAE6FD', fogColor: '#7DD3FC', fogDensity: 0.0068, ambientColor: '#E0F2FE', ambientIntensity: 0.94, sunColor: '#FFF7D6', sunIntensity: 1.45, rimColor: '#38BDF8', rimIntensity: 0.82 },
      villains: [
        { name: 'Kraken Alien Tentacle', color: '#0E7490', accent: '#22D3EE', attackType: 'ground_grab', telegraphText: 'SEA ALIEN STRIKE!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true },
        { name: 'Sea Bomber UFO', color: '#0284C7', accent: '#F43F5E', attackType: 'sky_dive', telegraphText: 'OCEAN UFO DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'haunted_forest',
      index: 10,
      name: 'Haunted Forest',
      hindiTag: 'Bhootiya Haveli & Chamgadar',
      icon: '👻',
      audioTheme: 'haunted',
      road: { textureType: 'haunted_dirt', primary: '#2D2838', secondary: '#1D1926', shoulderColor: '#3F2D4A', lineColor: '#A855F7', propStyle: 'haunted' },
      lighting: { skyTop: '#0F0A1E', skyHorizon: '#4C1D95', fogColor: '#26183D', fogDensity: 0.011, ambientColor: '#C4B5FD', ambientIntensity: 0.76, sunColor: '#A78BFA', sunIntensity: 1.05, rimColor: '#C084FC', rimIntensity: 0.95 },
      villains: [
        { name: 'Phantom Alien', color: '#9333EA', accent: '#4ADE80', attackType: 'fog_jumpscare', telegraphText: 'PHANTOM ATTACK!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true },
        { name: 'Cursed Pumpkin', color: '#EA580C', accent: '#FDE047', attackType: 'pumpkin_roll', telegraphText: 'ROLLING PUMPKIN!', dodgeHint: 'JUMP YA ATTACK!', isAlien: false }
      ]
    },
    {
      id: 'volcano_valley',
      index: 11,
      name: 'Volcano Valley',
      hindiTag: 'Jwalamukhi, Lava & Aag',
      icon: '🌋',
      audioTheme: 'volcano',
      road: { textureType: 'lava_stone', primary: '#2C2323', secondary: '#1A1414', shoulderColor: '#EA580C', lineColor: '#FB923C', propStyle: 'volcano' },
      lighting: { skyTop: '#450A0A', skyHorizon: '#EA580C', fogColor: '#591C12', fogDensity: 0.0095, ambientColor: '#FDBA74', ambientIntensity: 0.85, sunColor: '#FB923C', sunIntensity: 1.35, rimColor: '#EF4444', rimIntensity: 1.1 },
      villains: [
        { name: 'Magma Alien Golem', color: '#DC2626', accent: '#FDE047', attackType: 'ground_erupt', telegraphText: 'MAGMA ALIEN!', dodgeHint: 'ATTACK YA JUMP!', isAlien: true },
        { name: 'Fire Meteor Drone', color: '#F97316', accent: '#FEF08A', attackType: 'sky_dive', telegraphText: 'METEOR DIVE!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'cyber_city',
      index: 12,
      name: 'Cyber City',
      hindiTag: 'Neon Towers & Hover Cars',
      icon: '🌃',
      audioTheme: 'cyber',
      road: { textureType: 'cyber_grid', primary: '#171C2B', secondary: '#0E121D', shoulderColor: '#06B6D4', lineColor: '#F472B6', propStyle: 'cyber' },
      lighting: { skyTop: '#0B1026', skyHorizon: '#312E81', fogColor: '#161B38', fogDensity: 0.009, ambientColor: '#A5F3FC', ambientIntensity: 0.82, sunColor: '#38BDF8', sunIntensity: 1.2, rimColor: '#F472B6', rimIntensity: 1.15 },
      villains: [
        { name: 'Cyber Alien Enforcer', color: '#06B6D4', accent: '#EC4899', attackType: 'lane_swerve', telegraphText: 'CYBER ALIEN!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Laser Sweeper Bot', color: '#EC4899', accent: '#38BDF8', attackType: 'beam_sweep', telegraphText: 'LASER SWEEP!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'robot_factory',
      index: 13,
      name: 'Robotic Factory',
      hindiTag: 'Mechs, Steel & Drones',
      icon: '🤖',
      audioTheme: 'robot',
      road: { textureType: 'metal_deck', primary: '#374151', secondary: '#1F2937', shoulderColor: '#F59E0B', lineColor: '#FACC15', propStyle: 'robot' },
      lighting: { skyTop: '#1F2937', skyHorizon: '#6B7280', fogColor: '#374151', fogDensity: 0.0085, ambientColor: '#E5E7EB', ambientIntensity: 0.86, sunColor: '#FDE68A', sunIntensity: 1.3, rimColor: '#F59E0B', rimIntensity: 0.95 },
      villains: [
        { name: 'Crusher Mech', color: '#64748B', accent: '#EF4444', attackType: 'boxing_punch', telegraphText: 'MECH PUNCH!', dodgeHint: 'SLIDE YA ATTACK!', isAlien: true },
        { name: 'Drill Alien Bot', color: '#F59E0B', accent: '#111827', attackType: 'ground_drill', telegraphText: 'DRILL BOT!', dodgeHint: 'JUMP YA ATTACK!', isAlien: true }
      ]
    },
    {
      id: 'alien_planet',
      index: 14,
      name: 'Alien Planet',
      hindiTag: 'Crystals, Aliens & UFOs',
      icon: '👽',
      audioTheme: 'alien',
      road: { textureType: 'alien_crystal', primary: '#2B1F4A', secondary: '#1D1436', shoulderColor: '#10B981', lineColor: '#34D399', propStyle: 'alien' },
      lighting: { skyTop: '#1E1B4B', skyHorizon: '#065F46', fogColor: '#1F2047', fogDensity: 0.0085, ambientColor: '#A7F3D0', ambientIntensity: 0.86, sunColor: '#34D399', sunIntensity: 1.25, rimColor: '#A855F7', rimIntensity: 1.05 },
      villains: [
        { name: 'Xeno Warlord Alien', color: '#22C55E', accent: '#A855F7', attackType: 'side_charge', telegraphText: 'XENO ALIEN CHARGE!', dodgeHint: 'ATTACK YA DODGE!', isAlien: true },
        { name: 'Gravity UFO', color: '#A855F7', accent: '#34D399', attackType: 'gravity_pull', telegraphText: 'UFO GRAVITY PULL!', dodgeHint: 'BLAST WITH POWER!', isAlien: true }
      ]
    },
    {
      id: 'deep_space',
      index: 15,
      name: 'Deep Space',
      hindiTag: 'Antariksh, Spaceship & Aliens',
      icon: '🚀',
      audioTheme: 'space',
      road: { textureType: 'space_highway', primary: '#131A2E', secondary: '#0A0F1E', shoulderColor: '#38BDF8', lineColor: '#FFD166', propStyle: 'space' },
      lighting: { skyTop: '#030712', skyHorizon: '#1E1B4B', fogColor: '#090D1F', fogDensity: 0.006, ambientColor: '#CBD5E1', ambientIntensity: 0.84, sunColor: '#E0F2FE', sunIntensity: 1.3, rimColor: '#38BDF8', rimIntensity: 1.1 },
      villains: [
        { name: 'Star Alien Raider', color: '#39FF14', accent: '#38BDF8', attackType: 'lane_swerve', telegraphText: 'SPACE ALIEN!', dodgeHint: 'POWER SE UDAO!', isAlien: true },
        { name: 'Alien Warship Drone', color: '#F43F5E', accent: '#FFD166', attackType: 'sky_dive', telegraphText: 'SPACESHIP ATTACK!', dodgeHint: 'SLIDE YA BLAST!', isAlien: true }
      ]
    }
  ];

  const BOSS = {
    name: 'MWOSA',
    title: 'Immortal Multiverse Overlord',
    baseHp: 5,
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
    const safe = ((idx % len) + len) % len;
    return WORLDS[safe];
  }

  function getWorldById(id) {
    return WORLDS.find((w) => w.id === id) || WORLDS[0];
  }

  function attachHeroImage(imgEl, hero) {
    const sources = [hero.img].concat(hero.imgFallbacks || []);
    let ptr = 0;
    imgEl.src = sources[0];
    imgEl.onerror = function () {
      ptr += 1;
      if (ptr < sources.length) {
        imgEl.src = sources[ptr];
      } else {
        imgEl.onerror = null;
      }
    };
  }

  global.ASTRA_DATA = {
    V3_CONFIG,
    V2_CONFIG: V3_CONFIG, // backwards-safe alias
    HEROES,
    UNIQUE_PICKUPS,
    WORLDS,
    BOSS,
    getHero,
    getWorldByIndex,
    getWorldById,
    attachHeroImage
  };
})(window);
