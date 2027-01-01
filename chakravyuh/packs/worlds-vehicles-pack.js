window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 1. 36 GROUND & FLYING 3D VEHICLES (TANK, CARS, BIKES, HELICOPTER, FLYING) ==================== */
  C.VEHICLES = [
    // 10 TANKS (Heavy Armor + Cannon + Full Cover)
    { id: 'tank_arjun', cat: 'tank', icon: '🚜', name: 'Arjun MBT Tank', nameHi: 'अर्जुन युद्ध टैंक', speedMult: 1.50, armor: 180, cannonDmg: 140, flying: false, canCover: true, color: 0x4b5563, accent: 0xf59e0b },
    { id: 'tank_bhishma', cat: 'tank', icon: '🚜', name: 'T-90 Bhishma Tank', nameHi: 'भीष्म टी-90 टैंक', speedMult: 1.55, armor: 200, cannonDmg: 155, flying: false, canCover: true, color: 0x365314, accent: 0x84cc16 },
    { id: 'tank_stealth', cat: 'tank', icon: '🚜', name: 'Shadow Stealth Tank', nameHi: 'शैडो स्टेल्थ टैंक', speedMult: 1.65, armor: 170, cannonDmg: 145, flying: false, canCover: true, color: 0x111827, accent: 0x38e8ff },
    { id: 'tank_plasma', cat: 'tank', icon: '🚜', name: 'Cyber Plasma Tank', nameHi: 'साइबर प्लाज़्मा टैंक', speedMult: 1.68, armor: 190, cannonDmg: 170, flying: false, canCover: true, color: 0x1e1b4b, accent: 0xff2be6 },
    { id: 'tank_flame', cat: 'tank', icon: '🚜', name: 'Agni Flame Tank', nameHi: 'अग्नि फ़्लेम टैंक', speedMult: 1.52, armor: 185, cannonDmg: 160, flying: false, canCover: true, color: 0x7c2d12, accent: 0xf97316 },
    { id: 'tank_frost', cat: 'tank', icon: '🚜', name: 'Himalaya Frost Tank', nameHi: 'हिमालय फ़्रॉस्ट टैंक', speedMult: 1.54, armor: 180, cannonDmg: 150, flying: false, canCover: true, color: 0x0c4a6e, accent: 0x7dd3fc },
    { id: 'tank_siege', cat: 'tank', icon: '🚜', name: 'Chakravyuh Siege Tank', nameHi: 'चक्रव्यूह सीज टैंक', speedMult: 1.44, armor: 240, cannonDmg: 185, flying: false, canCover: true, color: 0x451a03, accent: 0xfbbf24 },
    { id: 'tank_scout', cat: 'tank', icon: '🚜', name: 'Rapid Scout Tank', nameHi: 'रैपिड स्काउट टैंक', speedMult: 1.78, armor: 140, cannonDmg: 120, flying: false, canCover: true, color: 0x1e3a8a, accent: 0x60a5fa },
    { id: 'tank_gold', cat: 'tank', icon: '🚜', name: 'Swarna Royal Tank', nameHi: 'स्वर्ण शाही टैंक', speedMult: 1.58, armor: 210, cannonDmg: 165, flying: false, canCover: true, color: 0x854d0e, accent: 0xfef08a },
    { id: 'tank_alien', cat: 'tank', icon: '🚜', name: 'Xeno Hover Tank', nameHi: 'एलियन होवर टैंक', speedMult: 1.72, armor: 195, cannonDmg: 175, flying: false, canCover: true, color: 0x14532d, accent: 0x4ade80 },

    // 10 ICONIC CARS (Drive + Hide Behind for Cover Attack!)
    { id: 'car_thar', cat: 'car', icon: '🚙', name: 'Mahindra Thar 4x4', nameHi: 'महिंद्रा थार 4x4', speedMult: 1.88, armor: 110, cannonDmg: 0, flying: false, canCover: true, color: 0x111827, accent: 0xef4444 },
    { id: 'car_rolls', cat: 'car', icon: '🚘', name: 'Rolls-Royce Phantom', nameHi: 'रोल्स-रॉयस फ़ैंटम', speedMult: 1.92, armor: 125, cannonDmg: 0, flying: false, canCover: true, color: 0xf8fafc, accent: 0xf5c451 },
    { id: 'car_jaguar', cat: 'car', icon: '🏎️', name: 'Jaguar F-Type Beast', nameHi: 'जगुआर एफ़-टाइप', speedMult: 2.10, armor: 95, cannonDmg: 0, flying: false, canCover: true, color: 0x065f46, accent: 0x34d399 },
    { id: 'car_tesla_cyber', cat: 'car', icon: '🛻', name: 'Tesla Cybertruck', nameHi: 'टेस्ला साइबरट्रक', speedMult: 1.96, armor: 145, cannonDmg: 0, flying: false, canCover: true, color: 0x94a3b8, accent: 0x38e8ff },
    { id: 'car_tesla_road', cat: 'car', icon: '🏎️', name: 'Tesla Roadster Turbo', nameHi: 'टेस्ला रोडस्टर', speedMult: 2.18, armor: 90, cannonDmg: 0, flying: false, canCover: true, color: 0xdc2626, accent: 0xffffff },
    { id: 'car_cdb_suv', cat: 'car', icon: '🚓', name: 'CDB Armored SUV', nameHi: 'सीडीबी बख्तरबंद SUV', speedMult: 1.85, armor: 135, cannonDmg: 0, flying: false, canCover: true, color: 0x1e3a8a, accent: 0x38bdf8 },
    { id: 'car_scorpio', cat: 'car', icon: '🚙', name: 'Black Mafia Scorpio', nameHi: 'ब्लैक स्कॉर्पियो', speedMult: 1.90, armor: 115, cannonDmg: 0, flying: false, canCover: true, color: 0x090d16, accent: 0xf59e0b },
    { id: 'car_desert_jeep', cat: 'car', icon: '🚙', name: 'Army Combat Gypsy', nameHi: 'आर्मी कॉम्बैट जिप्सी', speedMult: 1.86, armor: 110, cannonDmg: 0, flying: false, canCover: true, color: 0x3f6212, accent: 0xfacc15 },
    { id: 'car_neon_gt', cat: 'car', icon: '🏎️', name: 'Ball City Neon GT', nameHi: 'बॉल सिटी नियॉन GT', speedMult: 2.15, armor: 95, cannonDmg: 0, flying: false, canCover: true, color: 0x3b0764, accent: 0xff2be6 },
    { id: 'car_chariot', cat: 'car', icon: '🛞', name: 'Vajra Armored Chariot', nameHi: 'वज्र युद्ध रथ', speedMult: 1.82, armor: 140, cannonDmg: 0, flying: false, canCover: true, color: 0x78350f, accent: 0xfbbf24 },

    // 8 BIKES, SCOOTERS & CYCLES
    { id: 'bike_super', cat: 'bike', icon: '🏍️', name: 'Hayabusa Superbike', nameHi: 'हायाबूसा सुपरबाइक', speedMult: 2.25, armor: 65, cannonDmg: 0, flying: false, canCover: false, color: 0xef4444, accent: 0xf8fafc },
    { id: 'bike_bullet', cat: 'bike', icon: '🏍️', name: 'Royal Bullet 350', nameHi: 'रॉयल बुलेट 350', speedMult: 1.95, armor: 75, cannonDmg: 0, flying: false, canCover: false, color: 0x111827, accent: 0xf5c451 },
    { id: 'bike_dirt', cat: 'bike', icon: '🏍️', name: 'Jungle Dirt Bike', nameHi: 'जंगल डर्ट बाइक', speedMult: 2.05, armor: 65, cannonDmg: 0, flying: false, canCover: false, color: 0xf97316, accent: 0x22c55e },
    { id: 'bike_tron', cat: 'bike', icon: '🏍️', name: 'Neon Light-Cycle', nameHi: 'नियॉन लाइट-साइकिल', speedMult: 2.22, armor: 70, cannonDmg: 0, flying: false, canCover: false, color: 0x0f172a, accent: 0x38e8ff },
    { id: 'scooter_city', cat: 'scooter', icon: '🛵', name: 'Turbo City Scooter', nameHi: 'टर्बो सिटी स्कूटर', speedMult: 1.75, armor: 55, cannonDmg: 0, flying: false, canCover: false, color: 0x0284c7, accent: 0xf8fafc },
    { id: 'scooter_ev', cat: 'scooter', icon: '🛵', name: 'Hyper Electric Scooter', nameHi: 'इलेक्ट्रिक स्कूटर', speedMult: 1.82, armor: 55, cannonDmg: 0, flying: false, canCover: false, color: 0x10b981, accent: 0xfef08a },
    { id: 'cycle_mtb', cat: 'cycle', icon: '🚲', name: 'Mountain Ranger Cycle', nameHi: 'माउंटेन साइकिल', speedMult: 1.55, armor: 40, cannonDmg: 0, flying: false, canCover: false, color: 0xeab308, accent: 0x111827 },
    { id: 'cycle_bmx', cat: 'cycle', icon: '🚲', name: 'Stunt BMX Cycle', nameHi: 'स्टंट BMX साइकिल', speedMult: 1.60, armor: 40, cannonDmg: 0, flying: false, canCover: false, color: 0xec4899, accent: 0x38e8ff },

    // 8 FLYING VEHICLES (HELICOPTERS, FLYING CARS, FLYING BIKES — FLY & ATTACK FROM SKY!)
    { id: 'fly_apache', cat: 'helicopter', icon: '🚁', name: 'Apache Attack Helicopter', nameHi: 'अपाचे अटैक हेलीकॉप्टर', speedMult: 2.10, armor: 160, cannonDmg: 115, flying: true, canCover: false, color: 0x1f2937, accent: 0xef4444 },
    { id: 'fly_blackhawk', cat: 'helicopter', icon: '🚁', name: 'Blackhawk Stealth Heli', nameHi: 'ब्लैकहॉक हेलीकॉप्टर', speedMult: 2.05, armor: 170, cannonDmg: 105, flying: true, canCover: false, color: 0x0f172a, accent: 0x38e8ff },
    { id: 'fly_rescue', cat: 'helicopter', icon: '🚁', name: 'Garuda Assault Chopper', nameHi: 'गरुड़ असॉल्ट चॉपर', speedMult: 2.15, armor: 150, cannonDmg: 110, flying: true, canCover: false, color: 0x166534, accent: 0xfacc15 },
    { id: 'fly_car_cyber', cat: 'flying_car', icon: '🛸', name: 'Sky-Tesla Flying Car', nameHi: 'स्काई-टेस्ला फ़्लाइंग कार', speedMult: 2.25, armor: 135, cannonDmg: 95, flying: true, canCover: true, color: 0x1e293b, accent: 0x38e8ff },
    { id: 'fly_car_rolls', cat: 'flying_car', icon: '🛸', name: 'Royal Aero-Rolls', nameHi: 'रॉयल एयरो-रोल्स फ़्लाइंग कार', speedMult: 2.20, armor: 145, cannonDmg: 90, flying: true, canCover: true, color: 0x451a03, accent: 0xf5c451 },
    { id: 'fly_bike_jet', cat: 'flying_bike', icon: '🚀', name: 'Hover Jet Flying Bike', nameHi: 'होवर जेट फ़्लाइंग बाइक', speedMult: 2.35, armor: 95, cannonDmg: 85, flying: true, canCover: false, color: 0x581c87, accent: 0xff2be6 },
    { id: 'fly_bike_pushpak', cat: 'aeroplane', icon: '🛫', name: 'Air India Jumbo Plane', nameHi: 'पुष्पक फ़्लाइंग बाइक', speedMult: 2.30, armor: 110, cannonDmg: 95, flying: true, canCover: false, color: 0x92400e, accent: 0xfef08a },
    { id: 'fly_jet', cat: 'aeroplane', icon: '✈️', name: 'Tejas Fighter Jet', nameHi: 'तेजस फ़ाइटर जेट', speedMult: 2.45, armor: 165, cannonDmg: 135, flying: true, canCover: false, color: 0x334155, accent: 0x38bdf8 }
  ];

  /* ==================== 2. EXPANDED VILLAINS (18 DISTINCT ENEMY TYPES) & 16 BOSSES ==================== */
  C.VILLAINS = [
    // Modern / Urban Villains (S1)
    { id: 'daku', era: 'cdb', name: 'Daku Raider', nameHi: 'डाकू हमलावर', hp: 90, speed: 4.3, dmg: 14, range: 2.5, ranged: false, flying: false, color: 0x8a1c1c, accent: 0xf5c451, score: 20 },
    { id: 'cartel_gunner', era: 'cdb', name: 'Mafia Rifleman', nameHi: 'माफ़िया शूटर', hp: 95, speed: 3.9, dmg: 15, range: 20, ranged: true, flying: false, color: 0x1e293b, accent: 0xef4444, score: 24 },
    { id: 'sniper_thug', era: 'cdb', name: 'Rooftop Sniper', nameHi: 'स्नाइपर विलेन', hp: 85, speed: 3.6, dmg: 22, range: 28, ranged: true, flying: false, color: 0x334155, accent: 0xf97316, score: 28 },
    { id: 'drone', era: 'cdb', name: 'Killer Drone', nameHi: 'किलर ड्रोन', hp: 80, speed: 5.0, dmg: 13, range: 22, ranged: true, flying: true, color: 0x111827, accent: 0xff2b55, score: 26 },
    // Sci-Fi / Space Villains (S2)
    { id: 'alien', era: 'ballcity', name: 'Xeno Alien', nameHi: 'ज़ेनो एलियन', hp: 115, speed: 4.1, dmg: 16, range: 19, ranged: true, flying: false, color: 0x15803d, accent: 0xd946ef, score: 28 },
    { id: 'robot', era: 'ballcity', name: 'Mecha Terminator', nameHi: 'रोबोटिक विलेन', hp: 165, speed: 3.4, dmg: 22, range: 16, ranged: true, flying: false, color: 0x475569, accent: 0xff2b55, score: 36 },
    { id: 'cyber_assassin', era: 'ballcity', name: 'Cyber Assassin', nameHi: 'साइबर किलर', hp: 105, speed: 5.2, dmg: 19, range: 2.8, ranged: false, flying: false, color: 0x312e81, accent: 0x22d3ee, score: 32 },
    { id: 'ufo_scout', era: 'ballcity', name: 'Alien Sky Drone', nameHi: 'एलियन उड़न ड्रोन', hp: 95, speed: 5.3, dmg: 15, range: 24, ranged: true, flying: true, color: 0x064e3b, accent: 0xa855f7, score: 30 },
    // Village / Jungle / Stone Age Villains (S3)
    { id: 'shadow_beast', era: 'yug', name: 'Primal Hunter', nameHi: 'आदिम शिकारी', hp: 120, speed: 4.7, dmg: 18, range: 2.6, ranged: false, flying: false, color: 0x451a03, accent: 0xf97316, score: 30 },
    { id: 'bone_savage', era: 'yug', name: 'Stone Age Brute', nameHi: 'पाषाण काल राक्षस', hp: 150, speed: 3.8, dmg: 24, range: 2.8, ranged: false, flying: false, color: 0x57534e, accent: 0xef4444, score: 34 },
    { id: 'dark_raptor', era: 'yug', name: 'Venom Raptor', nameHi: 'ज़हरीला डायनासोर', hp: 130, speed: 5.4, dmg: 20, range: 2.8, ranged: false, flying: false, color: 0x14532d, accent: 0xfacc15, score: 34 },
    { id: 'blood_bat', era: 'yug', name: 'Vampire Bat Fiend', nameHi: 'खूनी चमगादड़', hp: 85, speed: 5.5, dmg: 14, range: 18, ranged: true, flying: true, color: 0x3b0764, accent: 0xf43f5e, score: 26 },
    // Ancient / Palace / Chakravyuh Villains (S4)
    { id: 'asura_guard', era: 'adim', name: 'Asura Sentinel', nameHi: 'असुर पहरेदार', hp: 145, speed: 4.0, dmg: 21, range: 2.8, ranged: false, flying: false, color: 0x7f1d1d, accent: 0xfbbf24, score: 32 },
    { id: 'bhoot_wraith', era: 'adim', name: 'Haveli Bhoot Wraith', nameHi: 'हवेली प्रेत', hp: 110, speed: 4.6, dmg: 17, range: 18, ranged: true, flying: true, color: 0x1e1b4b, accent: 0x38bdf8, score: 30 },
    { id: 'kankaal_archer', era: 'adim', name: 'Skull Bow-Archer', nameHi: 'कंकाल तीरंदाज़', hp: 100, speed: 3.9, dmg: 18, range: 24, ranged: true, flying: false, color: 0x44403c, accent: 0xa855f7, score: 28 },
    { id: 'mayavi_tantrik', era: 'adim', name: 'Dark Tantrik Mage', nameHi: 'मायावी तांत्रिक', hp: 125, speed: 3.7, dmg: 20, range: 22, ranged: true, flying: false, color: 0x4c0519, accent: 0xf43f5e, score: 34 },
    { id: 'lava_golem', era: 'all', name: 'Magma Golem', nameHi: 'लावा दैत्य', hp: 190, speed: 3.1, dmg: 26, range: 3.0, ranged: false, flying: false, color: 0x29130b, accent: 0xff5500, score: 42 },
    { id: 'chakravyuh_knight', era: 'all', name: 'Maze Dark Knight', nameHi: 'भूल-भुलैया महायोद्धा', hp: 175, speed: 4.2, dmg: 23, range: 15, ranged: true, flying: false, color: 0x0f172a, accent: 0xeab308, score: 40 }
  ];

  C.BOSSES = [
    { id: 'daku_sardar', season: 'cdb', name: 'KAAL DAKU SARDAR', type: 'daku', hp: 560, speed: 4.5, dmg: 26, ranged: true, color: 0x7f1d1d, accent: 0xf5c451 },
    { id: 'rail_baron', season: 'cdb', name: 'IRON RAIL SYNDICATE', type: 'robot', hp: 620, speed: 3.8, dmg: 28, ranged: true, color: 0x1e293b, accent: 0xf97316 },
    { id: 'sky_hijacker', season: 'cdb', name: 'AIRPORT REAPER DRONE', type: 'drone', hp: 590, speed: 4.9, dmg: 25, ranged: true, color: 0x0f172a, accent: 0xef4444 },
    { id: 'vikram_cdb', season: 'cdb', name: 'CRIMSON MASTERMIND', type: 'png', pngId: 'vikram', hp: 640, speed: 4.3, dmg: 28, ranged: true, color: 0x991b1b, accent: 0x38e8ff },
    { id: 'mecha_titan', season: 'ballcity', name: 'TITAN MECHA OVERLORD', type: 'robot', hp: 680, speed: 3.7, dmg: 30, ranged: true, color: 0x1e293b, accent: 0xff2b55 },
    { id: 'alien_king', season: 'ballcity', name: 'XENO ALIEN EMPEROR', type: 'alien', hp: 650, speed: 4.3, dmg: 28, ranged: true, color: 0x14532d, accent: 0xd946ef },
    { id: 'drone_carrier', season: 'ballcity', name: 'OMEGA SKY DREADNOUGHT', type: 'drone', hp: 610, speed: 4.8, dmg: 26, ranged: true, color: 0x0f172a, accent: 0x38e8ff },
    { id: 'void_cyborg', season: 'ballcity', name: 'GALAXY CYBORG KING', type: 'robot', hp: 700, speed: 4.1, dmg: 31, ranged: true, color: 0x312e81, accent: 0x00ffd5 },
    { id: 'bhaalu_boss', season: 'yug', name: 'SHAIL-BHAALU TITAN', type: 'png', pngId: 'bhaalu', hp: 660, speed: 4.0, dmg: 29, ranged: false, color: 0x78350f, accent: 0xfacc15 },
    { id: 'alpha_rex_boss', season: 'yug', name: 'DARK T-REX OVERLORD', type: 'shadow_beast', hp: 720, speed: 4.4, dmg: 32, ranged: true, color: 0x14532d, accent: 0xff5500 },
    { id: 'stone_chief', season: 'yug', name: 'PASHAN KAAL RAKSHAS', type: 'shadow_beast', hp: 640, speed: 4.2, dmg: 28, ranged: true, color: 0x44403c, accent: 0xef4444 },
    { id: 'volcano_fiend', season: 'yug', name: 'AGNI VOLCANO BEAST', type: 'shadow_beast', hp: 690, speed: 4.1, dmg: 30, ranged: true, color: 0x7c2d12, accent: 0xfef08a },
    { id: 'kaal_boss', season: 'adim', name: 'KAALBHAIRAV DESTROYER', type: 'png', pngId: 'kaalbhairav', hp: 760, speed: 4.2, dmg: 32, ranged: true, color: 0xff2b55, accent: 0xf5c451 },
    { id: 'vrishabh_boss', season: 'adim', name: 'VRISHABH CHIEFTAIN', type: 'png', pngId: 'vrishabh', hp: 710, speed: 4.3, dmg: 30, ranged: false, color: 0xff8c24, accent: 0xffe36b },
    { id: 'haveli_emperor', season: 'adim', name: 'SHAPIT HAVELI SAMRAT', type: 'alien', hp: 680, speed: 4.4, dmg: 29, ranged: true, color: 0x3b0764, accent: 0x38bdf8 },
    { id: 'chakra_asura', season: 'adim', name: 'MAHA-CHAKRAVYUH ASURA', type: 'robot', hp: 790, speed: 4.1, dmg: 34, ranged: true, color: 0x450a0a, accent: 0xfbbf24 }
  ];

  /* ==================== 3. 400 STRICTLY UNIQUE LOCATIONS (100 PER SEASON, ZERO CROSS-SEASON OVERLAP) ==================== */
  const SEASON_TEMPLATES = {
    // SEASON 1: Modern India, Railway Phatak, Airports, City, Harbour, Metro (100 Unique)
    cdb: [
      { tpl: 'railway_phatak', ground: 'asphalt', skyTop: 0x2b7de0, skyBot: 0x9fd3f7, fog: 0xb7dcf5, fogDens: 0.0055, amb: 0xe2f0ff, sun: 0xfff6d6, features: ['railway_tracks', 'train_coach', 'railway_phatak', 'buildings', 'lamps', 'labyrinth_cover'], particle: 'rain', mood: 'urban_suspense', labelHi: 'रेलवे फाटक' },
      { tpl: 'railway_station', ground: 'stone', skyTop: 0x3582de, skyBot: 0xb0dbf7, fog: 0xc2e1f5, fogDens: 0.0050, amb: 0xe8f3ff, sun: 0xfff5d4, features: ['railway_tracks', 'train_coach', 'platform_shed', 'lamps', 'crates', 'labyrinth_cover'], particle: 'dust', mood: 'urban_suspense', labelHi: 'रेलवे स्टेशन' },
      { tpl: 'airport_runway', ground: 'asphalt', skyTop: 0x1d70d6, skyBot: 0x8ec8f5, fog: 0xa8d5f5, fogDens: 0.0045, amb: 0xdff0ff, sun: 0xfffbe0, features: ['runway', 'aeroplane', 'control_tower', 'hangar', 'lamps'], particle: 'dust', mood: 'tactical_alert', labelHi: 'एयरपोर्ट रनवे' },
      { tpl: 'city_chowk', ground: 'asphalt', skyTop: 0x2e74cc, skyBot: 0xf0c28b, fog: 0xd9c2a8, fogDens: 0.0052, amb: 0xf5e5d0, sun: 0xffe0a3, features: ['buildings', 'enterable_houses', 'lamps', 'crates', 'labyrinth_cover'], particle: 'rain', mood: 'urban_suspense', labelHi: 'सिटी चौक' },
      { tpl: 'harbour_docks', ground: 'asphalt', skyTop: 0x2068b8, skyBot: 0x87c4e6, fog: 0x9fcbe3, fogDens: 0.0058, amb: 0xd4ebfa, sun: 0xfff5cc, features: ['river', 'bridge', 'boat', 'crates', 'buildings', 'lamps'], particle: 'rain', mood: 'noir_horror', labelHi: 'बंदरगाह डॉक्स' },
      { tpl: 'metro_flyover', ground: 'asphalt', skyTop: 0x3178cc, skyBot: 0xa8d1f0, fog: 0xbedaf0, fogDens: 0.0052, amb: 0xe2eef7, sun: 0xfff2cc, features: ['bridge', 'buildings', 'lamps', 'crates', 'labyrinth_cover'], particle: 'dust', mood: 'urban_suspense', labelHi: 'मेट्रो फ़्लाईओवर' },
      { tpl: 'warehouse_maze', ground: 'metal', skyTop: 0x3d5c8a, skyBot: 0xcfa382, fog: 0xbfa390, fogDens: 0.0058, amb: 0xebdacd, sun: 0xffd9a0, features: ['crates', 'buildings', 'lamps', 'labyrinth_rings'], particle: 'dust', mood: 'noir_horror', labelHi: 'गोदाम भूल-भुलैया' },
      { tpl: 'police_hq', ground: 'stone', skyTop: 0x2574d4, skyBot: 0x9cd2f7, fog: 0xb3dbf5, fogDens: 0.0048, amb: 0xe0f2fe, sun: 0xfffbe6, features: ['buildings', 'enterable_houses', 'lamps', 'trees', 'control_tower'], particle: 'dust', mood: 'tactical_alert', labelHi: 'कमांड मुख्यालय' },
      { tpl: 'night_bazaar', ground: 'stone', skyTop: 0x3a5fa0, skyBot: 0xe6a87c, fog: 0xd4a98c, fogDens: 0.0055, amb: 0xf7dfc9, sun: 0xffd48a, features: ['enterable_houses', 'lamps', 'crates', 'labyrinth_cover'], particle: 'fireflies', mood: 'urban_suspense', labelHi: 'नाइट बाज़ार' },
      { tpl: 'industrial_yard', ground: 'metal', skyTop: 0x476b99, skyBot: 0xc7b69d, fog: 0xbdb09c, fogDens: 0.0055, amb: 0xe8dfd0, sun: 0xffe4b0, features: ['railway_tracks', 'crates', 'buildings', 'lamps', 'labyrinth_rings'], particle: 'embers', mood: 'noir_horror', labelHi: 'इंडस्ट्रियल यार्ड' }
    ],
    // SEASON 2: Sci-Fi, Cyber, Universe, Space, Planets, Alien Worlds (100 Unique)
    ballcity: [
      { tpl: 'neon_metropolis', ground: 'asphalt', skyTop: 0x183c7a, skyBot: 0x5ca4d9, fog: 0x6eaad6, fogDens: 0.0055, amb: 0xcde7fa, sun: 0xfff3d1, features: ['buildings', 'lamps', 'bridge', 'labyrinth_cover'], particle: 'rain', mood: 'cyber_horror', labelHi: 'नियॉन मेट्रोपोलिस' },
      { tpl: 'orbital_space', ground: 'space', skyTop: 0x01020a, skyBot: 0x110c33, fog: 0x07051c, fogDens: 0.007, amb: 0x8476e0, sun: 0x66f0ff, features: ['space_towers', 'bridge', 'lamps', 'labyrinth_rings'], particle: 'stars', mood: 'space_void', labelHi: 'ऑर्बिटल स्पेस स्टेशन' },
      { tpl: 'lunar_base', ground: 'lunar', skyTop: 0x02040c, skyBot: 0x172038, fog: 0x0c1121, fogDens: 0.008, amb: 0x8b99ba, sun: 0xe6f0ff, features: ['space_towers', 'rocks', 'control_tower', 'labyrinth_cover'], particle: 'stars', mood: 'space_void', labelHi: 'चंद्रमा बेस' },
      { tpl: 'mars_canyon', ground: 'lava_rock', skyTop: 0x210a06, skyBot: 0x732914, fog: 0x45170b, fogDens: 0.010, amb: 0xd47555, sun: 0xffa66b, features: ['rocks', 'space_towers', 'labyrinth_rings', 'lamps'], particle: 'dust', mood: 'space_void', labelHi: 'मंगल ग्रह घाटी' },
      { tpl: 'alien_planet', ground: 'alien', skyTop: 0x071c15, skyBot: 0x1f5946, fog: 0x11362a, fogDens: 0.010, amb: 0x6de3b0, sun: 0xb56dff, features: ['space_towers', 'bushes', 'rocks', 'lava_river', 'bridge'], particle: 'stars', mood: 'cyber_horror', labelHi: 'एलियन ग्रह' },
      { tpl: 'mech_foundry', ground: 'metal', skyTop: 0x1c070a, skyBot: 0x52151d, fog: 0x300c11, fogDens: 0.012, amb: 0xb55e59, sun: 0xff7a5c, features: ['buildings', 'lava_river', 'bridge', 'crates', 'labyrinth_cover'], particle: 'embers', mood: 'cyber_horror', labelHi: 'रोबोट फ़ैक्ट्री' },
      { tpl: 'quantum_lab', ground: 'space', skyTop: 0x041224, skyBot: 0x143c5c, fog: 0x0a2136, fogDens: 0.010, amb: 0x67e8f9, sun: 0x00ffd5, features: ['space_towers', 'labyrinth_rings', 'lamps', 'crates'], particle: 'bubbles', mood: 'space_void', labelHi: 'क्वांटम लैब' },
      { tpl: 'asteroid_belt', ground: 'lunar', skyTop: 0x020308, skyBot: 0x1c1433, fog: 0x0d091c, fogDens: 0.008, amb: 0xa78bfa, sun: 0xf472b6, features: ['rocks', 'space_towers', 'bridge'], particle: 'stars', mood: 'space_void', labelHi: 'एस्टेरॉयड बेल्ट' },
      { tpl: 'galaxy_nexus', ground: 'space', skyTop: 0x08031f, skyBot: 0x33126b, fog: 0x19093b, fogDens: 0.008, amb: 0xc084fc, sun: 0x38e8ff, features: ['space_towers', 'labyrinth_rings', 'bridge', 'lamps'], particle: 'stars', mood: 'space_void', labelHi: 'आकाशगंगा चक्र' },
      { tpl: 'sky_helipad', ground: 'metal', skyTop: 0x09172e, skyBot: 0x264b73, fog: 0x152c47, fogDens: 0.009, amb: 0x93c5fd, sun: 0x67e8f9, features: ['runway', 'aeroplane', 'space_towers', 'lamps'], particle: 'rain', mood: 'cyber_horror', labelHi: 'साइबर हेलीपैड' }
    ],
    // SEASON 3: Villages, Rivers/Boats, Jungle, Stone Age (Paashan Kaal), Dino, Snow, Volcano (100 Unique)
    yug: [
      { tpl: 'indian_village', ground: 'dirt_grass', skyTop: 0x2782e3, skyBot: 0xa6dcfa, fog: 0xbce3f7, fogDens: 0.0046, amb: 0xeef7ff, sun: 0xfff8d6, features: ['village_huts', 'enterable_houses', 'river', 'boat', 'bridge', 'trees', 'birds', 'animals', 'well'], particle: 'fireflies', mood: 'village_eerie', labelHi: 'भारतीय गाँव' },
      { tpl: 'river_ghat', ground: 'grass', skyTop: 0x1f7ad9, skyBot: 0x99d9f2, fog: 0xb0e0f2, fogDens: 0.0045, amb: 0xe5f7ff, sun: 0xfff9db, features: ['river', 'boat', 'bridge', 'village_huts', 'trees', 'bushes', 'birds'], particle: 'fireflies', mood: 'village_eerie', labelHi: 'नदी घाट व नाव' },
      { tpl: 'deep_jungle', ground: 'grass', skyTop: 0x267d9e, skyBot: 0x8fd4b8, fog: 0x9fd1bc, fogDens: 0.0052, amb: 0xdff7eb, sun: 0xfff6cf, features: ['trees', 'bushes', 'grass', 'river', 'birds', 'animals', 'labyrinth_cover'], particle: 'fireflies', mood: 'tribal_dread', labelHi: 'घना जंगल' },
      { tpl: 'stone_age_camp', ground: 'dirt', skyTop: 0x24150e, skyBot: 0x704228, fog: 0x422616, fogDens: 0.011, amb: 0xc78f69, sun: 0xffc680, features: ['village_huts', 'rocks', 'dino_bones', 'trees', 'animals', 'labyrinth_cover'], particle: 'embers', mood: 'tribal_dread', labelHi: 'पाषाण काल बस्ती' },
      { tpl: 'dino_valley', ground: 'dirt_grass', skyTop: 0x112b1c, skyBot: 0x4a7545, fog: 0x294526, fogDens: 0.011, amb: 0x99cc8a, sun: 0xffe48a, features: ['dino_bones', 'trees', 'bushes', 'rocks', 'river', 'birds'], particle: 'dust', mood: 'tribal_dread', labelHi: 'डायनासोर घाटी' },
      { tpl: 'bamboo_grove', ground: 'grass', skyTop: 0x0c2920, skyBot: 0x3c7d5e, fog: 0x224d39, fogDens: 0.012, amb: 0x8cd9ab, sun: 0xe6ffd9, features: ['trees', 'bushes', 'grass', 'village_huts', 'birds', 'labyrinth_rings'], particle: 'fireflies', mood: 'tribal_dread', labelHi: 'बाँस का वन' },
      { tpl: 'volcano_valley', ground: 'lava_rock', skyTop: 0x1f0704, skyBot: 0x691d09, fog: 0x3d1006, fogDens: 0.012, amb: 0xc4603b, sun: 0xff8844, features: ['lava_river', 'bridge', 'rocks', 'dino_bones'], particle: 'embers', mood: 'volcano_doom', labelHi: 'ज्वालामुखी घाटी' },
      { tpl: 'himalaya_snow', ground: 'snow', skyTop: 0x133554, skyBot: 0x7caac7, fog: 0x527d99, fogDens: 0.011, amb: 0xb8dcf0, sun: 0xffffff, features: ['pines', 'rocks', 'village_huts', 'bridge', 'birds'], particle: 'snow', mood: 'snow_stalker', labelHi: 'हिमालय बर्फीली घाटी' },
      { tpl: 'waterfall_pond', ground: 'grass', skyTop: 0x0c3654, skyBot: 0x4aa3ba, fog: 0x2b6b7d, fogDens: 0.010, amb: 0x99e2f2, sun: 0xfff8dc, features: ['river', 'boat', 'trees', 'rocks', 'birds', 'animals'], particle: 'bubbles', mood: 'village_eerie', labelHi: 'झरना और तालाब' },
      { tpl: 'stone_caves', ground: 'stone', skyTop: 0x120e12, skyBot: 0x382b2e, fog: 0x241b1d, fogDens: 0.014, amb: 0xa69499, sun: 0xffb380, features: ['rocks', 'dino_bones', 'labyrinth_rings', 'bushes'], particle: 'embers', mood: 'tribal_dread', labelHi: 'पाषाण गुफ़ाएँ' }
    ],
    // SEASON 4: Aadi Kaal, Royal Palaces, Haunted Havelis, Forts, Desert, True Chakravyuh Mazes (100 Unique)
    adim: [
      { tpl: 'chakravyuh_maze', ground: 'stone', skyTop: 0x3569b8, skyBot: 0xe8ba82, fog: 0xd9b891, fogDens: 0.0052, amb: 0xf7e6cf, sun: 0xffe49e, features: ['labyrinth_rings', 'palace_domes', 'ruins', 'lamps'], particle: 'embers', mood: 'palace_haunt', labelHi: 'चक्रव्यूह भूल-भुलैया' },
      { tpl: 'royal_palace', ground: 'stone', skyTop: 0x2b74cc, skyBot: 0x9fd0f0, fog: 0xb5d9f0, fogDens: 0.0048, amb: 0xeef5fc, sun: 0xfff5cc, features: ['palace_domes', 'enterable_houses', 'ruins', 'trees', 'well'], particle: 'fireflies', mood: 'palace_haunt', labelHi: 'शाही महल' },
      { tpl: 'haunted_haveli', ground: 'stone', skyTop: 0x0f081a, skyBot: 0x331c3d, fog: 0x1e1026, fogDens: 0.014, amb: 0x9c79ab, sun: 0xd8b4fe, features: ['enterable_houses', 'palace_domes', 'trees', 'bushes', 'labyrinth_cover'], particle: 'fireflies', mood: 'palace_haunt', labelHi: 'भूतिया हवेली' },
      { tpl: 'hilltop_fort', ground: 'dirt', skyTop: 0x24120b, skyBot: 0x733a1f, fog: 0x422214, fogDens: 0.010, amb: 0xc78f69, sun: 0xffc680, features: ['palace_domes', 'ruins', 'rocks', 'labyrinth_rings'], particle: 'embers', mood: 'palace_haunt', labelHi: 'पहाड़ी क़िला' },
      { tpl: 'ancient_baoli', ground: 'stone', skyTop: 0x142030, skyBot: 0x544434, fog: 0x332b23, fogDens: 0.011, amb: 0xb8a386, sun: 0xffe0a8, features: ['ruins', 'river', 'bridge', 'labyrinth_cover', 'trees'], particle: 'dust', mood: 'palace_haunt', labelHi: 'प्राचीन बावड़ी' },
      { tpl: 'thar_fort', ground: 'sand', skyTop: 0x2b1721, skyBot: 0xb36832, fog: 0x704424, fogDens: 0.010, amb: 0xdba576, sun: 0xffcf82, features: ['palace_domes', 'ruins', 'rocks', 'well', 'labyrinth_cover'], particle: 'dust', mood: 'tribal_dread', labelHi: 'थार रेगिस्तान दुर्ग' },
      { tpl: 'patal_nagari', ground: 'sand', skyTop: 0x042436, skyBot: 0x12667d, fog: 0x093e4f, fogDens: 0.013, amb: 0x68c4d9, sun: 0x8cf7ff, features: ['ruins', 'palace_domes', 'river', 'bridge', 'labyrinth_rings'], particle: 'bubbles', mood: 'palace_haunt', labelHi: 'पाताल नगरी' },
      { tpl: 'temple_ruins', ground: 'stone', skyTop: 0x1a120c, skyBot: 0x593c28, fog: 0x362418, fogDens: 0.011, amb: 0xc9a581, sun: 0xffd27d, features: ['palace_domes', 'ruins', 'trees', 'bushes', 'labyrinth_cover'], particle: 'fireflies', mood: 'palace_haunt', labelHi: 'प्राचीन मंदिर खंडहर' },
      { tpl: 'asura_citadel', ground: 'lava_rock', skyTop: 0x1a0408, skyBot: 0x590d1a, fog: 0x330810, fogDens: 0.012, amb: 0xc95f6e, sun: 0xff4d6d, features: ['labyrinth_rings', 'lava_river', 'bridge', 'ruins'], particle: 'embers', mood: 'volcano_doom', labelHi: 'असुर दुर्ग' },
      { tpl: 'kurukshetra_field', ground: 'dirt', skyTop: 0x240f0a, skyBot: 0x7d3218, fog: 0x4a1f10, fogDens: 0.010, amb: 0xd98e6a, sun: 0xffb347, features: ['labyrinth_rings', 'rocks', 'ruins', 'crates'], particle: 'embers', mood: 'volcano_doom', labelHi: 'आदि रणभूमि' }
    ]
  };

  const SEASON_AREA_NAMES = {
    cdb: [
      ['Howrah Junction', 'हावड़ा जंक्शन'], ['Dadar East', 'दादर ईस्ट'], ['Old Delhi', 'पुरानी दिल्ली'], ['Charbagh', 'चारबाग़'],
      ['Bandra West', 'बांद्रा वेस्ट'], ['Sealdah', 'सियालदह'], ['Kurla Yard', 'कुर्ला यार्ड'], ['Palam Airfield', 'पालम एयरफ़ील्ड'],
      ['Navi Docks', 'नवी डॉक्स'], ['Connaught Ring', 'कनॉट रिंग']
    ],
    ballcity: [
      ['Sector Alpha', 'सेक्टर अल्फ़ा'], ['Orion Ring', 'ओरियन रिंग'], ['Hyperion Core', 'हाइपेरियन कोर'], ['Vega Station', 'वेगा स्टेशन'],
      ['Titan Orbit', 'टाइटन ऑर्बिट'], ['Nova Sector', 'नोवा सेक्टर'], ['Andromeda Gate', 'एंड्रोमेडा गेट'], ['Kepler Zone', 'केप्लर ज़ोन'],
      ['Sirius Deck', 'सीरियस डेक'], ['Helios Vault', 'हीलियोस वॉल्ट']
    ],
    yug: [
      ['Chandanpur', 'चंदनपुर'], ['Sonpur Ghat', 'सोनपुर घाट'], ['Sundarban', 'सुंदरबन'], ['Bhimbetka', 'भीमबेटका'],
      ['Narmada Valley', 'नर्मदा घाटी'], ['Kaziranga', 'काज़ीरंगा'], ['Agnikund', 'अग्निकुंड'], ['Kedarnath Ridge', 'केदारनाथ घाटी'],
      ['Panchvati', 'पंचवटी'], ['Dandakaranya', 'दंडकारण्य']
    ],
    adim: [
      ['Indraprastha', 'इंद्रप्रस्थ'], ['Hastinapur', 'हस्तिनापुर'], ['Bhangarh', 'भानगढ़'], ['Chittorgarh', 'चित्तौड़गढ़'],
      ['Chand Baoli', 'चाँद बावड़ी'], ['Jaisalmer', 'जैसलमेर'], ['Dwarka Deep', 'द्वारका पाताल'], ['Kashi Ruins', 'काशी खंडहर'],
      ['Lanka Garh', 'लंका गढ़'], ['Kurukshetra', 'कुरुक्षेत्र']
    ]
  };

  const TPL_TITLE_EN = {
    railway_phatak: 'Railway Phatak', railway_station: 'Railway Station', airport_runway: 'Airport Runway',
    city_chowk: 'City Chowk', harbour_docks: 'Harbour Docks', metro_flyover: 'Metro Flyover',
    warehouse_maze: 'Warehouse Maze', police_hq: 'Bureau Command', night_bazaar: 'Night Bazaar',
    industrial_yard: 'Industrial Yard', neon_metropolis: 'Neon Metropolis', orbital_space: 'Space Station',
    lunar_base: 'Lunar Base', mars_canyon: 'Mars Canyon', alien_planet: 'Alien Planet',
    mech_foundry: 'Mech Foundry', quantum_lab: 'Quantum Lab', asteroid_belt: 'Asteroid Belt',
    galaxy_nexus: 'Galaxy Nexus', sky_helipad: 'Sky Helipad', indian_village: 'Village Homes',
    river_ghat: 'River & Boats', deep_jungle: 'Rainforest', stone_age_camp: 'Stone Age Camp',
    dino_valley: 'Dino Valley', bamboo_grove: 'Bamboo Grove', volcano_valley: 'Volcano Caldera',
    himalaya_snow: 'Snow Valley', waterfall_pond: 'Waterfall Pond', stone_caves: 'Stone Caves',
    chakravyuh_maze: 'Chakravyuh Maze', royal_palace: 'Royal Palace', haunted_haveli: 'Haunted Haveli',
    hilltop_fort: 'Hilltop Fort', ancient_baoli: 'Royal Baoli', thar_fort: 'Thar Fort',
    patal_nagari: 'Patal Nagari', temple_ruins: 'Temple Ruins', asura_citadel: 'Asura Citadel',
    kurukshetra_field: 'Ancient Battlefield'
  };

  function build400UniqueLocations() {
    const all = [];
    const seenIds = new Set();
    const seenNames = new Set();
    const seenHi = new Set();

    const seasonOrder = ['cdb', 'ballcity', 'yug', 'adim'];
    seasonOrder.forEach((sId, sIdx) => {
      const tpls = SEASON_TEMPLATES[sId];
      const areas = SEASON_AREA_NAMES[sId];
      const sBosses = C.BOSSES.filter((b) => b.season === sId);
      let count = 0;

      for (let a = 0; a < areas.length; a++) {
        for (let t = 0; t < tpls.length; t++) {
          count++;
          const tp = tpls[t];
          const [areaEn, areaHi] = areas[a];
          const id = `s${sIdx + 1}_${tp.tpl}_${String(count).padStart(3, '0')}`;
          const name = `${areaEn} — ${TPL_TITLE_EN[tp.tpl]}`;
          const nameHi = `${areaHi} — ${tp.labelHi}`;

          // Strict uniqueness guarantee across all 400 worlds
          if (seenIds.has(id) || seenNames.has(name) || seenHi.has(nameHi)) continue;
          seenIds.add(id); seenNames.add(name); seenHi.add(nameHi);

          // Slight day/dusk/night atmosphere variation per world
          const tintShift = ((a * 7 + t * 3) % 3);
          const fogDens = Number((tp.fogDens + tintShift * 0.0012).toFixed(4));
          const rings = tp.features.includes('labyrinth_rings') ? (2 + (count % 2)) : (count % 3 === 0 ? 2 : 1);

          all.push({
            id,
            season: sId,
            seasonIndex: count,
            name,
            nameHi,
            era: sId,
            template: tp.tpl,
            ground: tp.ground,
            skyTop: tp.skyTop,
            skyBot: tp.skyBot,
            fog: tp.fog,
            fogDens,
            amb: tp.amb,
            sun: tp.sun,
            features: tp.features.slice(),
            labyrinthRings: rings,
            particle: tp.particle,
            musicMood: tp.mood,
            bossId: sBosses[(count - 1) % sBosses.length].id
          });
        }
      }
    });

    C.LOCATIONS = all;

    // Bind exact defaultLoc for each season to its first unique location
    C.SEASONS.forEach((s) => {
      const first = C.LOCATIONS.find((l) => l.season === s.id);
      if (first) s.defaultLoc = first.id;
    });
    if (C.Storage && C.Storage.data) {
      const valid = C.LOCATIONS.some((l) => l.id === C.Storage.data.lastLoc);
      if (!valid && C.LOCATIONS[0]) {
        C.Storage.data.lastLoc = C.LOCATIONS[0].id;
      }
    }
  }

  build400UniqueLocations();
})(window.CHAKRA);
