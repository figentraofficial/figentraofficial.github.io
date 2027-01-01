window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 1. 70 UNLIMITED GUNS (WITH SCOPE ADS ZOOM) ==================== */
  const GUN_CLASSES = [
    { cls: 'pistol', ico: '🔫', rate: 0.22, dmg: 26, range: 38, pellets: 1, spread: 0.02, zoom: 1.5, speed: 48, sfx: 'pistol', names: ['Desert Eagle X', 'Glock Tactical', 'M1911 Gold', 'Beretta Storm', 'Revolver Magnum', 'Silenced Shadow 9', 'Dual Viper Pistol', 'Plasma Sidearm', 'Cyber Deagle', 'Bureau 9mm Pro'] },
    { cls: 'smg', ico: '🔫', rate: 0.10, dmg: 19, range: 36, pellets: 1, spread: 0.045, zoom: 1.7, speed: 50, sfx: 'smg', names: ['MP40 Cobra', 'UMP45 Ghost', 'Vector Dual-Fire', 'P90 Neon Rush', 'Thompson Daku', 'MP5 SWAT', 'Bizon Fury', 'MAC-10 Rapid', 'Cyber SMG-9', 'Pulse Submachine'] },
    { cls: 'rifle', ico: '🔫', rate: 0.13, dmg: 30, range: 58, pellets: 1, spread: 0.025, zoom: 2.4, speed: 58, sfx: 'rifle', names: ['AK-47 Dragon', 'M416 Glacier', 'SCAR-L Titan', 'GROZA Thunder', 'AUG Tactical', 'FAMAS Burst', 'M16A4 Marksman', 'QBZ Jungle', 'AN-94 Crimson', 'G36C Commando', 'HK416 Shadow', 'Tar-21 Cyber'] },
    { cls: 'shotgun', ico: '🔫', rate: 0.52, dmg: 18, range: 24, pellets: 6, spread: 0.11, zoom: 1.35, speed: 44, sfx: 'shotgun', names: ['M1887 One-Tap', 'M1014 Destroyer', 'SPAS-12 Blaze', 'DBS Double Blast', 'S12K Storm', 'Sawed-Off Daku', 'AA-12 Auto-Shot', 'Plasma Scattergun', 'Doom Breaker', 'Riot Crusher'] },
    { cls: 'sniper', ico: '🎯', rate: 0.72, dmg: 95, range: 110, pellets: 1, spread: 0.004, zoom: 5.5, speed: 88, sfx: 'sniper', names: ['AWM Headshot King', 'Kar98k Classic', 'M24 Phantom', 'Barrett .50 Cal', 'SVD Dragunov', 'VSS Silent Ghost', 'MK14 EBR', 'CheyTac Rail', 'Cyber Longshot', 'Vajra Sniper X'] },
    { cls: 'lmg', ico: '🔫', rate: 0.09, dmg: 24, range: 54, pellets: 1, spread: 0.05, zoom: 2.0, speed: 54, sfx: 'lmg', names: ['M249 Rambo', 'DP-28 Dinner Plate', 'MG3 Hyper-Fire', 'Gatling Minigun', 'Vulcan Rotary', 'PKM Iron Rain', 'Negev Storm', 'Titan Chaingun'] },
    { cls: 'scifi', ico: '⚡', rate: 0.14, dmg: 38, range: 72, pellets: 1, spread: 0.015, zoom: 3.0, speed: 70, sfx: 'laser', names: ['Plasma Rifle X1', 'Ion Beam Cannon', 'Tesla Arc Gun', 'Quantum Blaster', 'Hyper Railgun', 'Neutron Pulse', 'Cryo Freeze Gun', 'Solar Flare Rifle', 'Gravity Disruptor', 'Omega Laser Core'] }
  ];

  const COLORS = [0x38e8ff, 0xf5c451, 0xff3b5c, 0x2ee59d, 0xb56dff, 0xff7b24, 0x60a5fa, 0xf43f5e, 0x34d399, 0xfacc15];

  C.GUNS = [];
  let gIdx = 1;
  GUN_CLASSES.forEach((gc) => {
    gc.names.forEach((nm, i) => {
      C.GUNS.push({
        id: 'gun_' + String(gIdx).padStart(2, '0'),
        category: 'gun',
        subClass: gc.cls,
        icon: gc.ico,
        name: nm,
        nameHi: nm,
        damage: Math.round(gc.dmg * (1 + (i % 5) * 0.07)),
        cooldown: Number(Math.max(0.07, gc.rate * (1 - (i % 4) * 0.04)).toFixed(3)),
        range: gc.range,
        pellets: gc.pellets,
        spread: gc.spread,
        scopeZoom: gc.zoom,
        projSpeed: gc.speed,
        color: COLORS[(gIdx - 1) % COLORS.length],
        sfx: gc.sfx,
        unlimited: true
      });
      gIdx++;
    });
  });

  /* ==================== 2. 68 UNLIMITED BLADES, KNIVES & CLOSE WEAPONS ==================== */
  const BLADE_FAMILIES = [
    { sub: 'knife', ico: '🔪', dmg: 36, range: 4.4, cd: 0.18, kb: 1.8, cl: 0.72, names: ['Rampuri Chaku', 'Karambit Shadow', 'Bowie Tactical', 'Kukri Gurkha', 'Butterfly Balisong', 'Kunai Ninja', 'Throwing Dagger', 'Katar Punch Blade', 'Khanjar Royal', 'Tactical Bowie X', 'Neon Karambit', 'Obsidian Dirk', 'Stealth Stiletto', 'Poison Fang Knife', 'Hunter Gut-Knife', 'Viper Switchblade', 'Cyber Tanto'] },
    { sub: 'sword', ico: '⚔️', dmg: 48, range: 5.8, cd: 0.24, kb: 2.8, cl: 0.88, names: ['Agni Katana', 'Talwar Rajput', 'Khanda Warrior', 'Samurai Muramasa', 'Plasma Katana', 'Dual Scimitars', 'Crimson Broadsword', 'Ice Fang Blade', 'Thunder Rapier', 'Dragon Claymore', 'Ghost Wakizashi', 'Royal Shamshir', 'Emerald Saber', 'Void Longsword', 'Solar Greatsword', 'Cyber Machete', 'Nightmare Cleaver'] },
    { sub: 'axe', ico: '🪓', dmg: 60, range: 5.6, cd: 0.34, kb: 4.2, cl: 0.84, names: ['Parashu Battle Axe', 'Viking Tomahawk', 'Double-Bit War Axe', 'Lava Hatchet', 'Cyber Saw-Axe', 'Titan Halberd', 'Iron Cleaver', 'Frost Battle Axe', 'Daku Chopper', 'Jungle Machete Axe', 'Blood Reaver', 'Neon Poleaxe', 'Storm Labrys', 'Bone Stone-Axe', 'Shadow Scythe', 'Reaper Sickle', 'Grim War-Scythe'] },
    { sub: 'martial', ico: '🥊', dmg: 52, range: 5.2, cd: 0.22, kb: 4.6, cl: 0.90, names: ['Iron Brass Knuckles', 'Wolverine Cyber Claws', 'Tiger Bagh-Nakh', 'Nunchaku Dragon', 'Bo Staff Bamboo', 'Steel Tonfa', 'Chain Kusarigama', 'Spiked Morning Star', 'War Hammer Crush', 'Stone Age Club', 'Heavy Baseball Bat', 'Electrified Baton', 'Shuriken Fan', 'Chakram Disc Blade', 'Bhalu Claw Gauntlet', 'Karate Fire Gloves', 'Kushti Power Wraps'] }
  ];

  C.BLADES = [];
  let bIdx = 1;
  BLADE_FAMILIES.forEach((bf) => {
    bf.names.forEach((nm, i) => {
      C.BLADES.push({
        id: 'blade_' + String(bIdx).padStart(2, '0'),
        category: 'blade',
        subClass: bf.sub,
        icon: bf.ico,
        name: nm,
        nameHi: nm,
        damage: Math.round(bf.dmg * (1 + (i % 5) * 0.06)),
        range: Number((bf.range + (i % 3) * 0.3).toFixed(1)),
        cooldown: Number(Math.max(0.14, bf.cd * (1 - (i % 3) * 0.05)).toFixed(2)),
        knockback: bf.kb,
        cleave: bf.cl,
        color: COLORS[(bIdx + 2) % COLORS.length],
        unlimited: true
      });
      bIdx++;
    });
  });

  /* ==================== 3. 68 UNLIMITED DIVINE ASTRAS & TEER-DHANUSH BOWS ==================== */
  const BOW_NAMES = [
    'Gandiva Divya Dhanush', 'Pinaka Rudra Bow', 'Sharanga Golden Bow', 'Vijaya Karna Dhanush',
    'Agni Baan Fire Bow', 'Varunastra Water Bow', 'Vayavyastra Wind Bow', 'Nagpash Serpent Bow',
    'Brahmastra Arrow Bow', 'Indra Lightning Bow', 'Surya Solar Bow', 'Chandra Frost Bow',
    'Shikari Compound Bow', 'Sniper Tactical Crossbow', 'Shadow Recurve Bow', 'Tribal Bamboo Dhanush',
    'Cyber Plasma Bow', 'Triple-Arrow Hunter Bow'
  ];

  const ASTRA_NAMES = [
    'Sudarshan Chakra', 'Vajra Indra Bolt', 'Mahadev Trishul', 'Kaal Trishul', 'Mahabali Gada',
    'Kaumodaki Gada', 'Brahmastra Orb', 'Brahmashirsha Beam', 'Pashupatastra Core', 'Narayanastra Rain',
    'Agneyastra Flame', 'Varunastra Wave', 'Vayuastra Cyclone', 'Nagastra Coil', 'Garudastra Wings',
    'Suryastra Beam', 'Chandrastra Ice', 'Yamastra Scythe', 'Kuber Astra', 'Rudra Damaru Pulse',
    'Shakti Spear', 'Vel Murugan Lance', 'Parashu Divine Axe', 'Nandaka Sacred Sword', 'Chandrahas Blade',
    'Kaal Danda Staff', 'Khatvanga Mystic Staff', 'Mohini Illusion Orb', 'Sammohana Wave', 'Tvashtar Storm',
    'Savitra Light', 'Prashwapa Sleep Wave', 'Parvata Mountain Drop', 'Maheshwar Astra', 'Bhargavastra',
    'Aindrastra Bolt', 'Raudrastra Fire', 'Vaishnavastra Ring', 'Surya Kavach Beam', 'Hanuman Vajra Mace',
    'Bheem Steel Gada', 'Drona Chakra Ring', 'Abhimanyu Wheel', 'Arjun Astral Lance', 'Bheeshma Ice Spear',
    'Karna Shakti Dart', 'Ashwatthama Gem Beam', 'Devi Khadga', 'Kali Crescent Blade', 'Durga Lion Trident'
  ];

  C.ASTRAS = [];
  let aIdx = 1;
  BOW_NAMES.forEach((nm, i) => {
    C.ASTRAS.push({
      id: 'astra_' + String(aIdx).padStart(2, '0'),
      category: 'astra',
      subClass: 'bow',
      isBow: true,
      ranged: true,
      icon: '🏹',
      name: nm,
      nameHi: nm + ' (तीर-धनुष)',
      damage: 58 + (i % 6) * 10,
      cooldown: 0.34,
      range: 88,
      pellets: nm.includes('Triple') ? 3 : 1,
      spread: 0.015,
      scopeZoom: nm.includes('Sniper') || nm.includes('Compound') ? 4.5 : 3.2,
      projSpeed: 64,
      color: COLORS[(aIdx + 1) % COLORS.length],
      sfx: 'bow',
      unlimited: true
    });
    aIdx++;
  });

  ASTRA_NAMES.forEach((nm, i) => {
    const isThrown = nm.includes('Chakra') || nm.includes('Bolt') || nm.includes('Beam') || nm.includes('Astra') || nm.includes('astra') || nm.includes('Orb') || nm.includes('Dart') || nm.includes('Wave');
    C.ASTRAS.push({
      id: 'astra_' + String(aIdx).padStart(2, '0'),
      category: 'astra',
      subClass: isThrown ? 'divine_ranged' : 'divine_melee',
      isBow: false,
      ranged: isThrown,
      icon: nm.includes('Trishul') || nm.includes('Trident') ? '🔱' : nm.includes('Gada') || nm.includes('Mace') ? '🔨' : nm.includes('Chakra') ? '☸️' : '✨',
      name: nm,
      nameHi: nm,
      damage: 64 + (i % 7) * 9,
      cooldown: isThrown ? 0.36 : 0.32,
      range: isThrown ? 68 : 6.8,
      knockback: 4.5,
      cleave: 0.92,
      scopeZoom: isThrown ? 2.6 : 1.0,
      projSpeed: 54,
      color: COLORS[(aIdx + 3) % COLORS.length],
      sfx: isThrown ? 'astra' : 'trident',
      unlimited: true
    });
    aIdx++;
  });

  /* ==================== 4. 60 UNIQUE COLORFUL BLAST BOMBS (UNLIMITED) ==================== */
  const BOMB_EFFECTS = [
    { fx: 'rainbow_nova', dmg: 120, rad: 9.5, mini: 4, c1: 0xff2be6, c2: 0x38e8ff },
    { fx: 'shockwave', dmg: 110, rad: 10.5, mini: 0, c1: 0xff6b24, c2: 0xfacc15 },
    { fx: 'cluster_mini', dmg: 95, rad: 8.5, mini: 6, c1: 0xef4444, c2: 0xff9b3d },
    { fx: 'frost_ring', dmg: 100, rad: 9.0, mini: 2, c1: 0x38bdf8, c2: 0xe0f2fe },
    { fx: 'plasma_vortex', dmg: 130, rad: 9.2, mini: 3, c1: 0xa855f7, c2: 0x22d3ee },
    { fx: 'fire_pillar', dmg: 125, rad: 8.0, mini: 3, c1: 0xf97316, c2: 0xfef08a },
    { fx: 'lightning_web', dmg: 115, rad: 10.0, mini: 4, c1: 0x60a5fa, c2: 0xffffff },
    { fx: 'toxic_cloud', dmg: 105, rad: 9.8, mini: 2, c1: 0x22c55e, c2: 0xa3e635 },
    { fx: 'smoke_blind', dmg: 85, rad: 11.0, mini: 0, c1: 0x94a3b8, c2: 0x38e8ff },
    { fx: 'gravity_pull', dmg: 135, rad: 10.5, mini: 5, c1: 0xec4899, c2: 0x6366f1 }
  ];

  const BOMB_PREFIXES = ['Neon', 'Crimson', 'Solar', 'Cyber', 'Frost', 'Venom'];
  const BOMB_SUFFIXES = ['Nova Bomb', 'Cluster Grenade', 'Shockwave Mine', 'Plasma Orb', 'Fire Cracker', 'Lightning Sphere', 'Rainbow Blast', 'Vortex Charge', 'Phantom Smoke', 'Supernova Core'];

  C.BOMBS = [];
  let bmIdx = 1;
  for (let p = 0; p < BOMB_PREFIXES.length; p++) {
    for (let s = 0; s < BOMB_SUFFIXES.length; s++) {
      const ef = BOMB_EFFECTS[s % BOMB_EFFECTS.length];
      const nm = `${BOMB_PREFIXES[p]} ${BOMB_SUFFIXES[s]}`;
      C.BOMBS.push({
        id: 'bomb_' + String(bmIdx).padStart(2, '0'),
        category: 'bomb',
        icon: '💣',
        name: nm,
        nameHi: nm,
        effect: ef.fx,
        damage: ef.dmg + p * 8,
        radius: Number((ef.rad + (p % 3) * 0.6).toFixed(1)),
        miniKills: ef.mini,
        cooldown: 0.95,
        color: ef.c1,
        color2: ef.c2,
        unlimited: true
      });
      bmIdx++;
    }
  }

  /* ==================== 5. MARTIAL ARTS, KUSHTI, KARATE & HUNTER MOVES ==================== */
  C.COMBAT_MOVES = [
    { id: 'karate_combo', icon: '🥋', name: 'Karate Lightning Combo', nameHi: 'कराटे कॉम्बो', damage: 52, range: 4.8, cooldown: 0.25, knockback: 3.4, color: 0x38e8ff },
    { id: 'kushti_throw', icon: '🤼', name: 'Kushti Slam Throw', nameHi: 'कुश्ती पटखनी', damage: 78, range: 4.5, cooldown: 0.55, knockback: 7.2, color: 0xf97316 },
    { id: 'kungfu_kick', icon: '🦵', name: '360° Tornado Kick', nameHi: '360° टॉरनेडो किक', damage: 64, range: 5.5, cooldown: 0.38, knockback: 5.4, color: 0xfacc15 },
    { id: 'hunter_dash', icon: '💨', name: 'Hunter Speed Dash-Kill', nameHi: 'हंटर स्पीड डैश', damage: 92, range: 9.5, cooldown: 0.65, knockback: 4.5, dashDist: 8.5, color: 0x2ee59d },
    { id: 'full_clear', icon: '⚡', name: 'Hunter 1-Tap Full Clear', nameHi: '1-टैप फ़ुल क्लियर', damage: 240, range: 22.0, cooldown: 12.0, knockback: 9.0, fullClear: true, color: 0xff2be6 }
  ];

  /* ==================== MERGE PRIMARY QUICK-CYCLE WEAPONS ==================== */
  C.WEAPONS = [C.BLADES[0], C.BLADES[17], C.ASTRAS[0], C.ASTRAS[20], C.ASTRAS[22]];

  C.getAllWeaponsCount = function () {
    return C.GUNS.length + C.BLADES.length + C.ASTRAS.length + C.BOMBS.length;
  };
})(window.CHAKRA);
