/* Varnovya: AstraGuard - Complete Game Data (EN + HI) | A Figentra Game */
window.AG_DATA = (() => {
  const HEROES = [
    {
      id: 'veer',
      img: './heroes/veer.jpg',
      name: { en: 'Commander Veer', hi: 'कमांडर वीर' },
      title: { en: 'Digital Shield Guardian', hi: 'डिजिटल ढाल रक्षक' },
      powerName: { en: 'Chrono Watch Shield', hi: 'डिजिटल घड़ी ढाल' },
      powerDesc: {
        en: 'Summons golden energy shield from his watch to block hits & smash enemies ahead.',
        hi: 'घड़ी से सुनहरी डिजिटल ढाल बनाकर वार रोकता है और आगे के दुश्मनों को उड़ाता है।'
      },
      shout: { en: 'SHIELD ON!', hi: 'कवच ऑन!' },
      comboAstra: 'chakra',
      sfx: 'shieldClang',
      color: 0xfacc15,
      suit: 0x334155,
      accent: 0xf59e0b,
      skin: 0xe6b89c,
      hair: 0x1c1917,
      style: 'shield',
      stats: { speed: 1.0, jump: 1.0, shieldSec: 7.5, cd: 10 }
    },
    {
      id: 'raktkaal',
      img: './heroes/raktkaal.jpg',
      name: { en: 'Raktkaal', hi: 'रक्तकाल' },
      title: { en: 'Unstoppable Red Titan', hi: 'अजेय लाल महाबली' },
      powerName: { en: 'Titan Rage Smash', hi: 'रक्तकाल रेज स्मैश' },
      powerDesc: {
        en: 'Enters invincible rage mode—smashes straight through aliens, barriers & golems!',
        hi: 'गुस्से के रेज मोड में अजेय होकर बैरियर, गोलेम और एलियंस को सीधा तोड़ता निकलता है!'
      },
      shout: { en: 'RAKTKAAL SMASH!', hi: 'रक्तकाल स्मैश!' },
      comboAstra: 'gada',
      sfx: 'roar',
      color: 0xef4444,
      suit: 0xdc2626,
      accent: 0x18181b,
      skin: 0xdc2626,
      hair: 0x0f0f0f,
      style: 'titan',
      stats: { speed: 0.96, jump: 1.06, rageSec: 7.0, cd: 12 }
    },
    {
      id: 'garud',
      img: './heroes/garud.jpg',
      name: { en: 'Garud Man', hi: 'गरुड़ मैन' },
      title: { en: 'Armored Sky Striker', hi: 'आसमानी कवच योद्धा' },
      powerName: { en: 'Golden Wing Flight', hi: 'गरुड़ उड़ान व ब्लास्ट' },
      powerDesc: {
        en: 'Soars above obstacles with golden mechanical wings & fires sky energy blasts!',
        hi: 'सुनहरे मैकेनिकल पंखों से ऊपर उड़ता है और हवा से एनर्जी ब्लास्ट दागता है!'
      },
      shout: { en: 'SKY STRIKE!', hi: 'गरुड़ प्रहार!' },
      comboAstra: 'vajra',
      sfx: 'wingBoost',
      color: 0xf59e0b,
      suit: 0x111827,
      accent: 0xeab308,
      skin: 0xe2b192,
      hair: 0x111111,
      style: 'wings',
      stats: { speed: 1.04, jump: 1.12, flySec: 6.5, cd: 11 }
    },
    {
      id: 'blueshadow',
      img: './heroes/blueshadow.jpg',
      name: { en: 'Blue Shadow', hi: 'ब्लू शेडो' },
      title: { en: 'Stealth Gadget Assassin', hi: 'साइलेंट गैजेट योद्धा' },
      powerName: { en: 'Shadow Blade Dash', hi: 'शेडो ब्लेड डैश' },
      powerDesc: {
        en: 'Unleashes hidden suit weapons for lightning dash strikes & 2x gold magnet!',
        hi: 'सूट के छिपे हथियारों से बिजली-सा डैश अटैक करती है और सोना खींचती है!'
      },
      shout: { en: 'SHADOW STRIKE!', hi: 'शेडो वार!' },
      comboAstra: 'katar',
      sfx: 'bladeDash',
      color: 0x3b82f6,
      suit: 0x0f172a,
      accent: 0x2563eb,
      skin: 0xf1cbb5,
      hair: 0x1d4ed8,
      style: 'stealth',
      stats: { speed: 1.08, jump: 1.05, dashSec: 6.0, cd: 9 }
    },
    {
      id: 'turtle',
      img: './heroes/turtle.jpg',
      name: { en: 'Turtle Man', hi: 'टर्टल मैन' },
      title: { en: 'Armored Shell Crusher', hi: 'कवच बॉल योद्धा' },
      powerName: { en: 'Spinning Shell Ball', hi: 'स्पिनिंग शेल अटैक' },
      powerDesc: {
        en: 'Curls into an unbreakable glowing shell ball, bouncing high & crushing everything!',
        hi: 'चमकती कछुआ शेल बॉल बनकर ऊँची छलांग लगाता है और सब कुछ चकनाचूर कर देता है!'
      },
      shout: { en: 'SHELL CRUSH!', hi: 'शेल बॉल अटैक!' },
      comboAstra: 'bhala',
      sfx: 'shellSpin',
      color: 0x22c55e,
      suit: 0x14532d,
      accent: 0xeab308,
      skin: 0xe2b192,
      hair: 0x171717,
      style: 'shell',
      stats: { speed: 1.0, jump: 1.18, shellSec: 7.0, cd: 10 }
    },
    {
      id: 'crow',
      img: './heroes/crow.jpg',
      name: { en: 'Crow Man', hi: 'क्रो मैन' },
      title: { en: 'Sonic Dark Tactician', hi: 'सोनिक डार्क योद्धा' },
      powerName: { en: 'Sonic Screech Swarm', hi: 'सोनिक चीख व कौवा झुंड' },
      powerDesc: {
        en: 'Unleashes shattering sonic scream & dark crow swarm to trap and clear all lanes!',
        hi: 'गूँजती सोनिक चीख और कौवों के झुंड से तीनों लेन के दुश्मनों को जाल में फँसाता है!'
      },
      shout: { en: 'SONIC SCREAM!', hi: 'सोनिक चीख!' },
      comboAstra: 'shankh',
      sfx: 'screech',
      color: 0x94a3b8,
      suit: 0x090d16,
      accent: 0x38bdf8,
      skin: 0xe0b69d,
      hair: 0x09090b,
      style: 'crow',
      stats: { speed: 1.03, jump: 1.06, sonicSec: 6.0, cd: 10 }
    },
    {
      id: 'chinta',
      img: './heroes/chinta.jpg',
      name: { en: 'Chinta Man', hi: 'चींटा मैन' },
      title: { en: 'Quantum Swarm Striker', hi: 'चींटा झुंड योद्धा' },
      powerName: { en: 'Micro Size & Ant Blast', hi: 'साइज शिफ्ट व चींटा ब्लास्ट' },
      powerDesc: {
        en: 'Shrinks tiny to zip under traps while releasing an explosive swarm of cyber-ants!',
        hi: 'छोटा होकर ट्रैप्स के नीचे से निकलता है और चींटियों के झुंड से दुश्मनों को उड़ाता है!'
      },
      shout: { en: 'SWARM BLAST!', hi: 'चींटा ब्लास्ट!' },
      comboAstra: 'dhanush',
      sfx: 'swarmBlast',
      color: 0xf43f5e,
      suit: 0x18181b,
      accent: 0xe11d48,
      skin: 0x27272a,
      hair: 0x000000,
      style: 'ant',
      stats: { speed: 1.05, jump: 1.04, swarmSec: 6.5, cd: 10 }
    },
    {
      id: 'flygirl',
      img: './heroes/flygirl.jpg',
      name: { en: 'Fly Girl', hi: 'फ्लाई गर्ल' },
      title: { en: 'Cosmic Butterfly Queen', hi: 'तितली उड़ान नायिका' },
      powerName: { en: 'Mohini Flight Wave', hi: 'मोहिनी उड़ान वेव' },
      powerDesc: {
        en: 'Glides high on glowing blue butterfly wings & charms enemies into a freeze trance!',
        hi: 'नीले तितली पंखों से ऊँची उड़ान भरती है और मोहिनी लहर से दुश्मनों को स्तब्ध करती है!'
      },
      shout: { en: 'MOHINI WAVE!', hi: 'मोहिनी लहर!' },
      comboAstra: 'bansuri',
      sfx: 'charmWave',
      color: 0x06b6d4,
      suit: 0x0b132b,
      accent: 0x38bdf8,
      skin: 0xf0c7b0,
      hair: 0x1e1b18,
      style: 'butterfly',
      stats: { speed: 1.04, jump: 1.14, flySec: 7.0, cd: 11 }
    }
  ];

  const MWOSA = {
    id: 'mwosa',
    img: './heroes/mwosa.jpg',
    name: { en: 'MWOSA', hi: 'मुआसा (MWOSA)' },
    title: { en: 'Immortal Cosmic Warlord', hi: 'अमर ब्रह्मांड खलनायक' },
    lines: {
      enter: {
        en: ['MWOSA HAS ARRIVED!', 'HAND OVER THE COSMIC GEMS!', 'NO WORLD CAN HIDE FROM MWOSA!'],
        hi: ['मुआसा आ गया है!', 'सारी मणियाँ मेरे हवाले कर दो!', 'कोई दुनिया मुआसा से नहीं बच सकती!']
      },
      retreat: {
        en: ['I AM IMMORTAL... I WILL RETURN!', 'THIS IS ONLY THE BEGINNING!'],
        hi: ['मैं अमर हूँ... फिर लौटूँगा!', 'यह तो बस शुरुआत है!']
      }
    }
  };

  const WORLDS = [
    {
      id: 'village',
      icon: '🌾',
      name: { en: 'Indian Village', hi: 'भारतीय गाँव' },
      sub: { en: 'Green Fields, Mud Homes & Fair', hi: 'हरे खेत, कच्चे घर, कुआँ व मेला' },
      skyTop: 0x38bdf8, skyBot: 0xfde68a, fog: 0xbae6fd, ground: 0x4d7c0f, road: 0x78553a, line: 0xfef08a,
      propA: 0xd97706, propB: 0x15803d, accent: 0xf97316, light: 0xfff7ed,
      enemies: ['dacoit', 'thief', 'vajra_crawler', 'dank_swarm'],
      musicMode: 'village'
    },
    {
      id: 'town',
      icon: '🏪',
      name: { en: 'Desi Town', hi: 'भारतीय कस्बा' },
      sub: { en: 'Bazaar Streets & Evening Lights', hi: 'रंगीन बाज़ार और शाम की रोशनी' },
      skyTop: 0x7c2d12, skyBot: 0xfb923c, fog: 0xfdba74, ground: 0x44403c, road: 0x334155, line: 0xfacc15,
      propA: 0xea580c, propB: 0x0284c7, accent: 0xfacc15, light: 0xffedd5,
      enemies: ['dacoit', 'thief', 'soldier', 'vajra_crawler', 'bhasma_golem'],
      musicMode: 'town'
    },
    {
      id: 'megacity',
      icon: '🏙️',
      name: { en: 'Indian Mega City', hi: 'भारतीय मेगा सिटी' },
      sub: { en: 'Metro Flyovers & Skyscrapers', hi: 'मेट्रो फ्लाईओवर और ऊँची इमारतें' },
      skyTop: 0x0f172a, skyBot: 0x1e3a8a, fog: 0x1e293b, ground: 0x1e293b, road: 0x1f2937, line: 0x38bdf8,
      propA: 0x334155, propB: 0x0ea5e9, accent: 0x38bdf8, light: 0xe0f2fe,
      enemies: ['soldier', 'commander', 'robot', 'chhaya_eye', 'portal_stalker'],
      musicMode: 'city'
    },
    {
      id: 'global',
      icon: '🌍',
      name: { en: 'Global World City', hi: 'विदेशी ग्लोबल शहर' },
      sub: { en: 'Snow Towers, Bridges & Bullet Rails', hi: 'बर्फीले टावर, ब्रिज और बुलेट ट्रेन' },
      skyTop: 0x1e3a8a, skyBot: 0x93c5fd, fog: 0xbfdbfe, ground: 0xcbd5e1, road: 0x334155, line: 0xffffff,
      propA: 0x475569, propB: 0xe2e8f0, accent: 0x60a5fa, light: 0xf8fafc,
      enemies: ['soldier', 'commander', 'robot', 'cryo_phantom', 'mecha_beast'],
      musicMode: 'global'
    },
    {
      id: 'cyber',
      icon: '🤖',
      name: { en: 'Futuristic Cyber City', hi: 'फ्यूचरिस्टिक साइबर सिटी' },
      sub: { en: 'Neon Skyways & Flying Cars', hi: 'निऑन हाइवे, होलोग्राम व उड़ती कारें' },
      skyTop: 0x090418, skyBot: 0x4c1d95, fog: 0x2e1065, ground: 0x0f0720, road: 0x130b2e, line: 0xf43f5e,
      propA: 0x7c3aed, propB: 0x06b6d4, accent: 0x22d3ee, light: 0xe9d5ff,
      enemies: ['robot', 'commander', 'chhaya_eye', 'portal_stalker', 'gravity_orb', 'mecha_beast'],
      musicMode: 'cyber'
    },
    {
      id: 'space',
      icon: '🌌',
      name: { en: 'Space Multiverse', hi: 'अंतरिक्ष मल्टीवर्स' },
      sub: { en: 'Floating Planets, Portals & Aliens', hi: 'तैरते ग्रह, नेबुला और एलियन आर्मी' },
      skyTop: 0x02040a, skyBot: 0x1e1b4b, fog: 0x090d24, ground: 0x050816, road: 0x111836, line: 0xa855f7,
      propA: 0x9333ea, propB: 0xec4899, accent: 0xc084fc, light: 0xf3e8ff,
      enemies: ['vajra_crawler', 'chhaya_eye', 'bhasma_golem', 'portal_stalker', 'dank_swarm', 'cryo_phantom', 'gravity_orb', 'mecha_beast'],
      musicMode: 'space'
    }
  ];

  const ENEMIES = {
    dacoit:        { name: { en: 'Dacoit', hi: 'डाकू' },           kind: 'human', hp: 1, color: 0xb45309, accent: 0xef4444, behavior: 'block', gold: 8 },
    thief:         { name: { en: 'Gold Thief', hi: 'सोना चोर' },    kind: 'human', hp: 1, color: 0x27272a, accent: 0xfacc15, behavior: 'zigzag', gold: 20 },
    soldier:       { name: { en: 'Armed Soldier', hi: 'सैनिक' },    kind: 'human', hp: 1, color: 0x365314, accent: 0x94a3b8, behavior: 'charge', gold: 12 },
    commander:     { name: { en: 'Heavy Commander', hi: 'कमांडर' }, kind: 'human', hp: 2, color: 0x7f1d1d, accent: 0xfacc15, behavior: 'heavy', gold: 30 },
    robot:         { name: { en: 'Cyber Mech', hi: 'रोबोट बॉट' },   kind: 'robot', hp: 2, color: 0x0284c7, accent: 0x22d3ee, behavior: 'laser', gold: 22 },
    vajra_crawler: { name: { en: 'Vajra Crawler', hi: 'वज्र-क्रॉलर' }, kind: 'alien', hp: 1, color: 0x10b981, accent: 0xfacc15, behavior: 'hop', gold: 15 },
    chhaya_eye:    { name: { en: 'Chhaya Eye', hi: 'छाया-आई' },     kind: 'alien', hp: 1, color: 0x991b1b, accent: 0xf43f5e, behavior: 'hover', gold: 18 },
    bhasma_golem:  { name: { en: 'Bhasma Golem', hi: 'भस्म-गोलेम' }, kind: 'alien', hp: 2, color: 0x7c2d12, accent: 0xf97316, behavior: 'heavy', gold: 28 },
    portal_stalker:{ name: { en: 'Portal Stalker', hi: 'पोर्टल-स्टॉकर' }, kind: 'alien', hp: 1, color: 0x6b21a8, accent: 0xe879f9, behavior: 'blink', gold: 24 },
    dank_swarm:    { name: { en: 'Dank Swarm', hi: 'डंक-स्वार्म' }, kind: 'alien', hp: 1, color: 0xca8a04, accent: 0x4ade80, behavior: 'fly', gold: 16 },
    cryo_phantom:  { name: { en: 'Cryo Phantom', hi: 'क्रायो-फैंटम' }, kind: 'alien', hp: 1, color: 0x0ea5e9, accent: 0xe0f2fe, behavior: 'block', gold: 20 },
    gravity_orb:   { name: { en: 'Gravity Orb', hi: 'ग्रेविटी-ऑर्ब' }, kind: 'alien', hp: 1, color: 0x4f46e5, accent: 0x38bdf8, behavior: 'pull', gold: 22 },
    mecha_beast:   { name: { en: 'Mecha Beast', hi: 'मेका-बीस्ट' }, kind: 'alien', hp: 2, color: 0xbe123c, accent: 0xfbbf24, behavior: 'charge', gold: 32 }
  };

  const ASTRAS = [
    { id: 'trishul', icon: '🔱', color: '#38bdf8', name: { en: 'Trishul', hi: 'त्रिशूल' }, desc: { en: 'Lightning pierce clears 3 lanes', hi: 'बिजली वार से तीनों लेन साफ़' }, sfx: 'trishul', effect: 'pierce' },
    { id: 'chakra',  icon: '🔆', color: '#facc15', name: { en: 'Sudarshan Chakra', hi: 'सुदर्शन चक्र' }, desc: { en: 'Spinning disc slices & returns', hi: 'घूमकर दुश्मनों को काटकर लौटे' }, sfx: 'chakra', effect: 'boomerang' },
    { id: 'gada',    icon: '🏏', color: '#f97316', name: { en: 'Divya Gada', hi: 'दिव्य गदा' }, desc: { en: 'Quake smash crushes heavy foes', hi: 'भूकंप वार से भारी दुश्मन ध्वस्त' }, sfx: 'gada', effect: 'quake' },
    { id: 'bansuri', icon: '🪈', color: '#22c55e', name: { en: 'Divya Bansuri', hi: 'दिव्य बांसुरी' }, desc: { en: 'Melodic tune freezes enemy swarm', hi: 'मधुर धुन से एलियन झुंड मोहित' }, sfx: 'bansuri', effect: 'charm' },
    { id: 'shankh',  icon: '🐚', color: '#e2e8f0', name: { en: 'Maha Shankh', hi: 'महा शंख' }, desc: { en: 'Sonic blast pushes all foes away', hi: 'शंखनाद लहर से सब दुश्मन दूर' }, sfx: 'shankh', effect: 'push' },
    { id: 'dhanush', icon: '🏹', color: '#fb7185', name: { en: 'Dhanush-Baan', hi: 'तीर-धनुष' }, desc: { en: 'Auto-locks air & ground aliens', hi: 'हवा व ज़मीन के दुश्मनों पर अग्निबाण' }, sfx: 'dhanush', effect: 'arrows' },
    { id: 'bhala',   icon: '🗡️', color: '#a855f7', name: { en: 'Agni Bhala', hi: 'अग्नि भाला' }, desc: { en: 'High-speed spear breaks boss armor', hi: 'तेज़ भाला बॉस कवच चीर दे' }, sfx: 'bhala', effect: 'spear' },
    { id: 'katar',   icon: '⚔️', color: '#ef4444', name: { en: 'Kali Katar', hi: 'काली कटार' }, desc: { en: 'Instant close-combat slash frenzy', hi: 'बिजली जैसी नज़दीकी कटार स्ट्राइक' }, sfx: 'katar', effect: 'slash' },
    { id: 'vajra',   icon: '⚡', color: '#fde047', name: { en: 'Indra Vajra', hi: 'इंद्र वज्र' }, desc: { en: 'Sky thunder wipes every lane', hi: 'आसमानी बिजली से पूरा रास्ता साफ़' }, sfx: 'vajra', effect: 'thunder' },
    { id: 'damru',   icon: '🥁', color: '#c084fc', name: { en: 'Shiv Damru', hi: 'डमरू' }, desc: { en: 'Time slow wave + 2x Gold rush', hi: 'टाइम स्लो वेव + दोगुना सोना' }, sfx: 'damru', effect: 'slow' }
  ];

  const GEMS = [
    { id: 'agni',     icon: '🔴', color: '#ef4444', name: { en: 'Agni Gem', hi: 'अग्नि मणि' } },
    { id: 'kaal',     icon: '🟢', color: '#22c55e', name: { en: 'Kaal Gem', hi: 'काल मणि' } },
    { id: 'vayu',     icon: '🔵', color: '#3b82f6', name: { en: 'Vayu Gem', hi: 'वायु मणि' } },
    { id: 'kavach',   icon: '🟡', color: '#facc15', name: { en: 'Kavach Gem', hi: 'कवच मणि' } },
    { id: 'maya',     icon: '🟣', color: '#a855f7', name: { en: 'Maya Gem', hi: 'माया मणि' } },
    { id: 'brahmand', icon: '⚪', color: '#f8fafc', name: { en: 'Brahmand Gem', hi: 'ब्रह्मांड मणि' } }
  ];

  const SHOP_ITEMS = [
    { id: 'shield',  icon: '🛡️', name: { en: 'Energy Shield', hi: 'एनर्जी शील्ड' }, desc: { en: 'Blocks 1 fatal hit', hi: '1 बड़े वार से बचाए' }, costGold: 120, costDia: 0 },
    { id: 'magnet',  icon: '🧲', name: { en: 'Mega Magnet', hi: 'मेगा मैग्नेट' },   desc: { en: 'Pulls all Gold & Gems', hi: 'तीनों लेन का सोना खींचे' }, costGold: 150, costDia: 0 },
    { id: 'astra',   icon: '🔱', name: { en: 'Astra Pack', hi: 'अस्त्र पैक' },       desc: { en: 'Instant Divya Astra', hi: 'तुरंत दिव्य अस्त्र भरे' }, costGold: 0, costDia: 3 },
    { id: 'revive',  icon: '💫', name: { en: 'Cosmic Revive', hi: 'कॉस्मिक रिवाइव' }, desc: { en: 'Continue after KO', hi: 'आउट होने पर फिर खेलें' }, costGold: 0, costDia: 5 }
  ];

  const RANKS = [
    { min: 0,      en: 'Rakshak',          hi: 'रक्षक' },
    { min: 1500,   en: 'Veer Yoddha',      hi: 'वीर योद्धा' },
    { min: 5000,   en: 'Maha Yoddha',      hi: 'महा योद्धा' },
    { min: 12000,  en: 'AstraGuard',       hi: 'अस्त्रगार्ड' },
    { min: 25000,  en: 'Brahmand Samrat',  hi: 'ब्रह्मांड सम्राट' }
  ];

  const UI = {
    en: {
      brandSub: 'A FIGENTRA 3D MULTIVERSE GAME • 100% FREE',
      play: 'PLAY NOW',
      heroes: 'HEROES (8 FREE)',
      worlds: 'WORLDS (6)',
      armory: 'ASTRAS & BELT',
      upgrade: 'UPGRADE POWER',
      maxed: 'MAX LEVEL',
      selected: 'SELECTED',
      select: 'SELECT',
      startFrom: 'START WORLD',
      autoJourney: 'Auto Multiverse Portal Journey: ON',
      score: 'SCORE',
      best: 'BEST',
      gold: 'GOLD',
      dia: 'DIAMONDS',
      paused: 'PAUSED',
      resume: 'RESUME',
      restart: 'RESTART',
      home: 'HOME',
      switchHero: 'SWITCH HERO',
      switchWorld: 'PORTAL WORLD',
      gameOver: 'BATTLE OVER',
      reviveBtn: 'REVIVE (1 CORE)',
      playAgain: 'PLAY AGAIN',
      powerReady: 'POWER',
      astraReady: 'ASTRA',
      bossAlert: '⚠️ MWOSA BOSS INCOMING!',
      overdrive: '✨ SUPREME OVERDRIVE! 10× GOLD!',
      portalOpen: '🌀 PORTAL OPENED → ',
      controlsHint: 'Mobile: Swipe ← → ↑ ↓ + Tap Power | PC: WASD/Arrows, Space, E=Power, Q=Astra',
      quality: 'GRAPHICS',
      sound: 'SFX',
      music: 'MUSIC',
      voice: 'BATTLE VOICE',
      rank: 'RANK',
      missions: 'LIVE MISSION',
      allFreeNote: 'All 8 Heroes Unlocked Free • Upgrade Powers with In-Game Gold!'
    },
    hi: {
      brandSub: 'A FIGENTRA 3D MULTIVERSE GAME • 100% फ्री',
      play: 'खेल शुरू करें',
      heroes: 'हीरोज़ (8 फ्री)',
      worlds: 'दुनिया (6)',
      armory: 'अस्त्र व बेल्ट',
      upgrade: 'पावर बढ़ाएँ',
      maxed: 'फुल लेवल',
      selected: 'चुना गया',
      select: 'चुनें',
      startFrom: 'शुरुआती दुनिया',
      autoJourney: 'ऑटो मल्टीवर्स पोर्टल सफ़र: चालू',
      score: 'स्कोर',
      best: 'बेस्ट',
      gold: 'सोना',
      dia: 'डायमंड',
      paused: 'रुका हुआ',
      resume: 'जारी रखें',
      restart: 'फिर से शुरू',
      home: 'होम',
      switchHero: 'हीरो बदलें',
      switchWorld: 'दुनिया बदलें',
      gameOver: 'गेम ओवर',
      reviveBtn: 'रिवाइव (1 कोर)',
      playAgain: 'फिर खेलें',
      powerReady: 'पावर',
      astraReady: 'अस्त्र',
      bossAlert: '⚠️ अमर बॉस मुआसा आ रहा है!',
      overdrive: '✨ सुप्रीम ओवरड्राइव! 10× सोना!',
      portalOpen: '🌀 पोर्टल खुला → ',
      controlsHint: 'मोबाइल: स्वाइप ← → ↑ ↓ + पावर टैप | PC: Arrows/WASD, Space, E=पावर, Q=अस्त्र',
      quality: 'ग्राफिक्स',
      sound: 'साउंड',
      music: 'म्यूज़िक',
      voice: 'वॉइस',
      rank: 'रैंक',
      missions: 'लाइव मिशन',
      allFreeNote: 'सभी 8 हीरो 100% फ्री हैं • गेम के सोने से पावर लेवल बढ़ाएँ!'
    }
  };

  return { HEROES, MWOSA, WORLDS, ENEMIES, ASTRAS, GEMS, SHOP_ITEMS, RANKS, UI };
})();
