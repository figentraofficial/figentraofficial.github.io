/* ==========================================================================
   VARNOVYA: ASTRAGUARD v2 — MASTER GAME DATA
   8 Free Heroes + Boss MWOSA + 15 Worlds + World-Specific Active Villains
   ========================================================================== */

(function (global) {
  'use strict';

  const ASTRA_DATA = {
    VERSION: '2.0.0',
    GAME_TITLE: 'Varnovya: AstraGuard',
    LOGO_PATH: './logo.jpg',

    HUB_LINKS: {
      varnovyaHub: '../varnovya.html',
      figentraHome: '../index.html',
      chakravyuhTeaser: '../chakravyuh/'
    },

    // v2 Pro, Viral & Hatke Mode Defaults
    V2_CONFIG: {
      rewindSeconds: 5,
      rewindBufferFps: 30,
      closeCallRadius: 1.55,
      slowMoFactor: 0.32,
      slowMoDurationMs: 420,
      inputBufferMs: 160,
      coyoteTimeMs: 130,
      worldSegmentMeters: 380,
      bossEveryNWorlds: 3,
      midnightStartHour: 0,
      midnightEndHour: 4,
      lowBatteryThreshold: 0.20,
      riskLaneMultiplier: 2
    },

    // All 8 Playable Heroes (100% Free & Unlocked)
    // imgFallbacks ensures your existing heroes/*.jpg files load smoothly
    HEROES: [
      {
        id: 'veer',
        name: 'Commander Veer',
        title: 'Leader of AstraGuard',
        free: true,
        img: 'heroes/veer.jpg',
        imgFallbacks: ['heroes/commander_veer.jpg', 'heroes/commander-veer.jpg', 'heroes/CommanderVeer.jpg', './logo.jpg'],
        powerName: 'Chrono Shield',
        powerDesc: 'Sone ka Astra kavach — 5s tak har attack ko rok kar dushman ko peeche dhakelta hai.',
        powerDuration: 5.5,
        powerCooldown: 14,
        stats: { speed: 1.0, jump: 1.0, armor: 1.2 },
        model: {
          primary: '#1E2A3B',
          secondary: '#141519',
          accent: '#D4A84B',
          skin: '#C98E6B',
          hair: '#151518',
          emissive: '#F5C451',
          cape: '#19202B',
          shield: true,
          wings: false,
          horns: false,
          shell: false,
          antennae: false,
          blades: false,
          build: 'athletic'
        }
      },
      {
        id: 'raktkaal',
        name: 'Raktkaal',
        title: 'Crimson War Titan',
        free: true,
        img: 'heroes/raktkaal.jpg',
        imgFallbacks: ['heroes/Raktkaal.jpg', 'heroes/rakt_kaal.jpg', './logo.jpg'],
        powerName: 'Rakt Smash',
        powerDesc: 'Bhari takkar — raste ki rukawaton aur villains ko chaknachoor kar deta hai.',
        powerDuration: 5.0,
        powerCooldown: 15,
        stats: { speed: 0.96, jump: 0.95, armor: 1.4 },
        model: {
          primary: '#9E1B24',
          secondary: '#2B1418',
          accent: '#D4A84B',
          skin: '#8F1D21',
          hair: '#1A0B0D',
          emissive: '#FF4E2A',
          cape: false,
          shield: false,
          wings: false,
          horns: true,
          shell: false,
          antennae: false,
          blades: false,
          build: 'heavy'
        }
      },
      {
        id: 'garud',
        name: 'Garud Man',
        title: 'Sky Sentinel',
        free: true,
        img: 'heroes/garud.jpg',
        imgFallbacks: ['heroes/garudman.jpg', 'heroes/garud-man.jpg', 'heroes/garud_man.jpg', './logo.jpg'],
        powerName: 'Divya Udaan',
        powerDesc: 'Sunehre pankhon se upar ud kar zameeni attacks aur traps ke upar se nikal jata hai.',
        powerDuration: 5.2,
        powerCooldown: 15,
        stats: { speed: 1.05, jump: 1.18, armor: 1.0 },
        model: {
          primary: '#C89B3C',
          secondary: '#2A241A',
          accent: '#FFE08A',
          skin: '#B87D57',
          hair: '#241B12',
          emissive: '#FFD060',
          cape: false,
          shield: false,
          wings: 'eagle',
          horns: false,
          shell: false,
          antennae: false,
          blades: false,
          build: 'athletic'
        }
      },
      {
        id: 'blueshadow',
        name: 'Blue Shadow',
        title: 'Phantom Striker',
        free: true,
        img: 'heroes/blueshadow.jpg',
        imgFallbacks: ['heroes/blue_shadow.jpg', 'heroes/blue-shadow.jpg', 'heroes/BlueShadow.jpg', './logo.jpg'],
        powerName: 'Phantom Dash',
        powerDesc: 'Bijli si raftar aur shadow phase — aate hue attack ke aar-paar nikal jati hai.',
        powerDuration: 4.8,
        powerCooldown: 13,
        stats: { speed: 1.12, jump: 1.08, armor: 0.95 },
        model: {
          primary: '#142038',
          secondary: '#0D1321',
          accent: '#27B6FF',
          skin: '#D6A184',
          hair: '#1EA7FF',
          emissive: '#38CFFF',
          cape: false,
          shield: false,
          wings: false,
          horns: false,
          shell: false,
          antennae: false,
          blades: true,
          build: 'agile'
        }
      },
      {
        id: 'turtle',
        name: 'Turtle Man',
        title: 'Emerald Juggernaut',
        free: true,
        img: 'heroes/turtle.jpg',
        imgFallbacks: ['heroes/turtleman.jpg', 'heroes/turtle-man.jpg', 'heroes/turtle_man.jpg', './logo.jpg'],
        powerName: 'Vajra Shell',
        powerDesc: 'Abhedya kavach — sabhi projectiles aur side attacks ko wapas uchhaal deta hai.',
        powerDuration: 6.0,
        powerCooldown: 16,
        stats: { speed: 0.94, jump: 0.96, armor: 1.5 },
        model: {
          primary: '#2F6F3E',
          secondary: '#5D4B2A',
          accent: '#B59B57',
          skin: '#3B8249',
          hair: '#265933',
          emissive: '#6CE07F',
          cape: false,
          shield: false,
          wings: false,
          horns: false,
          shell: true,
          antennae: false,
          blades: false,
          build: 'heavy'
        }
      },
      {
        id: 'crow',
        name: 'Crow Man',
        title: 'Night Stalker',
        free: true,
        img: 'heroes/crow.jpg',
        imgFallbacks: ['heroes/crowman.jpg', 'heroes/crow-man.jpg', 'heroes/crow_man.jpg', './logo.jpg'],
        powerName: 'Shadow Flock',
        powerDesc: 'Kaale pankhon ka toofan — aas-paas ke coins kheenchta aur dushman ka nishana bigadta hai.',
        powerDuration: 5.5,
        powerCooldown: 14,
        stats: { speed: 1.06, jump: 1.1, armor: 1.0 },
        model: {
          primary: '#1E2129',
          secondary: '#111217',
          accent: '#7A869A',
          skin: '#2A2D36',
          hair: '#0D0E12',
          emissive: '#9CB2D4',
          cape: '#161820',
          shield: false,
          wings: 'crow',
          horns: false,
          shell: false,
          antennae: false,
          blades: true,
          build: 'agile'
        }
      },
      {
        id: 'chinta',
        name: 'Chinta Man',
        title: 'Hyper Tech Guardian',
        free: true,
        img: 'heroes/chinta.jpg',
        imgFallbacks: ['heroes/chintaman.jpg', 'heroes/chinta-man.jpg', 'heroes/chinta_man.jpg', './logo.jpg'],
        powerName: 'Astra Pulse',
        powerDesc: 'Seedha samne ki lane mein energy blast maar kar active villain ko uda deta hai.',
        powerDuration: 5.0,
        powerCooldown: 14,
        stats: { speed: 1.04, jump: 1.04, armor: 1.15 },
        model: {
          primary: '#B52222',
          secondary: '#D4A84B',
          accent: '#FFE58F',
          skin: '#B52222',
          hair: '#B52222',
          emissive: '#FFCC40',
          cape: false,
          shield: false,
          wings: false,
          horns: false,
          shell: false,
          antennae: true,
          blades: false,
          build: 'armored'
        }
      },
      {
        id: 'flygirl',
        name: 'Fly Girl',
        title: 'Luminous Glider',
        free: true,
        img: 'heroes/flygirl.jpg',
        imgFallbacks: ['heroes/fly_girl.jpg', 'heroes/fly-girl.jpg', 'heroes/FlyGirl.jpg', './logo.jpg'],
        powerName: 'Solar Glide',
        powerDesc: 'Hawa mein halki udaan + coin magnet — khatarnak traps par aaram se glide karti hai.',
        powerDuration: 5.8,
        powerCooldown: 14,
        stats: { speed: 1.08, jump: 1.2, armor: 0.95 },
        model: {
          primary: '#232018',
          secondary: '#D4A84B',
          accent: '#FFE27A',
          skin: '#CFA07E',
          hair: '#3A2314',
          emissive: '#FFD95A',
          cape: false,
          shield: false,
          wings: 'butterfly',
          horns: false,
          shell: false,
          antennae: false,
          blades: false,
          build: 'agile'
        }
      }
    ],

    // Immortal Boss MWOSA
    BOSS: {
      id: 'mwosa',
      name: 'Immortal Boss MWOSA',
      title: 'Destroyer of Realms',
      img: 'heroes/mwosa.jpg',
      imgFallbacks: ['heroes/boss_mwosa.jpg', 'heroes/boss-mwosa.jpg', 'heroes/MWOSA.jpg', './logo.jpg'],
      baseHp: 4,
      durationSeconds: 18,
      model: {
        primary: '#1E212B',
        secondary: '#0E1016',
        accent: '#D4A84B',
        eyeGlow: '#FF2430'
      },
      attacks: [
        { id: 'orb_barrage', label: 'DARK ORB BARRAGE', telegraphMs: 950, counterable: true },
        { id: 'lane_crush', label: 'MWOSA SLAM', telegraphMs: 1050, counterable: false },
        { id: 'shadow_slash', label: 'REALM SLASH', telegraphMs: 950, counterable: true }
      ]
    },

    /* ======================================================================
       15 WORLDS — TIME-TRAVEL + MULTIVERSE
       Neon STRICTLY limited to Futuristic Cyber City (and subtle holo in AI)
       Every world has natural/authentic lighting + active attacking villains
       ====================================================================== */
    WORLDS: [
      {
        id: 'indian_village',
        index: 1,
        name: 'Indian Village',
        subtitle: 'Gaon Ki Mitti & Khet',
        era: 'earth',
        audioTheme: 'village',
        lighting: {
          skyTop: '#4A8FE7',
          skyBottom: '#F5C98B',
          fogColor: '#E8CFA8',
          fogDensity: 0.011,
          sunColor: '#FFE4B5',
          sunIntensity: 1.35,
          ambientColor: '#C4A882',
          ambientIntensity: 0.72,
          rimColor: '#FFB347',
          rimIntensity: 0.85,
          isNeon: false
        },
        road: {
          textureType: 'dirt_village',
          primary: '#9B7653',
          secondary: '#7C5A3B',
          lineColor: '#C9A87C',
          shoulderColor: '#4E7A38',
          propStyle: 'village'
        },
        weather: 'dust',
        villains: [
          {
            id: 'dacoit',
            name: 'Shadow Dacoit',
            modelType: 'humanoid_bandit',
            color: '#3B2C26',
            accent: '#B83227',
            attackType: 'side_charge',
            telegraphMs: 1000,
            telegraphText: 'DACOIT AMBUSH!',
            dodgeHint: 'SWIPE LANE'
          },
          {
            id: 'wild_boar',
            name: 'Wild Boar',
            modelType: 'beast_low',
            color: '#4F3A2D',
            accent: '#E8DEC8',
            attackType: 'mud_rush',
            telegraphMs: 950,
            telegraphText: 'BOAR CHARGE!',
            dodgeHint: 'JUMP'
          }
        ]
      },
      {
        id: 'desi_town',
        index: 2,
        name: 'Desi Town',
        subtitle: 'Bazaar & Shaam Ki Galiyan',
        era: 'earth',
        audioTheme: 'town',
        lighting: {
          skyTop: '#36588A',
          skyBottom: '#E99B62',
          fogColor: '#D6A17A',
          fogDensity: 0.012,
          sunColor: '#FFC480',
          sunIntensity: 1.25,
          ambientColor: '#9E8574',
          ambientIntensity: 0.68,
          rimColor: '#FF9E44',
          rimIntensity: 0.9,
          isNeon: false
        },
        road: {
          textureType: 'asphalt_worn',
          primary: '#4A4B50',
          secondary: '#37383C',
          lineColor: '#E6C25A',
          shoulderColor: '#9B7C5E',
          propStyle: 'town'
        },
        weather: 'dust',
        villains: [
          {
            id: 'street_goon',
            name: 'Street Goon',
            modelType: 'humanoid_thug',
            color: '#2B303A',
            accent: '#D97724',
            attackType: 'barricade_throw',
            telegraphMs: 1000,
            telegraphText: 'BARRICADE INCOMING!',
            dodgeHint: 'JUMP / SWIPE'
          },
          {
            id: 'auto_drifter',
            name: 'Rogue Auto-Drifter',
            modelType: 'vehicle_auto',
            color: '#1E6B42',
            accent: '#F2C12E',
            attackType: 'lane_swerve',
            telegraphMs: 1050,
            telegraphText: 'AUTO DRIFT SWERVE!',
            dodgeHint: 'SWIPE FAST'
          }
        ]
      },
      {
        id: 'indian_mega_city',
        index: 3,
        name: 'Indian Mega City',
        subtitle: 'Flyover & Metro Skyline',
        era: 'earth',
        audioTheme: 'megacity',
        lighting: {
          skyTop: '#233B63',
          skyBottom: '#B57B5A',
          fogColor: '#8B7973',
          fogDensity: 0.012,
          sunColor: '#FFD19C',
          sunIntensity: 1.2,
          ambientColor: '#7E8799',
          ambientIntensity: 0.68,
          rimColor: '#F5B65B',
          rimIntensity: 0.95,
          isNeon: false
        },
        road: {
          textureType: 'asphalt_highway',
          primary: '#353840',
          secondary: '#262930',
          lineColor: '#F0F2F5',
          shoulderColor: '#666B75',
          propStyle: 'megacity'
        },
        weather: 'none',
        villains: [
          {
            id: 'hijack_drone',
            name: 'Armored Hijack Drone',
            modelType: 'drone_heavy',
            color: '#2F3640',
            accent: '#E84118',
            attackType: 'aerial_lock',
            telegraphMs: 1000,
            telegraphText: 'DRONE LOCK-ON!',
            dodgeHint: 'SLIDE / SWIPE'
          },
          {
            id: 'cyber_bandit',
            name: 'City Bandit',
            modelType: 'humanoid_armored',
            color: '#222831',
            accent: '#D4A84B',
            attackType: 'fast_dash',
            telegraphMs: 950,
            telegraphText: 'BANDIT DASH!',
            dodgeHint: 'SWIPE'
          }
        ]
      },
      {
        id: 'global_world_city',
        index: 4,
        name: 'Global World City',
        subtitle: 'International Express Bridge',
        era: 'earth',
        audioTheme: 'global',
        lighting: {
          skyTop: '#2A4D7A',
          skyBottom: '#A6C4DF',
          fogColor: '#98B2C9',
          fogDensity: 0.010,
          sunColor: '#FFF5E1',
          sunIntensity: 1.3,
          ambientColor: '#8CA0B5',
          ambientIntensity: 0.72,
          rimColor: '#FFE1A8',
          rimIntensity: 0.85,
          isNeon: false
        },
        road: {
          textureType: 'asphalt_clean',
          primary: '#2F333A',
          secondary: '#23272D',
          lineColor: '#F5C842',
          shoulderColor: '#7A828E',
          propStyle: 'global'
        },
        weather: 'rain',
        villains: [
          {
            id: 'mercenary',
            name: 'Tactical Mercenary',
            modelType: 'humanoid_tactical',
            color: '#2C332E',
            accent: '#C94038',
            attackType: 'shock_grenade',
            telegraphMs: 1000,
            telegraphText: 'SHOCK GRENADE!',
            dodgeHint: 'SWIPE CLEAR'
          },
          {
            id: 'armored_van',
            name: 'Armored Van',
            modelType: 'vehicle_van',
            color: '#232A34',
            accent: '#C0C8D2',
            attackType: 'double_block',
            telegraphMs: 1100,
            telegraphText: 'AMBUSH BLOCKADE!',
            dodgeHint: 'FIND GAP'
          }
        ]
      },
      {
        id: 'dinosaur_kaal',
        index: 5,
        name: 'Dinosaur Kaal',
        subtitle: 'Jurassic Jungle & Volcano',
        era: 'time_travel',
        audioTheme: 'dino',
        lighting: {
          skyTop: '#3E5F3E',
          skyBottom: '#D98C4A',
          fogColor: '#9E8A5D',
          fogDensity: 0.014,
          sunColor: '#FFCC7A',
          sunIntensity: 1.3,
          ambientColor: '#7A8756',
          ambientIntensity: 0.68,
          rimColor: '#FF7E36',
          rimIntensity: 0.95,
          isNeon: false
        },
        road: {
          textureType: 'jungle_mud',
          primary: '#634A32',
          secondary: '#473422',
          lineColor: '#7D6644',
          shoulderColor: '#2E5929',
          propStyle: 'dino'
        },
        weather: 'embers',
        villains: [
          {
            id: 'trex',
            name: 'T-Rex Predator',
            modelType: 'dino_trex',
            color: '#4F5D32',
            accent: '#D9A74A',
            attackType: 'chase_roar',
            telegraphMs: 1050,
            telegraphText: 'T-REX STOMP!',
            dodgeHint: 'JUMP / SWIPE'
          },
          {
            id: 'raptor',
            name: 'Hunter Raptor',
            modelType: 'dino_raptor',
            color: '#6E4C2B',
            accent: '#C43A27',
            attackType: 'leap_ambush',
            telegraphMs: 950,
            telegraphText: 'RAPTOR LEAP!',
            dodgeHint: 'SWIPE LANE'
          },
          {
            id: 'pterosaur',
            name: 'Flying Pterosaur',
            modelType: 'dino_flyer',
            color: '#5E4B3C',
            accent: '#C87638',
            attackType: 'sky_dive',
            telegraphMs: 1000,
            telegraphText: 'PTEROSAUR DIVE!',
            dodgeHint: 'SLIDE'
          }
        ]
      },
      {
        id: 'pashan_kaal',
        index: 6,
        name: 'Pashan Kaal',
        subtitle: 'Adimanav Gufa & Stone Valley',
        era: 'time_travel',
        audioTheme: 'stone',
        lighting: {
          skyTop: '#5E7C9C',
          skyBottom: '#E0B27B',
          fogColor: '#C4A57E',
          fogDensity: 0.013,
          sunColor: '#FFD699',
          sunIntensity: 1.32,
          ambientColor: '#9C886F',
          ambientIntensity: 0.7,
          rimColor: '#FF8C42',
          rimIntensity: 0.9,
          isNeon: false
        },
        road: {
          textureType: 'stone_trail',
          primary: '#7D6F5E',
          secondary: '#594E41',
          lineColor: '#A6957E',
          shoulderColor: '#69533B',
          propStyle: 'stone'
        },
        weather: 'embers',
        villains: [
          {
            id: 'adimanav',
            name: 'Adimanav Hunter',
            modelType: 'caveman_spear',
            color: '#7A4F32',
            accent: '#D9C8A9',
            attackType: 'spear_throw',
            telegraphMs: 1000,
            telegraphText: 'BHAALA ATTACK!',
            dodgeHint: 'SWIPE / SLIDE'
          },
          {
            id: 'boulder_roller',
            name: 'Giant Rolling Boulder',
            modelType: 'boulder',
            color: '#6E665C',
            accent: '#423D37',
            attackType: 'rolling_boulder',
            telegraphMs: 1050,
            telegraphText: 'PATTHAR ROLLING!',
            dodgeHint: 'SWIPE LANE'
          }
        ]
      },
      {
        id: 'king_ka_kaal',
        index: 7,
        name: 'King Ka Kaal',
        subtitle: 'Shahi Qila & Yuddh Darbar',
        era: 'time_travel',
        audioTheme: 'king',
        lighting: {
          skyTop: '#2D3B5E',
          skyBottom: '#D99B52',
          fogColor: '#B58958',
          fogDensity: 0.012,
          sunColor: '#FFD17D',
          sunIntensity: 1.28,
          ambientColor: '#8F775C',
          ambientIntensity: 0.68,
          rimColor: '#F5B841',
          rimIntensity: 1.0,
          isNeon: false
        },
        road: {
          textureType: 'royal_cobble',
          primary: '#736556',
          secondary: '#52463A',
          lineColor: '#D4A84B',
          shoulderColor: '#8C2D2D',
          propStyle: 'king'
        },
        weather: 'embers',
        villains: [
          {
            id: 'evil_king',
            name: 'Evil King',
            modelType: 'royal_king',
            color: '#5C1620',
            accent: '#D4A84B',
            attackType: 'mace_strike',
            telegraphMs: 1050,
            telegraphText: 'KING GADA STRIKE!',
            dodgeHint: 'JUMP / SWIPE'
          },
          {
            id: 'shahi_sainik',
            name: 'Shahi Ghudsawar',
            modelType: 'royal_knight',
            color: '#464C59',
            accent: '#C99B3B',
            attackType: 'cavalry_charge',
            telegraphMs: 1000,
            telegraphText: 'SAINIK CHARGE!',
            dodgeHint: 'SWIPE FAST'
          },
          {
            id: 'royal_archer',
            name: 'Arrow Volley',
            modelType: 'projectile_arrows',
            color: '#4A3423',
            accent: '#FF6B2B',
            attackType: 'arrow_rain',
            telegraphMs: 950,
            telegraphText: 'TEERON KI BAARISH!',
            dodgeHint: 'SLIDE / SWIPE'
          }
        ]
      },
      {
        id: 'cartooni_duniya',
        index: 8,
        name: 'Cartooni Duniya',
        subtitle: 'Comic Bounce Kingdom',
        era: 'unique',
        audioTheme: 'cartoon',
        lighting: {
          skyTop: '#2FA8FF',
          skyBottom: '#FFF1A6',
          fogColor: '#BCE6FF',
          fogDensity: 0.008,
          sunColor: '#FFFFFF',
          sunIntensity: 1.45,
          ambientColor: '#D6EBFF',
          ambientIntensity: 0.85,
          rimColor: '#FFCC00',
          rimIntensity: 0.9,
          isNeon: false
        },
        road: {
          textureType: 'cartoon_road',
          primary: '#566478',
          secondary: '#3C4757',
          lineColor: '#FFE033',
          shoulderColor: '#4CD137',
          propStyle: 'cartoon'
        },
        weather: 'confetti',
        villains: [
          {
            id: 'toon_goon',
            name: 'Toon Goon',
            modelType: 'toon_bandit',
            color: '#E84118',
            accent: '#FBC531',
            attackType: 'anvil_drop',
            telegraphMs: 1000,
            telegraphText: 'GIANT ANVIL DROP!',
            dodgeHint: 'SWIPE LANE'
          },
          {
            id: 'spring_trap',
            name: 'Giant Boxing Glove',
            modelType: 'toon_glove',
            color: '#D62828',
            accent: '#FFFFFF',
            attackType: 'boxing_punch',
            telegraphMs: 950,
            telegraphText: 'BOING PUNCH!',
            dodgeHint: 'SLIDE / SWIPE'
          }
        ]
      },
      {
        id: 'vegetable_duniya',
        index: 9,
        name: 'Vegetable Duniya',
        subtitle: 'Sabzi Kingdom & Broccoli Jungle',
        era: 'unique',
        audioTheme: 'veggie',
        lighting: {
          skyTop: '#48A868',
          skyBottom: '#E9F2A2',
          fogColor: '#CBE6A8',
          fogDensity: 0.010,
          sunColor: '#FFF7C2',
          sunIntensity: 1.38,
          ambientColor: '#B8D99C',
          ambientIntensity: 0.78,
          rimColor: '#F59E0B',
          rimIntensity: 0.85,
          isNeon: false
        },
        road: {
          textureType: 'veggie_path',
          primary: '#6D8C3F',
          secondary: '#526E2B',
          lineColor: '#F28C28',
          shoulderColor: '#3A7D44',
          propStyle: 'veggie'
        },
        weather: 'spores',
        villains: [
          {
            id: 'angry_baingan',
            name: 'Gusse Wala Baingan',
            modelType: 'veggie_baingan',
            color: '#5B2378',
            accent: '#49A03A',
            attackType: 'charge_ram',
            telegraphMs: 950,
            telegraphText: 'BAINGAN TACKLE!',
            dodgeHint: 'JUMP / SWIPE'
          },
          {
            id: 'mirchi_bomber',
            name: 'Mirchi Bomber',
            modelType: 'veggie_mirchi',
            color: '#D92626',
            accent: '#429E32',
            attackType: 'chili_bomb',
            telegraphMs: 1000,
            telegraphText: 'TEEKHA MIRCHI BOMB!',
            dodgeHint: 'SWIPE CLEAR'
          },
          {
            id: 'kaddu_golem',
            name: 'Kaddu Golem',
            modelType: 'veggie_kaddu',
            color: '#E67E22',
            accent: '#3B6E22',
            attackType: 'pumpkin_roll',
            telegraphMs: 1050,
            telegraphText: 'KADDU ROLL!',
            dodgeHint: 'SWIPE LANE'
          }
        ]
      },
      {
        id: 'horror_duniya',
        index: 10,
        name: 'Horror Duniya',
        subtitle: 'Bhootiya Jungle — Chakravyuh Teaser',
        era: 'unique',
        audioTheme: 'horror',
        lighting: {
          skyTop: '#0E131F',
          skyBottom: '#2B3647',
          fogColor: '#25303D',
          fogDensity: 0.022,
          sunColor: '#C5D8F0',
          sunIntensity: 0.85,
          ambientColor: '#3B4859',
          ambientIntensity: 0.52,
          rimColor: '#98B8D9',
          rimIntensity: 0.95,
          isNeon: false
        },
        road: {
          textureType: 'horror_stone',
          primary: '#2E333B',
          secondary: '#1D2126',
          lineColor: '#566270',
          shoulderColor: '#1E2623',
          propStyle: 'horror'
        },
        weather: 'fog',
        villains: [
          {
            id: 'udta_bhoot',
            name: 'Udta Bhoot',
            modelType: 'horror_ghost',
            color: '#D8E6F2',
            accent: '#597D99',
            attackType: 'fog_jumpscare',
            telegraphMs: 950,
            telegraphText: 'BHOOT SWOOP!',
            dodgeHint: 'SLIDE / SWIPE'
          },
          {
            id: 'kankaal_hand',
            name: 'Kankaal & Shadow Hand',
            modelType: 'horror_skeleton',
            color: '#CFC8B8',
            accent: '#232830',
            attackType: 'ground_grab',
            telegraphMs: 1000,
            telegraphText: 'SHADOW GRAB!',
            dodgeHint: 'JUMP'
          }
        ]
      },
      {
        id: 'robotic_duniya',
        index: 11,
        name: 'Robotic Duniya',
        subtitle: 'Heavy Steel Mega Factory',
        era: 'unique',
        audioTheme: 'robot',
        lighting: {
          skyTop: '#292D34',
          skyBottom: '#6B5847',
          fogColor: '#4A4642',
          fogDensity: 0.014,
          sunColor: '#FFB86C',
          sunIntensity: 1.15,
          ambientColor: '#696F78',
          ambientIntensity: 0.62,
          rimColor: '#FF8A2B',
          rimIntensity: 1.05,
          isNeon: false
        },
        road: {
          textureType: 'industrial_steel',
          primary: '#4A5058',
          secondary: '#31363D',
          lineColor: '#E5A93B',
          shoulderColor: '#5C4033',
          propStyle: 'robot'
        },
        weather: 'sparks',
        villains: [
          {
            id: 'iron_mech',
            name: 'Heavy Iron Mech',
            modelType: 'mech_heavy',
            color: '#5B6470',
            accent: '#E67E22',
            attackType: 'crusher_slam',
            telegraphMs: 1050,
            telegraphText: 'CRUSHER ARM SLAM!',
            dodgeHint: 'SWIPE LANE'
          },
          {
            id: 'drill_bot',
            name: 'Drill-Bot',
            modelType: 'mech_drill',
            color: '#434A54',
            accent: '#F5B041',
            attackType: 'ground_drill',
            telegraphMs: 1000,
            telegraphText: 'DRILL SHOCKWAVE!',
            dodgeHint: 'JUMP'
          }
        ]
      },
      {
        id: 'cyber_city',
        index: 12,
        name: 'Futuristic Cyber City',
        subtitle: 'Neon Skyline Express',
        era: 'future',
        audioTheme: 'cyber',
        lighting: {
          skyTop: '#0B1026',
          skyBottom: '#2B1B4D',
          fogColor: '#191438',
          fogDensity: 0.014,
          sunColor: '#7BE3FF',
          sunIntensity: 1.0,
          ambientColor: '#3C366B',
          ambientIntensity: 0.62,
          rimColor: '#00F0FF',
          rimIntensity: 1.25,
          isNeon: true
        },
        road: {
          textureType: 'cyber_neon',
          primary: '#191D2E',
          secondary: '#111424',
          lineColor: '#00E5FF',
          shoulderColor: '#FF2E88',
          propStyle: 'cyber'
        },
        weather: 'rain',
        villains: [
          {
            id: 'laser_hunter',
            name: 'Laser Hunter',
            modelType: 'cyber_hunter',
            color: '#1A2038',
            accent: '#00F0FF',
            attackType: 'beam_sweep',
            telegraphMs: 1000,
            telegraphText: 'LASER SWEEP!',
            dodgeHint: 'JUMP / SLIDE'
          },
          {
            id: 'hover_turret',
            name: 'Neon Hover-Turret',
            modelType: 'cyber_turret',
            color: '#251C3D',
            accent: '#FF2E88',
            attackType: 'blink_strike',
            telegraphMs: 950,
            telegraphText: 'TURRET BLINK!',
            dodgeHint: 'SWIPE FAST'
          }
        ]
      },
      {
        id: 'ai_duniya',
        index: 13,
        name: 'AI Duniya',
        subtitle: 'Neural Code Realm',
        era: 'unique',
        audioTheme: 'ai',
        lighting: {
          skyTop: '#0C1C26',
          skyBottom: '#1B3F4C',
          fogColor: '#132E38',
          fogDensity: 0.013,
          sunColor: '#98F5E1',
          sunIntensity: 1.05,
          ambientColor: '#35606E',
          ambientIntensity: 0.64,
          rimColor: '#38BDF8',
          rimIntensity: 1.1,
          isNeon: 'subtle'
        },
        road: {
          textureType: 'ai_circuit',
          primary: '#142630',
          secondary: '#0E1B24',
          lineColor: '#38E8B0',
          shoulderColor: '#25708A',
          propStyle: 'ai'
        },
        weather: 'code',
        villains: [
          {
            id: 'glitch_virus',
            name: 'Glitch Virus',
            modelType: 'ai_glitch',
            color: '#1F3A4D',
            accent: '#FF4757',
            attackType: 'glitch_wave',
            telegraphMs: 1000,
            telegraphText: 'GLITCH WAVE!',
            dodgeHint: 'SWIPE LANE'
          },
          {
            id: 'rogue_ai_core',
            name: 'Rogue AI Firewall',
            modelType: 'ai_core',
            color: '#182C38',
            accent: '#38E8B0',
            attackType: 'firewall_pop',
            telegraphMs: 950,
            telegraphText: 'FIREWALL POP-UP!',
            dodgeHint: 'JUMP / SLIDE'
          }
        ]
      },
      {
        id: 'other_planet',
        index: 14,
        name: 'Other Planet',
        subtitle: 'Twin-Sun Alien Crag',
        era: 'planet',
        audioTheme: 'alien',
        lighting: {
          skyTop: '#4A2346',
          skyBottom: '#D66D4B',
          fogColor: '#944D4D',
          fogDensity: 0.013,
          sunColor: '#FFAC6E',
          sunIntensity: 1.25,
          ambientColor: '#825163',
          ambientIntensity: 0.66,
          rimColor: '#F59E56',
          rimIntensity: 0.95,
          isNeon: false
        },
        road: {
          textureType: 'alien_crater',
          primary: '#6E3B42',
          secondary: '#4D262E',
          lineColor: '#B57A5C',
          shoulderColor: '#59335E',
          propStyle: 'alien'
        },
        weather: 'spores',
        villains: [
          {
            id: 'alien_beast',
            name: 'Alien Stalker Beast',
            modelType: 'alien_beast',
            color: '#4E2A5C',
            accent: '#D98E32',
            attackType: 'ground_erupt',
            telegraphMs: 1000,
            telegraphText: 'CRATER ERUPTION!',
            dodgeHint: 'JUMP / SWIPE'
          },
          {
            id: 'acid_crawler',
            name: 'Acid Crawler',
            modelType: 'alien_crawler',
            color: '#3B4D2B',
            accent: '#A8D94A',
            attackType: 'acid_spit',
            telegraphMs: 950,
            telegraphText: 'ACID SPIT!',
            dodgeHint: 'SWIPE CLEAR'
          }
        ]
      },
      {
        id: 'space_multiverse',
        index: 15,
        name: 'Space Multiverse',
        subtitle: 'Cosmic Starbridge',
        era: 'cosmic',
        audioTheme: 'space',
        lighting: {
          skyTop: '#070914',
          skyBottom: '#1C2242',
          fogColor: '#10152B',
          fogDensity: 0.009,
          sunColor: '#E5ECFF',
          sunIntensity: 1.15,
          ambientColor: '#485278',
          ambientIntensity: 0.6,
          rimColor: '#D4A84B',
          rimIntensity: 1.1,
          isNeon: false
        },
        road: {
          textureType: 'space_bridge',
          primary: '#232942',
          secondary: '#15192B',
          lineColor: '#D4A84B',
          shoulderColor: '#3B4670',
          propStyle: 'space'
        },
        weather: 'stars',
        villains: [
          {
            id: 'gravity_orb',
            name: 'Gravity Orb',
            modelType: 'cosmic_orb',
            color: '#2B224D',
            accent: '#D4A84B',
            attackType: 'gravity_pull',
            telegraphMs: 1050,
            telegraphText: 'GRAVITY PULL!',
            dodgeHint: 'SWIPE AWAY'
          },
          {
            id: 'cosmic_reaper',
            name: 'Cosmic Reaper',
            modelType: 'cosmic_reaper',
            color: '#191C2B',
            accent: '#E04F5F',
            attackType: 'energy_slash',
            telegraphMs: 950,
            telegraphText: 'COSMIC SLASH!',
            dodgeHint: 'SLIDE / JUMP'
          }
        ]
      }
    ],

    // Helper: Get hero by ID safely
    getHero: function (id) {
      return this.HEROES.find((h) => h.id === id) || this.HEROES[0];
    },

    // Helper: Get world by index (loops cleanly across all 15 worlds)
    getWorldByIndex: function (idx) {
      const len = this.WORLDS.length;
      return this.WORLDS[((idx % len) + len) % len];
    },

    // Helper: Safe image fallback handler for UI cards
    attachHeroImage: function (imgEl, heroObj) {
      if (!imgEl || !heroObj) return;
      const list = [heroObj.img].concat(heroObj.imgFallbacks || []);
      let ptr = 0;
      imgEl.onerror = function () {
        ptr += 1;
        if (ptr < list.length) {
          imgEl.src = list[ptr];
        } else {
          imgEl.onerror = null;
        }
      };
      imgEl.src = list[0];
    }
  };

  global.ASTRA_DATA = ASTRA_DATA;
})(window);
