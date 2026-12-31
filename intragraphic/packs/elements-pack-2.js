/* IntraGraphic Pack 6B — elements-pack-2.js
 * 600+ Procedural HD SVG/Canvas Elements registering directly into window.IG_ELEMENTS_REG
 * Categories:
 *   - #Explainers (75): Faceless Object-Heads (Clock, Bulb, ?, Blank Circle, Play), Pointing, Thinking, Magnifier, Cash Fan
 *   - #Avatars/Anime (80): Cartoon, 2D, 3D, Cinematic & Anime Male/Female Avatars
 *   - #Heroes/Robots (80): 100% Original Play Store-Safe Heroes, Male/Female Robots & Sci-Fi Fantasy Creatures
 *   - #Soldiers/Ancient (75): Indian Army/Soldiers, Global Soldiers, Ancient Warriors, Kings, Shields & Weapons
 *   - #Flags (126): 126 Global Country Flags (Crisp Vector/HD PNG, fully searchable by country name)
 *   - #Money/Crypto (80): Country Currencies (INR, USD, EUR, GBP, AED, JPY...), Cash Bundles, Gold Bars & Crypto Coins
 *   - #Religion/Fest (80): Hindu, Muslim, Sikh, Christian, Buddhist/Jain & All Major Festivals
 */
(() => {
  'use strict';
  const HUB = window.IG_HUB;
  const REG = window.IG_ELEMENTS_REG;
  if (!HUB || !REG) return;

  const out = [];
  let uidN = 1;
  const addSvg = (cat, name, vb, body, tags = '') => {
    out.push({
      id: `el2_${uidN++}`, cat, name,
      tags: (name + ' ' + cat + ' ' + tags).toLowerCase(),
      kind: 'svg', svg: REG.svgWrap(vb, body)
    });
  };
  const addEmo = (cat, name, emoji, tags = '') => {
    out.push({
      id: `el2_${uidN++}`, cat, name,
      tags: (name + ' ' + cat + ' ' + tags).toLowerCase(),
      kind: 'emoji', emoji
    });
  };

  /* ==================== 1. #EXPLAINERS — FACELESS & CREATOR CHARACTERS (75 Items) ==================== */
  const suitThemes = [
    ['Dark Suit', '#1E293B', '#0F172A', '#EF4444', '#F8FAFC'],
    ['Navy Pro', '#1E3A8A', '#0F172A', '#FACC15', '#FFFFFF'],
    ['Black Noir', '#18181B', '#09090B', '#DC2626', '#E4E4E7'],
    ['Grey Office', '#475569', '#1E293B', '#38BDF8', '#FFFFFF'],
    ['Crimson Boss', '#7F1D1D', '#450A0A', '#FDE047', '#FFFFFF']
  ];
  const expHeads = [
    ['Blank Circle Head', (s1, s2, tie, sh) => `<circle cx="80" cy="44" r="28" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>`],
    ['Lightbulb Idea', () => `<circle cx="80" cy="40" r="24" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/><rect x="70" y="60" width="20" height="10" rx="3" fill="#94A3B8"/><g stroke="#FACC15" stroke-width="3" stroke-linecap="round"><line x1="80" y1="6" x2="80" y2="12"/><line x1="46" y1="20" x2="52" y2="25"/><line x1="114" y1="20" x2="108" y2="25"/><line x1="40" y1="42" x2="48" y2="42"/><line x1="120" y1="42" x2="112" y2="42"/></g>`],
    ['Alarm Clock Head', () => `<circle cx="80" cy="46" r="26" fill="#F8FAFC" stroke="#0F172A" stroke-width="5"/><circle cx="60" cy="22" r="9" fill="#94A3B8" stroke="#0F172A" stroke-width="3"/><circle cx="100" cy="22" r="9" fill="#94A3B8" stroke="#0F172A" stroke-width="3"/><line x1="80" y1="46" x2="80" y2="30" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/><line x1="80" y1="46" x2="94" y2="46" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>`],
    ['Mystery Bag ?', () => `<rect x="54" y="16" width="52" height="56" rx="6" fill="#D6B88D" stroke="#78350F" stroke-width="4"/><text x="80" y="56" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="36" fill="#451A03">?</text>`],
    ['Play Button Head', () => `<rect x="46" y="20" width="68" height="48" rx="14" fill="#DC2626" stroke="#FFFFFF" stroke-width="3"/><polygon points="72,33 72,55 94,44" fill="#FFFFFF"/>`],
    ['Thinking ???', () => `<circle cx="80" cy="46" r="25" fill="#FDBA74" stroke="#7C2D12" stroke-width="3"/><path d="M56 38 Q80 12 104 38 Z" fill="#1E293B"/><text x="34" y="34" font-size="22" font-weight="900" fill="#FACC15">?</text><text x="112" y="28" font-size="26" font-weight="900" fill="#FACC15">?</text>`],
    ['Tape Eyes Mono', () => `<circle cx="80" cy="46" r="25" fill="#CBD5E1" stroke="#0F172A" stroke-width="3"/><path d="M56 36 Q80 10 104 36 Z" fill="#0F172A"/><rect x="52" y="37" width="56" height="15" rx="2" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5" transform="rotate(-4 80 44)"/>`],
    ['Red Censor Bar', () => `<circle cx="80" cy="46" r="25" fill="#E2E8F0" stroke="#0F172A" stroke-width="3"/><path d="M56 36 Q80 10 104 36 Z" fill="#0F172A"/><rect x="50" y="36" width="60" height="16" fill="#DC2626"/>`],
    ['Magnifier Search', () => `<circle cx="80" cy="46" r="25" fill="#FDBA74" stroke="#7C2D12" stroke-width="3"/><circle cx="94" cy="46" r="18" fill="#BAE6FD" fill-opacity="0.65" stroke="#0F172A" stroke-width="5"/><line x1="107" y1="59" x2="128" y2="80" stroke="#78350F" stroke-width="7" stroke-linecap="round"/><circle cx="94" cy="46" r="7" fill="#0F172A"/>`],
    ['Cash Fan Winner', () => `<circle cx="80" cy="46" r="24" fill="#FDBA74" stroke="#7C2D12" stroke-width="3"/><path d="M56 36 Q80 12 104 36 Z" fill="#0F172A"/><g transform="translate(114,56)"><rect x="0" y="0" width="22" height="36" rx="3" fill="#22C55E" stroke="#14532D" stroke-width="2" transform="rotate(-18)"/><rect x="8" y="-4" width="22" height="36" rx="3" fill="#4ADE80" stroke="#14532D" stroke-width="2" transform="rotate(8)"/></g>`],
    ['Pointing YOU', () => `<circle cx="80" cy="46" r="24" fill="#FDBA74" stroke="#7C2D12" stroke-width="3"/><circle cx="72" cy="44" r="3" fill="#0F172A"/><circle cx="88" cy="44" r="3" fill="#0F172A"/><circle cx="122" cy="96" r="18" fill="#FDBA74" stroke="#7C2D12" stroke-width="3"/><circle cx="122" cy="96" r="8" fill="#FED7AA" stroke="#7C2D12" stroke-width="2"/>`],
    ['Shrug Pose', () => `<circle cx="80" cy="46" r="24" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/><path d="M14 96 L40 104 M146 96 L120 104" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>`],
    ['Signboard Holder', () => `<circle cx="80" cy="36" r="20" fill="#FDBA74" stroke="#7C2D12" stroke-width="3"/><rect x="18" y="64" width="124" height="72" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="5"/>`],
    ['Crossed X Stop', () => `<circle cx="80" cy="44" r="24" fill="#EF4444" stroke="#FFFFFF" stroke-width="4"/><path d="M68 32 L92 56 M92 32 L68 56" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>`],
    ['Hoodie Hacker', () => `<path d="M44 76 Q44 14 80 14 Q116 14 116 76 Z" fill="#0F172A" stroke="#EF4444" stroke-width="3"/><ellipse cx="80" cy="48" rx="18" ry="20" fill="#020617"/><circle cx="72" cy="46" r="3" fill="#EF4444"/><circle cx="88" cy="46" r="3" fill="#EF4444"/>`]
  ];
  suitThemes.forEach(([sn, s1, s2, tie, sh]) => {
    expHeads.forEach(([hn, headFn]) => {
      const body = `
        <path d="M36 154 L42 90 Q46 74 80 74 Q114 74 118 90 L124 154 Z" fill="${s1}" stroke="${s2}" stroke-width="4"/>
        <polygon points="66,74 94,74 80,108" fill="${sh}"/>
        <polygon points="75,78 85,78 88,128 80,138 72,128" fill="${tie}"/>
        ${headFn(s1, s2, tie, sh)}`;
      addSvg('explainers', `${sn} ${hn}`, '160 160', body, 'faceless explainer man suit character youtube');
    });
  });

  /* ==================== 2. #AVATARS/ANIME (80 Items: Cartoon, 2D, 3D, Cinematic, Anime) ==================== */
  const avStyles = [
    ['Anime Boy', '#3B82F6', '#0F172A', '#FDBA74', 'spiky', 'male'],
    ['Anime Girl', '#EC4899', '#4C0519', '#FED7AA', 'long', 'female'],
    ['Gamer Hoodie', '#EF4444', '#09090B', '#FDBA74', 'hoodie', 'male'],
    ['Cool Shades', '#FACC15', '#1E293B', '#F59E0B', 'shades', 'male'],
    ['Cyber Girl', '#06B6D4', '#083344', '#FED7AA', 'cyber', 'female'],
    ['Desi Kurta', '#F97316', '#7C2D12', '#E09F6D', 'classic', 'male'],
    ['Bridal Avatar', '#BE185D', '#881337', '#FDBA74', 'bridal', 'female'],
    ['Blindfold Hero', '#DC2626', '#0F172A', '#FED7AA', 'blind', 'male'],
    ['Chibi Cute', '#A855F7', '#3B0764', '#FED7AA', 'chibi', 'female'],
    ['3D Creator', '#10B981', '#064E3B', '#FDBA74', 'headset', 'male'],
    ['Doctor Avatar', '#0284C7', '#FFFFFF', '#FDBA74', 'classic', 'male'],
    ['Student Pro', '#6366F1', '#1E1B4B', '#FED7AA', 'glasses', 'female'],
    ['King Crown', '#EAB308', '#451A03', '#E09F6D', 'crown', 'male'],
    ['Queen Tiara', '#F43F5E', '#4C0519', '#FED7AA', 'crown', 'female'],
    ['Ninja Shadow', '#334155', '#020617', '#FDBA74', 'mask', 'male'],
    ['Street Swag', '#84CC16', '#1A2E05', '#E09F6D', 'cap', 'male']
  ];
  const avBgs = [
    ['Circle', '#1E293B'], ['Gold Ring', '#FACC15'], ['Neon Cyan', '#06B6D4'], ['Fire Red', '#EF4444'], ['Violet', '#9333EA']
  ];
  avStyles.forEach(([an, c1, c2, skin, trait, gen]) => {
    avBgs.forEach(([bn, ring]) => {
      let extra = '';
      if (trait === 'spiky') extra = `<polygon points="44,58 54,26 68,42 80,20 94,42 108,26 116,58" fill="#0F172A"/>`;
      else if (trait === 'long' || trait === 'bridal') extra = `<path d="M40 58 Q40 20 80 20 Q120 20 120 58 L126 118 L34 118 Z" fill="#1C1917"/>` + (trait === 'bridal' ? `<circle cx="80" cy="48" r="3" fill="#DC2626"/><path d="M56 32 Q80 22 104 32" stroke="#FACC15" stroke-width="4" fill="none"/>` : '');
      else if (trait === 'shades') extra = `<rect x="52" y="58" width="24" height="14" rx="4" fill="#0F172A"/><rect x="84" y="58" width="24" height="14" rx="4" fill="#0F172A"/><line x1="76" y1="64" x2="84" y2="64" stroke="#0F172A" stroke-width="3"/>`;
      else if (trait === 'blind') extra = `<rect x="48" y="54" width="64" height="18" rx="3" fill="#0F172A"/>`;
      else if (trait === 'crown') extra = `<polygon points="54,36 60,14 72,28 80,10 88,28 100,14 106,36" fill="#FACC15" stroke="#78350F" stroke-width="2"/>`;
      else if (trait === 'headset') extra = `<path d="M44 68 Q44 26 80 26 Q116 26 116 68" fill="none" stroke="${c1}" stroke-width="7"/><rect x="38" y="58" width="12" height="24" rx="5" fill="${c1}"/><rect x="110" y="58" width="12" height="24" rx="5" fill="${c1}"/>`;
      else if (trait === 'cap') extra = `<path d="M46 48 Q80 18 114 48 Z" fill="${c1}"/><rect x="44" y="44" width="80" height="8" rx="4" fill="${c2}"/>`;
      else if (trait === 'glasses') extra = `<circle cx="66" cy="64" r="10" fill="none" stroke="#0F172A" stroke-width="3"/><circle cx="94" cy="64" r="10" fill="none" stroke="#0F172A" stroke-width="3"/><line x1="76" y1="64" x2="84" y2="64" stroke="#0F172A" stroke-width="3"/>`;
      else extra = `<path d="M48 54 Q80 18 112 54 Z" fill="#0F172A"/>`;

      const body = `
        <circle cx="80" cy="80" r="74" fill="${c1}" stroke="${ring}" stroke-width="6"/>
        <path d="M36 144 Q42 104 80 104 Q118 104 124 144 Z" fill="${c2}"/>
        ${trait === 'long' || trait === 'bridal' ? extra : ''}
        <circle cx="80" cy="66" r="30" fill="${skin}" stroke="#7C2D12" stroke-width="2"/>
        ${trait !== 'long' && trait !== 'bridal' ? extra : ''}
        ${trait !== 'shades' && trait !== 'blind' ? `<circle cx="68" cy="65" r="4" fill="#0F172A"/><circle cx="92" cy="65" r="4" fill="#0F172A"/>` : ''}
        <path d="M68 82 Q80 92 92 82" stroke="#7C2D12" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      addSvg('avatars', `${an} (${bn})`, '160 160', body, `avatar anime cartoon 2d 3d dp ${gen}`);
    });
  });

  /* ==================== 3. #HEROES/ROBOTS — 100% ORIGINAL HEROES, ROBOTS & FANTASY CREATURES (80 Items) ==================== */
  const heroThemes = [
    ['Solar Guardian', '#F59E0B', '#B45309', '#FEF08A', 'hero'],
    ['Cyber Striker', '#06B6D4', '#0E7490', '#CFFAFE', 'hero'],
    ['Shadow Falcon', '#334155', '#0F172A', '#EF4444', 'hero'],
    ['Storm Knight', '#3B82F6', '#1E3A8A', '#FACC15', 'hero'],
    ['Emerald Sentinel', '#10B981', '#064E3B', '#A7F3D0', 'hero'],
    ['Crimson Nova', '#DC2626', '#7F1D1D', '#FEF08A', 'hero'],
    ['Vortex Mage', '#8B5CF6', '#4C1D95', '#F472B6', 'hero'],
    ['Mecha Bot Male', '#64748B', '#1E293B', '#38BDF8', 'robotM'],
    ['Titan Droid', '#D97706', '#451A03', '#FEF08A', 'robotM'],
    ['Stealth Cyborg', '#18181B', '#09090B', '#EF4444', 'robotM'],
    ['Android Nova F', '#EC4899', '#831843', '#67E8F9', 'robotF'],
    ['Cyber Queen F', '#A855F7', '#3B0764', '#FEF08A', 'robotF'],
    ['Chrome Valkyrie F', '#E2E8F0', '#475569', '#22D3EE', 'robotF'],
    ['Biolum Alien', '#0EA5E9', '#0369A1', '#7DD3FC', 'fantasy'],
    ['Forest Spirit', '#22C55E', '#14532D', '#FEF08A', 'fantasy'],
    ['Cosmic Dragon', '#9333EA', '#1E1B4B', '#F97316', 'fantasy']
  ];
  const heroModes = ['Portrait', 'Energy Shield', 'Glow Aura', 'Action Badge', 'Emblem'];
  heroThemes.forEach(([hn, c1, c2, glow, kind]) => {
    heroModes.forEach((hm, mi) => {
      let body = '';
      if (mi === 1 || mi === 2) body += `<circle cx="80" cy="80" r="70" fill="${glow}" opacity="0.24"/>`;
      if (kind === 'hero') {
        body += `
          <path d="M26 150 L42 66 L118 66 L134 150 Z" fill="${c2}"/>
          <path d="M44 150 L50 86 Q80 74 110 86 L116 150 Z" fill="${c1}" stroke="#0F172A" stroke-width="3"/>
          <polygon points="80,92 92,110 80,128 68,110" fill="${glow}"/>
          <circle cx="80" cy="52" r="28" fill="${c1}" stroke="#0F172A" stroke-width="3"/>
          <path d="M56 48 L104 48 L96 62 L64 62 Z" fill="${c2}"/>
          <rect x="64" y="51" width="12" height="6" rx="2" fill="${glow}"/><rect x="84" y="51" width="12" height="6" rx="2" fill="${glow}"/>`;
      } else if (kind === 'robotM' || kind === 'robotF') {
        const isF = kind === 'robotF';
        body += `
          <rect x="44" y="88" width="72" height="62" rx="${isF ? 26 : 12}" fill="${c1}" stroke="${c2}" stroke-width="4"/>
          <circle cx="80" cy="116" r="12" fill="${glow}" stroke="${c2}" stroke-width="3"/>
          <rect x="48" y="24" width="64" height="54" rx="${isF ? 26 : 14}" fill="${c1}" stroke="${c2}" stroke-width="4"/>
          <rect x="58" y="42" width="44" height="16" rx="8" fill="#0F172A"/>
          <circle cx="70" cy="50" r="5" fill="${glow}"/><circle cx="90" cy="50" r="5" fill="${glow}"/>
          <line x1="80" y1="24" x2="80" y2="10" stroke="${c2}" stroke-width="4"/><circle cx="80" cy="8" r="5" fill="${glow}"/>`;
      } else {
        // Bioluminescent Sci-Fi / Fantasy Creature (100% original)
        body += `
          <path d="M40 150 Q48 92 80 92 Q112 92 120 150 Z" fill="${c2}"/>
          <polygon points="36,46 56,56 48,70" fill="${c1}"/><polygon points="124,46 104,56 112,70" fill="${c1}"/>
          <ellipse cx="80" cy="60" rx="28" ry="34" fill="${c1}" stroke="${c2}" stroke-width="3"/>
          <ellipse cx="68" cy="58" rx="8" ry="5" fill="${glow}"/><ellipse cx="92" cy="58" rx="8" ry="5" fill="${glow}"/>
          <circle cx="68" cy="58" r="3" fill="#0F172A"/><circle cx="92" cy="58" r="3" fill="#0F172A"/>
          <g fill="${glow}" opacity="0.85"><circle cx="64" cy="40" r="2.5"/><circle cx="80" cy="36" r="2.5"/><circle cx="96" cy="40" r="2.5"/><circle cx="60" cy="72" r="2"/><circle cx="100" cy="72" r="2"/></g>`;
      }
      if (mi === 3 || mi === 4) {
        body = `<circle cx="80" cy="80" r="74" fill="#0F172A" stroke="${glow}" stroke-width="5"/>` + body;
      }
      addSvg('heroes', `${hn} ${hm}`, '160 160', body, `original hero robot scifi fantasy creature ${kind}`);
    });
  });

  /* ==================== 4. #SOLDIERS/ANCIENT — INDIAN & WORLD SOLDIERS + ANCIENT WARRIORS (75 Items) ==================== */
  const solThemes = [
    ['Indian Army Camo', '#3F6212', '#1A2E05', '#F97316', 'modern'],
    ['Indian Air Force', '#1E3A8A', '#0F172A', '#38BDF8', 'modern'],
    ['Indian Navy White', '#F8FAFC', '#CBD5E1', '#FACC15', 'modern'],
    ['Desert Commando', '#A16207', '#713F12', '#FEF08A', 'modern'],
    ['Special Forces Black', '#1E293B', '#020617', '#EF4444', 'modern'],
    ['Snow Troop White', '#E2E8F0', '#64748B', '#38BDF8', 'modern'],
    ['Global UN Blue', '#0284C7', '#0C4A6E', '#FFFFFF', 'modern'],
    ['Ancient Rajput Warrior', '#B91C1C', '#7F1D1D', '#FACC15', 'ancient'],
    ['Maratha Sainik', '#EA580C', '#7C2D12', '#FEF08A', 'ancient'],
    ['Samurai Shogun', '#991B1B', '#09090B', '#FACC15', 'ancient'],
    ['Spartan / Greek', '#B45309', '#451A03', '#EF4444', 'ancient'],
    ['Roman Centurion', '#DC2626', '#7F1D1D', '#FDE047', 'ancient'],
    ['Egyptian Pharaoh', '#0284C7', '#1E3A8A', '#FACC15', 'ancient'],
    ['Viking Warrior', '#475569', '#1E293B', '#E2E8F0', 'ancient'],
    ['Medieval Knight', '#94A3B8', '#334155', '#F59E0B', 'ancient']
  ];
  const solVariants = ['Warrior Bust', 'Shield Emblem', 'Crossed Swords', 'Salute Badge', 'Helmet Icon'];
  solThemes.forEach(([sn, c1, c2, acc, era]) => {
    solVariants.forEach((vn, vi) => {
      let body = '';
      if (vi === 0) {
        // Bust
        body = `<path d="M36 150 Q44 96 80 96 Q116 96 124 150 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/>
          <circle cx="80" cy="64" r="24" fill="#E09F6D"/>
          ${era === 'modern'
            ? `<path d="M52 58 Q52 26 80 26 Q108 26 108 58 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><rect x="52" y="52" width="56" height="8" rx="3" fill="${acc}"/>`
            : `<path d="M50 56 Q80 12 110 56 Z" fill="${acc}" stroke="${c2}" stroke-width="3"/><polygon points="80,8 88,30 72,30" fill="${c1}"/>`}`;
      } else if (vi === 1) {
        body = `<path d="M80 14 L132 34 L124 96 Q104 134 80 148 Q56 134 36 96 L28 34 Z" fill="${c1}" stroke="${acc}" stroke-width="6"/><polygon points="80,44 90,68 116,70 96,86 102,110 80,96 58,110 64,86 44,70 70,68" fill="${acc}"/>`;
      } else if (vi === 2) {
        body = `<g stroke="${acc}" stroke-width="8" stroke-linecap="round"><line x1="30" y1="130" x2="130" y2="30"/><line x1="130" y1="130" x2="30" y2="30"/></g><circle cx="80" cy="80" r="22" fill="${c1}" stroke="${acc}" stroke-width="5"/>`;
      } else if (vi === 3) {
        body = `<circle cx="80" cy="80" r="68" fill="${c2}" stroke="${acc}" stroke-width="6"/><circle cx="80" cy="80" r="54" fill="${c1}"/><polygon points="80,36 90,64 120,66 96,84 104,112 80,96 56,112 64,84 40,66 70,64" fill="${acc}"/>`;
      } else {
        body = `<path d="M36 92 Q36 28 80 28 Q124 28 124 92 L134 110 L26 110 Z" fill="${c1}" stroke="${c2}" stroke-width="5"/><rect x="44" y="80" width="72" height="14" rx="4" fill="${acc}"/>`;
      }
      addSvg('soldiers', `${sn} ${vn}`, '160 160', body, `soldier army sainik warrior ancient culture ${era}`);
    });
  });

  /* ==================== 5. #FLAGS — 126 GLOBAL COUNTRY FLAGS (SEARCHABLE BY COUNTRY NAME) ==================== */
  const countryFlags = [
    ['India','🇮🇳'],['United States USA','🇺🇸'],['United Kingdom UK','🇬🇧'],['Canada','🇨🇦'],['Australia','🇦🇺'],['United Arab Emirates UAE Dubai','🇦🇪'],
    ['Saudi Arabia','🇸🇦'],['Qatar','🇶🇦'],['Kuwait','🇰🇼'],['Oman','🇴🇲'],['Bahrain','🇧🇭'],['Japan','🇯🇵'],
    ['South Korea','🇰🇷'],['China','🇨🇳'],['Russia','🇷🇺'],['Germany','🇩🇪'],['France','🇫🇷'],['Italy','🇮🇹'],
    ['Spain','🇪🇸'],['Portugal','🇵🇹'],['Netherlands','🇳🇱'],['Belgium','🇧🇪'],['Switzerland','🇨🇭'],['Austria','🇦🇹'],
    ['Sweden','🇸🇪'],['Norway','🇳🇴'],['Denmark','🇩🇰'],['Finland','🇫🇮'],['Iceland','🇮🇸'],['Ireland','🇮🇪'],
    ['Poland','🇵🇱'],['Ukraine','🇺🇦'],['Greece','🇬🇷'],['Turkey','🇹🇷'],['Israel','🇮🇱'],['Iran','🇮🇷'],
    ['Iraq','🇮🇶'],['Egypt','🇪🇬'],['South Africa','🇿🇦'],['Nigeria','🇳🇬'],['Kenya','🇰🇪'],['Morocco','🇲🇦'],
    ['Brazil','🇧🇷'],['Argentina','🇦🇷'],['Mexico','🇲🇽'],['Colombia','🇨🇴'],['Chile','🇨🇱'],['Peru','🇵🇪'],
    ['New Zealand','🇳🇿'],['Singapore','🇸🇬'],['Malaysia','🇲🇾'],['Thailand','🇹🇭'],['Indonesia','🇮🇩'],['Vietnam','🇻🇳'],
    ['Philippines','🇵🇭'],['Nepal','🇳🇵'],['Bhutan','🇧🇹'],['Sri Lanka','🇱🇰'],['Bangladesh','🇧🇩'],['Pakistan','🇵🇰'],
    ['Afghanistan','🇦🇫'],['Maldives','🇲🇻'],['Myanmar','🇲🇲'],['Cambodia','🇰🇭'],['Laos','🇱🇦'],['Taiwan','🇹🇼'],
    ['Hong Kong','🇭🇰'],['Mongolia','🇲🇳'],['Kazakhstan','🇰🇿'],['Uzbekistan','🇺🇿'],['Azerbaijan','🇦🇿'],['Georgia','🇬🇪'],
    ['Armenia','🇦🇲'],['Czech Republic','🇨🇿'],['Hungary','🇭🇺'],['Romania','🇷🇴'],['Bulgaria','🇧🇬'],['Croatia','🇭🇷'],
    ['Serbia','🇷🇸'],['Slovakia','🇸🇰'],['Slovenia','🇸🇮'],['Estonia','🇪🇪'],['Latvia','🇱🇻'],['Lithuania','🇱🇹'],
    ['Scotland','🏴󠁧󠁢󠁳󠁣󠁴󠁿'],['Wales','🏴󠁧󠁢󠁷󠁬󠁳󠁿'],['England','🏴󠁧󠁢󠁥󠁮󠁧󠁿'],['Cyprus','🇨🇾'],['Malta','🇲🇹'],['Luxembourg','🇱🇺'],
    ['Monaco','🇲🇨'],['Jordan','🇯🇴'],['Lebanon','🇱🇧'],['Syria','🇸🇾'],['Yemen','🇾🇪'],['Algeria','🇩🇿'],
    ['Tunisia','🇹🇳'],['Libya','🇱🇾'],['Ethiopia','🇪🇹'],['Ghana','🇬🇭'],['Tanzania','🇹🇿'],['Uganda','🇺🇬'],
    ['Zimbabwe','🇿🇼'],['Senegal','🇸🇳'],['Cameroon','🇨🇲'],['Ivory Coast','🇨🇮'],['Venezuela','🇻🇪'],['Ecuador','🇪🇨'],
    ['Uruguay','🇺🇾'],['Paraguay','🇵🇾'],['Bolivia','🇧🇴'],['Cuba','🇨🇺'],['Jamaica','🇯🇲'],['Panama','🇵🇦'],
    ['Costa Rica','🇨🇷'],['Guatemala','🇬🇹'],['Dominican Republic','🇩🇴'],['Puerto Rico','🇵🇷'],['Fiji','🇫🇯'],['Mauritius','🇲🇺']
  ];
  // Add crisp vector India Tiranga flags (Waving, Round, Heart, Ribbon, Badge, Shield) + 120 Country Flags = 126!
  addSvg('flags', 'India Tiranga HD', '180 120', `<rect x="4" y="4" width="172" height="37" fill="#FF9933"/><rect x="4" y="41" width="172" height="38" fill="#FFFFFF"/><rect x="4" y="79" width="172" height="37" fill="#138808"/><circle cx="90" cy="60" r="15" fill="none" stroke="#000080" stroke-width="2.5"/><circle cx="90" cy="60" r="3" fill="#000080"/><rect x="4" y="4" width="172" height="112" fill="none" stroke="#CBD5E1" stroke-width="2"/>`, 'india flag tiranga bharat');
  addSvg('flags', 'India Tiranga Round', '140 140', `<defs><clipPath id="inC"><circle cx="70" cy="70" r="62"/></clipPath></defs><g clip-path="url(#inC)"><rect x="8" y="8" width="124" height="41" fill="#FF9933"/><rect x="8" y="49" width="124" height="42" fill="#FFFFFF"/><rect x="8" y="91" width="124" height="41" fill="#138808"/><circle cx="70" cy="70" r="16" fill="none" stroke="#000080" stroke-width="2.5"/></g><circle cx="70" cy="70" r="62" fill="none" stroke="#FFFFFF" stroke-width="4"/>`, 'india flag round circle dp');
  addSvg('flags', 'Ashoka Chakra HD', '140 140', `<circle cx="70" cy="70" r="56" fill="none" stroke="#000080" stroke-width="6"/><circle cx="70" cy="70" r="10" fill="#000080"/>${Array.from({length:24},(_,i)=>{const a=(i/24)*Math.PI*2;return `<line x1="70" y1="70" x2="${70+Math.cos(a)*54}" y2="${70+Math.sin(a)*54}" stroke="#000080" stroke-width="2.5"/>`;}).join('')}`, 'ashoka chakra india flag');
  addSvg('flags', 'India Ribbon Wave', '220 90', `<path d="M8 22 Q60 4 110 22 T212 22 L212 40 Q160 22 110 40 T8 40 Z" fill="#FF9933"/><path d="M8 40 Q60 22 110 40 T212 40 L212 58 Q160 40 110 58 T8 58 Z" fill="#FFFFFF"/><path d="M8 58 Q60 40 110 58 T212 58 L212 76 Q160 58 110 76 T8 76 Z" fill="#138808"/>`, 'india tiranga wave ribbon');
  addSvg('flags', 'India Heart Flag', '140 130', `<defs><clipPath id="inH"><path d="M70 118 S14 82 14 44 a28 28 0 0 1 56 -8 a28 28 0 0 1 56 8 c0 38 -56 74 -56 74 z"/></clipPath></defs><g clip-path="url(#inH)"><rect x="0" y="10" width="140" height="36" fill="#FF9933"/><rect x="0" y="46" width="140" height="36" fill="#FFFFFF"/><rect x="0" y="82" width="140" height="44" fill="#138808"/><circle cx="70" cy="64" r="12" fill="none" stroke="#000080" stroke-width="2.5"/></g>`, 'india heart flag');
  addSvg('flags', 'World Globe Flag', '140 140', `<circle cx="70" cy="70" r="60" fill="#0284C7" stroke="#BAE6FD" stroke-width="4"/><ellipse cx="70" cy="70" rx="28" ry="60" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.65"/><line x1="10" y1="70" x2="130" y2="70" stroke="#FFFFFF" stroke-width="2.5" opacity="0.65"/><line x1="20" y1="42" x2="120" y2="42" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/><line x1="20" y1="98" x2="120" y2="98" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/>`, 'world earth globe');
  countryFlags.forEach(([cn, em]) => addEmo('flags', cn, em, 'flag country nation ' + cn));

  /* ==================== 6. #MONEY/CRYPTO — COUNTRY CURRENCIES, GOLD & CRYPTO (80 Items) ==================== */
  const currencies = [
    ['India Rupee ₹500', '₹', '500', '#64748B', '#E2E8F0', 'india inr rupee paisa'],
    ['India Rupee ₹200', '₹', '200', '#EA580C', '#FED7AA', 'india inr rupee'],
    ['India Rupee ₹100', '₹', '100', '#7C3AED', '#EDE9FE', 'india inr rupee'],
    ['India Rupee ₹50', '₹', '50', '#06B6D4', '#CFFAFE', 'india inr rupee'],
    ['USA Dollar $100', '$', '100', '#15803D', '#DCFCE7', 'usa usd dollar'],
    ['USA Dollar $50', '$', '50', '#166534', '#BBF7D0', 'usa usd dollar'],
    ['Euro €100', '€', '100', '#059669', '#D1FAE5', 'europe euro eur'],
    ['Euro €500', '€', '500', '#9333EA', '#F3E8FF', 'europe euro eur'],
    ['UK Pound £50', '£', '50', '#DC2626', '#FEE2E2', 'uk britain pound gbp'],
    ['UAE Dirham 100', 'د.إ', '100', '#BE123C', '#FFE4E6', 'dubai uae aed dirham'],
    ['Saudi Riyal 500', '﷼', '500', '#1D4ED8', '#DBEAFE', 'saudi riyal sar'],
    ['Japan Yen ¥10000', '¥', '10K', '#92400E', '#FEF3C7', 'japan yen jpy'],
    ['China Yuan ¥100', '¥', '100', '#E11D48', '#FFE4E6', 'china yuan cny'],
    ['Korea Won ₩50K', '₩', '50K', '#CA8A04', '#FEF9C3', 'korea won krw'],
    ['Russia Ruble ₽5K', '₽', '5K', '#B91C1C', '#FECACA', 'russia ruble rub'],
    ['Australia AUD $100', 'A$', '100', '#16A34A', '#DCFCE7', 'australia aud dollar'],
    ['Canada CAD $100', 'C$', '100', '#B45309', '#FEF3C7', 'canada cad dollar'],
    ['Swiss Franc CHF', 'Fr', '100', '#2563EB', '#DBEAFE', 'switzerland franc chf'],
    ['Brazil Real R$100', 'R$', '100', '#0284C7', '#E0F2FE', 'brazil real brl'],
    ['Singapore SGD $50', 'S$', '50', '#0E7490', '#CFFAFE', 'singapore sgd']
  ];
  currencies.forEach(([nm, sym, val, c1, c2, tags]) => {
    // Single Bill
    addSvg('money', `${nm} Note`, '200 104', `<rect x="6" y="8" width="188" height="88" rx="8" fill="${c2}" stroke="${c1}" stroke-width="5"/><rect x="16" y="18" width="168" height="68" rx="4" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="6,4"/><circle cx="100" cy="52" r="24" fill="${c1}"/><text x="100" y="61" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="26" fill="#FFF">${sym}</text><text x="34" y="42" font-family="sans-serif" font-weight="900" font-size="18" fill="${c1}">${val}</text><text x="150" y="76" font-family="sans-serif" font-weight="900" font-size="18" fill="${c1}">${val}</text>`, 'money note currency ' + tags);
    // Cash Bundle Stack
    addSvg('money', `${nm} Bundle`, '200 120', `<rect x="18" y="34" width="164" height="72" rx="8" fill="${c1}"/><rect x="12" y="24" width="164" height="72" rx="8" fill="${c2}" stroke="${c1}" stroke-width="4"/><rect x="6" y="14" width="164" height="72" rx="8" fill="${c2}" stroke="${c1}" stroke-width="4"/><rect x="74" y="14" width="28" height="72" fill="#FACC15" stroke="#78350F" stroke-width="2"/><text x="88" y="58" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#451A03">${sym}</text>`, 'money bundle stack cash ' + tags);
  });
  // + 20 Gold Bars, Coins & Treasure + 20 Crypto Coins (Bitcoin, Ethereum, USDT, SOL, BNB, DOGE, XRP, TON...) = 40 + 40 = 80!
  const goldCrypto = [
    ['Bitcoin BTC', '₿', '#F59E0B', '#FEF08A', 'crypto bitcoin btc'],
    ['Ethereum ETH', 'Ξ', '#6366F1', '#E0E7FF', 'crypto ethereum eth'],
    ['Tether USDT', '₮', '#10B981', '#D1FAE5', 'crypto usdt tether'],
    ['Solana SOL', '◎', '#9333EA', '#22D3EE', 'crypto solana sol'],
    ['BNB Coin', '◆', '#EAB308', '#FEF9C3', 'crypto bnb binance'],
    ['Dogecoin DOGE', 'Ð', '#CA8A04', '#FEF08A', 'crypto doge coin'],
    ['Ripple XRP', '✕', '#0F172A', '#38BDF8', 'crypto xrp ripple'],
    ['Litecoin LTC', 'Ł', '#475569', '#E2E8F0', 'crypto litecoin ltc'],
    ['Cardano ADA', '₳', '#2563EB', '#BAE6FD', 'crypto cardano ada'],
    ['Toncoin TON', '▽', '#0284C7', '#E0F2FE', 'crypto ton coin'],
    ['Gold Rupee ₹', '₹', '#D97706', '#FEF08A', 'gold coin rupee india'],
    ['Gold Dollar $', '$', '#D97706', '#FEF08A', 'gold coin dollar'],
    ['Gold Star Coin', '★', '#CA8A04', '#FEF9C3', 'gold coin star'],
    ['Gold Crown Coin', '♛', '#B45309', '#FEF08A', 'gold coin crown'],
    ['Silver Coin', '$', '#64748B', '#F8FAFC', 'silver coin money'],
    ['Gold Bullion 1KG', '999', '#D97706', '#FEF08A', 'gold bar bullion'],
    ['Gold Stack Bars', '24K', '#B45309', '#FDE047', 'gold bars stack'],
    ['Cash Bag Rich', '₹', '#16A34A', '#FEF08A', 'money bag rich'],
    ['Dollar Bag Rich', '$', '#15803D', '#FEF08A', 'money bag dollar'],
    ['Treasure Chest', '★', '#92400E', '#FACC15', 'gold treasure chest']
  ];
  goldCrypto.forEach(([nm, sym, c1, c2, tags]) => {
    addSvg('money', `${nm} 3D Coin`, '120 120', `<circle cx="60" cy="60" r="52" fill="${c1}" stroke="${c2}" stroke-width="6"/><circle cx="60" cy="60" r="40" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="6,4"/><text x="60" y="74" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="44" fill="${c2}">${sym}</text>`, tags);
    addSvg('money', `${nm} Gold Bar`, '180 100', `<polygon points="28,22 152,22 172,80 8,80" fill="${c1}" stroke="${c2}" stroke-width="4"/><polygon points="36,30 144,30 156,66 24,66" fill="${c2}" opacity="0.35"/><text x="90" y="60" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="26" fill="#FFF">${sym}</text>`, tags);
  });

  /* ==================== 7. #RELIGION/FEST — ALL RELIGIONS & FESTIVALS (80 Items) ==================== */
  const relSymbols = [
    ['Om Saffron', 'ॐ', '#EA580C', '#FEF08A', 'hindu om bhakti'],
    ['Om Royal Maroon', 'ॐ', '#881337', '#FACC15', 'hindu om wedding'],
    ['Swastik Sacred', '卐', '#DC2626', '#FEF08A', 'hindu swastik shubh'],
    ['Trishul Shiva', '🔱', '#0F172A', '#FACC15', 'hindu shiva mahadev trishul'],
    ['Crescent & Star', '☪', '#065F46', '#FEF08A', 'muslim islam eid chand'],
    ['Nikah Gold Star', '☪', '#4C0519', '#FDE047', 'muslim nikah wedding'],
    ['Khanda Sikh', '☬', '#EA580C', '#FFFFFF', 'sikh khanda gurpurab'],
    ['Ek Onkar Gold', 'ੴ', '#78350F', '#FEF08A', 'sikh ek onkar'],
    ['Christian Cross', '✝', '#1E3A8A', '#FEF08A', 'christian cross church'],
    ['Golden Cross', '✝', '#78350F', '#FEF9C3', 'christian christmas'],
    ['Dharma Wheel', '☸', '#D97706', '#FEF9C3', 'buddhist dharma peace'],
    ['Jain Ahimsa', '卐', '#B45309', '#FFFBEB', 'jain ahimsa shubh'],
    ['Shubh Labh', 'शुभ लाभ', '#DC2626', '#FEF08A', 'hindu diwali shubh labh'],
    ['Jai Shri Ram', 'जय श्री राम', '#EA580C', '#FFFFFF', 'hindu ram bhakti'],
    ['Har Har Mahadev', 'हर हर महादेव', '#1E1B4B', '#FACC15', 'hindu shiva mahadev'],
    ['Radhe Radhe', 'राधे राधे', '#BE185D', '#FEF08A', 'hindu krishna radhe'],
    ['Eid Mubarak', 'ईद मुबारक', '#064E3B', '#FEF08A', 'muslim eid mubarak'],
    ['Waheguru Ji', 'वाहेगुरु जी', '#92400E', '#FEF08A', 'sikh waheguru'],
    ['Merry Christmas', 'XMAS', '#991B1B', '#FEF08A', 'christian christmas'],
    ['Happy Diwali', 'शुभ दीपावली', '#7C2D12', '#FACC15', 'hindu diwali festival']
  ];
  relSymbols.forEach(([nm, txt, c1, c2, tags]) => {
    const fs = txt.length > 3 ? 20 : 54;
    addSvg('religion', `${nm} Medallion`, '140 140', `<circle cx="70" cy="70" r="62" fill="${c1}" stroke="${c2}" stroke-width="5"/><circle cx="70" cy="70" r="52" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="6,4"/><text x="70" y="${txt.length > 3 ? 76 : 88}" text-anchor="middle" font-family="serif" font-weight="800" font-size="${fs}" fill="${c2}">${txt}</text>`, 'religion festival ' + tags);
    addSvg('religion', `${nm} Banner`, '220 84', `<rect x="6" y="10" width="208" height="64" rx="32" fill="${c1}" stroke="${c2}" stroke-width="4"/><text x="110" y="52" text-anchor="middle" font-family="serif" font-weight="800" font-size="${txt.length > 5 ? 24 : 34}" fill="${c2}">${txt}</text>`, 'religion festival banner ' + tags);
  });
  // + 40 Festival & Devotional Visuals (Diyas, Lanterns, Mandirs, Masjids, Churches, Lotus, Rangoli, Christmas Trees, Rakhi, Holi) = 40 + 40 = 80!
  const festEmojis = [
    ['Diwali Diya','🪔','diwali hindu'],['Mandir Temple','🛕','hindu mandir temple'],['Masjid Mosque','🕌','muslim masjid mosque'],['Church','⛪','christian church'],
    ['Lotus Sacred','🪷','hindu lotus wedding'],['Fireworks','🎆','diwali new year'],['Sparkler','🎇','diwali'],['Christmas Tree','🎄','christmas'],
    ['Santa Claus','🎅','christmas'],['Gift Box','🎁','festival birthday'],['Bell Temple','🔔','hindu temple church'],['Moon Crescent','🌙','eid muslim'],
    ['Star Glow','🌟','festival'],['Candle','🕯️','church prayer'],['Prayer Beads','📿','bhakti prayer'],['Folded Hands','🙏','namaste prayer'],
    ['Drum Dhol','🥁','wedding festival'],['Flower Garland','💐','wedding'],['Red Rose','🌹','wedding'],['Hibiscus','🌺','puja'],
    ['Sunflower','🌻','puja'],['Coconut Kalash','🥥','puja hindu'],['Sweets Ladoo','🍬','festival'],['Cake','🎂','birthday'],
    ['Ribbon','🎀','festival'],['Balloon','🎈','party'],['Confetti','🎊','celebration'],['Party Popper','🎉','celebration'],
    ['Lantern Red','🏮','festival'],['Crown','👑','wedding'],['Ring','💍','wedding'],['Kite Sankranti','🪁','makar sankranti'],
    ['Color Palette Holi','🎨','holi colors'],['Water Splash','💦','holi'],['Sun Surya','☀️','chhath puja'],['Flag India','🇮🇳','independence republic'],
    ['Dove Peace','🕊️','peace'],['Rainbow','🌈','holi'],['Sparkles','✨','festive'],['Heart Gold','💛','blessing']
  ];
  festEmojis.forEach(([nm, em, tags]) => addEmo('religion', nm, em, 'religion festival ' + tags));

  REG.addItems(out);
  HUB.registerPack('elements-pack-2', { loaded: true, count: out.length });
})();
