window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== BILINGUAL DICTIONARY (EN / HI) ==================== */
  C.I18N = {
    en: {
      title: 'VARNOVYA: CHAKRAVYUH',
      subtitle: 'Open-World 3D Action • 4 Seasons • 20 Real Worlds • Unlimited Astra & Bombs • Rides & Merc Gifts',
      playBtn: '▶ ENTER BATTLE',
      dailyBtn: '🌍 Daily Zone',
      bestGate: 'Best Zone',
      shards: 'Shards',
      kills: 'Kills',
      robotLvl: 'Robot Bot',
      sanctuaryBtn: '⛩ Upgrades',
      viralBtn: '🔗 Pro QR',
      rotateBtn: '🔄 Rotate',
      noSong: 'Custom Song: Default BGM',
      pickSong: 'Add Song',
      selectSeason: '1. Choose Season (4 Seasons)',
      selectHero: '2. Choose Hero (+12 New Warriors)',
      startWorld: '3. Starting Open World',
      sanctuaryTitle: '⛩ Sanctuary — Hero & Robot Upgrades',
      waveProg: 'Villains',
      bossAlert: '⚠ MEGA BOSS APPEARED! Defeat to Summon White Jinn Merc!',
      mercGreet: 'Great Victory! Choose a Gift for Yourself or Your Robot-Turtle:',
      midMercGreet: 'White Jinn Merc appeared with a Battle Gift! Choose 1:',
      furyOn: '🔥 FURY OVERDRIVE! 2x Damage & Rapid Fire!',
      rideOn: '🏍 Ride Active! High Speed & Stamina Recharging!',
      rideOff: 'Dismounted Ride',
      powerReady: '🔥 Special Power Unleashed!',
      radarPing: '📡 360° Threat Radar Active!',
      caughtTitle: 'HERO FALLEN',
      pausedTitle: 'BATTLE PAUSED',
      zoneClear: 'ZONE CLEARED! White Jinn Merc Awaits!'
    },
    hi: {
      title: 'वर्णव्य: चक्रव्यूह',
      subtitle: 'ओपन-वर्ल्ड 3D एक्शन • 4 सीज़न • 20 असली दुनिया • अनलिमिटेड अस्त्र व बम • सवारी और Merc गिफ्ट्स',
      playBtn: '▶ युद्ध में प्रवेश करें',
      dailyBtn: '🌍 डेली ज़ोन',
      bestGate: 'बेस्ट ज़ोन',
      shards: 'शार्ड्स',
      kills: 'किल',
      robotLvl: 'रोबोट बॉट',
      sanctuaryBtn: '⛩ अपग्रेड्स',
      viralBtn: '🔗 प्रो QR',
      rotateBtn: '🔄 घुमाएं',
      noSong: 'कस्टम गाना: डिफ़ॉल्ट म्यूज़िक',
      pickSong: 'गाना चुनें',
      selectSeason: '1. सीज़न चुनें (4 सीज़न)',
      selectHero: '2. हीरो चुनें (+12 नए योद्धा)',
      startWorld: '3. शुरुआती ओपन वर्ल्ड',
      sanctuaryTitle: '⛩ अभयारण्य — हीरो और रोबोट अपग्रेड्स',
      waveProg: 'विलेन्स',
      bossAlert: '⚠ मेगा बॉस आ गया! हराओ और व्हाइट जिन्न Merc को बुलाओ!',
      mercGreet: 'शानदार जीत! अपने या रोबोट-टर्टल के लिए एक गिफ्ट चुनें:',
      midMercGreet: 'व्हाइट जिन्न Merc युद्ध के बीच गिफ्ट लेकर आए हैं! 1 चुनें:',
      furyOn: '🔥 फ्यूरी मोड! डबल डैमेज और सुपर फायरिंग!',
      rideOn: '🏍 सवारी शुरू! तेज़ रफ़्तार और स्टैमिना रीचार्ज!',
      rideOff: 'सवारी से उतर गए',
      powerReady: '🔥 स्पेशल पावर सक्रिय हुई!',
      radarPing: '📡 360° रडार स्कैन सक्रिय!',
      caughtTitle: 'युद्ध समाप्त',
      pausedTitle: 'गेम रुका हुआ है',
      zoneClear: 'ज़ोन पूरा हुआ! व्हाइट जिन्न Merc इंतज़ार कर रहे हैं!'
    }
  };

  /* ==================== UNLIMITED FREE ASTRAS (MELEE WEAPONS) ==================== */
  C.WEAPONS = [
    { id: 'axe', icon: '🪓', name: 'Parashu Axe', nameHi: 'परशु कुल्हाड़ी', damage: 46, range: 5.2, cooldown: 0.34, color: 0xff9b3d, knockback: 3.6, cleave: 0.72 },
    { id: 'sword', icon: '⚔️', name: 'Agni Sword', nameHi: 'अग्नि तलवार', damage: 38, range: 5.0, cooldown: 0.24, color: 0x38e8ff, knockback: 2.2, cleave: 0.85 },
    { id: 'trident', icon: '🔱', name: 'Vajra Trishul', nameHi: 'वज्र त्रिशूल', damage: 52, range: 6.4, cooldown: 0.38, color: 0xf5c451, knockback: 3.0, cleave: 0.65 },
    { id: 'mace', icon: '🔨', name: 'Mahabali Gada', nameHi: 'महाबली गदा', damage: 64, range: 5.4, cooldown: 0.48, color: 0xff4b6e, knockback: 5.4, cleave: 0.95 }
  ];

  /* ==================== RIDES / VEHICLES PER SEASON ==================== */
  C.RIDES = {
    cdb: { id: 'bike', icon: '🏍', name: 'CDB Patrol Bike', nameHi: 'सीडीबी बाइक', color: 0x2a7bff, accent: 0xff3b5c, speedMult: 1.72 },
    ballcity: { id: 'hover', icon: '🛸', name: 'Neon Hover-Cycle', nameHi: 'नियॉन होवर-बाइक', color: 0x38e8ff, accent: 0xff2be6, speedMult: 1.82 },
    yug: { id: 'beast_mount', icon: '🐅', name: 'Jwaala Fire Mount', nameHi: 'ज्वाला सवारी', color: 0xff7b24, accent: 0xffe46b, speedMult: 1.76 },
    adim: { id: 'chariot', icon: '🐎', name: 'Vajra War Ashwa', nameHi: 'वज्र युद्ध अश्व', color: 0xf5c451, accent: 0x38e8ff, speedMult: 1.78 }
  };

  /* ==================== 26 PNG CHARACTERS + 12 NEW CODE-GENERATED HEROES ==================== */
  C.CHARACTERS = {
    // --- SEASON 1: CDB BUREAU (7 PNG + 3 Code-Generated = 10 Heroes) ---
    acp: { id: 'acp', file: 'acp.png', name: 'ACP Pradyuman', role: 'Lead Strategist', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.04, dmgMod: 1.1, powerLabel: 'STRIKE', powerType: 'airstrike', scale: 2.35 },
    daya: { id: 'daya', file: 'daya.png', name: 'Inspector Daya', role: 'Door Breaker', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.0, dmgMod: 1.25, powerLabel: 'SMASH', powerType: 'shockwave', scale: 2.45 },
    abhijeet: { id: 'abhijeet', file: 'abhijeet.png', name: 'Insp. Abhijeet', role: 'Sharpshooter', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.08, dmgMod: 1.18, powerLabel: 'RAPID', powerType: 'rapidfire', scale: 2.38 },
    shreya: { id: 'shreya', file: 'shreya.png', name: 'Insp. Shreya', role: 'Stealth Scout', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.14, dmgMod: 1.08, powerLabel: 'BLADE', powerType: 'fury', scale: 2.28 },
    freddy: { id: 'freddy', file: 'freddy.png', name: 'Insp. Freddy', role: 'Turbo Runner', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.12, dmgMod: 1.05, powerLabel: 'SHIELD', powerType: 'shield', scale: 2.35 },
    salunkhe: { id: 'salunkhe', file: 'salunkhe.png', name: 'Dr. Salunkhe', role: 'Forensic Tech', season: 'cdb', playable: true, strictEdge: true, speedMod: 1.0, dmgMod: 1.15, powerLabel: 'EMP', powerType: 'shockwave', scale: 2.35 },
    tarika: { id: 'tarika', file: 'tarika.png', name: 'Dr. Tarika', role: 'Bio Medic', season: 'cdb', playable: true, strictEdge: true, speedMod: 1.06, dmgMod: 1.08, powerLabel: 'HEAL+', powerType: 'heal', scale: 2.28 },
    // 3 NEW Code-Generated CDB Heroes
    cdb_commando: { id: 'cdb_commando', procedural: true, name: 'Cyber Commando', role: 'Heavy Assault', season: 'cdb', playable: true, speedMod: 1.06, dmgMod: 1.24, powerLabel: 'BARRAGE', powerType: 'airstrike', colors: { armor: '#1c2b4a', accent: '#38e8ff', visor: '#00ffd5', skin: '#e0ac84' }, emblem: '⚡', weaponIcon: '🔫' },
    cdb_sniper: { id: 'cdb_sniper', procedural: true, name: 'Agent Rudra', role: 'Phantom Sniper', season: 'cdb', playable: true, speedMod: 1.14, dmgMod: 1.30, powerLabel: 'RAILGUN', powerType: 'rapidfire', colors: { armor: '#181c28', accent: '#ff3b5c', visor: '#ff5277', skin: '#d89d76' }, emblem: '🎯', weaponIcon: '🔱' },
    cdb_aegis: { id: 'cdb_aegis', procedural: true, name: 'Officer Veer', role: 'Aegis Shield', season: 'cdb', playable: true, speedMod: 1.02, dmgMod: 1.20, powerLabel: 'AEGIS', powerType: 'shield', colors: { armor: '#263859', accent: '#f5c451', visor: '#ffe380', skin: '#c98e68' }, emblem: '🛡', weaponIcon: '🔨' },

    // --- SEASON 2: BALL CITY (5 PNG + 3 Code-Generated = 8 Heroes) ---
    rathore: { id: 'rathore', file: 'rathore.png', name: 'Rathore', role: 'Ball City Chief', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.06, dmgMod: 1.18, powerLabel: 'LOCK', powerType: 'shockwave', scale: 2.38 },
    arjun: { id: 'arjun', file: 'arjun.png', name: 'Arjun', role: 'Cyber Runner', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.16, dmgMod: 1.12, powerLabel: 'TURBO', powerType: 'rapidfire', scale: 2.35 },
    priya: { id: 'priya', file: 'priya.png', name: 'Priya', role: 'Signal Hacker', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.10, dmgMod: 1.14, powerLabel: 'DRONE', powerType: 'airstrike', scale: 2.28 },
    kabir: { id: 'kabir', file: 'kabir.png', name: 'Kabir', role: 'Shadow Agent', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.12, dmgMod: 1.16, powerLabel: 'FURY', powerType: 'fury', scale: 2.35 },
    vikram: { id: 'vikram', file: 'vikram.png', name: 'Vikram', role: 'Crimson Hunter', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.06, dmgMod: 1.26, powerLabel: 'NOVA', powerType: 'shockwave', scale: 2.42 },
    // 3 NEW Code-Generated Ball City Heroes
    bc_ninja: { id: 'bc_ninja', procedural: true, name: 'Neon Kaze', role: 'Plasma Ninja', season: 'ballcity', playable: true, speedMod: 1.20, dmgMod: 1.22, powerLabel: 'SLASH', powerType: 'fury', colors: { armor: '#120d26', accent: '#ff2be6', visor: '#38e8ff', skin: '#e6b898' }, emblem: '⚔', weaponIcon: '⚔️' },
    bc_mecha: { id: 'bc_mecha', procedural: true, name: 'Titan X', role: 'Mecha Gunner', season: 'ballcity', playable: true, speedMod: 1.02, dmgMod: 1.32, powerLabel: 'ROCKETS', powerType: 'airstrike', colors: { armor: '#2e163d', accent: '#38e8ff', visor: '#ffae42', skin: '#99b3cc' }, emblem: '🤖', weaponIcon: '💣' },
    bc_volt: { id: 'bc_volt', procedural: true, name: 'Volt Rider', role: 'Thunder Scout', season: 'ballcity', playable: true, speedMod: 1.18, dmgMod: 1.18, powerLabel: 'THUNDER', powerType: 'shockwave', colors: { armor: '#0d2638', accent: '#00ffd5', visor: '#fff066', skin: '#d8a47f' }, emblem: '⚡', weaponIcon: '🔱' },

    // --- SEASON 3: YUG: PRIMAL ROAR (3 PNG + 3 Code-Generated = 6 Heroes) ---
    yug: { id: 'yug', file: 'yug.png', name: 'Yug', role: 'Flame Tamer', season: 'yug', playable: true, strictEdge: false, speedMod: 1.12, dmgMod: 1.22, powerLabel: 'JWAALA', powerType: 'beast_jwaala', scale: 2.38 },
    ira: { id: 'ira', file: 'ira.png', name: 'Ira', role: 'Sky Seer', season: 'yug', playable: true, strictEdge: false, speedMod: 1.14, dmgMod: 1.16, powerLabel: 'PAKSHI', powerType: 'beast_pakshi', scale: 2.30 },
    baka: { id: 'baka', file: 'baka.png', name: 'Baka', role: 'Stone Guardian', season: 'yug', playable: true, strictEdge: false, speedMod: 1.02, dmgMod: 1.28, powerLabel: 'BHAALU', powerType: 'beast_bhaalu', scale: 2.48 },
    // 3 NEW Code-Generated Yug Heroes
    yug_agni: { id: 'yug_agni', procedural: true, name: 'Agni Dhanush', role: 'Flame Archer', season: 'yug', playable: true, speedMod: 1.14, dmgMod: 1.24, powerLabel: 'FIRESTORM', powerType: 'rapidfire', colors: { armor: '#5c1f0e', accent: '#ff7b24', visor: '#ffe46b', skin: '#d6976c' }, emblem: '🔥', weaponIcon: '🔫' },
    yug_van: { id: 'yug_van', procedural: true, name: 'Van Rakshak', role: 'Jungle Blade', season: 'yug', playable: true, speedMod: 1.12, dmgMod: 1.26, powerLabel: 'ROAR', powerType: 'fury', colors: { armor: '#194524', accent: '#5cff77', visor: '#ffe36b', skin: '#c78a60' }, emblem: '🌿', weaponIcon: '🪓' },
    yug_garuda: { id: 'yug_garuda', procedural: true, name: 'Garud Yoddha', role: 'Sky Warrior', season: 'yug', playable: true, speedMod: 1.18, dmgMod: 1.22, powerLabel: 'SKYSTRIKE', powerType: 'airstrike', colors: { armor: '#4a3210', accent: '#f5c451', visor: '#38e8ff', skin: '#dc9f72' }, emblem: '🦅', weaponIcon: '🔱' },

    // --- SEASON 4: ADIM YODDHA (4 PNG + 3 Code-Generated = 7 Heroes) ---
    orca: { id: 'orca', file: 'orca.png', name: 'Orca', role: 'Spear Warrior', season: 'adim', playable: true, strictEdge: false, speedMod: 1.12, dmgMod: 1.24, powerLabel: 'SPEAR', powerType: 'shockwave', scale: 2.40 },
    nola: { id: 'nola', file: 'nola.png', name: 'Nola', role: 'Crystal Mystic', season: 'adim', playable: true, strictEdge: false, speedMod: 1.08, dmgMod: 1.18, powerLabel: 'HEAL+', powerType: 'heal', scale: 2.32 },
    kira: { id: 'kira', file: 'kira.png', name: 'Kira', role: 'Shadow Archer', season: 'adim', playable: true, strictEdge: false, speedMod: 1.16, dmgMod: 1.20, powerLabel: 'VOLLEY', powerType: 'rapidfire', scale: 2.30 },
    baba: { id: 'baba', file: 'baba.png', name: 'Elder Baba', role: 'Chakravyuh Sage', season: 'adim', playable: true, strictEdge: false, speedMod: 1.04, dmgMod: 1.20, powerLabel: 'TURTLE', powerType: 'beast_turtle', scale: 2.35 },
    // 3 NEW Code-Generated Adim Heroes
    adim_vajra: { id: 'adim_vajra', procedural: true, name: 'Vajra Senani', role: 'Thunder Warrior', season: 'adim', playable: true, speedMod: 1.08, dmgMod: 1.32, powerLabel: 'VAJRA', powerType: 'shockwave', colors: { armor: '#422014', accent: '#f5c451', visor: '#38e8ff', skin: '#c9885e' }, emblem: '⚡', weaponIcon: '🔨' },
    adim_tantra: { id: 'adim_tantra', procedural: true, name: 'Mayavi Rishi', role: 'Astral Mystic', season: 'adim', playable: true, speedMod: 1.10, dmgMod: 1.25, powerLabel: 'ASTRAL', powerType: 'airstrike', colors: { armor: '#271247', accent: '#b56dff', visor: '#00ffd5', skin: '#d8a178' }, emblem: '🔮', weaponIcon: '🔱' },
    adim_swarna: { id: 'adim_swarna', procedural: true, name: 'Swarna Kavach', role: 'Golden Guardian', season: 'adim', playable: true, speedMod: 1.06, dmgMod: 1.28, powerLabel: 'SOLAR', powerType: 'shield', colors: { armor: '#5c410d', accent: '#ffe36b', visor: '#ffffff', skin: '#d6996e' }, emblem: '☀️', weaponIcon: '⚔️' },

    // --- COMPANIONS, BOSSES & MERC (PNGs) ---
    jwaala: { id: 'jwaala', file: 'jwaala.png', name: 'Jwaala', role: 'Flame Sabertooth', season: 'yug', playable: false, strictEdge: false, scale: 2.25 },
    pakshi: { id: 'pakshi', file: 'pakshi.png', name: 'Pakshi', role: 'Leaf Pterodactyl', season: 'yug', playable: false, strictEdge: false, scale: 2.35 },
    bhaalu: { id: 'bhaalu', file: 'bhaalu.png', name: 'Shail-Bhaalu', role: 'Stone Bear', season: 'yug', playable: false, strictEdge: false, scale: 2.65 },
    vrishabh: { id: 'vrishabh', file: 'vrishabh.png', name: 'Vrishabh', role: 'Horned Chieftain', season: 'adim', playable: false, strictEdge: false, scale: 2.85 },
    kaalbhairav: { id: 'kaalbhairav', file: 'kaalbhairav.png', name: 'Kaalbhairav', role: 'Skull Overlord', season: 'adim', playable: false, strictEdge: false, scale: 3.0 },
    merc: { id: 'merc', file: 'merc.png', name: 'Merc (White Jinn)', role: 'Gift Master', season: 'adim', playable: false, strictEdge: true, scale: 3.0 },
    turtle: { id: 'turtle', file: 'turtle.png', name: 'Robot-Turtle', role: 'Combat Companion', season: 'adim', playable: false, strictEdge: false, scale: 1.55 }
  };

  /* ==================== 4 SEASONS CONFIGURATION ==================== */
  C.SEASONS = [
    {
      id: 'cdb', tag: 'SEASON 1', nameEn: 'CDB Bureau', nameHi: 'सीडीबी ब्यूरो',
      descEn: '7 Bureau Icons + 3 Cyber Warriors vs Bandits, Drones & Crime Bosses.',
      descHi: '7 ब्यूरो हीरो + 3 नए साइबर योद्धा बनाम डाकू, ड्रोन और बॉस।',
      heroes: ['acp', 'daya', 'abhijeet', 'shreya', 'freddy', 'salunkhe', 'tarika', 'cdb_commando', 'cdb_sniper', 'cdb_aegis'],
      bossPng: 'vikram', defaultLoc: 'primal_jungle', accent: '#38e8ff'
    },
    {
      id: 'ballcity', tag: 'SEASON 2', nameEn: 'Ball City', nameHi: 'बॉल सिटी',
      descEn: '5 Ball City Heroes + 3 Neon Warriors vs Robots, Drones & Aliens.',
      descHi: '5 बॉल सिटी हीरो + 3 नए नियॉन योद्धा बनाम रोबोट्स, ड्रोन और एलियंस।',
      heroes: ['rathore', 'arjun', 'priya', 'kabir', 'vikram', 'bc_ninja', 'bc_mecha', 'bc_volt'],
      bossPng: 'vikram', defaultLoc: 'ball_downtown', accent: '#ff3b5c'
    },
    {
      id: 'yug', tag: 'SEASON 3', nameEn: 'Yug: Primal Roar', nameHi: 'युग: आदिम गर्जना',
      descEn: 'Yug, Ira, Baka + 3 Primal Warriors + Beasts Jwaala, Pakshi & Bhaalu.',
      descHi: 'युग, इरा, बका + 3 नए योद्धा + साथी ज्वाला, पक्षी और शैल-भालू।',
      heroes: ['yug', 'ira', 'baka', 'yug_agni', 'yug_van', 'yug_garuda'],
      bossPng: 'bhaalu', defaultLoc: 'river_valley', accent: '#ff962e'
    },
    {
      id: 'adim', tag: 'SEASON 4', nameEn: 'Adim Yoddha', nameHi: 'आदिम योद्धा',
      descEn: 'Orca, Nola, Kira, Baba + 3 Astral Warriors vs Vrishabh & Kaalbhairav.',
      descHi: 'ऑर्का, नोला, किरा, बाबा + 3 नए योद्धा बनाम वृषभ और कालभैरव।',
      heroes: ['orca', 'nola', 'kira', 'baba', 'adim_vajra', 'adim_tantra', 'adim_swarna'],
      bossPng: 'kaalbhairav', defaultLoc: 'tribal_fort', accent: '#f5c451'
    }
  ];

  /* ==================== RECOGNIZABLE 3D CODE-GENERATED VILLAINS & BOSSES ==================== */
  C.VILLAINS = [
    { id: 'daku', name: 'Daku Raider', nameHi: 'डाकू हमलावर', hp: 85, speed: 4.1, dmg: 14, range: 2.2, ranged: false, flying: false, color: 0x8a2828, accent: 0xf5c451, score: 20 },
    { id: 'alien', name: 'Xeno Alien', nameHi: 'एलियन शिकारी', hp: 105, speed: 3.8, dmg: 16, range: 16, ranged: true, flying: false, color: 0x22cc66, accent: 0xb56dff, score: 28 },
    { id: 'robot', name: 'Mecha Villain', nameHi: 'रोबोटिक विलेन', hp: 155, speed: 3.2, dmg: 22, range: 14, ranged: true, flying: false, color: 0x566b85, accent: 0xff3b5c, score: 35 },
    { id: 'drone', name: 'Laser Drone', nameHi: 'ड्रोन विलेन', hp: 75, speed: 4.8, dmg: 13, range: 19, ranged: true, flying: true, color: 0x1d2638, accent: 0x38e8ff, score: 26 },
    { id: 'shadow_beast', name: 'Primal Hunter', nameHi: 'जंगली शिकारी', hp: 120, speed: 4.6, dmg: 18, range: 2.4, ranged: false, flying: false, color: 0x4f2414, accent: 0xff6b24, score: 30 }
  ];

  C.BOSSES = [
    { id: 'mecha_titan', name: 'TITAN MECHA OVERLORD', type: 'robot', hp: 560, speed: 3.5, dmg: 28, ranged: true, color: 0x2a3548, accent: 0xff2b55 },
    { id: 'alien_king', name: 'XENO ALIEN WARLORD', type: 'alien', hp: 520, speed: 4.1, dmg: 26, ranged: true, color: 0x1b9e4b, accent: 0xd06bff },
    { id: 'daku_sardar', name: 'KAAL DAKU SARDAR', type: 'daku', hp: 490, speed: 4.4, dmg: 25, ranged: true, color: 0x6e1414, accent: 0xf5c451 },
    { id: 'drone_carrier', name: 'OMEGA SKY DRONE', type: 'drone', hp: 500, speed: 4.6, dmg: 24, ranged: true, color: 0x14223b, accent: 0x38e8ff },
    { id: 'kaal_boss', name: 'KAALBHAIRAV DESTROYER', type: 'png', pngId: 'kaalbhairav', hp: 620, speed: 4.0, dmg: 30, ranged: true, color: 0xff2b55, accent: 0xf5c451 },
    { id: 'vrishabh_boss', name: 'VRISHABH CHIEFTAIN', type: 'png', pngId: 'vrishabh', hp: 590, speed: 4.2, dmg: 28, ranged: false, color: 0xff8c24, accent: 0xffe36b }
  ];

  /* ==================== KILL LOOT POWER-UP DROPS ==================== */
  C.LOOT_DROPS = [
    { id: 'triple_shot', label: '🔫 TRIPLE SHOT+', labelHi: '🔫 ट्रिपल बुलेट+', color: 0x38e8ff, apply: (s) => { s.multiShot = Math.min(5, s.multiShot + 1); } },
    { id: 'mega_bomb', label: '💣 MEGA BOMB+', labelHi: '💣 बड़ा बम धमाका+', color: 0xff3b5c, apply: (s) => { s.bombRadius += 1.6; s.bombDmg += 28; } },
    { id: 'fire_astra', label: '🔥 ASTRA DMG +20%', labelHi: '🔥 अस्त्र ताकत +20%', color: 0xff9b3d, apply: (s) => { s.dmgMult += 0.2; } },
    { id: 'robot_chip', label: '🐢 ROBOT CORE UP!', labelHi: '🐢 रोबोट पावर अपग्रेड!', color: 0x2ee59d, apply: (s) => { s.robotPower += 1; } },
    { id: 'shield_orb', label: '🛡 ENERGY SHIELD', labelHi: '🛡 ऊर्जा कवच मिला!', color: 0xb56dff, apply: (s) => { s.shieldHp = Math.min(120, s.shieldHp + 45); } },
    { id: 'medkit', label: '❤ FULL HEAL + ST', labelHi: '❤ हेल्थ + स्टैमिना फुल!', color: 0x38ff8c, apply: (s) => { s.hp = Math.min(s.maxHp, s.hp + 55); s.stamina = s.maxStamina; } },
    { id: 'fury_orb', label: '⚡ FURY CHARGE +45%', labelHi: '⚡ फ्यूरी चार्ज +45%!', color: 0xf5c451, apply: (s) => { s.fury = Math.min(100, s.fury + 45); } }
  ];

  /* ==================== 20 REALISTIC OPEN-WORLD 3D LOCATIONS ==================== */
  C.LOCATIONS = [
    { id: 'primal_jungle', name: 'Deep Primal Rainforest', nameHi: 'आदिम घना जंगल', ground: 'grass', skyTop: 0x0b2a3c, skyBot: 0x3c7d63, fog: 0x224a38, fogDens: 0.011, amb: 0x8ad4a4, sun: 0xfff0c4, features: ['trees', 'bushes', 'grass', 'river', 'bridge'], particle: 'fireflies' },
    { id: 'river_valley', name: 'Emerald River Bridge', nameHi: 'नदी और लकड़ी का ब्रिज', ground: 'grass', skyTop: 0x164b7a, skyBot: 0x7bc6db, fog: 0x528da3, fogDens: 0.009, amb: 0xaad9eb, sun: 0xfff5d6, features: ['river', 'bridge', 'trees', 'bushes', 'houses'], particle: 'dust' },
    { id: 'village_fields', name: 'Indian Village & Homes', nameHi: 'गांव, घर और खेत', ground: 'dirt_grass', skyTop: 0x1e4d78, skyBot: 0xd99b5e, fog: 0x7d5d42, fogDens: 0.009, amb: 0xe3b88c, sun: 0xffd28a, features: ['houses', 'trees', 'bushes', 'grass', 'well'], particle: 'fireflies' },
    { id: 'ball_downtown', name: 'Ball City Neon Metropolis', nameHi: 'बॉल सिटी नियॉन शहर', ground: 'asphalt', skyTop: 0x09061f, skyBot: 0x2b1354, fog: 0x170b33, fogDens: 0.011, amb: 0x8c70d4, sun: 0x38e8ff, features: ['buildings', 'lamps', 'bridge'], particle: 'rain' },
    { id: 'mumbai_docks', name: 'Midnight Harbour Docks', nameHi: 'मिडनाइट बंदरगाह डॉक्स', ground: 'asphalt', skyTop: 0x081526, skyBot: 0x214059, fog: 0x162d40, fogDens: 0.013, amb: 0x78a5c4, sun: 0xa3ddff, features: ['river', 'bridge', 'buildings', 'crates'], particle: 'rain' },
    { id: 'haunted_haveli', name: 'Purani Haveli Estate', nameHi: 'पुरानी हवेली और बाग़', ground: 'stone', skyTop: 0x140c21, skyBot: 0x3b2247, fog: 0x251730, fogDens: 0.013, amb: 0x9c79ab, sun: 0xe2c7ff, features: ['houses', 'ruins', 'trees', 'bushes'], particle: 'fireflies' },
    { id: 'bureau_hq', name: 'CDB City Command Plaza', nameHi: 'सीडीबी कमांड सिटी', ground: 'asphalt', skyTop: 0x0d1b33, skyBot: 0x2d4870, fog: 0x1c304d, fogDens: 0.011, amb: 0x89a8d6, sun: 0xc4e0ff, features: ['buildings', 'lamps', 'trees'], particle: 'dust' },
    { id: 'tribal_fort', name: 'Adim Hilltop Fortress', nameHi: 'आदिम पहाड़ी किला', ground: 'dirt', skyTop: 0x26140d, skyBot: 0x783e22, fog: 0x452617, fogDens: 0.010, amb: 0xc78f69, sun: 0xffc680, features: ['ruins', 'houses', 'rocks', 'trees', 'bushes'], particle: 'embers' },
    { id: 'volcano_caldera', name: 'Agni Volcano Valley', nameHi: 'अग्नि ज्वालामुखी घाटी', ground: 'lava_rock', skyTop: 0x210804, skyBot: 0x6e1f0a, fog: 0x401207, fogDens: 0.012, amb: 0xc4603b, sun: 0xff8844, features: ['lava_river', 'bridge', 'rocks', 'ruins'], particle: 'embers' },
    { id: 'frozen_himalaya', name: 'Frozen Himalayan Valley', nameHi: 'हिमालय बर्फीली घाटी', ground: 'snow', skyTop: 0x163c5e, skyBot: 0x88b8d6, fog: 0x5c89a6, fogDens: 0.011, amb: 0xb8dcf0, sun: 0xffffff, features: ['pines', 'rocks', 'houses', 'bridge'], particle: 'snow' },
    { id: 'thar_ruins', name: 'Thar Golden Dunes & Oasis', nameHi: 'थार रेगिस्तान व खंडहर', ground: 'sand', skyTop: 0x2e1a24, skyBot: 0xb86d35, fog: 0x784a28, fogDens: 0.010, amb: 0xdba576, sun: 0xffcf82, features: ['ruins', 'rocks', 'river', 'bridge'], particle: 'dust' },
    { id: 'orbital_space', name: 'Orbital Space Station', nameHi: 'स्पेस स्टेशन और ग्रह', ground: 'space', skyTop: 0x02030a, skyBot: 0x130d33, fog: 0x08061c, fogDens: 0.007, amb: 0x8476e0, sun: 0x66f0ff, features: ['space_towers', 'bridge', 'lamps'], particle: 'stars' },
    { id: 'bamboo_forest', name: 'Mystic Bamboo Grove', nameHi: 'रहस्यमयी बांस का जंगल', ground: 'grass', skyTop: 0x0f2e24, skyBot: 0x478c6a, fog: 0x295942, fogDens: 0.011, amb: 0x8cd9ab, sun: 0xe6ffd9, features: ['trees', 'bushes', 'grass', 'houses'], particle: 'fireflies' },
    { id: 'crimson_factory', name: 'Crimson Mech Foundry', nameHi: 'क्रिमसन रोबोट फैक्ट्री', ground: 'metal', skyTop: 0x1c080a, skyBot: 0x52161c, fog: 0x300d11, fogDens: 0.012, amb: 0xb55e59, sun: 0xff7a5c, features: ['buildings', 'lava_river', 'bridge', 'crates'], particle: 'embers' },
    { id: 'sunken_atlantis', name: 'Ocean Coral Ruins', nameHi: 'समुद्री पाताल नगर', ground: 'sand', skyTop: 0x05283b, skyBot: 0x14708a, fog: 0x0b4659, fogDens: 0.013, amb: 0x68c4d9, sun: 0x8cf7ff, features: ['ruins', 'rocks', 'river', 'bridge'], particle: 'bubbles' },
    { id: 'ancient_stepwell', name: 'Royal Baoli Courtyard', nameHi: 'शाही प्राचीन बावड़ी', ground: 'stone', skyTop: 0x182536, skyBot: 0x5c4b39, fog: 0x383027, fogDens: 0.010, amb: 0xb8a386, sun: 0xffe0a8, features: ['ruins', 'river', 'bridge', 'trees'], particle: 'dust' },
    { id: 'astral_chakra', name: 'Astral Chakravyuh Galaxy', nameHi: 'एस्ट्रल आकाशगंगा', ground: 'space', skyTop: 0x07041f, skyBot: 0x2b1763, fog: 0x160c38, fogDens: 0.008, amb: 0x9c88eb, sun: 0xd6b3ff, features: ['space_towers', 'ruins', 'bridge'], particle: 'stars' },
    { id: 'alien_planet', name: 'Xeno Alien Homeworld', nameHi: 'एलियन ग्रह का मैदान', ground: 'alien', skyTop: 0x091c14, skyBot: 0x275948, fog: 0x16382d, fogDens: 0.010, amb: 0x6de3b0, sun: 0xb56dff, features: ['space_towers', 'rocks', 'bushes', 'lava_river'], particle: 'stars' },
    { id: 'metro_highway', name: 'Overpass Highway Bridge', nameHi: 'मेट्रो हाईवे और फ्लाईओवर', ground: 'asphalt', skyTop: 0x121f36, skyBot: 0x455f80, fog: 0x283a52, fogDens: 0.010, amb: 0x9ab3d4, sun: 0xffd599, features: ['buildings', 'bridge', 'lamps', 'crates'], particle: 'dust' },
    { id: 'lunar_void', name: 'Lunar Eclipse Citadel', nameHi: 'चंद्र ग्रहण अंतरिक्ष गढ़', ground: 'lunar', skyTop: 0x03050d, skyBot: 0x1b243d, fog: 0x0e1324, fogDens: 0.008, amb: 0x8b99ba, sun: 0xe6f0ff, features: ['space_towers', 'rocks', 'ruins', 'bridge'], particle: 'stars' }
  ];

  /* ==================== WHITE JINN MERC GIFTS (HERO + ROBOT-TURTLE) ==================== */
  C.MERC_CARDS = [
    { id: 'tri_gun', titleEn: '🔫 Triple Plasma Gun', titleHi: '🔫 ट्रिपल प्लाज़्मा गन', descEn: 'Fire +1 extra bullet per shot & +20% bullet damage.', descHi: 'हर शॉट में +1 अतिरिक्त गोली और +20% डैमेज।', apply: (s) => { s.multiShot = Math.min(5, s.multiShot + 1); s.dmgMult += 0.2; } },
    { id: 'mega_bomb', titleEn: '💣 Supernova Bomb', titleHi: '💣 सुपरनोवा बम', descEn: '+45 Bomb damage & massive blast shockwave radius.', descHi: '+45 बम डैमेज और बहुत बड़ा ब्लास्ट दायरा।', apply: (s) => { s.bombDmg += 45; s.bombRadius += 2.2; } },
    { id: 'robot_laser', titleEn: '🐢 Robot Auto-Laser+', titleHi: '🐢 रोबोट ऑटो-लेज़र+', descEn: 'Upgrades Robot-Turtle level (+1) for faster enemy laser strikes!', descHi: 'रोबोट-टर्टल को अपग्रेड करे — दुश्मनों पर तेज़ ऑटो-लेज़र दागेगा!', apply: (s) => { s.robotPower += 2; } },
    { id: 'robot_shield', titleEn: '🛡 Robot Energy Barrier', titleHi: '🛡 रोबोट सुरक्षा कवच', descEn: 'Robot grants +80 Energy Shield & heals 100% Hero HP.', descHi: 'रोबोट +80 शील्ड देगा और हीरो की 100% हेल्थ भर जाएगी।', apply: (s) => { s.shieldHp += 80; s.hp = s.maxHp; s.robotPower += 1; } },
    { id: 'astra_fury', titleEn: '🪓 God-Slayer Astra', titleHi: '🪓 महाअस्त्र शक्ति', descEn: '+35% Axe/Sword/Trishul/Gada damage & wider slash arc.', descHi: 'कुल्हाड़ी/तलवार/त्रिशूल/गदा की ताकत +35% बढ़ेगी।', apply: (s) => { s.dmgMult += 0.35; } },
    { id: 'ride_turbo', titleEn: '🏍 Hyper Ride & Speed', titleHi: '🏍 हाइपर सवारी और स्पीड', descEn: '+20% Move/Ride Speed & instant Fury Overdrive charge.', descHi: '+20% तेज़ चाल/सवारी और तुरंत फ्यूरी मोड चार्ज।', apply: (s) => { s.speedBonus += 0.2; s.fury = 100; } },
    { id: 'titan_hp', titleEn: '❤ Immortal Titan Body', titleHi: '❤ अमर योद्धा शरीर', descEn: '+50 Max HP permanently this run & full recovery.', descHi: '+50 मैक्स हेल्थ और पूरी रिकवरी।', apply: (s) => { s.maxHp += 50; s.hp = s.maxHp; } }
  ];

  /* ==================== SANCTUARY PERMANENT UPGRADES ==================== */
  C.SANCTUARY_UPGRADES = [
    { id: 'weapon', nameEn: 'Astra & Gun Damage', nameHi: 'अस्त्र व गन डैमेज', descEn: '+18% damage on all unlimited attacks.', descHi: 'सभी अनलिमिटेड हमलों का डैमेज +18%।', baseCost: 45, maxLvl: 6 },
    { id: 'bomb', nameEn: 'Bomb Blast Power', nameHi: 'बम ब्लास्ट पावर', descEn: '+25 Bomb damage & wider blast.', descHi: '+25 बम डैमेज और बड़ा धमाका।', baseCost: 50, maxLvl: 5 },
    { id: 'robot', nameEn: 'Robot-Turtle Core', nameHi: 'रोबोट-टर्टल कोर', descEn: 'Starts Robot Companion at higher laser level.', descHi: 'रोबोट साथी ज़्यादा तेज़ और ताकतवर शुरू होगा।', baseCost: 55, maxLvl: 6 },
    { id: 'armor', nameEn: 'Warrior Vitality', nameHi: 'योद्धा हेल्थ कवच', descEn: '+25 Max HP per level.', descHi: 'हर लेवल पर +25 मैक्स हेल्थ।', baseCost: 45, maxLvl: 6 },
    { id: 'ride', nameEn: 'Turbo Ride Engine', nameHi: 'टर्बो सवारी इंजन', descEn: 'Faster Ride speed & quick stamina recharge.', descHi: 'तेज़ सवारी और जल्दी स्टैमिना रिकवरी।', baseCost: 40, maxLvl: 5 }
  ];

  /* ==================== SEEDED PURE-MATH PRNG ==================== */
  C.hashString = function (str) {
    let h = 2166136261 >>> 0;
    const s = String(str || 'varnovya');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };

  C.createRNG = function (seedInput) {
    let a = typeof seedInput === 'number' ? (seedInput >>> 0) : C.hashString(seedInput);
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  C.getDailySeed = function () {
    const d = new Date();
    return 'DAILY-' + d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
  };

  /* ==================== PERSISTENT ZERO-SERVER STORAGE ==================== */
  const STORE_KEY = 'varnovya_chakravyuh_v2_save';
  const defaultSave = {
    lang: 'en',
    sound: true,
    bestGate: 0,
    shards: 80,
    kills: 0,
    upgrades: { weapon: 0, bomb: 0, robot: 0, armor: 0, ride: 0 },
    lastSeason: 'cdb',
    lastHero: 'acp',
    lastLoc: 'primal_jungle',
    recRatio: '16:9'
  };

  C.Storage = {
    data: null,
    load() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        this.data = raw ? Object.assign({}, defaultSave, JSON.parse(raw)) : Object.assign({}, defaultSave);
        this.data.upgrades = Object.assign({}, defaultSave.upgrades, this.data.upgrades || {});
      } catch (e) {
        this.data = Object.assign({}, defaultSave);
      }
      return this.data;
    },
    save() {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
      } catch (e) {}
    }
  };

  C.Storage.load();
})(window.CHAKRA);
