window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== BILINGUAL DICTIONARY (EN / HI) ==================== */
  C.I18N = {
    en: {
      title: 'VARNOVYA: CHAKRAVYUH',
      subtitle: 'Endless 3D Chakravyuh • 4 Seasons • 15 Real Worlds • White Jinn Merc • Zero Server 60 FPS',
      playBtn: '▶ ENTER CHAKRAVYUH',
      dailyBtn: '🌍 Daily Seed',
      bestGate: 'Best Gate',
      shards: 'Shards',
      scars: 'Scars',
      engine: 'Engine',
      sanctuaryBtn: '⛩ Sanctuary',
      viralBtn: '🔗 Trap & QR',
      rotateBtn: '🔄 Rotate View',
      selectSeason: '1. Choose Season & World',
      selectHero: '2. Choose Survivor / Hero',
      startWorld: '3. Starting Location',
      sprint: 'SPRINT',
      playDead: 'DEAD',
      pulse: 'PULSE',
      sanctuaryTitle: '⛩ Sanctuary — Permanent Upgrades',
      findRelics: 'Relics',
      gateOpen: 'GATE OPEN! Reach White Jinn Merc!',
      reverseHeist: '⚠ REVERSE HEIST! Escape Before Siren Ends!',
      wallShift: '🧱 Chakravyuh Walls Shifted!',
      statueWarn: '👁 Keep Looking! Stone Stalker Freezes in Sight!',
      playDeadOn: '💀 Playing Dead — Breath Held (Invisible to Stalker)',
      playDeadOff: 'Standing Up!',
      powerReady: '🔥 Companion / Power Unleashed!',
      mercGreet: 'Choose one Boon to enter the next endless Chakravyuh:',
      caughtTitle: 'CAUGHT IN CHAKRAVYUH',
      pausedTitle: 'CHAKRAVYUH PAUSED',
      scarSaved: 'A Permadeath Scar was etched into this maze.'
    },
    hi: {
      title: 'वर्णव्य: चक्रव्यूह',
      subtitle: 'एंडलेस 3D चक्रव्यूह • 4 सीज़न • 15 असली दुनिया • व्हाइट जिन्न मर्क • 60 FPS',
      playBtn: '▶ चक्रव्यूह में प्रवेश करें',
      dailyBtn: '🌍 डेली चैलेंज',
      bestGate: 'बेस्ट गेट',
      shards: 'शार्ड्स',
      scars: 'निशान',
      engine: 'इंजन',
      sanctuaryBtn: '⛩ अभयारण्य',
      viralBtn: '🔗 ट्रैप और QR',
      rotateBtn: '🔄 स्क्रीन घुमाएं',
      selectSeason: '1. सीज़न और दुनिया चुनें',
      selectHero: '2. अपना हीरो चुनें',
      startWorld: '3. शुरुआती लोकेशन',
      sprint: 'दौड़ें',
      playDead: 'मृत बनें',
      pulse: 'पल्स',
      sanctuaryTitle: '⛩ अभयारण्य — स्थायी अपग्रेड्स',
      findRelics: 'अवशेष',
      gateOpen: 'द्वार खुल गया! व्हाइट जिन्न Merc के पास पहुंचें!',
      reverseHeist: '⚠ रिवर्स हाइस्ट! सायरन खत्म होने से पहले भागें!',
      wallShift: '🧱 चक्रव्यूह की दीवारें बदल गईं!',
      statueWarn: '👁 नज़रें टिकाए रखें! देखने पर मूर्ति रुक जाती है!',
      playDeadOn: '💀 मृत होने का नाटक — सांस रुकी (शिकारी से अदृश्य)',
      playDeadOff: 'फिर से चलना शुरू!',
      powerReady: '🔥 साथी / शक्ति सक्रिय हुई!',
      mercGreet: 'अगले एंडलेस चक्रव्यूह में जाने के लिए एक वरदान चुनें:',
      caughtTitle: 'चक्रव्यूह में पकड़े गए',
      pausedTitle: 'गेम रुका हुआ है',
      scarSaved: 'आपका निशान (Scar) इस चक्रव्यूह में दर्ज हो गया है।'
    }
  };

  /* ==================== 26 EXACT CHARACTERS & CREATURES ==================== */
  C.CHARACTERS = {
    // Season 1: CDB Bureau (7)
    acp: { id: 'acp', file: 'acp.png', name: 'ACP Pradyuman', role: 'Lead Strategist', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.0, staminaMod: 1.15, powerLabel: 'DEDUCE', powerType: 'radar', scale: 2.35 },
    daya: { id: 'daya', file: 'daya.png', name: 'Inspector Daya', role: 'Door Breaker', season: 'cdb', playable: true, strictEdge: false, speedMod: 0.98, staminaMod: 1.25, powerLabel: 'SMASH', powerType: 'stun', scale: 2.45 },
    abhijeet: { id: 'abhijeet', file: 'abhijeet.png', name: 'Insp. Abhijeet', role: 'Sharpshooter', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.08, staminaMod: 1.05, powerLabel: 'FLARE', powerType: 'stun', scale: 2.38 },
    shreya: { id: 'shreya', file: 'shreya.png', name: 'Insp. Shreya', role: 'Stealth Scout', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.12, staminaMod: 1.1, powerLabel: 'STEALTH', powerType: 'cloak', scale: 2.28 },
    freddy: { id: 'freddy', file: 'freddy.png', name: 'Insp. Freddy', role: 'Panic Survivor', season: 'cdb', playable: true, strictEdge: false, speedMod: 1.06, staminaMod: 1.2, powerLabel: 'DASH', powerType: 'boost', scale: 2.35 },
    salunkhe: { id: 'salunkhe', file: 'salunkhe.png', name: 'Dr. Salunkhe', role: 'Forensic Chief', season: 'cdb', playable: true, strictEdge: true, speedMod: 0.96, staminaMod: 1.1, powerLabel: 'SCAN', powerType: 'radar', scale: 2.35 },
    tarika: { id: 'tarika', file: 'tarika.png', name: 'Dr. Tarika', role: 'Lab Analyst', season: 'cdb', playable: true, strictEdge: true, speedMod: 1.04, staminaMod: 1.15, powerLabel: 'SERUM', powerType: 'heal', scale: 2.28 },

    // Season 2: Ball City (5)
    rathore: { id: 'rathore', file: 'rathore.png', name: 'Rathore', role: 'Ball City Chief', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.05, staminaMod: 1.15, powerLabel: 'LOCK', powerType: 'stun', scale: 2.38 },
    arjun: { id: 'arjun', file: 'arjun.png', name: 'Arjun', role: 'Cyber Runner', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.14, staminaMod: 1.1, powerLabel: 'TURBO', powerType: 'boost', scale: 2.35 },
    priya: { id: 'priya', file: 'priya.png', name: 'Priya', role: 'Signal Hacker', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.08, staminaMod: 1.12, powerLabel: 'HACK', powerType: 'radar', scale: 2.28 },
    kabir: { id: 'kabir', file: 'kabir.png', name: 'Kabir', role: 'Shadow Agent', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.1, staminaMod: 1.05, powerLabel: 'CLOAK', powerType: 'cloak', scale: 2.35 },
    vikram: { id: 'vikram', file: 'vikram.png', name: 'Vikram', role: 'Crimson Hunter', season: 'ballcity', playable: true, strictEdge: true, speedMod: 1.02, staminaMod: 1.25, powerLabel: 'SHOCK', powerType: 'stun', scale: 2.42 },

    // Season 3: Yug: Primal Roar (6)
    yug: { id: 'yug', file: 'yug.png', name: 'Yug', role: 'Flame Tamer', season: 'yug', playable: true, strictEdge: false, speedMod: 1.1, staminaMod: 1.18, powerLabel: 'JWAALA', powerType: 'beast_jwaala', scale: 2.38 },
    ira: { id: 'ira', file: 'ira.png', name: 'Ira', role: 'Sky Seer', season: 'yug', playable: true, strictEdge: false, speedMod: 1.12, staminaMod: 1.12, powerLabel: 'PAKSHI', powerType: 'beast_pakshi', scale: 2.30 },
    baka: { id: 'baka', file: 'baka.png', name: 'Baka', role: 'Stone Guardian', season: 'yug', playable: true, strictEdge: false, speedMod: 0.98, staminaMod: 1.35, powerLabel: 'BHAALU', powerType: 'beast_bhaalu', scale: 2.48 },
    jwaala: { id: 'jwaala', file: 'jwaala.png', name: 'Jwaala', role: 'Flame Sabertooth', season: 'yug', playable: false, strictEdge: false, speedMod: 1.2, staminaMod: 1.0, powerLabel: 'ROAR', powerType: 'stun', scale: 2.25 },
    pakshi: { id: 'pakshi', file: 'pakshi.png', name: 'Pakshi', role: 'Leaf Pterodactyl', season: 'yug', playable: false, strictEdge: false, speedMod: 1.25, staminaMod: 1.0, powerLabel: 'SCOUT', powerType: 'radar', scale: 2.35 },
    bhaalu: { id: 'bhaalu', file: 'bhaalu.png', name: 'Shail-Bhaalu', role: 'Stone Bear', season: 'yug', playable: false, strictEdge: false, speedMod: 0.95, staminaMod: 1.5, powerLabel: 'QUAKE', powerType: 'stun', scale: 2.65 },

    // Season 4: Adim Yoddha — Jinn's Chakravyuh (8)
    orca: { id: 'orca', file: 'orca.png', name: 'Orca', role: 'Spear Warrior', season: 'adim', playable: true, strictEdge: false, speedMod: 1.12, staminaMod: 1.16, powerLabel: 'SPEAR', powerType: 'stun', scale: 2.40 },
    nola: { id: 'nola', file: 'nola.png', name: 'Nola', role: 'Crystal Mystic', season: 'adim', playable: true, strictEdge: false, speedMod: 1.05, staminaMod: 1.2, powerLabel: 'CRYSTAL', powerType: 'heal', scale: 2.32 },
    kira: { id: 'kira', file: 'kira.png', name: 'Kira', role: 'Shadow Archer', season: 'adim', playable: true, strictEdge: false, speedMod: 1.15, staminaMod: 1.1, powerLabel: 'ARROW', powerType: 'cloak', scale: 2.30 },
    baba: { id: 'baba', file: 'baba.png', name: 'Elder Baba', role: 'Chakravyuh Sage', season: 'adim', playable: true, strictEdge: false, speedMod: 0.98, staminaMod: 1.25, powerLabel: 'TURTLE', powerType: 'beast_turtle', scale: 2.35 },
    vrishabh: { id: 'vrishabh', file: 'vrishabh.png', name: 'Vrishabh', role: 'Horned Chieftain', season: 'adim', playable: false, strictEdge: false, speedMod: 1.05, staminaMod: 1.4, powerLabel: 'MACE', powerType: 'stun', scale: 2.65 },
    kaalbhairav: { id: 'kaalbhairav', file: 'kaalbhairav.png', name: 'Kaalbhairav', role: 'Skull Stalker', season: 'adim', playable: false, strictEdge: false, speedMod: 1.12, staminaMod: 1.5, powerLabel: 'TERROR', powerType: 'stun', scale: 2.75 },
    merc: { id: 'merc', file: 'merc.png', name: 'Merc (White Jinn)', role: 'Gate Keeper', season: 'adim', playable: false, strictEdge: true, speedMod: 1.2, staminaMod: 2.0, powerLabel: 'BOON', powerType: 'radar', scale: 2.85 },
    turtle: { id: 'turtle', file: 'turtle.png', name: 'Robot-Turtle', role: 'Cyber Companion', season: 'adim', playable: false, strictEdge: false, speedMod: 1.15, staminaMod: 2.0, powerLabel: 'SHIELD', powerType: 'beast_turtle', scale: 1.65 }
  };

  /* ==================== 4 SEASONS CONFIGURATION ==================== */
  C.SEASONS = [
    {
      id: 'cdb',
      tag: 'SEASON 1',
      nameEn: 'CDB Bureau',
      nameHi: 'सीडीबी ब्यूरो',
      descEn: 'Noir forensic thriller — ACP, Daya, Abhijeet, Shreya, Freddy, Salunkhe & Tarika.',
      descHi: 'डार्क फोरेंसिक थ्रिलर — एसीपी, दया, अभिजीत, श्रेया, फ्रेडी, सालुंखे और तारिका।',
      heroes: ['acp', 'daya', 'abhijeet', 'shreya', 'freddy', 'salunkhe', 'tarika'],
      stalkers: ['kaalbhairav', 'vikram'],
      statueId: 'vrishabh',
      companionId: 'turtle',
      defaultLoc: 'bureau_hq',
      accent: '#38e8ff'
    },
    {
      id: 'ballcity',
      tag: 'SEASON 2',
      nameEn: 'Ball City',
      nameHi: 'बॉल सिटी',
      descEn: 'Neon cyberpunk maze — Rathore, Arjun, Priya, Kabir & Crimson Hunter Vikram.',
      descHi: 'नियॉन साइबरपंक चक्रव्यूह — राठौर, अर्जुन, प्रिया, कबीर और विक्रम।',
      heroes: ['rathore', 'arjun', 'priya', 'kabir', 'vikram'],
      stalkers: ['vikram', 'kaalbhairav'],
      statueId: 'rathore',
      companionId: 'turtle',
      defaultLoc: 'ball_downtown',
      accent: '#ff3b5c'
    },
    {
      id: 'yug',
      tag: 'SEASON 3',
      nameEn: 'Yug: Primal Roar',
      nameHi: 'युग: आदिम गर्जना',
      descEn: 'Wild primal worlds — Yug, Ira, Baka + Beasts Jwaala, Pakshi & Shail-Bhaalu.',
      descHi: 'जंगल और ज्वालामुखी — युग, इरा, बका + साथी ज्वाला, पक्षी और शैल-भालू।',
      heroes: ['yug', 'ira', 'baka'],
      stalkers: ['bhaalu', 'jwaala'],
      statueId: 'vrishabh',
      companionId: 'jwaala',
      defaultLoc: 'primal_jungle',
      accent: '#ff962e'
    },
    {
      id: 'adim',
      tag: 'SEASON 4',
      nameEn: 'Adim Yoddha',
      nameHi: 'आदिम योद्धा',
      descEn: 'Jinn\'s Chakravyuh — Orca, Nola, Kira, Baba vs Vrishabh & Kaalbhairav + Merc & Turtle.',
      descHi: 'जिन्न का चक्रव्यूह — ऑर्का, नोला, किरा, बाबा बनाम वृषभ, कालभैरव + मर्क और टर्टल।',
      heroes: ['orca', 'nola', 'kira', 'baba'],
      stalkers: ['kaalbhairav', 'vrishabh'],
      statueId: 'vrishabh',
      companionId: 'turtle',
      defaultLoc: 'tribal_fort',
      accent: '#f5c451'
    }
  ];

  /* ==================== 15 REALISTIC 3D LOCATIONS ==================== */
  C.LOCATIONS = [
    { id: 'bureau_hq', name: 'CDB Dark Archives', nameHi: 'सीडीबी डार्क आर्काइव्स', wallStyle: 'concrete', floorStyle: 'tile', skyTop: 0x070d1c, skyBot: 0x162440, fog: 0x0d1629, fogDens: 0.032, amb: 0x5c76a8, sun: 0x9cc5ff, torch: 0xffe4b5, prop: 'lamp', particle: 'rain', liquid: null },
    { id: 'mumbai_docks', name: 'Midnight Foggy Docks', nameHi: 'मिडनाइट फॉगी डॉक्स', wallStyle: 'metal', floorStyle: 'wet_asphalt', skyTop: 0x050b14, skyBot: 0x182b3a, fog: 0x132230, fogDens: 0.042, amb: 0x56778c, sun: 0x86c5e8, torch: 0xffd28a, prop: 'crate', particle: 'rain', liquid: 'water' },
    { id: 'haunted_haveli', name: 'Purani Haveli Courtyard', nameHi: 'पुरानी हवेली', wallStyle: 'sandstone', floorStyle: 'stone', skyTop: 0x0d0814, skyBot: 0x2a1a2e, fog: 0x1a1120, fogDens: 0.038, amb: 0x7c5c82, sun: 0xd1b3ff, torch: 0xff9b42, prop: 'brazier', particle: 'fireflies', liquid: null },
    { id: 'ball_downtown', name: 'Ball City Neon Grid', nameHi: 'बॉल सिटी नियॉन ग्रिड', wallStyle: 'neon', floorStyle: 'wet_asphalt', skyTop: 0x060414, skyBot: 0x1c0b36, fog: 0x100824, fogDens: 0.028, amb: 0x6c55a8, sun: 0x38e8ff, torch: 0x38e8ff, prop: 'neon_pillar', particle: 'rain', liquid: null },
    { id: 'mirror_metro', name: 'Underground Mirror Metro', nameHi: 'अंडरग्राउंड मिरर मेट्रो', wallStyle: 'tile', floorStyle: 'tile', skyTop: 0x04070d, skyBot: 0x0e1826, fog: 0x080f1a, fogDens: 0.036, amb: 0x617a94, sun: 0x8eeeff, torch: 0xd8f8ff, prop: 'lamp', particle: 'dust', liquid: null },
    { id: 'crimson_factory', name: 'Crimson Steel Foundry', nameHi: 'क्रिमसन स्टील फाउंड्री', wallStyle: 'metal', floorStyle: 'metal', skyTop: 0x140507, skyBot: 0x3a1012, fog: 0x220a0c, fogDens: 0.034, amb: 0x8c4742, sun: 0xff6b4a, torch: 0xff5a36, prop: 'brazier', particle: 'embers', liquid: 'lava' },
    { id: 'primal_jungle', name: 'Deep Primal Rainforest', nameHi: 'आदिम घना जंगल', wallStyle: 'moss_rock', floorStyle: 'grass', skyTop: 0x05140c, skyBot: 0x143822, fog: 0x0d2618, fogDens: 0.033, amb: 0x568c64, sun: 0xa6ffbf, torch: 0xffb85c, prop: 'tree', particle: 'fireflies', liquid: null },
    { id: 'ancient_stepwell', name: 'Baoli Stone Stepwell', nameHi: 'प्राचीन बावड़ी', wallStyle: 'temple', floorStyle: 'stone', skyTop: 0x0c1118, skyBot: 0x2b241d, fog: 0x1c1814, fogDens: 0.032, amb: 0x8c7a62, sun: 0xffd79a, torch: 0xffa640, prop: 'pillar', particle: 'dust', liquid: 'water' },
    { id: 'volcano_caldera', name: 'Agni Volcano Caldera', nameHi: 'अग्नि ज्वालामुखी', wallStyle: 'obsidian', floorStyle: 'lava_rock', skyTop: 0x170604, skyBot: 0x4d1609, fog: 0x2b0c06, fogDens: 0.030, amb: 0x994a2e, sun: 0xff7733, torch: 0xffaa44, prop: 'brazier', particle: 'embers', liquid: 'lava' },
    { id: 'frozen_himalaya', name: 'Frozen Himalayan Pass', nameHi: 'हिमालय बर्फीला दर्रा', wallStyle: 'ice', floorStyle: 'snow', skyTop: 0x0a1c30, skyBot: 0x3b698a, fog: 0x284b66, fogDens: 0.035, amb: 0x8cb8d9, sun: 0xd9f2ff, torch: 0xffe4b8, prop: 'pine', particle: 'snow', liquid: null },
    { id: 'thar_ruins', name: 'Thar Sunset Ruins', nameHi: 'थार रेगिस्तान खंडहर', wallStyle: 'sandstone', floorStyle: 'sand', skyTop: 0x1c0f1c, skyBot: 0x6e3b1e, fog: 0x422618, fogDens: 0.028, amb: 0xb07c56, sun: 0xffb366, torch: 0xffc470, prop: 'pillar', particle: 'dust', liquid: null },
    { id: 'sunken_atlantis', name: 'Sunken Temple Depths', nameHi: 'समुद्री पाताल मंदिर', wallStyle: 'coral', floorStyle: 'sand', skyTop: 0x031824, skyBot: 0x0c4a5e, fog: 0x072f3d, fogDens: 0.038, amb: 0x469cb0, sun: 0x66f0ff, torch: 0x70ffea, prop: 'pillar', particle: 'bubbles', liquid: 'water' },
    { id: 'tribal_fort', name: 'Adim Hill Fortress', nameHi: 'आदिम पहाड़ी किला', wallStyle: 'timber', floorStyle: 'dirt', skyTop: 0x120b09, skyBot: 0x332018, fog: 0x1e1410, fogDens: 0.033, amb: 0x8c6c56, sun: 0xffba75, torch: 0xff8c33, prop: 'totem', particle: 'embers', liquid: null },
    { id: 'astral_chakra', name: 'Astral Chakravyuh Nexus', nameHi: 'एस्ट्रल चक्रव्यूह नेक्सस', wallStyle: 'astral', floorStyle: 'astral', skyTop: 0x040314, skyBot: 0x1d1245, fog: 0x0d0824, fogDens: 0.025, amb: 0x7664c4, sun: 0xc299ff, torch: 0x38e8ff, prop: 'neon_pillar', particle: 'stars', liquid: null },
    { id: 'lunar_void', name: 'Lunar Eclipse Citadel', nameHi: 'चंद्र ग्रहण गढ़', wallStyle: 'lunar', floorStyle: 'lunar', skyTop: 0x020308, skyBot: 0x141a2b, fog: 0x0a0d17, fogDens: 0.024, amb: 0x6d7894, sun: 0xd4e2ff, torch: 0xf5c451, prop: 'pillar', particle: 'stars', liquid: null }
  ];

  /* ==================== WHITE JINN MERC GATE REWARD CARDS ==================== */
  C.MERC_CARDS = [
    { id: 'swift', titleEn: '⚡ Wind of Merc', titleHi: '⚡ मर्क की गति', descEn: '+18% movement speed & faster stamina recovery.', descHi: '+18% तेज चाल और स्टैमिना जल्दी भरेगा।', apply: (s) => { s.speedBonus += 0.18; s.staminaRegen += 5; } },
    { id: 'iron', titleEn: '🛡 Immortal Vitality', titleHi: '🛡 अमर कवच', descEn: 'Restore 100% HP & +35 Max HP permanently this run.', descHi: '100% HP वापस और +35 मैक्स हेल्थ।', apply: (s) => { s.maxHp += 35; s.hp = s.maxHp; } },
    { id: 'shadow', titleEn: '👻 Jinn Veil', titleHi: '👻 जिन्न का पर्दा', descEn: 'Stalker detection range -25% & longer Play-Dead.', descHi: 'शिकारी की पकड़ -25% कम और बेहतर स्टेल्थ।', apply: (s) => { s.stealthBonus += 0.25; } },
    { id: 'turtle_drone', titleEn: '🐢 Summon Robot-Turtle', titleHi: '🐢 रोबोट-कछुआ साथी', descEn: 'Secret Cyber Turtle orbits you & stuns nearby stalkers.', descHi: 'सीक्रेट साइबर कछुआ साथ चलेगा और दुश्मन रोकेगा।', apply: (s) => { s.hasTurtle = true; } },
    { id: 'echo_eye', titleEn: '👁 Third Eye Radar', titleHi: '👁 दिव्य रडार दृष्टि', descEn: 'Relics & Gate stay highlighted on radar & pulse cooldown halved.', descHi: 'अवशेष और गेट मैप पर चमकेंगे, पल्स जल्दी रीचार्ज होगा।', apply: (s) => { s.radarBoost = true; s.pulseCdMult *= 0.55; } },
    { id: 'wall_freeze', titleEn: '🧱 Freeze Chakravyuh', titleHi: '🧱 चक्रव्यूह स्थिरीकरण', descEn: 'Slows shifting walls & grants +45 bonus Shards.', descHi: 'दीवारें धीमी बदलेंगी + 45 बोनस शार्ड्स।', apply: (s) => { s.wallSlow = true; s.runShards += 45; } },
    { id: 'beast_fury', titleEn: '🔥 Primal Surge', titleHi: '🔥 आदिम ऊर्जा', descEn: 'Season Beast / Hero Power cooldown -35% & stronger stun.', descHi: 'हीरो/बीस्ट पावर 35% जल्दी चार्ज होगी।', apply: (s) => { s.powerCdMult *= 0.65; } }
  ];

  /* ==================== SANCTUARY PERMANENT UPGRADES ==================== */
  C.SANCTUARY_UPGRADES = [
    { id: 'torch', nameEn: 'Solar Torch', nameHi: 'सूर्य मशाल', descEn: 'Wider 3D visibility in dark worlds.', descHi: 'अंधेरे में ज्यादा दूर तक रोशनी।', baseCost: 40, maxLvl: 5 },
    { id: 'stamina', nameEn: 'Chakra Lungs', nameHi: 'चक्र स्टैमिना', descEn: '+15% Sprint duration per level.', descHi: 'हर लेवल पर +15% ज्यादा दौड़ने की ताकत।', baseCost: 50, maxLvl: 5 },
    { id: 'stealth', nameEn: 'Silent Steps', nameHi: 'शांत कदम', descEn: 'Reduce footstep noise to stalkers.', descHi: 'शिकारी को कदमों की आहट कम सुनाई देगी।', baseCost: 60, maxLvl: 4 },
    { id: 'shards', nameEn: 'Relic Greed', nameHi: 'शार्ड चुंबक', descEn: '+25% extra Shards per Relic & Gate.', descHi: 'हर अवशेष और गेट पर +25% ज्यादा शार्ड्स।', baseCost: 55, maxLvl: 4 },
    { id: 'armor', nameEn: 'Aegis Ward', nameHi: 'रक्षा कवच', descEn: '+20 starting Max HP per level.', descHi: 'हर लेवल पर +20 शुरुआती हेल्थ।', baseCost: 70, maxLvl: 4 }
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

  /* ==================== ZERO-SERVER PERSISTENT STORAGE ==================== */
  const STORE_KEY = 'varnovya_chakravyuh_save_v1';
  const defaultSave = {
    lang: 'en',
    sound: true,
    bestGate: 0,
    shards: 50,
    scars: [],
    upgrades: { torch: 0, stamina: 0, stealth: 0, shards: 0, armor: 0 },
    lastSeason: 'cdb',
    lastHero: 'acp',
    lastLoc: 'bureau_hq',
    recRatio: '16:9',
    habits: { leftTurns: 0, rightTurns: 0, sprints: 0, playDeads: 0 }
  };

  C.Storage = {
    data: null,
    load() {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        this.data = raw ? Object.assign({}, defaultSave, JSON.parse(raw)) : Object.assign({}, defaultSave);
        this.data.upgrades = Object.assign({}, defaultSave.upgrades, this.data.upgrades || {});
        this.data.habits = Object.assign({}, defaultSave.habits, this.data.habits || {});
        if (!Array.isArray(this.data.scars)) this.data.scars = [];
      } catch (e) {
        this.data = Object.assign({}, defaultSave);
      }
      return this.data;
    },
    save() {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
      } catch (e) {}
    },
    addScar(scarObj) {
      this.data.scars.unshift(scarObj);
      if (this.data.scars.length > 18) this.data.scars.length = 18;
      this.save();
    }
  };

  C.Storage.load();
})(window.CHAKRA);
