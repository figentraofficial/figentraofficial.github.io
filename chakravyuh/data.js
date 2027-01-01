window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== BILINGUAL DICTIONARY (EN / HI) ==================== */
  C.I18N = {
    en: {
      title: 'VARNOVYA: CHAKRAVYUH',
      subtitle: '16:9 3D Open-World Action • 4 Seasons • 400 Realistic Worlds • 300 Free 3D Heroes • 266 Unlimited Weapons, Bows & Bombs • 36 Cars, Tanks & Planes',
      playBtn: '▶ ENTER BATTLE',
      dailyBtn: '🌍 Daily Zone',
      bestGate: 'Best Zone',
      shards: 'Shards',
      kills: 'Kills',
      robotLvl: 'Robot Bot',
      sanctuaryBtn: '⛩ Upgrades',
      viralBtn: '🔗 Pro QR',
      rotateBtn: '🔄 Landscape',
      noSong: 'Custom Song: Suspense Horror BGM',
      pickSong: 'Add Song',
      selectSeason: '1. Choose Season (4 Eras • 400 Worlds)',
      selectHero: '2. Choose 3D Hero (75 Free / Season)',
      startWorld: '3. Starting Location (100 Unique / Season)',
      sanctuaryTitle: '⛩ Sanctuary — Hero, Giant & Robot Upgrades',
      waveProg: 'Villains',
      bossAlert: '⚠ MEGA BOSS APPEARED! Defeat to Summon 3D White Jinn Merc!',
      mercGreet: 'Great Victory! White Jinn Merc Appeared — Claim Your Battle Gift:',
      midMercGreet: 'White Jinn Merc materialized with an Achievement Gift!',
      furyOn: '🔥 HUNTER SPEED OVERDRIVE! 2x Damage & Rapid Combat!',
      rideOn: '🚙 Vehicle Active! Drive, Fly or Take Cover!',
      rideOff: 'Exited Vehicle',
      giantOn: '🦍 GIANT MODE UNLEASHED! Mega Smash & Heavy Armor!',
      giantOff: 'Returned to Normal Form',
      powerReady: '🔥 Special Power Unleashed!',
      radarPing: '📡 360° Tactical Radar Active!',
      caughtTitle: 'HERO FALLEN',
      pausedTitle: 'BATTLE PAUSED',
      zoneClear: 'ZONE CLEARED! 3D White Jinn Merc Has Appeared!'
    },
    hi: {
      title: 'वर्णव्य: चक्रव्यूह',
      subtitle: '16:9 3D ओपन-वर्ल्ड एक्शन • 4 सीज़न • 400 असली दुनिया • 300 फ़्री 3D हीरो • 266 अनलिमिटेड गन, तीर-धनुष व बम • 36 गाड़ियाँ, टैंक और एयरोप्लेन',
      playBtn: '▶ युद्ध में प्रवेश करें',
      dailyBtn: '🌍 डेली ज़ोन',
      bestGate: 'बेस्ट ज़ोन',
      shards: 'शार्ड्स',
      kills: 'किल',
      robotLvl: 'रोबोट बॉट',
      sanctuaryBtn: '⛩ अपग्रेड्स',
      viralBtn: '🔗 प्रो QR',
      rotateBtn: '🔄 लैंडस्केप',
      noSong: 'कस्टम गाना: सस्पेंस हॉरर म्यूज़िक',
      pickSong: 'गाना चुनें',
      selectSeason: '1. सीज़न चुनें (4 युग • 400 दुनिया)',
      selectHero: '2. 3D हीरो चुनें (हर सीज़न में 75 फ़्री)',
      startWorld: '3. शुरुआती लोकेशन (हर सीज़न में 100 अनोखी)',
      sanctuaryTitle: '⛩ अभयारण्य — हीरो, जाइंट और रोबोट अपग्रेड्स',
      waveProg: 'विलेन्स',
      bossAlert: '⚠ मेगा बॉस आ गया! हराओ और 3D व्हाइट जिन्न Merc को बुलाओ!',
      mercGreet: 'शानदार जीत! 3D व्हाइट जिन्न Merc प्रकट हुए हैं — अपना रिवॉर्ड चुनें:',
      midMercGreet: 'अचीवमेंट रिवॉर्ड! 3D व्हाइट जिन्न Merc मैदान में प्रकट हुए!',
      furyOn: '🔥 हंटर स्पीड मोड! डबल डैमेज और सुपर कॉम्बैट!',
      rideOn: '🚙 गाड़ी तैयार! चलाएं, उड़ें या कवर लेकर फ़ायर करें!',
      rideOff: 'गाड़ी से उतर गए',
      giantOn: '🦍 जाइंट रूप सक्रिय! भारी कदम और मेगा स्मैश!',
      giantOff: 'सामान्य रूप में वापसी',
      powerReady: '🔥 स्पेशल पावर सक्रिय हुई!',
      radarPing: '📡 360° टैक्टिकल रडार सक्रिय!',
      caughtTitle: 'युद्ध समाप्त',
      pausedTitle: 'गेम रुका हुआ है',
      zoneClear: 'ज़ोन पूरा हुआ! 3D व्हाइट जिन्न Merc प्रकट हो गए हैं!'
    }
  };

  /* ==================== CONTROLLER PRESETS (3 MOBILE MODES) ==================== */
  C.CONTROLLER_PRESETS = [
    { id: 'classic', nameEn: 'Clean 16:9 (Default)', nameHi: 'क्लीन 16:9 (डिफ़ॉल्ट)', descEn: 'Translucent Joystick + Phone Menu + Clean Right Fire, Jump & Scope.', descHi: 'साफ़ जॉयस्टिक + फ़ोन मेन्यू + दाएँ फ़ायर, जंप और स्कोप।' },
    { id: 'pro_ff', nameEn: 'Free Fire / PUBG Pro', nameHi: 'Free Fire / PUBG प्रो', descEn: 'Dual Fire Triggers (Left + Right), dedicated ADS Scope & Cover.', descHi: 'दोनों तरफ़ फ़ायर ट्रिगर, स्कोप ज़ूम और कवर बटन।' },
    { id: 'hunter_claw', nameEn: '3-Finger Claw Hunter', nameHi: '3-फ़िंगर क्लॉ हंटर', descEn: 'Top-left Fire Trigger + Right Speed-Dash & Quick Combat.', descHi: 'ऊपर-बाएँ फ़ायर ट्रिगर + दाएँ स्पीड-डैश और कॉम्बैट।' }
  ];

  /* ==================== GRAPHICS QUALITY PRESETS (50-60 FPS OPTIMIZED) ==================== */
  C.GRAPHICS_PRESETS = {
    low: { pixelRatio: 1.0, fogMult: 1.15, particles: 90, shadows: false, propDensity: 0.65, viewDist: 190 },
    medium: { pixelRatio: 1.25, fogMult: 0.95, particles: 160, shadows: false, propDensity: 0.85, viewDist: 240 },
    high: { pixelRatio: 1.6, fogMult: 0.85, particles: 260, shadows: true, propDensity: 1.0, viewDist: 290 }
  };

  /* ==================== LIGHT POLICY-SAFE ADMOB CONFIG ==================== */
  C.AD_CONFIG = {
    zeroBannersDuringGameplay: true,
    gracePeriodSec: 120,
    interstitialCooldownSec: 165,
    rewardedOptions: ['free_revive', 'double_shards', 'instant_giant_clear']
  };

  /* ==================== ACHIEVEMENTS ==================== */
  C.ACHIEVEMENTS = [
    { id: 'first_blood', titleEn: 'First Hunter Kill', titleHi: 'पहला शिकार', target: 1, stat: 'kills', rewardShards: 25, icon: '⚔️' },
    { id: 'headshot_5', titleEn: 'Sharpshooter (5 Headshots)', titleHi: 'अचूक निशाना (5 हेडशॉट)', target: 5, stat: 'headshots', rewardShards: 60, icon: '🎯' },
    { id: 'giant_5', titleEn: 'Giant Rampage (5 Smash Kills)', titleHi: 'जाइंट तांडव (5 स्मैश किल)', target: 5, stat: 'giantKills', rewardShards: 75, icon: '🦍' },
    { id: 'vehicle_5', titleEn: 'Road & Sky Ace (5 Vehicle Kills)', titleHi: 'गाड़ी/प्लेन से 5 किल', target: 5, stat: 'vehicleKills', rewardShards: 70, icon: '✈️' },
    { id: 'bomb_10', titleEn: 'Color Blast Master (10 Bomb Kills)', titleHi: 'कलर ब्लास्ट मास्टर (10 बम किल)', target: 10, stat: 'bombKills', rewardShards: 80, icon: '💣' },
    { id: 'combo_10', titleEn: 'Unstoppable 10x Streak', titleHi: 'लगातार 10x किल स्ट्रीक', target: 10, stat: 'bestCombo', rewardShards: 90, icon: '🔥' },
    { id: 'zone_3', titleEn: 'Chakravyuh Conqueror (Zone 3)', titleHi: 'चक्रव्यूह विजेता (ज़ोन 3)', target: 3, stat: 'bestGate', rewardShards: 120, icon: '👑' },
    { id: 'kills_50', titleEn: 'Legend of Varnovya (50 Kills)', titleHi: 'वर्णव्य महायोद्धा (50 किल)', target: 50, stat: 'kills', rewardShards: 150, icon: '🏆' }
  ];

  /* ==================== SAFE NON-EMPTY DEFAULTS (REPLACED BY PACKS — NEVER UNDEFINED) ==================== */
  C.GUNS = [
    { id: 'gun_01', category: 'gun', subClass: 'rifle', icon: '🔫', name: 'AK-47 Dragon', nameHi: 'AK-47 ड्रैगन', damage: 32, cooldown: 0.14, range: 60, pellets: 1, spread: 0.02, scopeZoom: 2.4, projSpeed: 58, color: 0x38e8ff, sfx: 'rifle', unlimited: true }
  ];
  C.BLADES = [
    { id: 'blade_01', category: 'blade', subClass: 'knife', icon: '🔪', name: 'Rampuri Chaku', nameHi: 'रामपुरी चाकू', damage: 38, range: 4.5, cooldown: 0.18, knockback: 2.2, cleave: 0.78, color: 0xff9b3d, unlimited: true }
  ];
  C.ASTRAS = [
    { id: 'astra_01', category: 'astra', subClass: 'bow', isBow: true, ranged: true, icon: '🏹', name: 'Gandiva Divya Dhanush', nameHi: 'गांडीव दिव्य धनुष', damage: 60, cooldown: 0.34, range: 88, pellets: 1, spread: 0.015, scopeZoom: 3.4, projSpeed: 64, color: 0xf5c451, sfx: 'bow', unlimited: true }
  ];
  C.BOMBS = [
    { id: 'bomb_01', category: 'bomb', icon: '💣', name: 'Neon Nova Bomb', nameHi: 'नियॉन नोवा बम', effect: 'rainbow_nova', damage: 120, radius: 9.5, miniKills: 4, cooldown: 0.95, color: 0xff2be6, color2: 0x38e8ff, unlimited: true }
  ];
  C.COMBAT_MOVES = [
    { id: 'karate_combo', icon: '🥋', name: 'Karate Lightning Combo', nameHi: 'कराटे कॉम्बो', damage: 52, range: 4.8, cooldown: 0.25, knockback: 3.4, color: 0x38e8ff },
    { id: 'kushti_throw', icon: '🤼', name: 'Kushti Slam Throw', nameHi: 'कुश्ती पटखनी', damage: 78, range: 4.5, cooldown: 0.55, knockback: 7.2, color: 0xf97316 },
    { id: 'kungfu_kick', icon: '🦵', name: '360° Tornado Kick', nameHi: '360° टॉरनेडो किक', damage: 64, range: 5.5, cooldown: 0.38, knockback: 5.4, color: 0xfacc15 },
    { id: 'hunter_dash', icon: '💨', name: 'Hunter Speed Dash-Kill', nameHi: 'हंटर स्पीड डैश', damage: 92, range: 9.5, cooldown: 0.65, knockback: 4.5, dashDist: 8.5, color: 0x2ee59d },
    { id: 'full_clear', icon: '⚡', name: 'Hunter 1-Tap Full Clear', nameHi: '1-टैप फ़ुल क्लियर', damage: 240, range: 22.0, cooldown: 12.0, knockback: 9.0, fullClear: true, color: 0xff2be6 }
  ];
  C.VEHICLES = [
    { id: 'car_thar', cat: 'car', icon: '🚙', name: 'Mahindra Thar 4x4', nameHi: 'महिंद्रा थार 4x4', speedMult: 1.88, armor: 110, cannonDmg: 0, flying: false, canCover: true, color: 0x1e293b, accent: 0xef4444 }
  ];
  C.GIANT_MORPHS = [
    { id: 'giant_hulk', icon: '💪', name: 'Maha-Titan Giant', nameHi: 'महा-जाइंट (हल्क रूप)', scale: 2.5, speedMult: 1.25, dmgMult: 2.8, smashRadius: 11, flying: false, duration: 16, colors: { main: 0x16a34a, accent: 0x4ade80, eye: 0xfef08a }, form: 'hulk' }
  ];
  C.WEAPONS = [C.BLADES[0], C.ASTRAS[0]];

  /* ==================== ORIGINAL 26 PNG CHARACTERS (100% PRESERVED) ==================== */
  C.CHARACTERS = {
    acp: { id: 'acp', file: 'acp.png', name: 'ACP Pradyuman', nameHi: 'एसीपी प्रद्युम्न', role: 'Lead Strategist', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.05, dmgMod: 1.12, hpMod: 1.1, powerLabel: 'STRIKE', powerType: 'airstrike', scale: 2.35, bodyType: 'commander', colors: { armor: '#1f2d4d', accent: '#f5c451', visor: '#38e8ff', skin: '#dca47e' } },
    daya: { id: 'daya', file: 'daya.png', name: 'Inspector Daya', nameHi: 'इंस्पेक्टर दया', role: 'Door Breaker', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.02, dmgMod: 1.28, hpMod: 1.25, powerLabel: 'SMASH', powerType: 'shockwave', scale: 2.45, bodyType: 'heavy', colors: { armor: '#26344a', accent: '#ff5252', visor: '#ffd166', skin: '#d89b72' } },
    abhijeet: { id: 'abhijeet', file: 'abhijeet.png', name: 'Insp. Abhijeet', nameHi: 'इंस्पेक्टर अभिजीत', role: 'Sharpshooter', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.1, dmgMod: 1.22, hpMod: 1.05, powerLabel: 'RAPID', powerType: 'rapidfire', scale: 2.38, bodyType: 'human', colors: { armor: '#1b263b', accent: '#38e8ff', visor: '#00ffd5', skin: '#e0ab84' } },
    shreya: { id: 'shreya', file: 'shreya.png', name: 'Insp. Shreya', nameHi: 'इंस्पेक्टर श्रेया', role: 'Stealth Scout', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.16, dmgMod: 1.12, hpMod: 1.0, powerLabel: 'BLADE', powerType: 'fury', scale: 2.28, bodyType: 'ninja', colors: { armor: '#2c1e3d', accent: '#ff4d94', visor: '#38e8ff', skin: '#e8b99a' } },
    freddy: { id: 'freddy', file: 'freddy.png', name: 'Insp. Freddy', nameHi: 'इंस्पेक्टर फ़्रेडी', role: 'Turbo Runner', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.14, dmgMod: 1.08, hpMod: 1.1, powerLabel: 'SHIELD', powerType: 'shield', scale: 2.35, bodyType: 'human', colors: { armor: '#1f3b4d', accent: '#2ee59d', visor: '#ffe380', skin: '#e2ae88' } },
    salunkhe: { id: 'salunkhe', file: 'salunkhe.png', name: 'Dr. Salunkhe', nameHi: 'डॉ. सालुंखे', role: 'Forensic Tech', season: 'cdb', playable: true, strictEdge: true, speedMod: 1.02, dmgMod: 1.18, hpMod: 1.05, powerLabel: 'EMP', powerType: 'shockwave', scale: 2.35, bodyType: 'commander', colors: { armor: '#2e384d', accent: '#00ffd5', visor: '#38e8ff', skin: '#d69c75' } },
    tarika: { id: 'tarika', file: 'tarika.png', name: 'Dr. Tarika', nameHi: 'डॉ. तारिका', role: 'Bio Medic', season: 'cdb', playable: true, strictEdge: true, speedMod: 1.08, dmgMod: 1.1, hpMod: 1.15, powerLabel: 'HEAL+', powerType: 'heal', scale: 2.28, bodyType: 'human', colors: { armor: '#1d4044', accent: '#2ee59d', visor: '#a6f4ff', skin: '#e8b99a' } },

    rathore: { id: 'rathore', file: 'rathore.png', name: 'Rathore', nameHi: 'राठौड़', role: 'Ball City Chief', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.08, dmgMod: 1.2, hpMod: 1.15, powerLabel: 'LOCK', powerType: 'shockwave', scale: 2.38, bodyType: 'commander', colors: { armor: '#1b163b', accent: '#ff3b5c', visor: '#38e8ff', skin: '#d99e76' } },
    arjun: { id: 'arjun', file: 'arjun.png', name: 'Arjun', nameHi: 'अर्जुन', role: 'Cyber Runner', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.18, dmgMod: 1.16, hpMod: 1.05, powerLabel: 'TURBO', powerType: 'rapidfire', scale: 2.35, bodyType: 'ninja', colors: { armor: '#122645', accent: '#38e8ff', visor: '#00ffd5', skin: '#e0ab84' } },
    priya: { id: 'priya', file: 'priya.png', name: 'Priya', nameHi: 'प्रिया', role: 'Signal Hacker', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.12, dmgMod: 1.16, hpMod: 1.05, powerLabel: 'DRONE', powerType: 'airstrike', scale: 2.28, bodyType: 'human', colors: { armor: '#2b1547', accent: '#ff2be6', visor: '#38e8ff', skin: '#e8b896' } },
    kabir: { id: 'kabir', file: 'kabir.png', name: 'Kabir', nameHi: 'कबीर', role: 'Shadow Agent', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.15, dmgMod: 1.2, hpMod: 1.05, powerLabel: 'FURY', powerType: 'fury', scale: 2.35, bodyType: 'ninja', colors: { armor: '#131624', accent: '#b56dff', visor: '#ff3b5c', skin: '#d49a72' } },
    vikram: { id: 'vikram', file: 'vikram.png', name: 'Vikram', nameHi: 'विक्रम', role: 'Crimson Hunter', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.08, dmgMod: 1.28, hpMod: 1.2, powerLabel: 'NOVA', powerType: 'shockwave', scale: 2.42, bodyType: 'heavy', colors: { armor: '#3d0e1a', accent: '#ff3b5c', visor: '#ffe36b', skin: '#d2956e' } },

    yug: { id: 'yug', file: 'yug.png', name: 'Yug', nameHi: 'युग', role: 'Flame Tamer', season: 'yug', playable: true, strictEdge: false, speedMod: 1.14, dmgMod: 1.24, hpMod: 1.15, powerLabel: 'JWAALA', powerType: 'beast_jwaala', scale: 2.38, bodyType: 'human', colors: { armor: '#52220e', accent: '#ff7b24', visor: '#ffe46b', skin: '#d6976c' } },
    ira: { id: 'ira', file: 'ira.png', name: 'Ira', nameHi: 'इरा', role: 'Sky Seer', season: 'yug', playable: true, strictEdge: false, speedMod: 1.16, dmgMod: 1.18, hpMod: 1.05, powerLabel: 'PAKSHI', powerType: 'beast_pakshi', scale: 2.30, bodyType: 'ninja', colors: { armor: '#18422b', accent: '#2ee59d', visor: '#a6f4ff', skin: '#e6b48e' } },
    baka: { id: 'baka', file: 'baka.png', name: 'Baka', nameHi: 'बका', role: 'Stone Guardian', season: 'yug', playable: true, strictEdge: false, speedMod: 1.04, dmgMod: 1.30, hpMod: 1.35, powerLabel: 'BHAALU', powerType: 'beast_bhaalu', scale: 2.48, bodyType: 'heavy', colors: { armor: '#4a3622', accent: '#f5c451', visor: '#ff8833', skin: '#c9885e' } },

    orca: { id: 'orca', file: 'orca.png', name: 'Orca', nameHi: 'ऑर्का', role: 'Spear Warrior', season: 'adim', playable: true, strictEdge: false, speedMod: 1.12, dmgMod: 1.26, hpMod: 1.2, powerLabel: 'SPEAR', powerType: 'shockwave', scale: 2.40, bodyType: 'heavy', colors: { armor: '#1a2f47', accent: '#38e8ff', visor: '#f5c451', skin: '#d0946c' } },
    nola: { id: 'nola', file: 'nola.png', name: 'Nola', nameHi: 'नोला', role: 'Crystal Mystic', season: 'adim', playable: true, strictEdge: false, speedMod: 1.1, dmgMod: 1.2, hpMod: 1.1, powerLabel: 'HEAL+', powerType: 'heal', scale: 2.32, bodyType: 'human', colors: { armor: '#2e164d', accent: '#b56dff', visor: '#00ffd5', skin: '#e6b692' } },
    kira: { id: 'kira', file: 'kira.png', name: 'Kira', nameHi: 'किरा', role: 'Shadow Archer', season: 'adim', playable: true, strictEdge: false, speedMod: 1.18, dmgMod: 1.24, hpMod: 1.05, powerLabel: 'VOLLEY', powerType: 'rapidfire', scale: 2.30, bodyType: 'ninja', colors: { armor: '#26141a', accent: '#ff4b6e', visor: '#ffe36b', skin: '#dea882' } },
    baba: { id: 'baba', file: 'baba.png', name: 'Elder Baba', nameHi: 'महागुरु बाबा', role: 'Chakravyuh Sage', season: 'adim', playable: true, strictEdge: false, speedMod: 1.06, dmgMod: 1.25, hpMod: 1.2, powerLabel: 'TURTLE', powerType: 'beast_turtle', scale: 2.35, bodyType: 'commander', colors: { armor: '#593310', accent: '#f5c451', visor: '#ffffff', skin: '#d49a70' } },

    jwaala: { id: 'jwaala', file: 'jwaala.png', name: 'Jwaala', nameHi: 'ज्वाला', role: 'Flame Sabertooth', season: 'yug', playable: false, strictEdge: false, scale: 2.25 },
    pakshi: { id: 'pakshi', file: 'pakshi.png', name: 'Pakshi', nameHi: 'पक्षी', role: 'Leaf Pterodactyl', season: 'yug', playable: false, strictEdge: false, scale: 2.35 },
    bhaalu: { id: 'bhaalu', file: 'bhaalu.png', name: 'Shail-Bhaalu', nameHi: 'शैल-भालू', role: 'Stone Bear', season: 'yug', playable: false, strictEdge: false, scale: 2.65 },
    vrishabh: { id: 'vrishabh', file: 'vrishabh.png', name: 'Vrishabh', nameHi: 'वृषभ', role: 'Horned Chieftain', season: 'adim', playable: false, strictEdge: false, scale: 2.85 },
    kaalbhairav: { id: 'kaalbhairav', file: 'kaalbhairav.png', name: 'Kaalbhairav', nameHi: 'कालभैरव', role: 'Skull Overlord', season: 'adim', playable: false, strictEdge: false, scale: 3.0 },
    merc: { id: 'merc', file: 'merc.png', name: 'Merc (White Jinn)', nameHi: 'मर्क (व्हाइट जिन्न)', role: '3D Gift Master', season: 'adim', playable: false, strictEdge: true, scale: 3.2 },
    turtle: { id: 'turtle', file: 'turtle.png', name: 'Robot-Turtle', nameHi: 'रोबोट-टर्टल', role: 'Combat Companion', season: 'adim', playable: false, strictEdge: false, scale: 1.55 }
  };

  /* ==================== 4 SEASONS ==================== */
  C.SEASONS = [
    { id: 'cdb', tag: 'SEASON 1 • MODERN', nameEn: 'CDB Bureau', nameHi: 'सीडीबी ब्यूरो', descEn: '75 Free Heroes • 100 Urban Worlds (Railway Phatak, Airports, City, Docks).', descHi: '75 फ़्री हीरो • 100 शहरी दुनिया (रेलवे फाटक, एयरपोर्ट, शहर, बंदरगाह)।', heroes: ['acp', 'daya', 'abhijeet', 'shreya', 'freddy', 'salunkhe', 'tarika'], bossPng: 'vikram', defaultLoc: 's1_railway_phatak_001', accent: '#38e8ff' },
    { id: 'ballcity', tag: 'SEASON 2 • SCI-FI & SPACE', nameEn: 'Ball City & Cosmos', nameHi: 'बॉल सिटी और अंतरिक्ष', descEn: '75 Free Heroes • 100 Cyber, Space, Planet & Alien Worlds.', descHi: '75 फ़्री हीरो • 100 साइबर, स्पेस, ग्रह और एलियन दुनिया।', heroes: ['rathore', 'arjun', 'priya', 'kabir', 'vikram'], bossPng: 'vikram', defaultLoc: 's2_neon_metropolis_001', accent: '#ff3b5c' },
    { id: 'yug', tag: 'SEASON 3 • VILLAGE & STONE AGE', nameEn: 'Yug: Primal Roar', nameHi: 'युग: गाँव व पाषाण काल', descEn: '75 Free Heroes • 100 Village, River-Boat, Jungle, Stone Age & Dino Worlds.', descHi: '75 फ़्री हीरो • 100 गाँव, नदी-नाव, जंगल, पाषाण काल और डायनासोर दुनिया।', heroes: ['yug', 'ira', 'baka'], bossPng: 'bhaalu', defaultLoc: 's3_indian_village_001', accent: '#ff962e' },
    { id: 'adim', tag: 'SEASON 4 • ANCIENT & MAZE', nameEn: 'Adim Yoddha', nameHi: 'आदिम योद्धा (आदि काल)', descEn: '75 Free Heroes • 100 Royal Palaces, Forts & Chakravyuh Labyrinths.', descHi: '75 फ़्री हीरो • 100 शाही महल, क़िले, हवेलियाँ और चक्रव्यूह भूल-भुलैया।', heroes: ['orca', 'nola', 'kira', 'baba'], bossPng: 'kaalbhairav', defaultLoc: 's4_chakravyuh_maze_001', accent: '#f5c451' }
  ];

  C.VILLAINS = [
    { id: 'daku', era: 'all', name: 'Daku Raider', nameHi: 'डाकू हमलावर', hp: 90, speed: 4.3, dmg: 14, range: 2.4, ranged: false, flying: false, color: 0x8a1c1c, accent: 0xf5c451, score: 20 }
  ];
  C.BOSSES = [
    { id: 'daku_sardar', season: 'cdb', name: 'KAAL DAKU SARDAR', type: 'daku', hp: 560, speed: 4.4, dmg: 25, ranged: true, color: 0x7f1d1d, accent: 0xf5c451 }
  ];

  C.LOOT_DROPS = [
    { id: 'triple_shot', label: '🔫 MULTI-SHOT+', labelHi: '🔫 मल्टी-बुलेट+', color: 0x38e8ff, apply: (s) => { s.multiShot = Math.min(5, s.multiShot + 1); } },
    { id: 'mega_bomb', label: '💣 COLOR BLAST+', labelHi: '💣 बड़ा कलर ब्लास्ट+', color: 0xff3b5c, apply: (s) => { s.bombRadius += 1.8; s.bombDmg += 30; } },
    { id: 'fire_astra', label: '🔥 WEAPON DMG +20%', labelHi: '🔥 हथियार ताकत +20%', color: 0xff9b3d, apply: (s) => { s.dmgMult += 0.2; } },
    { id: 'robot_chip', label: '🐢 ROBOT CORE UP!', labelHi: '🐢 रोबोट पावर अपग्रेड!', color: 0x2ee59d, apply: (s) => { s.robotPower += 1; } },
    { id: 'shield_orb', label: '🛡 ENERGY SHIELD', labelHi: '🛡 ऊर्जा कवच मिला!', color: 0xb56dff, apply: (s) => { s.shieldHp = Math.min(180, s.shieldHp + 50); } },
    { id: 'medkit', label: '❤ FULL HEAL + ST', labelHi: '❤ हेल्थ + स्टैमिना फुल!', color: 0x38ff8c, apply: (s) => { s.hp = Math.min(s.maxHp, s.hp + 65); s.stamina = s.maxStamina; } },
    { id: 'fury_orb', label: '⚡ HUNTER FURY +45%', labelHi: '⚡ हंटर स्पीड चार्ज +45%!', color: 0xf5c451, apply: (s) => { s.fury = Math.min(100, s.fury + 45); } },
    { id: 'giant_orb', label: '🦍 GIANT CHARGE +50%', labelHi: '🦍 जाइंट पावर +50%!', color: 0x22c55e, apply: (s) => { s.giantCharge = Math.min(100, (s.giantCharge || 0) + 50); } }
  ];

  C.LOCATIONS = [
    { id: 's1_railway_phatak_001', season: 'cdb', seasonIndex: 1, name: 'Howrah Junction — Railway Phatak', nameHi: 'हावड़ा जंक्शन — रेलवे फाटक', era: 'cdb', template: 'railway_phatak', ground: 'asphalt', skyTop: 0x2a78d4, skyBot: 0x9bd0f5, fog: 0xaad4f0, fogDens: 0.0055, amb: 0xdbeafe, sun: 0xfff7d6, features: ['railway_tracks', 'train_coach', 'railway_phatak', 'buildings', 'lamps', 'labyrinth_cover'], labyrinthRings: 1, particle: 'dust', musicMood: 'urban_suspense' }
  ];

  C.MERC_CARDS = [
    { id: 'tri_gun', titleEn: '🔫 Multi-Barrel Overdrive', titleHi: '🔫 मल्टी-बैरल ओवरड्राइव', descEn: '+1 extra bullet/arrow per shot & +20% weapon damage.', descHi: 'हर शॉट/तीर में +1 एक्स्ट्रा वार और +20% डैमेज।', apply: (s) => { s.multiShot = Math.min(5, s.multiShot + 1); s.dmgMult += 0.2; } },
    { id: 'mega_bomb', titleEn: '💣 Rainbow Supernova Bomb', titleHi: '💣 रेनबो सुपरनोवा बम', descEn: '+50 Bomb damage & massive colorful shockwave.', descHi: '+50 बम डैमेज और विशाल कलरफुल ब्लास्ट दायरा।', apply: (s) => { s.bombDmg += 50; s.bombRadius += 2.4; } },
    { id: 'giant_surge', titleEn: '🦍 Instant Giant Beast Surge', titleHi: '🦍 तुरंत जाइंट बीस्ट पावर', descEn: '100% Giant/Beast Charge + +40 Max HP permanently.', descHi: '100% जाइंट/बीस्ट रूप चार्ज + +40 मैक्स हेल्थ।', apply: (s) => { s.giantCharge = 100; s.maxHp += 40; s.hp = s.maxHp; } },
    { id: 'hunter_sweep', titleEn: '⚡ Hunter 1-Tap Clear Ready', titleHi: '⚡ हंटर 1-टैप फ़ुल क्लियर', descEn: 'Instant 100% Hunter Fury & +25% Speed-Combat Dash.', descHi: 'तुरंत 100% हंटर फ़ुल-क्लियर और +25% कॉम्बैट स्पीड।', apply: (s) => { s.fury = 100; s.speedBonus += 0.25; } },
    { id: 'robot_laser', titleEn: '🐢 Robot Auto-Laser+', titleHi: '🐢 रोबोट ऑटो-लेज़र+', descEn: 'Upgrades Robot-Turtle (+2 Lv) for rapid cover fire!', descHi: 'रोबोट-टर्टल को +2 लेवल अपग्रेड करे!', apply: (s) => { s.robotPower += 2; } },
    { id: 'robot_shield', titleEn: '🛡 Aegis Barrier + Full Heal', titleHi: '🛡 महाकवच + 100% हेल्थ', descEn: 'Grants +100 Energy Shield & restores 100% Hero HP.', descHi: '+100 एनर्जी शील्ड और 100% हीरो हेल्थ।', apply: (s) => { s.shieldHp += 100; s.hp = s.maxHp; } },
    { id: 'astra_fury', titleEn: '🔱 Divine Astra & Bow +35%', titleHi: '🔱 दिव्य अस्त्र व धनुष +35%', descEn: '+35% damage on all Guns, Bows, Blades & Astras.', descHi: 'सभी गन्स, तीर-धनुष, चाकू और दिव्य अस्त्र +35% ताकतवर।', apply: (s) => { s.dmgMult += 0.35; } }
  ];

  C.SANCTUARY_UPGRADES = [
    { id: 'weapon', nameEn: 'All Weapons & Bows DMG', nameHi: 'सभी गन, तीर-धनुष व अस्त्र', descEn: '+18% damage on all 266 unlimited weapons.', descHi: 'सभी 266 अनलिमिटेड हथियारों का डैमेज +18%।', baseCost: 45, maxLvl: 8 },
    { id: 'bomb', nameEn: 'Colorful Bomb Blast', nameHi: 'कलरफुल बम ब्लास्ट', descEn: '+28 Bomb damage & wider mini-kill radius.', descHi: '+28 बम डैमेज और बड़ा ब्लास्ट दायरा।', baseCost: 50, maxLvl: 6 },
    { id: 'giant', nameEn: 'Giant & Beast Core', nameHi: 'जाइंट व बीस्ट पावर', descEn: 'Longer Giant/Gorilla/Dino duration & +25% smash.', descHi: 'ज़्यादा देर जाइंट/गोरिल्ला/डायनासोर रूप और +25% स्मैश।', baseCost: 55, maxLvl: 6 },
    { id: 'robot', nameEn: 'Robot-Turtle Core', nameHi: 'रोबोट-टर्टल कोर', descEn: 'Starts Robot Companion at higher laser level.', descHi: 'रोबोट साथी ज़्यादा तेज़ और ताकतवर शुरू होगा।', baseCost: 55, maxLvl: 6 },
    { id: 'armor', nameEn: 'Warrior Vitality', nameHi: 'योद्धा हेल्थ कवच', descEn: '+30 Max HP per level.', descHi: 'हर लेवल पर +30 मैक्स हेल्थ।', baseCost: 45, maxLvl: 8 },
    { id: 'ride', nameEn: 'Vehicle & Flight Engine', nameHi: 'गाड़ी व एयरोप्लेन इंजन', descEn: 'Faster Tanks, Cars, Bikes, Helicopters & Planes.', descHi: 'टैंक, कार, बाइक, हेलीकॉप्टर और प्लेन की तेज़ स्पीड।', baseCost: 40, maxLvl: 6 }
  ];

  /* ==================== PRNG & HELPERS ==================== */
  C.hashString = function (str) {
    let h = 2166136261 >>> 0;
    const s = String(str || 'varnovya');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };

  C.createRNG = function (seedInput) {
    let a = typeof seedInput === 'number' ? (seedInput >>> 0) : C.hashString(seedInput);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  C.getDailySeed = function () {
    const d = new Date();
    return 'DAILY-' + d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
  };

  C.getLocationsForSeason = function (seasonId) {
    const list = (C.LOCATIONS || []).filter((l) => !seasonId || l.season === seasonId);
    return list.length ? list : (C.LOCATIONS || []);
  };

  /* ==================== STORAGE ==================== */
  const STORE_KEY = 'varnovya_chakravyuh_v4_save';
  const LEGACY_KEY = 'varnovya_chakravyuh_v3_save';
  const defaultSave = {
    lang: 'en', sound: true, musicVol: 0.72, sfxVol: 0.85,
    graphics: 'medium', controlPreset: 'classic', lightingMode: 'day',
    hudScale: 1.0, hudOpacity: 0.90, cameraMode: 'tps',
    bestGate: 0, shards: 150, kills: 0, headshots: 0, giantKills: 0, vehicleKills: 0, bombKills: 0, bestCombo: 0,
    unlockedAchievements: [],
    upgrades: { weapon: 0, bomb: 0, giant: 0, robot: 0, armor: 0, ride: 0 },
    lastSeason: 'cdb', lastHero: 'acp', lastLoc: 's1_railway_phatak_001',
    lastGun: 'gun_01', lastBlade: 'blade_01', lastAstra: 'astra_01', lastBomb: 'bomb_01',
    lastVehicle: 'car_thar', lastMorph: 'giant_hulk', recRatio: '16:9'
  };

  C.Storage = {
    data: null,
    load() {
      try {
        const raw = localStorage.getItem(STORE_KEY) || localStorage.getItem(LEGACY_KEY);
        this.data = raw ? Object.assign({}, defaultSave, JSON.parse(raw)) : Object.assign({}, defaultSave);
        this.data.upgrades = Object.assign({}, defaultSave.upgrades, this.data.upgrades || {});
        if (!Array.isArray(this.data.unlockedAchievements)) this.data.unlockedAchievements = [];
      } catch (e) {
        this.data = Object.assign({}, defaultSave);
      }
      return this.data;
    },
    save() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (e) {}
    }
  };
  C.Storage.load();
})(window.CHAKRA);
