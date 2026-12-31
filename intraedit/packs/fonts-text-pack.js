/* IntraEdit Pack 2 (v1.1) — packs/fonts-text-pack.js
 * Complete 7-Tab CapCut-Style Text Studio + Auto Captions + Video Draw (Neon/Glow)
 * 1. Templates (8 Categories × 75+ = 600+ Ready-to-Type Animated Text Templates)
 * 2. Fonts (6 Categories × 80+ = 480+ Free Fonts w/ 80+ Viral Hindi + My Fonts + Brand Fonts + Unicode→KrutiDev)
 * 3. Styles (Quick Aa Chips + 10 Sub-Tabs: Text, Brand, Stroke, Glow, BG, Shadow, Curve, Spacing, B/I/U, Case + Size/Opacity)
 * 4. Effects (8 Categories × 75+ = 600+ Color-Adjustable Effects: Trending, Metal/Fire, Blue, Red, Yellow, Green, Pink/Purple, Mono/Multi)
 * 5. Animations (3 Tabs × 75+ = 225+ Unique Text Animations: In 75+, Out 75+, Loop 75+ w/ Speed Slider)
 * 6. Bubbles (4 Categories × 75+ = 300+ Auto-Fit Speech Bubbles & Callouts w/ Color & Border Customizer)
 * 7. Presets + Auto Captions Generator + Video Draw Studio (Neon/Glow/Marker Brush on Timeline)
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.textContent = `
    .ft-top-tabs { display:flex; gap:4px; overflow-x:auto; scrollbar-width:none; border-bottom:1px solid #28344A; padding-bottom:6px; margin-bottom:7px; }
    .ft-top-tabs::-webkit-scrollbar { display:none; }
    .ft-tab { height:31px; padding:0 11px; border-radius:8px; border:1px solid #28344A; background:#1B2436; color:#94A3B8; font-size:11.5px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .ft-tab.active { background:#14B8A6; border-color:#14B8A6; color:#042F2E; }
    .ft-grid-wrap { position:relative; max-height:175px; overflow-y:auto; padding-right:2px; }
    .ft-grid-4 { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
    .ft-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
    .ft-grid-2 { display:grid; grid-template-columns:repeat(2,1fr); gap:6px; }
    .ft-card { position:relative; background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:7px 5px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; min-height:56px; overflow:hidden; text-align:center; color:#F8FAFC; }
    .ft-card.active { border-color:#14B8A6; background:#16313A; }
    .ft-card .ft-nm { font-size:9px; color:#94A3B8; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
    .ft-aa-chip { min-width:44px; height:36px; border-radius:8px; border:1.5px solid #334155; display:grid; place-items:center; font-size:15px; font-weight:900; cursor:pointer; flex-shrink:0; }
    .ft-draw-modal { position:fixed; inset:0; background:#0B0F19; z-index:95; display:none; flex-direction:column; }
    .ft-draw-modal.open { display:flex; }
    .ft-draw-stage { flex:1; display:flex; align-items:center; justify-content:center; overflow:hidden; touch-action:none; padding:10px; }
    #ieDrawCanvas { max-width:92vw; max-height:56dvh; border-radius:8px; border:1.5px solid #38BDF8; touch-action:none; background:rgba(15,23,42,0.55); }
  `;
  document.head.appendChild(css);

  /* ==================== 2. LAZY GOOGLE FONT LOADER (ZERO LAG) ==================== */
  const loadedFontFamilies = new Set(['Poppins','Montserrat','Anton','Bebas Neue','Oswald','Playfair Display','Cinzel','Bangers','Orbitron','Syne','Pacifico','Dancing Script','Great Vibes','Caveat','Satisfy','Lobster','Righteous','Bungee','Permanent Marker','Abril Fatface','Syncopate','Rubik Mono One','Rozha One','Yatra One','Kalam','Amita','Tillana','Teko','Khand','Modak','Bakbak One','Baloo 2','Hind','Tiro Devanagari Hindi']);
  function ensureFontLoaded(family) {
    if (!family || loadedFontFamilies.has(family)) return;
    if ((IE.state.customFonts || []).some(f => f.name === family)) return;
    loadedFontFamilies.add(family);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}:wght@400;700;800&display=swap`;
    document.head.appendChild(link);
  }

  /* ==================== 3. OFFLINE UNICODE → KRUTIDEV CONVERTER ==================== */
  function unicodeToKrutiDev(input) {
    if (!input) return '';
    let str = input
      .replace(/क्ष/g, '{k').replace(/त्र/g, '=').replace(/ज्ञ/g, 'K').replace(/श्र/g, 'J')
      .replace(/द्य/g, '|').replace(/त्त/g, 'Ùk').replace(/क्त/g, 'Dr').replace(/क्र/g, 'Ø')
      .replace(/प्र/g, 'iz').replace(/द्र/g, 'nz').replace(/द्व/g, '}')
      .replace(/अं/g, 'va').replace(/अः/g, 'v%').replace(/आ/g, 'vk').replace(/अ/g, 'v')
      .replace(/ई/g, 'bZ').replace(/इ/g, 'b').replace(/ऊ/g, 'Å').replace(/उ/g, 'm')
      .replace(/ऋ/g, '_').replace(/ऐ/g, ',s').replace(/ए/g, ',').replace(/औ/g, 'vkS').replace(/ओ/g, 'vks');
    str = str.replace(/([क-ह]्)*([क-ह])ि/g, 'f$1$2');
    str = str.replace(/र्([क-ह][ाीुूेैोौं]*)/g, '$1Z');
    const map = { 'क':'d','ख':'[k','ग':'x','घ':'?k','ङ':'³','च':'p','छ':'N','ज':'t','झ':'÷','ञ':'¥','ट':'V','ठ':'B','ड':'M','ढ':'<','ण':'.k','त':'r','थ':'Fk','द':'n','ध':'/k','न':'u','प':'i','फ':'Q','ब':'c','भ':'Hk','म':'e','य':';','र':'j','ल':'y','व':'o','श':'\'k','ष':'"k','स':'l','ह':'g','ा':'k','ी':'h','ु':'q','ू':'w','ृ':'`','े':'s','ै':'S','ो':'ks','ौ':'kS','ं':'a','ँ':'¡','ः':'%','्':'~','।':'A','०':'0','१':'1','२':'2','३':'3','४':'4','५':'5','६':'6','७':'7','८':'8','९':'9' };
    return str.split('').map(ch => map[ch] !== undefined ? map[ch] : ch).join('');
  }

  /* ==================== 4. 480+ FONTS CATALOG (6 CATEGORIES × 80+ EACH) ==================== */
  const FONT_CATS = [
    { id: 'hindi', label: '🔥 Viral Hindi (80+)' },
    { id: 'trending', label: 'Trending/Hits (80+)' },
    { id: 'classic', label: 'Classic/Bold (80+)' },
    { id: 'flourish', label: 'Flourish/Script (80+)' },
    { id: 'retro', label: 'Retro/Cartoon (80+)' },
    { id: 'basic', label: 'Basic/Clean (80+)' },
    { id: 'my', label: 'My Fonts' },
    { id: 'brand', label: 'Brand Fonts' }
  ];

  function buildFontsCatalog() {
    const mk = (cat, arr, sample, extraVariants = []) => {
      const out = [];
      arr.forEach((fam, idx) => out.push({ id: `f_${cat}_${idx}`, cat, name: fam, family: fam, sample, weight: '700', style: 'normal', ls: 0 }));
      extraVariants.forEach(([nm, fam, wt, st, ls], idx) => out.push({ id: `fv_${cat}_${idx}`, cat, name: nm, family: fam, sample, weight: wt, style: st, ls }));
      return out;
    };

    const hindiBase = [
      'Bakbak One','Baloo 2','Khand','Teko','Rajdhani','Modak','Anek Devanagari','Poppins','Mukta','Hind',
      'Akshar','Palanquin Dark','IBM Plex Sans Devanagari','Rozha One','Yatra One','Alkatra','Amita','Kalam','Tillana','Tiro Devanagari Hindi',
      'Laila','Gotu','Eczar','Karma','Halant','Vesper Libre','Dekko','Martel','Noto Serif Devanagari','Annapurna SIL',
      'Arya','Sura','Glegoo','Kurale','Rhodium Libre','Sahitya','Sarala','Cambay','Sumana','Asar',
      'Biryani','Inknut Antiqua','Kadwa','Khula','Pragati Narrow','Yantramanav','Jaini','Jaini Purva','Noto Sans Devanagari','Palanquin'
    ];
    const hindiVars = [
      ['Bakbak Heavy','Bakbak One','900','normal',1],['Khand Shorts','Khand','700','normal',2],['Teko Viral','Teko','700','normal',1],
      ['Baloo Chunky','Baloo 2','800','normal',0],['Rajdhani Tech','Rajdhani','700','normal',2],['Rozha Royal','Rozha One','400','normal',1],
      ['Yatra Poster','Yatra One','400','normal',1],['Amita Wedding','Amita','700','normal',0],['Kalam Diary','Kalam','700','normal',0],
      ['Tillana Brush','Tillana','700','normal',0],['Modak Meme','Modak','400','normal',1],['Mukta Bold','Mukta','800','normal',0],
      ['Hind News','Hind','700','normal',0],['Anek Wide','Anek Devanagari','800','normal',2],['Alkatra Festive','Alkatra','700','normal',0],
      ['Tiro Story','Tiro Devanagari Hindi','400','italic',0],['Laila Shayari','Laila','700','normal',0],['Gotu Clean','Gotu','400','normal',1],
      ['Eczar Editorial','Eczar','800','normal',0],['Karma Book','Karma','700','normal',0],['Vesper News','Vesper Libre','900','normal',0],
      ['Martel Cinema','Martel','900','normal',1],['Arya Headline','Arya','700','normal',1],['Sura Classic','Sura','700','normal',0],
      ['Biryani Heavy','Biryani','900','normal',1],['Palanquin Pro','Palanquin Dark','700','normal',0],['Akshar Tall','Akshar','700','normal',1],
      ['Jaini Calligraphy','Jaini','400','normal',1],['Dekko Comic','Dekko','400','normal',1],['Noto Bold HD','Noto Sans Devanagari','900','normal',0]
    ];

    const trendingBase = [
      'Rubik','Bebas Neue','Anton','Nosifer','Bangers','Staatliches','Syne','Oswald','Poppins','Montserrat',
      'Bungee','Creepster','Righteous','Russo One','Black Ops One','Orbitron','Kanit','Chakra Petch','Titan One','Rubik Mono One',
      'Archivo Black','Fugaz One','Koulen','Passion One','Lilita One','Seymour One','Bowlby One SC','Changa One','Alfa Slab One','Ultra',
      'Bungee Inline','Bungee Shade','Shrikhand','Faster One','Monoton','Audiowide','Electrolize','Michroma','Syncopate','Press Start 2P',
      'Silkscreen','Special Elite','Permanent Marker','Rock Salt','Rubik Glitch','Rubik Wet Paint','Rubik Burned','Rubik Beastly','Rubik Vinyl','Rubik Spray Paint',
      'Metal Mania','Butcherman','Eater','Jolly Lodger','Griffy','Trade Winds','Boogaloo','Fredoka','Chewy','Luckiest Guy',
      'Rowdies','Sigmar One','Rampart One','Dela Gothic One','Climate Crisis','Nabla','Honk','Bungee Spice','Foldit','Kalnia',
      'Unbounded','Bruno Ace SC','Saira Condensed','Barlow Condensed','Antonio','Big Shoulders Display','League Gothic','Fjalla One','Francois One','Squada One'
    ];

    const classicBase = [
      'Playfair Display','Noto Serif','Newsreader','Public Sans','PT Sans','Oranienbaum','Cantarell','Lalezar','Cinzel','Abril Fatface',
      'Merriweather','Lora','Libre Baskerville','DM Serif Display','Crimson Text','EB Garamond','Cormorant Garamond','Bodoni Moda','Prata','Yeseva One',
      'Rozha One','Rufina','Cardo','Spectral','Bitter','Arvo','Rokkitt','Domine','Vollkorn','Bree Serif',
      'Patua One','Crete Round','Sanchez','Slabo 27px','Old Standard TT','Unna','Alegreya','Fraunces','Source Serif 4','PT Serif',
      'Cormorant','Gelasio','Frank Ruhl Libre','Sorts Mill Goudy','Cinzel Decorative','Forum','Marcellus','Vidaloka','Playfair Display SC','Abhaya Libre',
      'Tinos','Gelasio','IBM Plex Serif','Neuton','Noticia Text','Alice','Quattrocento','Bentham','Radley','Mate SC',
      'Castoro','Baskervville','Lustria','Alegreya SC','Amiri','Arapey','Caudex','Faustina','Gideon Roman','Gupter',
      'Halant','Inria Serif','Judson','Kameron','Kreon','Ledger','Linden Hill','Lusitana','Markazi Text','Poly'
    ];

    const flourishBase = [
      'Italianno','Great Vibes','Alex Brush','Dancing Script','Pacifico','Caveat','Satisfy','Tangerine','Allura','Sacramento',
      'Kaushan Script','Courgette','Yellowtail','Lobster','Parisienne','Cookie','Pinyon Script','Mr Dafoe','Niconne','Marck Script',
      'Bad Script','Damion','Grand Hotel','Herr Von Muellerhoff','Homemade Apple','Indie Flower','Kalam','Kristi','La Belle Aurore','Leckerli One',
      'Meddon','Merienda','Monsieur La Doulaise','Montez','Nothing You Could Do','Over the Rainbow','Patrick Hand','Petit Formal Script','Qwigley','Reenie Beanie',
      'Rochester','Rouge Script','Seaweed Script','Shadows Into Light','Sofia','Stalemate','Sriracha','Yesteryear','Zeyada','Amatic SC',
      'Architects Daughter','Arizonia','Berkshire Swash','Bilbo Swash Caps','Calligraffitti','Cedarville Cursive','Charm','Clicker Script','Covered By Your Grace','Crafty Girls',
      'Dawning of a New Day','Engagement','Euphoria Script','Fondamento','Give You Glory','Gloria Hallelujah','Gochi Hand','Handlee','Hi Melody','Just Another Hand',
      'Knewave','League Script','Loved by the King','Lovers Quarrel','Meie Script','Miniver','Miss Fajardose','Molle','Mrs Saint Delafield','Norican'
    ];

    const retroBase = [
      'Poiret One','Monoton','Press Start 2P','Luckiest Guy','Fredoka','Chewy','Permanent Marker','Rock Salt','Bungee Shade','VT323',
      'Cabin Sketch','Finger Paint','Mountains of Christmas','Berkshire Swash','Lobster Two','Oleo Script','Patua One','Righteous','Shrikhand','Concert One',
      'Comic Neue','Balsamiq Sans','Patrick Hand SC','Boogaloo','Bubblegum Sans','Carter One','Chicle','Coiny','Coustard','Creepster',
      'Flavors','Fontdiner Swanky','Freckle Face','Fredericka the Great','Frijole','Galindo','Gorditas','Henny Penny','Irish Grover','Joti One',
      'Kranky','Lemon','Life Savers','Limelight','Londrina Shadow','Londrina Solid','Love Ya Like A Sister','Macondo','Megrim','Miltonian',
      'Modak','Mystery Quest','Neucha','Nova Square','Original Surfer','Pangolin','Peruvian','Plaster','Pompiere','Ranchers',
      'Ribeye','Ribeye Marrow','Rye','Salsa','Sancreek','Schoolbell','Short Stack','Slackey','Smokum','Sniglet',
      'Snowburst One','Sonsie One','Spicy Rice','Spirax','Sunshiney','Supermercado One','UnifrakturMaguntia','Vampiro One','Vast Shadow','Wallpoet'
    ];

    const basicBase = [
      'Inter','DM Sans','Manrope','Outfit','Sora','Plus Jakarta Sans','Space Grotesk','Roboto','Lato','Open Sans',
      'Work Sans','Nunito','Raleway','Mulish','Urbanist','Lexend','Quicksand','Barlow','Josefin Sans','Poppins',
      'Montserrat','Rubik','Karla','Heebo','Cabin','Arimo','Hind','Mukta','Oxygen','Titillium Web',
      'Ubuntu','Fira Sans','Exo 2','Asap','Signika','Varela Round','Questrial','Comfortaa','Jost','Figtree',
      'Albert Sans','Be Vietnam Pro','Bricolage Grotesque','Catamaran','Chivo','Commissioner','Epilogue','Gabarito','Geologica','Golos Text',
      'Hanken Grotesk','IBM Plex Sans','Instrument Sans','Kumbh Sans','League Spartan','M PLUS Rounded 1c','Maven Pro','Noto Sans','Onest','Overpass',
      'Public Sans','Readex Pro','Red Hat Display','Schibsted Grotesk','Sen','Spline Sans','Switzer','Syne','Wix Madefor Display','Yantramanav',
      'Abel','Actor','Advent Pro','Alata','Alef','Almarai','Andika','Archivo','Assistant','Athiti'
    ];

    return {
      hindi: mk('hindi', hindiBase, 'नमस्ते धमाका', hindiVars),
      trending: mk('trending', trendingBase, 'VIRAL PRO'),
      classic: mk('classic', classicBase, 'CINEMATIC'),
      flourish: mk('flourish', flourishBase, 'Signature'),
      retro: mk('retro', retroBase, 'RETRO 90s'),
      basic: mk('basic', basicBase, 'Clean Text')
    };
  }
  const FONTS_DB = buildFontsCatalog();

  /* ==================== 5. 600+ ANIMATED TEXT TEMPLATES (8 CATEGORIES × 75+) ==================== */
  const TPL_CATS = [
    { id: 'trending', label: 'Trending/Classic (75)' },
    { id: 'titles', label: 'Title/Outro (75)' },
    { id: 'neon3d', label: '3D/Retro/Neon (75)' },
    { id: 'vlog', label: 'Vlog/Travel (75)' },
    { id: 'social', label: 'Social/News/Tech (75)' },
    { id: 'caption', label: 'Caption/Quote (75)' },
    { id: 'game', label: 'Game/Sports/Fest (75)' },
    { id: 'cute', label: 'Food/Cute/Kaomoji (75)' }
  ];

  function buildTextTemplates() {
    const out = {};
    const palettes = [
      ['#FFFFFF','#EF4444','#000000',true,'#DC2626'], ['#FACC15','#F97316','#000000',false,''],
      ['#FFFFFF','#38BDF8','#0F172A',true,'#0F172A'], ['#67E8F9','#C084FC','#090D1F',false,''],
      ['#FEF08A','#B45309','#451A03',false,''], ['#FFFFFF','#EC4899','#4C0519',true,'#BE185D'],
      ['#4ADE80','#15803D','#052E16',true,'#052E16'], ['#0F172A','#0F172A','#FFFFFF',true,'#FACC15'],
      ['#FFFFFF','#94A3B8','#000000',false,''], ['#F43F5E','#FACC15','#09090B',false,''],
      ['#FFFFFF','#FFFFFF','#000000',true,'#7C3AED'], ['#A7F3D0','#06B6D4','#083344',false,''],
      ['#FEF9C3','#EA580C','#000000',false,''], ['#F8FAFC','#E2E8F0','#1E293B',true,'#1E293B'],
      ['#FDE047','#EC4899','#000000',false,'']
    ];
    const catDefs = {
      trending: {
        samples: ['Super','Chapter 2','Classic','CINEMATIC','VOGUE','AURA','PRIME 🔥','DANGER','LIVE ●','SUBSCRIBE ↓','LIKE SHARE','2026→2027','Its Okey Bro 😎','FLEX','METAL'],
        fonts: ['Anton','Bebas Neue','Playfair Display','Montserrat','Cinzel','Orbitron','Bangers','Bakbak One','Rozha One','Syne','Oswald','Rubik Mono One','Poppins','Abril Fatface','Teko'],
        anims: ['pop_in','zoom_in','blur_fade','flame_wipe','glitch_in','typewriter','drop_in','slide_up','rgb_pulse','shake_loop','bounce_in','neon_flicker','wave_echo','roll_in','aura_pulse']
      },
      titles: {
        samples: ['CHAPTER 01','PART 2','THANK YOU!','WATCH NEXT','THE END','PROLOGUE','VISION 2026','EPISODE 1','COMING SOON','CREDITS','NEW STORY','MAIN ERA','ACT II','FINALE','INTRO'],
        fonts: ['Cinzel','Playfair Display','Bebas Neue','Montserrat','Oswald','Anton','Syne','Rozha One','Yatra One','Abril Fatface','Poppins','Khand','Righteous','Staatliches','Newsreader'],
        anims: ['fade_in','blur_fade','slide_up','zoom_in','typewriter','drop_in','roll_in','pop_in','bounce_in','glitch_in','flame_wipe','slide_left','slide_right','mystic_dust','spin_in']
      },
      neon3d: {
        samples: ['RETRO','CYBER','NEON','3D POP','SPARK ✨','GLITCH','VAPOR','CHROME','LASER','SYNTH','ARCADE','DISCO','ELECTRO','PIXEL','FUTURE'],
        fonts: ['Orbitron','Bungee','Monoton','Press Start 2P','Bangers','Rubik Mono One','Russo One','Syne','Black Ops One','Righteous','Anton','Bebas Neue','Poiret One','Audiowide','Silkscreen'],
        anims: ['rgb_pulse','glitch_in','neon_flicker','laser_in','pop_in','shake_loop','trampoline','wave_echo','zoom_in','spin_in','bounce_in','flame_wipe','digital_dust','color_pulse','rave_jump']
      },
      vlog: {
        samples: ['Good Vibes','MINI VLOG','DAY 01','TRAVEL ✈️','SUMMER 🏖️','AUTUMN 🍂','CAMPUS','DAILY LIFE','MORNING','SUNSET','ROAD TRIP','EXPLORE','WEEKEND','MEMORIES','VLOG LIFE'],
        fonts: ['Dancing Script','Pacifico','Caveat','Poppins','Montserrat','Satisfy','Fredoka','Kalam','Baloo 2','Great Vibes','Indie Flower','Quicksand','Outfit','Playfair Display','Comfortaa'],
        anims: ['fade_in','float_loop','pop_in','slide_up','typewriter','bounce_in','blur_fade','writing','wave_echo','pendulum','drop_in','slide_left','zoom_in','subtle_float','star_sparkle']
      },
      social: {
        samples: ['BREAKING NEWS','50% SALE','FOLLOW ME','LINK IN BIO','TECH REVIEW','NEW UPDATE','10:30 AM','DM ORDER','VERIFIED ✓','LIVE NOW','PRO TIP','SWIPE UP','TOP 5','EXPOSED!','AD OFFER'],
        fonts: ['Montserrat','Anton','Teko','Oswald','Poppins','Bebas Neue','Bakbak One','Khand','Inter','Space Grotesk','Rubik','Syne','Archivo Black','Roboto','Rajdhani'],
        anims: ['slide_left','pop_in','drop_in','typewriter','glitch_in','bounce_in','slide_up','zoom_in','shake_loop','neon_flicker','fade_in','roll_in','flash_loop','pulse_loop','laser_in']
      },
      caption: {
        samples: ['Keep trying!','NEVER GIVE UP','सुंदर विचार','WORD POP','LYRICS ♪','TRUE STORY','LISTEN UP','MOTIVATION','STEP 1','REAL TALK','QUOTE BOX','MINDSET','FOCUS','SUCCESS','SHAYARI'],
        fonts: ['Poppins','Montserrat','Baloo 2','Kalam','Tiro Devanagari Hindi','Anton','Bebas Neue','Rubik','Inter','Oswald','Playfair Display','Lora','Bakbak One','Hind','Outfit'],
        anims: ['pop_in','typewriter','fade_in','slide_up','bounce_in','blur_fade','writing','word_pop','float_loop','wave_echo','drop_in','zoom_in','mystic_dust','pulse_loop','subtle_float']
      },
      game: {
        samples: ['VICTORY 🏆','HEADSHOT!','LEVEL UP','RANK #1','GG WP','CRICKET 🏏','GOAL ⚽','DIWALI 🪔','EID MUBARAK','MERRY XMAS','HOLI 🎨','NEW YEAR','PARTY 🎉','CHAMPION','BOSS FIGHT'],
        fonts: ['Russo One','Bangers','Black Ops One','Orbitron','Bungee','Anton','Rozha One','Yatra One','Amita','Bakbak One','Bebas Neue','Titan One','Oswald','Righteous','Modak'],
        anims: ['flame_wipe','shake_loop','pop_in','zoom_in','glitch_in','drop_in','trampoline','rave_jump','thunder_in','laser_in','bounce_in','rgb_pulse','spin_in','neon_flicker','gold_rush']
      },
      cute: {
        samples: ['YUMMY 🍕','MENU ₹99','GLOW UP ✨','SKINCARE','CUTE PET 🐾','(◕‿◕)','(づ｡◕‿‿◕｡)づ','HOLA!','GRWM 🎀','COFFEE ☕','SWEET 🍰','BESTIE 💖','SMILE 😊','OOPS!','THANKS 💕'],
        fonts: ['Fredoka','Chewy','Pacifico','Dancing Script','Caveat','Modak','Baloo 2','Comic Neue','Bubblegum Sans','Poppins','Quicksand','Satisfy','Amatic SC','Cookie','Kalam'],
        anims: ['bounce_in','float_loop','pop_in','wiggle_loop','trampoline','pendulum','fade_in','star_sparkle','writing','slide_up','drop_in','color_pulse','subtle_float','wave_echo','zoom_in']
      }
    };

    Object.entries(catDefs).forEach(([catId, def]) => {
      const list = [];
      let n = 1;
      for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 5; j++) {
          const [c1, c2, stCol, bgOn, bgCol] = palettes[(i + j * 3) % palettes.length];
          const sample = def.samples[i];
          const font = def.fonts[(i + j) % def.fonts.length];
          const anim = def.anims[(i + j * 2) % def.anims.length];
          const isFire = sample.includes('PRIME') || (catId === 'game' && j === 0);
          const isMetal = sample === 'METAL' || (catId === 'neon3d' && j === 1);
          const useGrad = j % 2 === 1 || isFire || isMetal;
          list.push({
            id: `tt_${catId}_${n++}`, cat: catId,
            name: `${sample.replace(/[^\w\s\u0900-\u097F]/g, '').trim() || 'Style'} ${j + 1}`,
            sample, font, color: c1, color2: c2, useGradient: useGrad,
            strokeColor: stCol, strokeWidth: j === 0 ? 4 : (j === 2 ? 7 : 2),
            bgEnabled: bgOn, bgColor: bgCol || '#0F172A', bgRadius: j % 2 ? 12 : 4,
            glowColor: (j === 3 || catId === 'neon3d') ? c2 : '',
            fxStyle: isFire ? 'fire' : isMetal ? 'metal' : (j === 4 ? 'neon' : 'none'),
            animIn: anim, animLoop: j === 4 ? 'pulse_loop' : 'none',
            bold: true, italic: j === 2, textCase: j === 1 ? 'upper' : 'none'
          });
        }
      }
      out[catId] = list; // 75 per category × 8 = 600 templates!
    });
    return out;
  }
  const TEXT_TEMPLATES_DB = buildTextTemplates();

  /* ==================== 6. 600+ TEXT EFFECTS (8 CATEGORIES × 75+) ==================== */
  const FX_CATS = [
    { id: 'trending', label: 'Trending (75)' },
    { id: 'metal', label: 'Metal & Fire (75)' },
    { id: 'blue', label: 'Blue (75)' },
    { id: 'red', label: 'Red (75)' },
    { id: 'yellow', label: 'Yellow (75)' },
    { id: 'green', label: 'Green (75)' },
    { id: 'pink', label: 'Pink/Purple (75)' },
    { id: 'multi', label: 'Mono/Multi (75)' }
  ];

  function buildTextEffects() {
    const out = {};
    const basePalettes = {
      trending: [['#FFFFFF','#38BDF8','#000000'],['#FFFFFF','#EF4444','#000000'],['#FACC15','#F97316','#000000'],['#FFFFFF','#A855F7','#0F172A'],['#4ADE80','#06B6D4','#000000']],
      metal:    [['#F8FAFC','#64748B','#0F172A'],['#FEF08A','#B45309','#451A03'],['#FDBA74','#DC2626','#450A0A'],['#E2E8F0','#94A3B8','#1E293B'],['#FDE047','#EA580C','#000000']],
      blue:     [['#BAE6FD','#0284C7','#082F49'],['#67E8F9','#2563EB','#0F172A'],['#FFFFFF','#3B82F6','#1E3A8A'],['#93C5FD','#1D4ED8','#000000'],['#22D3EE','#0E7490','#042F2E']],
      red:      [['#FCA5A5','#DC2626','#450A0A'],['#FFFFFF','#EF4444','#7F1D1D'],['#FDE047','#DC2626','#000000'],['#FDA4AF','#E11D48','#4C0519'],['#EF4444','#991B1B','#000000']],
      yellow:   [['#FEF08A','#EAB308','#422006'],['#FFFFFF','#FACC15','#000000'],['#FDE047','#F97316','#451A03'],['#FEF9C3','#CA8A04','#1C1917'],['#FACC15','#D97706','#000000']],
      green:    [['#BBF7D0','#16A34A','#052E16'],['#FFFFFF','#22C55E','#14532D'],['#A7F3D0','#10B981','#064E3B'],['#BEF264','#65A30D','#1A2E05'],['#4ADE80','#14B8A6','#042F2E']],
      pink:     [['#FBCFE8','#EC4899','#500724'],['#E9D5FF','#9333EA','#3B0764'],['#FFFFFF','#D946EF','#4A044E'],['#F472B6','#A855F7','#0F172A'],['#DDD6FE','#7C3AED','#1E1B4B']],
      multi:    [['#FFFFFF','#94A3B8','#000000'],['#F43F5E','#38BDF8','#000000'],['#FACC15','#A855F7','#000000'],['#22C55E','#EC4899','#000000'],['#06B6D4','#F97316','#000000']]
    };
    const styleKinds = [
      ['Glow', 'glow', 2, 18, false], ['Heavy Neon', 'neon', 3, 28, false], ['3D Shadow', '3d', 4, 0, false],
      ['Double Stroke', 'double', 7, 10, false], ['Fire Flame', 'fire', 3, 24, true], ['Chrome Metal', 'metal', 3, 12, true],
      ['Drip Ink', 'drip', 4, 8, false], ['Comic Pop', 'comic', 8, 0, false], ['Soft Aura', 'aura', 0, 26, true],
      ['Retro Split', 'split', 2, 10, false], ['Gold Bevel', 'bevel', 3, 14, true], ['Highlight Box', 'box', 0, 6, false],
      ['Glass Outline', 'outline', 5, 16, false], ['Sparkle Dust', 'sparkle', 2, 22, true], ['Cinema Clean', 'clean', 2, 12, true]
    ];
    Object.entries(basePalettes).forEach(([catId, pals]) => {
      const list = [];
      let n = 1;
      styleKinds.forEach(([sn, kind, sw, glow, grad]) => {
        pals.forEach(([c1, c2, st], pi) => {
          list.push({
            id: `tfx_${catId}_${n++}`, cat: catId,
            name: `${sn} ${pi + 1}`,
            fxStyle: kind, color: c1, color2: c2, useGradient: grad,
            strokeColor: st, strokeWidth: sw, glowColor: glow > 0 ? c2 : '',
            shadowBlur: glow || 8, bgEnabled: kind === 'box', bgColor: kind === 'box' ? c2 : '#0F172A'
          });
        });
      });
      out[catId] = list; // 15 × 5 = 75 per category!
    });
    return out;
  }
  const TEXT_FX_DB = buildTextEffects();

  /* ==================== 7. 225+ TEXT ANIMATIONS (IN 75+, OUT 75+, LOOP 75+) ==================== */
  function buildTextAnims() {
    const mkList = (tab, seeds) => {
      const mods = ['Fast', 'Smooth', 'Bold', 'Elastic', 'Cinematic'];
      const list = [{ id: 'none', name: 'None', base: 'none', mult: 1 }];
      seeds.forEach(([id, nm]) => {
        mods.forEach((m, mi) => {
          list.push({ id: `${tab}_${id}_${mi}`, name: mi === 0 ? nm : `${nm} ${m}`, base: id, mult: [1.35, 0.85, 1.1, 1.25, 0.65][mi] });
        });
      });
      return list; // 15 × 5 = 75 + None = 76 per tab!
    };
    return {
      in: mkList('in', [
        ['fade_in','Fade In'], ['blur_fade','Blur Fade'], ['drop_in','Drop In'], ['writing','Writing'],
        ['pop_in','Pop In'], ['bounce_in','Bounce In'], ['slide_left','Slide Left'], ['slide_right','Slide Right'],
        ['slide_up','Slide Up'], ['slide_down','Slide Down'], ['zoom_in','Zoom In'], ['spin_in','Spin In'],
        ['flame_wipe','Flame Wipe'], ['glitch_in','Glitch In'], ['mystic_dust','Mystic Dust']
      ]),
      out: mkList('out', [
        ['fade_out','Fade Out'], ['blur_out','Blur Out'], ['drop_out','Drop Out'], ['shrink_out','Shrink Out'],
        ['zoom_out','Hyperzoom Out'], ['slide_out_l','Slide Out L'], ['slide_out_r','Slide Out R'], ['slide_out_u','Slide Out Up'],
        ['slide_out_d','Slide Out Dn'], ['spin_out','Spin Out'], ['glitch_out','Glitch Cut'], ['dust_blow','Dust Blow'],
        ['laser_cut','Laser Cut'], ['acid_melt','Acid Melt'], ['twist_fade','Twist Fade']
      ]),
      loop: mkList('loop', [
        ['pulse_loop','Color Pulse'], ['float_loop','Text Float'], ['shake_loop','Shake'], ['jitter_loop','Rose Jitter'],
        ['trampoline','Trampoline'], ['wiggle_loop','Wiggle'], ['pendulum','Pendulum'], ['rgb_pulse','RGB Letter'],
        ['neon_flicker','Flicker'], ['wave_echo','Wave Echo'], ['rave_jump','Rave Jump'], ['ping_pong','Ping Pong'],
        ['flash_loop','Mild Flash'], ['gold_rush','Gold Sparkle'], ['orbit_loop','Tiny Orbit']
      ])
    };
  }
  const TEXT_ANIMS_DB = buildTextAnims();

  /* ==================== 8. 300+ SPEECH BUBBLES & CALLOUTS (4 CATEGORIES × 75+) ==================== */
  const BUBBLE_CATS = [
    { id: 'neon', label: 'Neon & Glow (75)' },
    { id: 'comic', label: 'Comic & Pop (75)' },
    { id: 'paper', label: 'Paper & Diary (75)' },
    { id: 'floral', label: 'Brush & Tags (75)' }
  ];

  function buildBubblesDB() {
    const out = {};
    const bubbleCols = [
      ['#0F172A','#22D3EE'], ['#0F172A','#EC4899'], ['#0F172A','#FACC15'], ['#0F172A','#A855F7'], ['#0F172A','#4ADE80'],
      ['#FFFFFF','#0F172A'], ['#FEF08A','#DC2626'], ['#FBCFE8','#BE185D'], ['#BAE6FD','#0284C7'], ['#FED7AA','#EA580C'],
      ['#1E293B','#F8FAFC'], ['#4C0519','#FDE047'], ['#052E16','#4ADE80'], ['#1E1B4B','#38BDF8'], ['#FAF5EB','#78350F']
    ];
    const shapesByCat = {
      neon:   [['Neon Pill','pill'],['Cyber Box','cyber'],['Glow Oval','oval'],['Forward Tag','arrow'],['Double Glow','double']],
      comic:  [['Comic Cloud','cloud'],['BAM Burst','burst'],['Speech L','speechL'],['Speech R','speechR'],['Halftone Box','halftone']],
      paper:  [['Torn Note','torn'],['Diary Page','diary'],['Sticky Tape','tape'],['Checklist','list'],['Receipt Card','receipt']],
      floral: [['Brush Paint','brush'],['Pastel Ribbon','ribbon'],['Sale Price Tag','tag'],['Heart Frame','pill'],['Soft Floral','rounded']]
    };
    Object.entries(shapesByCat).forEach(([catId, shapes]) => {
      const list = [];
      let n = 1;
      shapes.forEach(([sn, shape]) => {
        bubbleCols.forEach(([bg, bd], ci) => {
          list.push({
            id: `bub_${catId}_${n++}`, cat: catId,
            name: `${sn} ${ci + 1}`,
            bubbleShape: shape, bubbleBg: bg, bubbleBorder: bd,
            textColor: (bg === '#FFFFFF' || bg === '#FEF08A' || bg === '#FBCFE8' || bg === '#BAE6FD' || bg === '#FED7AA' || bg === '#FAF5EB') ? '#0F172A' : '#FFFFFF'
          });
        });
      });
      out[catId] = list; // 5 × 15 = 75 per category!
    });
    return out;
  }
  const BUBBLES_DB = buildBubblesDB();

  /* ==================== 9. CUSTOM SAVED TEXT PRESETS ==================== */
  const PRESET_KEY = 'intraedit_text_presets_v1';
  const loadPresets = () => { try { return JSON.parse(localStorage.getItem(PRESET_KEY) || '[]'); } catch (_) { return []; } };
  const savePresets = (arr) => { try { localStorage.setItem(PRESET_KEY, JSON.stringify(arr.slice(0, 40))); } catch (_) {} };

  /* ==================== 10. LIVE PREVIEW & EXPORT ENHANCER (IN/OUT/LOOP + BUBBLES + EFFECTS + STYLES) ==================== */
  function evalTextAnimation(tx, t) {
    const lt = Math.max(0, t - tx.start);
    const dur = Math.max(0.2, tx.duration || 3);
    const rem = Math.max(0, (tx.start + dur) - t);
    const sp = Math.max(0.25, tx.animSpeed || 1);
    const animDur = Math.min(dur * 0.45, 0.75 / sp);
    let txX = 0, txY = 0, sc = 1, rot = 0, op = tx.opacity ?? 1, blurPx = 0, hueShift = 0;

    // IN animation
    const inId = tx.animIn || 'none';
    if (inId !== 'none' && lt < animDur) {
      const p = Math.min(1, Math.max(0, lt / Math.max(0.05, animDur)));
      if (inId.includes('fade_in')) op *= p;
      else if (inId.includes('blur_fade')) { op *= p; blurPx += (1 - p) * 10; }
      else if (inId.includes('drop_in')) { txY -= (1 - p) * 90; op *= p; }
      else if (inId.includes('pop_in')) { sc *= p < 0.7 ? (p / 0.7) * 1.15 : 1.15 - ((p - 0.7) / 0.3) * 0.15; op *= Math.min(1, p * 2); }
      else if (inId.includes('bounce_in')) { txY -= Math.abs(Math.sin((1 - p) * Math.PI * 2)) * 36 * (1 - p); op *= Math.min(1, p * 2); }
      else if (inId.includes('slide_left')) { txX += (1 - p) * 120; op *= p; }
      else if (inId.includes('slide_right')) { txX -= (1 - p) * 120; op *= p; }
      else if (inId.includes('slide_up')) { txY += (1 - p) * 95; op *= p; }
      else if (inId.includes('slide_down')) { txY -= (1 - p) * 95; op *= p; }
      else if (inId.includes('zoom_in')) { sc *= 0.3 + p * 0.7; op *= p; }
      else if (inId.includes('spin_in')) { rot -= (1 - p) * 360; sc *= 0.3 + p * 0.7; op *= p; }
      else if (inId.includes('glitch_in')) { txX += Math.sin(lt * 75) * 14 * (1 - p); op *= Math.min(1, p * 1.6); }
      else if (inId.includes('flame_wipe') || inId.includes('mystic_dust')) { sc *= 1.18 - p * 0.18; blurPx += (1 - p) * 6; op *= p; }
    }

    // OUT animation
    const outId = tx.animOut || 'none';
    if (outId !== 'none' && rem < animDur) {
      const p = Math.min(1, Math.max(0, rem / Math.max(0.05, animDur))); // 1 -> 0
      if (outId.includes('fade_out') || outId.includes('twist_fade')) { op *= p; if (outId.includes('twist')) rot += (1 - p) * 45; }
      else if (outId.includes('blur_out') || outId.includes('dust_blow') || outId.includes('acid_melt')) { op *= p; blurPx += (1 - p) * 12; txY += (1 - p) * 28; }
      else if (outId.includes('drop_out')) { txY += (1 - p) * 90; op *= p; }
      else if (outId.includes('shrink_out')) { sc *= Math.max(0.05, p); op *= p; }
      else if (outId.includes('zoom_out')) { sc *= 1 + (1 - p) * 0.9; op *= p; }
      else if (outId.includes('slide_out_l')) { txX -= (1 - p) * 120; op *= p; }
      else if (outId.includes('slide_out_r')) { txX += (1 - p) * 120; op *= p; }
      else if (outId.includes('slide_out_u')) { txY -= (1 - p) * 90; op *= p; }
      else if (outId.includes('slide_out_d')) { txY += (1 - p) * 90; op *= p; }
      else if (outId.includes('spin_out')) { rot += (1 - p) * 360; sc *= Math.max(0.1, p); op *= p; }
      else if (outId.includes('glitch_out') || outId.includes('laser_cut')) { txX += Math.sin(rem * 80) * 14; op *= p; }
    }

    // LOOP animation
    const lpId = tx.animLoop || 'none';
    if (lpId !== 'none') {
      const tt = lt * sp;
      if (lpId.includes('pulse_loop')) sc *= 1 + Math.sin(tt * 6) * 0.08;
      else if (lpId.includes('float_loop')) txY += Math.sin(tt * 3.5) * 10;
      else if (lpId.includes('shake_loop')) { txX += Math.sin(tt * 38) * 6; txY += Math.cos(tt * 32) * 4; }
      else if (lpId.includes('jitter_loop')) { txX += Math.sin(tt * 55) * 3; rot += Math.cos(tt * 45) * 2.5; }
      else if (lpId.includes('trampoline') || lpId.includes('rave_jump')) txY -= Math.abs(Math.sin(tt * 5)) * 18;
      else if (lpId.includes('wiggle_loop')) rot += Math.sin(tt * 12) * 6;
      else if (lpId.includes('pendulum')) rot += Math.sin(tt * 3.5) * 9;
      else if (lpId.includes('rgb_pulse')) hueShift = Math.round((tt * 140) % 360);
      else if (lpId.includes('neon_flicker') || lpId.includes('flash_loop')) op *= (Math.sin(tt * 20) > -0.35 ? 1 : 0.45);
      else if (lpId.includes('wave_echo')) { txY += Math.sin(tt * 6) * 6; sc *= 1 + Math.cos(tt * 6) * 0.04; }
      else if (lpId.includes('ping_pong')) txX += Math.sin(tt * 4) * 22;
      else if (lpId.includes('orbit_loop')) { txX += Math.cos(tt * 4) * 12; txY += Math.sin(tt * 4) * 12; }
      else if (lpId.includes('gold_rush')) sc *= 1 + Math.abs(Math.sin(tt * 5)) * 0.06;
    }

    const typeProg = (inId.includes('writing') && lt < animDur) ? Math.min(1, lt / Math.max(0.05, animDur)) : 1;
    return { txX, txY, sc, rot, op: Math.max(0, Math.min(1, op)), blurPx, hueShift, typeProg };
  }

  function applyTextCase(str, mode) {
    if (!str) return '';
    if (mode === 'upper') return str.toUpperCase();
    if (mode === 'lower') return str.toLowerCase();
    if (mode === 'title') return str.replace(/\b\w/g, ch => ch.toUpperCase());
    return str;
  }

  function applyBubbleDomStyle(div, tx) {
    if (!tx.bubbleShape || tx.bubbleShape === 'none') return;
    const bg = tx.bubbleBg || '#0F172A';
    const bd = tx.bubbleBorder || '#22D3EE';
    div.style.backgroundColor = bg;
    div.style.border = `2.5px solid ${bd}`;
    div.style.padding = '7px 14px';
    if (tx.bubbleShape === 'pill' || tx.bubbleShape === 'oval') div.style.borderRadius = '999px';
    else if (tx.bubbleShape === 'cyber') { div.style.borderRadius = '4px 16px 4px 16px'; div.style.boxShadow = `0 0 14px ${bd}`; }
    else if (tx.bubbleShape === 'cloud') { div.style.borderRadius = '24px'; div.style.borderStyle = 'solid'; }
    else if (tx.bubbleShape === 'burst') { div.style.borderRadius = '6px'; div.style.boxShadow = `4px 4px 0 ${bd}`; }
    else if (tx.bubbleShape === 'torn' || tx.bubbleShape === 'tape') { div.style.borderRadius = '3px'; div.style.borderStyle = 'dashed'; }
    else if (tx.bubbleShape === 'diary' || tx.bubbleShape === 'list') { div.style.borderRadius = '8px'; div.style.borderLeft = `6px solid ${bd}`; }
    else if (tx.bubbleShape === 'tag') { div.style.borderRadius = '4px 20px 20px 4px'; }
    else div.style.borderRadius = '12px';
    if (tx.bubbleShape === 'neon' || tx.bubbleShape === 'double' || tx.bubbleShape === 'arrow') {
      div.style.boxShadow = `0 0 16px ${bd}, inset 0 0 8px ${bd}`;
    }
  }

  // Wrap syncMonitor to enhance visible text DOM elements with Bubbles, Effects, Styles & In/Out/Loop Animations!
  const _origSyncMonitor = IE.getSyncMonitor();
  IE.setSyncMonitor(function (forceSeek = false) {
    _origSyncMonitor(forceSeek);
    const dom = document.getElementById('overlayLayerDom');
    if (!dom) return;
    const st = IE.state;
    const vOv = st.overlays.filter(o => st.currentTime >= o.start && st.currentTime <= o.start + o.duration).length;
    const vSt = st.stickers.filter(s => st.currentTime >= s.start && st.currentTime <= s.start + s.duration).length;
    const vTx = st.texts.filter(t => st.currentTime >= t.start && st.currentTime <= t.start + t.duration);
    const children = Array.from(dom.children);
    vTx.forEach((tx, idx) => {
      const div = children[vOv + vSt + idx];
      if (!div) return;
      ensureFontLoaded(tx.font);
      const a = evalTextAnimation(tx, st.currentTime);
      let shown = applyTextCase(tx.text || '', tx.textCase || 'none');
      if (a.typeProg < 1) shown = shown.slice(0, Math.max(1, Math.ceil(shown.length * a.typeProg)));
      // Update text content safely without removing corner handles (.ie-hdl)
      const hdls = Array.from(div.querySelectorAll('.ie-hdl'));
      div.textContent = shown;
      hdls.forEach(h => div.appendChild(h));

      div.style.fontWeight = tx.bold === false ? '400' : (tx.fontWeight || '800');
      div.style.fontStyle = tx.italic ? 'italic' : 'normal';
      div.style.textDecoration = tx.underline ? 'underline' : 'none';
      div.style.lineHeight = String(tx.lineHeight || 1.2);
      if (tx.bgEnabled && !tx.bubbleShape) {
        div.style.borderRadius = (tx.bgRadius ?? 8) + 'px';
        div.style.padding = '5px 12px';
      }
      applyBubbleDomStyle(div, tx);

      // Text Effects enhancements
      const fx = tx.fxStyle || 'none';
      const shs = [];
      if (tx.shadowBlur > 0) shs.push(`0 2px ${tx.shadowBlur}px rgba(0,0,0,0.85)`);
      if (tx.glowColor) shs.push(`0 0 14px ${tx.glowColor}`, `0 0 26px ${tx.glowColor}`);
      if (fx === 'fire') shs.push('0 -4px 12px #FACC15', '0 -9px 22px #F97316', '0 -14px 32px #DC2626');
      else if (fx === 'metal') {
        div.style.backgroundImage = `linear-gradient(180deg,#FFFFFF 0%,#CBD5E1 48%,#475569 52%,#E2E8F0 100%)`;
        div.style.webkitBackgroundClip = 'text'; div.style.color = 'transparent';
      } else if (fx === '3d' || fx === 'comic') {
        shs.push(`2px 2px 0 ${tx.strokeColor || '#000'}`, `4px 4px 0 ${tx.color2 || '#000'}`);
      } else if (fx === 'split') {
        shs.push('-3px 0 0 #06B6D4', '3px 0 0 #EF4444');
      }
      if (shs.length) div.style.textShadow = shs.join(', ');

      const filters = [];
      if (a.blurPx > 0.2) filters.push(`blur(${a.blurPx.toFixed(1)}px)`);
      if (a.hueShift) filters.push(`hue-rotate(${a.hueShift}deg)`);
      if (filters.length) div.style.filter = filters.join(' ');
      div.style.opacity = String(a.op);
      if (a.txX || a.txY || a.sc !== 1 || a.rot) {
        div.style.transform += ` translate(${a.txX.toFixed(1)}px,${a.txY.toFixed(1)}px) rotate(${a.rot.toFixed(1)}deg) scale(${a.sc.toFixed(3)})`;
      }
    });
  });

  // Register Enhanced Text Renderer for HD Static Image / Thumbnail Export
  HUB.drawEnhancedText = function (g, tx, W, H, t) {
    const kf = IE.evalKeyframes(tx, Math.max(0, t - tx.start));
    const a = evalTextAnimation(tx, t);
    const fs = Math.round((tx.fontSize / 720) * W);
    let shown = applyTextCase(tx.text || '', tx.textCase || 'none');
    if (a.typeProg < 1) shown = shown.slice(0, Math.max(1, Math.ceil(shown.length * a.typeProg)));
    g.save();
    g.translate((kf.x / 100) * W + a.txX, (kf.y / 100) * H + a.txY);
    g.rotate(((kf.rotate || 0) + a.rot) * Math.PI / 180);
    g.scale(a.sc, a.sc);
    g.globalAlpha = Math.max(0, Math.min(1, (kf.opacity ?? 1) * a.op));
    g.font = `${tx.italic ? 'italic ' : ''}${tx.bold === false ? '400' : '800'} ${fs}px "${tx.font}",sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const tw = g.measureText(shown).width + fs * 0.85;
    const th = fs * 1.55;
    if (tx.bubbleShape && tx.bubbleShape !== 'none') {
      g.fillStyle = tx.bubbleBg || '#0F172A';
      g.strokeStyle = tx.bubbleBorder || '#22D3EE';
      g.lineWidth = Math.max(3, W * 0.004);
      const rad = (tx.bubbleShape === 'pill' || tx.bubbleShape === 'oval') ? th / 2 : 16;
      g.beginPath();
      if (g.roundRect) g.roundRect(-tw / 2, -th / 2, tw, th, rad); else g.rect(-tw / 2, -th / 2, tw, th);
      g.fill(); g.stroke();
    } else if (tx.bgEnabled) {
      g.fillStyle = tx.bgColor || '#0F172A';
      g.beginPath();
      if (g.roundRect) g.roundRect(-tw / 2, -th / 2, tw, th, tx.bgRadius ?? 12); else g.rect(-tw / 2, -th / 2, tw, th);
      g.fill();
    }
    if (tx.glowColor || tx.fxStyle === 'fire') {
      g.shadowColor = tx.fxStyle === 'fire' ? '#F97316' : tx.glowColor;
      g.shadowBlur = Math.round(fs * 0.45);
    }
    if (tx.strokeWidth > 0) {
      g.lineWidth = Math.max(2, tx.strokeWidth * (W / 720));
      g.strokeStyle = tx.strokeColor || '#000000';
      g.lineJoin = 'round';
      g.strokeText(shown, 0, 0);
    }
    if (tx.useGradient || tx.fxStyle === 'metal') {
      const lg = g.createLinearGradient(-tw / 2, -th / 2, tw / 2, th / 2);
      if (tx.fxStyle === 'metal') { lg.addColorStop(0, '#FFF'); lg.addColorStop(0.5, '#94A3B8'); lg.addColorStop(1, '#F8FAFC'); }
      else { lg.addColorStop(0, tx.color || '#FFF'); lg.addColorStop(1, tx.color2 || '#FACC15'); }
      g.fillStyle = lg;
    } else g.fillStyle = tx.color || '#FFFFFF';
    g.fillText(shown, 0, 0);
    g.restore();
  };

  /* ==================== 11. VIDEO DRAW STUDIO MODAL (NEON / GLOW / MARKER ON TIMELINE) ==================== */
  const drawModal = document.createElement('div');
  drawModal.className = 'ft-draw-modal';
  drawModal.id = 'ieVideoDrawModal';
  drawModal.innerHTML = `
    <header class="topbar">
      <div class="tb-left"><button class="icon-btn" id="vdCancel">✕</button><strong style="font-size:13px;">✏️ Video Draw (Neon/Glow)</strong></div>
      <div class="tb-right">
        <button class="icon-btn" id="vdUndo">↶</button>
        <button class="btn sm" id="vdClear">Clear</button>
        <button class="btn teal sm" id="vdApply">Insert ✓</button>
      </div>
    </header>
    <div class="ft-draw-stage"><canvas id="ieDrawCanvas"></canvas></div>
    <div style="background:#121826;border-top:1px solid #28344A;padding:10px 12px;">
      <div class="scroll-row" style="margin-bottom:7px;">
        <button class="btn sm active" data-vdm="neon">✨ Neon Glow</button>
        <button class="btn sm" data-vdm="marker">🖍️ Solid Marker</button>
        <button class="btn sm" data-vdm="highlight">🟨 Highlighter</button>
        <button class="btn sm" data-vdm="dashed">┄ Dashed</button>
      </div>
      <div class="row">
        <input type="color" id="vdCol" value="#22D3EE" style="width:36px;height:30px;border:none;background:none;" />
        <div style="flex:1;"><div class="slider-head"><span>Brush Size</span><span id="vdSzV">10px</span></div><input type="range" id="vdSz" min="3" max="42" value="10" /></div>
        <div style="width:86px;"><div class="slider-head"><span>Duration</span><span id="vdDurV">4s</span></div><input type="range" id="vdDur" min="1" max="20" value="4" /></div>
      </div>
      <div class="swatch-grid" style="margin-bottom:0;">
        ${['#22D3EE','#FACC15','#EF4444','#4ADE80','#EC4899','#A855F7','#FFFFFF','#F97316'].map(c => `<button class="swatch" style="background:${c}" data-vdc="${c}"></button>`).join('')}
      </div>
    </div>
  `;
  document.body.appendChild(drawModal);

  const vdCanvas = document.getElementById('ieDrawCanvas');
  const vdCtx = vdCanvas.getContext('2d');
  let vdMode = 'neon', vdColor = '#22D3EE', vdSize = 10, vdDur = 4, vdStrokes = [], vdCur = null;

  function redrawVd() {
    vdCtx.clearRect(0, 0, vdCanvas.width, vdCanvas.height);
    vdStrokes.forEach(s => {
      if (s.pts.length < 2) return;
      vdCtx.save();
      vdCtx.strokeStyle = s.color;
      vdCtx.lineWidth = s.size;
      vdCtx.lineCap = 'round'; vdCtx.lineJoin = 'round';
      if (s.mode === 'neon') { vdCtx.shadowColor = s.color; vdCtx.shadowBlur = s.size * 2.2; }
      else if (s.mode === 'highlight') { vdCtx.globalAlpha = 0.42; vdCtx.lineWidth = s.size * 2.2; }
      else if (s.mode === 'dashed') vdCtx.setLineDash([s.size * 1.8, s.size * 1.4]);
      vdCtx.beginPath();
      s.pts.forEach((p, i) => i === 0 ? vdCtx.moveTo(p.x, p.y) : vdCtx.lineTo(p.x, p.y));
      vdCtx.stroke();
      vdCtx.restore();
    });
  }

  function openVideoDrawStudio() {
    IE.stopPlayback();
    const r = IE.RATIOS[IE.state.ratio] || IE.RATIOS['9:16'];
    const sc = Math.min(540 / r.w, 540 / r.h);
    vdCanvas.width = Math.round(r.w * sc);
    vdCanvas.height = Math.round(r.h * sc);
    vdStrokes = [];
    redrawVd();
    drawModal.classList.add('open');
  }

  const vdCoords = e => { const r = vdCanvas.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * vdCanvas.width, y: ((e.clientY - r.top) / r.height) * vdCanvas.height }; };
  vdCanvas.addEventListener('pointerdown', e => { vdCanvas.setPointerCapture(e.pointerId); vdCur = { mode: vdMode, color: vdColor, size: vdSize, pts: [vdCoords(e)] }; vdStrokes.push(vdCur); redrawVd(); });
  vdCanvas.addEventListener('pointermove', e => { if (!vdCur) return; vdCur.pts.push(vdCoords(e)); redrawVd(); });
  const endVd = () => { vdCur = null; };
  vdCanvas.addEventListener('pointerup', endVd); vdCanvas.addEventListener('pointercancel', endVd);

  drawModal.querySelectorAll('[data-vdm]').forEach(b => b.onclick = () => { vdMode = b.dataset.vdm; drawModal.querySelectorAll('[data-vdm]').forEach(x => x.classList.toggle('active', x === b)); });
  document.getElementById('vdCol').oninput = e => { vdColor = e.target.value; };
  drawModal.querySelectorAll('[data-vdc]').forEach(s => s.onclick = () => { vdColor = s.dataset.vdc; document.getElementById('vdCol').value = vdColor; });
  document.getElementById('vdSz').oninput = e => { vdSize = Number(e.target.value); document.getElementById('vdSzV').textContent = vdSize + 'px'; };
  document.getElementById('vdDur').oninput = e => { vdDur = Number(e.target.value); document.getElementById('vdDurV').textContent = vdDur + 's'; };
  document.getElementById('vdUndo').onclick = () => { vdStrokes.pop(); redrawVd(); };
  document.getElementById('vdClear').onclick = () => { vdStrokes = []; redrawVd(); };
  document.getElementById('vdCancel').onclick = () => drawModal.classList.remove('open');
  document.getElementById('vdApply').onclick = () => {
    if (!vdStrokes.length) { IE.showToast('Draw something first!'); return; }
    const url = vdCanvas.toDataURL('image/png');
    const stItem = {
      id: IE.uid('S'), src: url, name: 'Neon Draw',
      start: IE.state.currentTime, duration: vdDur,
      x: 50, y: 50, size: 92, aspect: vdCanvas.width / Math.max(1, vdCanvas.height),
      opacity: 1, rotation: 0, animation: 'fade_in', animSpeed: 1, keyframes: []
    };
    IE.state.stickers.push(stItem);
    IE.selectItem('sticker', stItem.id);
    IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
    drawModal.classList.remove('open');
    IE.showToast('Drawing added to timeline!');
  };

  /* ==================== 12. 7-TAB TEXT STUDIO UI ==================== */
  let mainTab = 'templates';
  let tplCat = 'trending', fontCat = 'hindi', fxCat = 'trending', animTab = 'in', bubCat = 'neon', styleSub = 'text';

  function ensureSelectedText() {
    let tx = (IE.state.selected?.track === 'text') ? IE.getSelectedItem() : null;
    if (!tx) {
      tx = {
        id: IE.uid('T'), text: 'Your Caption', start: IE.state.currentTime, duration: 3.5,
        x: 50, y: 76, fontSize: 50, font: 'Poppins', color: '#FFFFFF', color2: '#FACC15',
        useGradient: false, strokeColor: '#000000', strokeWidth: 4, shadowBlur: 8, glowColor: '',
        letterSpacing: 0, lineHeight: 1.2, bgEnabled: false, bgColor: '#0F172A', bgRadius: 10,
        opacity: 1, bold: true, italic: false, underline: false, textCase: 'none',
        fxStyle: 'none', bubbleShape: 'none', bubbleBg: '#0F172A', bubbleBorder: '#22D3EE',
        animation: 'pop_in', animIn: 'in_pop_in_0', animOut: 'none', animLoop: 'none', animSpeed: 1, keyframes: []
      };
      IE.state.texts.push(tx);
      IE.selectItem('text', tx.id);
      IE.pushUndo();
    }
    return tx;
  }

  function renderTextStudio(toolId, tray, head, bindDone) {
    if (toolId === 'video_draw') {
      IE.closeToolTray();
      openVideoDrawStudio();
      return true;
    }

    const tx = ensureSelectedText();
    let srchQ = '', filterMode = 'all', limit = 24;

    const drawAll = () => {
      tray.innerHTML = head('T Pro 7-Tab Text Studio (600+ Templates • 480+ Fonts)') + `
        <div class="row">
          <input type="text" id="ftTxtIn" class="input" value="${(tx.text || '').replace(/"/g, '&quot;')}" placeholder="Enter Hindi or English text..." />
          <button class="btn primary sm" id="ftNewBtn">+ New</button>
          <button class="btn blue sm" id="ftAutoCapBtn" title="Auto Captions">CC</button>
          <button class="btn sm" id="ftDrawBtn" title="Video Draw">✏️</button>
        </div>
        <div class="ft-top-tabs" id="ftMainTabs">
          ${[['templates','Templates'],['fonts','Fonts (480+)'],['styles','Styles'],['effects','Effects (600+)'],['animations','Animations (225+)'],['bubbles','Bubbles (300+)'],['presets','Presets / CC']].map(([id, lb]) => `<button class="ft-tab ${mainTab === id ? 'active' : ''}" data-mt="${id}">${lb}</button>`).join('')}
        </div>
        <div id="ftTabBody"></div>
      `;

      document.getElementById('ftTxtIn').oninput = e => { tx.text = e.target.value; IE.renderTimeline(); IE.syncMonitor(false); };
      document.getElementById('ftNewBtn').onclick = () => {
        const nt = { ...JSON.parse(JSON.stringify(tx)), id: IE.uid('T'), text: 'New Text', start: IE.state.currentTime, y: 50, keyframes: [] };
        IE.state.texts.push(nt); IE.selectItem('text', nt.id); IE.pushUndo(); renderTextStudio('text', tray, head, bindDone);
      };
      document.getElementById('ftAutoCapBtn').onclick = () => { mainTab = 'presets'; drawAll(); };
      document.getElementById('ftDrawBtn').onclick = openVideoDrawStudio;
      tray.querySelectorAll('#ftMainTabs .ft-tab').forEach(b => b.onclick = () => { mainTab = b.dataset.mt; srchQ = ''; filterMode = 'all'; limit = 24; drawAll(); });

      const body = document.getElementById('ftTabBody');

      /* ----- TAB 1: ANIMATED TEXT TEMPLATES (600+) ----- */
      if (mainTab === 'templates') {
        body.innerHTML = HUB.searchBarHtml('Search 600+ text templates...', 'ftTpSr') +
          `<div class="sub-tabs" id="ftTpCats">${TPL_CATS.map(c => `<button class="sub-tab ${tplCat === c.id ? 'active' : ''}" data-tc="${c.id}">${c.label}</button>`).join('')}</div>
           <div class="ft-grid-wrap" id="ftTpWrap"><div class="ft-grid-3" id="ftTpGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="ftTpMore" style="display:none;">Load More ↓</button></div></div>`;
        const renderTp = () => {
          let list = srchQ ? Object.values(TEXT_TEMPLATES_DB).flat() : (TEXT_TEMPLATES_DB[tplCat] || []);
          if (filterMode === 'fav') list = Object.values(TEXT_TEMPLATES_DB).flat().filter(x => HUB.isFav('ie_tx_tpl', x.id));
          else if (filterMode === 'rec') list = HUB.getRecents('ie_tx_tpl').map(id => Object.values(TEXT_TEMPLATES_DB).flat().find(x => x.id === id)).filter(Boolean);
          else if (srchQ) list = list.filter(x => (x.name + ' ' + x.sample).toLowerCase().includes(srchQ));
          const sl = list.slice(0, limit);
          const g = document.getElementById('ftTpGrid');
          g.innerHTML = sl.map(t => {
            const isF = HUB.isFav('ie_tx_tpl', t.id);
            const pvSt = `font-family:'${t.font}',sans-serif;font-size:13px;font-weight:800;color:${t.color};${t.bgEnabled ? `background:${t.bgColor};padding:2px 6px;border-radius:${t.bgRadius}px;` : ''}${t.glowColor ? `text-shadow:0 0 10px ${t.glowColor};` : ''}`;
            return `<div class="ft-card" data-tid="${t.id}"><button class="ie-fav-btn ${isF ? 'on' : ''}" data-tf="${t.id}">♥</button><div style="${pvSt}">${t.sample}</div><span class="ft-nm">${t.name}</span></div>`;
          }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No templates found.</div>';
          const mb = document.getElementById('ftTpMore');
          mb.style.display = list.length > limit ? 'inline-flex' : 'none';
          mb.onclick = () => { limit += 24; renderTp(); };
          g.querySelectorAll('[data-tf]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_tx_tpl', b.dataset.tf); renderTp(); });
          g.querySelectorAll('[data-tid]').forEach(c => c.onclick = () => {
            const t = sl.find(x => x.id === c.dataset.tid); if (!t) return;
            ensureFontLoaded(t.font);
            Object.assign(tx, {
              font: t.font, color: t.color, color2: t.color2, useGradient: t.useGradient,
              strokeColor: t.strokeColor, strokeWidth: t.strokeWidth, bgEnabled: t.bgEnabled,
              bgColor: t.bgColor, bgRadius: t.bgRadius, glowColor: t.glowColor, fxStyle: t.fxStyle,
              animIn: t.animIn, animLoop: t.animLoop, bold: t.bold, italic: t.italic, textCase: t.textCase,
              bubbleShape: 'none'
            });
            HUB.pushRecent('ie_tx_tpl', t.id);
            IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Template: ' + t.name);
          });
        };
        body.querySelectorAll('#ftTpCats .sub-tab').forEach(b => b.onclick = () => { tplCat = b.dataset.tc; filterMode = 'all'; limit = 24; body.querySelectorAll('#ftTpCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderTp(); });
        document.getElementById('ftTpSrIn').oninput = e => { srchQ = e.target.value.trim().toLowerCase(); filterMode = 'all'; limit = 24; renderTp(); };
        document.getElementById('ftTpSrClr').onclick = () => { document.getElementById('ftTpSrIn').value = ''; srchQ = ''; renderTp(); };
        document.getElementById('ftTpSrFavBtn').onclick = () => { filterMode = filterMode === 'fav' ? 'all' : 'fav'; renderTp(); };
        document.getElementById('ftTpSrRecBtn').onclick = () => { filterMode = filterMode === 'rec' ? 'all' : 'rec'; renderTp(); };
        renderTp();
      }

      /* ----- TAB 2: 480+ FONTS (6 × 80+ + MY FONTS + BRAND + KRUTIDEV) ----- */
      else if (mainTab === 'fonts') {
        body.innerHTML = HUB.searchBarHtml('Search 480+ Hindi & English fonts...', 'ftFnSr') +
          `<div class="sub-tabs" id="ftFnCats">${FONT_CATS.map(c => `<button class="sub-tab ${fontCat === c.id ? 'active' : ''}" data-fc="${c.id}">${c.label}</button>`).join('')}</div>
           <div id="ftFnExtra"></div>
           <div class="ft-grid-wrap"><div class="ft-grid-2" id="ftFnGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="ftFnMore" style="display:none;">Load More Fonts ↓</button></div></div>`;
        const renderFn = () => {
          const ex = document.getElementById('ftFnExtra');
          const g = document.getElementById('ftFnGrid');
          const mb = document.getElementById('ftFnMore');
          if (fontCat === 'my') {
            ex.innerHTML = `<button class="btn primary full" style="margin-bottom:6px;" id="ftUpFont">+ Upload .TTF / .OTF / .WOFF Font from Phone</button>`;
            document.getElementById('ftUpFont').onclick = () => document.getElementById('fontInput').click();
            const cf = IE.state.customFonts || [];
            g.innerHTML = cf.length ? cf.map(f => `<button class="font-card ${tx.font === f.name ? 'active' : ''}" data-ff="${f.name}"><div style="font-family:'${f.name}',sans-serif;font-size:15px;color:#FFF;">Abc नमस्ते</div><div style="font-size:9.5px;color:#94A3B8;">${f.name}</div></button>`).join('') : '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:8px;">Upload any .TTF/.OTF or AMS Hindi font once — saved on your device!</div>';
            mb.style.display = 'none';
          } else if (fontCat === 'brand') {
            ex.innerHTML = `<div class="row"><button class="btn teal full" id="ftSaveBrFont">💾 Save "${tx.font}" as Brand Font</button></div>`;
            document.getElementById('ftSaveBrFont').onclick = () => { HUB.saveBrand({ font: tx.font }); IE.showToast('Brand Font saved: ' + tx.font); renderFn(); };
            g.innerHTML = `<button class="font-card active" data-ff="${HUB.brand.font}"><div style="font-family:'${HUB.brand.font}',sans-serif;font-size:16px;color:#FFF;">Brand Heading</div><div style="font-size:9.5px;color:#5EEAD4;">Saved Brand: ${HUB.brand.font}</div></button>`;
            mb.style.display = 'none';
          } else {
            ex.innerHTML = fontCat === 'hindi' ? `<div class="row" style="margin-bottom:5px;"><button class="btn sm gold full" id="ftKrutiBtn">🔤 Convert Text to KrutiDev (AMS/Legacy)</button></div>` : '';
            if (document.getElementById('ftKrutiBtn')) {
              document.getElementById('ftKrutiBtn').onclick = () => {
                tx.text = unicodeToKrutiDev(tx.text || '');
                document.getElementById('ftTxtIn').value = tx.text;
                IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Converted to KrutiDev!');
              };
            }
            let list = srchQ ? Object.values(FONTS_DB).flat() : (FONTS_DB[fontCat] || []);
            if (filterMode === 'fav') list = Object.values(FONTS_DB).flat().filter(x => HUB.isFav('ie_fonts', x.id));
            else if (filterMode === 'rec') list = HUB.getRecents('ie_fonts').map(id => Object.values(FONTS_DB).flat().find(x => x.id === id)).filter(Boolean);
            else if (srchQ) list = list.filter(x => x.name.toLowerCase().includes(srchQ));
            const sl = list.slice(0, limit);
            sl.forEach(f => ensureFontLoaded(f.family));
            g.innerHTML = sl.map(f => {
              const isF = HUB.isFav('ie_fonts', f.id);
              return `<div class="font-card ${tx.font === f.family ? 'active' : ''}" style="position:relative;" data-ff="${f.family}" data-fw="${f.weight}" data-fs="${f.style}" data-fls="${f.ls}" data-fid="${f.id}">
                <button class="ie-fav-btn ${isF ? 'on' : ''}" data-fnf="${f.id}">♥</button>
                <div style="font-family:'${f.family}',sans-serif;font-weight:${f.weight};font-style:${f.style};font-size:15px;color:#FFF;padding-right:20px;">${f.sample}</div>
                <div style="font-size:9.5px;color:#94A3B8;">${f.name}</div>
              </div>`;
            }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No fonts found.</div>';
            mb.style.display = list.length > limit ? 'inline-flex' : 'none';
            mb.onclick = () => { limit += 24; renderFn(); };
            g.querySelectorAll('[data-fnf]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_fonts', b.dataset.fnf); renderFn(); });
          }
          g.querySelectorAll('[data-ff]').forEach(card => card.onclick = () => {
            tx.font = card.dataset.ff;
            if (card.dataset.fw) tx.fontWeight = card.dataset.fw;
            if (card.dataset.fs) tx.italic = card.dataset.fs === 'italic';
            if (card.dataset.fls) tx.letterSpacing = Number(card.dataset.fls);
            ensureFontLoaded(tx.font);
            if (card.dataset.fid) HUB.pushRecent('ie_fonts', card.dataset.fid);
            IE.pushUndo(); IE.syncMonitor(false); renderFn();
          });
        };
        body.querySelectorAll('#ftFnCats .sub-tab').forEach(b => b.onclick = () => { fontCat = b.dataset.fc; filterMode = 'all'; limit = 24; body.querySelectorAll('#ftFnCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderFn(); });
        document.getElementById('ftFnSrIn').oninput = e => { srchQ = e.target.value.trim().toLowerCase(); filterMode = 'all'; limit = 24; renderFn(); };
        document.getElementById('ftFnSrClr').onclick = () => { document.getElementById('ftFnSrIn').value = ''; srchQ = ''; renderFn(); };
        document.getElementById('ftFnSrFavBtn').onclick = () => { filterMode = filterMode === 'fav' ? 'all' : 'fav'; renderFn(); };
        document.getElementById('ftFnSrRecBtn').onclick = () => { filterMode = filterMode === 'rec' ? 'all' : 'rec'; renderFn(); };
        renderFn();
      }

      /* ----- TAB 3: PRO TEXT STYLES BAR (QUICK Aa CHIPS + ALL ADJUST SUB-TABS) ----- */
      else if (mainTab === 'styles') {
        const quickAa = [
          { col:'#FFFFFF', st:'#000000', sw:0, bg:false, bgc:'#000', gl:'' },
          { col:'#FFFFFF', st:'#000000', sw:4, bg:false, bgc:'#000', gl:'' },
          { col:'#FACC15', st:'#000000', sw:5, bg:false, bgc:'#000', gl:'' },
          { col:'#000000', st:'#000000', sw:0, bg:true, bgc:'#FACC15', gl:'' },
          { col:'#FFFFFF', st:'#000000', sw:0, bg:true, bgc:'#7C3AED', gl:'' },
          { col:'#FFFFFF', st:'#000000', sw:0, bg:true, bgc:'#DC2626', gl:'' },
          { col:'#000000', st:'#000000', sw:0, bg:true, bgc:'#FFFFFF', gl:'' },
          { col:'#FFFFFF', st:'#000000', sw:0, bg:true, bgc:'#000000', gl:'' },
          { col:'#4ADE80', st:'#052E16', sw:2, bg:true, bgc:'#09090B', gl:'#4ADE80' },
          { col:'#F43F5E', st:'#FFFFFF', sw:3, bg:false, bgc:'#000', gl:'#F43F5E' }
        ];
        body.innerHTML = `
          <div class="scroll-row" style="margin-bottom:7px;">
            ${quickAa.map((q, i) => `<button class="ft-aa-chip" data-qaa="${i}" style="color:${q.col};background:${q.bg ? q.bgc : '#1E293B'};${q.gl ? `text-shadow:0 0 8px ${q.gl};` : ''}">Aa</button>`).join('')}
          </div>
          <div class="sub-tabs" id="ftStSubs">
            ${[['text','Text'],['brand','Brand'],['stroke','Stroke'],['glow','Glow'],['bg','Background'],['shadow','Shadow'],['spacing','Spacing'],['biu','Bold/Case']].map(([id, lb]) => `<button class="sub-tab ${styleSub === id ? 'active' : ''}" data-ss="${id}">${lb}</button>`).join('')}
          </div>
          <div id="ftStPane"></div>
          <div class="row" style="margin-bottom:0;margin-top:6px;">
            <div style="flex:1;"><div class="slider-head"><span>Size</span><span id="fsSzV">${tx.fontSize}</span></div><input type="range" id="fsSzSl" min="16" max="140" value="${tx.fontSize}" /></div>
            <div style="flex:1;"><div class="slider-head"><span>Opacity</span><span id="fsOpV">${Math.round((tx.opacity ?? 1) * 100)}%</span></div><input type="range" id="fsOpSl" min="10" max="100" value="${Math.round((tx.opacity ?? 1) * 100)}" /></div>
          </div>
        `;
        body.querySelectorAll('[data-qaa]').forEach(b => b.onclick = () => {
          const q = quickAa[Number(b.dataset.qaa)];
          Object.assign(tx, { color: q.col, useGradient: false, strokeColor: q.st, strokeWidth: q.sw, bgEnabled: q.bg, bgColor: q.bgc, glowColor: q.gl, bubbleShape: 'none' });
          IE.pushUndo(); IE.syncMonitor(false);
        });
        document.getElementById('fsSzSl').oninput = e => { tx.fontSize = Number(e.target.value); document.getElementById('fsSzV').textContent = tx.fontSize; IE.syncMonitor(false); };
        document.getElementById('fsOpSl').oninput = e => { tx.opacity = Number(e.target.value) / 100; document.getElementById('fsOpV').textContent = e.target.value + '%'; IE.syncMonitor(false); };
        const pane = document.getElementById('ftStPane');
        const drawStylePane = () => {
          if (styleSub === 'text') {
            pane.innerHTML = `<div class="row"><input type="color" id="stC1" value="${tx.color || '#FFFFFF'}" style="width:34px;height:28px;border:none;background:none;" /><input type="color" id="stC2" value="${tx.color2 || '#FACC15'}" style="width:34px;height:28px;border:none;background:none;" /><button class="btn sm ${tx.useGradient ? 'active' : ''}" id="stGrad">Gradient</button></div>
            <div class="swatch-grid">${['#FFFFFF','#000000','#FACC15','#EF4444','#22C55E','#38BDF8','#A855F7','#EC4899','#F97316','#94A3B8'].map(c => `<button class="swatch" style="background:${c}" data-sc="${c}"></button>`).join('')}</div>`;
            document.getElementById('stC1').oninput = e => { tx.color = e.target.value; IE.syncMonitor(false); };
            document.getElementById('stC2').oninput = e => { tx.color2 = e.target.value; tx.useGradient = true; IE.syncMonitor(false); };
            document.getElementById('stGrad').onclick = () => { tx.useGradient = !tx.useGradient; drawStylePane(); IE.syncMonitor(false); };
            pane.querySelectorAll('[data-sc]').forEach(s => s.onclick = () => { tx.color = s.dataset.sc; tx.useGradient = false; IE.syncMonitor(false); });
          } else if (styleSub === 'brand') {
            pane.innerHTML = `<div class="swatch-grid" style="margin-bottom:6px;">${HUB.brand.colors.map(c => `<button class="swatch" style="background:${c};width:32px;height:32px;" data-bc="${c}"></button>`).join('')}<input type="color" id="stAddBrC" value="#14B8A6" style="width:32px;height:32px;border:none;background:none;" /><button class="btn sm" id="stSaveBrC">+ Add Color</button></div>`;
            pane.querySelectorAll('[data-bc]').forEach(s => s.onclick = () => { tx.color = s.dataset.bc; tx.useGradient = false; IE.syncMonitor(false); });
            document.getElementById('stSaveBrC').onclick = () => { const c = document.getElementById('stAddBrC').value; HUB.saveBrand({ colors: [...new Set([c, ...HUB.brand.colors])].slice(0, 8) }); drawStylePane(); };
          } else if (styleSub === 'stroke') {
            pane.innerHTML = `<div class="row"><input type="color" id="stSkC" value="${tx.strokeColor || '#000000'}" style="width:34px;height:28px;border:none;background:none;" /><div style="flex:1;"><div class="slider-head"><span>Outline Width</span><span id="stSkV">${tx.strokeWidth || 0}</span></div><input type="range" id="stSkSl" min="0" max="16" value="${tx.strokeWidth || 0}" /></div></div>`;
            document.getElementById('stSkC').oninput = e => { tx.strokeColor = e.target.value; IE.syncMonitor(false); };
            document.getElementById('stSkSl').oninput = e => { tx.strokeWidth = Number(e.target.value); document.getElementById('stSkV').textContent = tx.strokeWidth; IE.syncMonitor(false); };
          } else if (styleSub === 'glow') {
            pane.innerHTML = `<div class="row"><button class="btn sm ${tx.glowColor ? 'active' : ''}" id="stGlOn">${tx.glowColor ? 'Glow ON' : 'Glow OFF'}</button><input type="color" id="stGlC" value="${tx.glowColor || '#22D3EE'}" style="width:34px;height:28px;border:none;background:none;" /></div>`;
            document.getElementById('stGlOn').onclick = () => { tx.glowColor = tx.glowColor ? '' : document.getElementById('stGlC').value; drawStylePane(); IE.syncMonitor(false); };
            document.getElementById('stGlC').oninput = e => { tx.glowColor = e.target.value; IE.syncMonitor(false); };
          } else if (styleSub === 'bg') {
            pane.innerHTML = `<div class="row"><button class="btn sm ${tx.bgEnabled ? 'active' : ''}" id="stBgOn">${tx.bgEnabled ? 'BG ON' : 'BG OFF'}</button><input type="color" id="stBgC" value="${tx.bgColor || '#0F172A'}" style="width:34px;height:28px;border:none;background:none;" /><div style="flex:1;"><div class="slider-head"><span>Corner Radius</span><span>${tx.bgRadius ?? 8}px</span></div><input type="range" id="stBgR" min="0" max="32" value="${tx.bgRadius ?? 8}" /></div></div>`;
            document.getElementById('stBgOn').onclick = () => { tx.bgEnabled = !tx.bgEnabled; drawStylePane(); IE.syncMonitor(false); };
            document.getElementById('stBgC').oninput = e => { tx.bgColor = e.target.value; tx.bgEnabled = true; IE.syncMonitor(false); };
            document.getElementById('stBgR').oninput = e => { tx.bgRadius = Number(e.target.value); tx.bgEnabled = true; IE.syncMonitor(false); };
          } else if (styleSub === 'shadow') {
            pane.innerHTML = `<div class="slider-row"><div class="slider-head"><span>Shadow Blur</span><span id="stShV">${tx.shadowBlur ?? 6}</span></div><input type="range" id="stShSl" min="0" max="30" value="${tx.shadowBlur ?? 6}" /></div>`;
            document.getElementById('stShSl').oninput = e => { tx.shadowBlur = Number(e.target.value); document.getElementById('stShV').textContent = tx.shadowBlur; IE.syncMonitor(false); };
          } else if (styleSub === 'spacing') {
            pane.innerHTML = `<div class="row"><div style="flex:1;"><div class="slider-head"><span>Letter Gap</span><span>${tx.letterSpacing || 0}px</span></div><input type="range" id="stSpL" min="-2" max="18" value="${tx.letterSpacing || 0}" /></div><div style="flex:1;"><div class="slider-head"><span>Line Height</span><span>${tx.lineHeight || 1.2}</span></div><input type="range" id="stSpH" min="0.8" max="2.4" step="0.1" value="${tx.lineHeight || 1.2}" /></div></div>`;
            document.getElementById('stSpL').oninput = e => { tx.letterSpacing = Number(e.target.value); IE.syncMonitor(false); };
            document.getElementById('stSpH').oninput = e => { tx.lineHeight = Number(e.target.value); IE.syncMonitor(false); };
          } else {
            pane.innerHTML = `<div class="row"><button class="btn sm ${tx.bold !== false ? 'active' : ''}" id="stB"><b>B</b></button><button class="btn sm ${tx.italic ? 'active' : ''}" id="stI"><i>I</i></button><button class="btn sm ${tx.underline ? 'active' : ''}" id="stU"><u>U</u></button><button class="btn sm ${tx.textCase === 'upper' ? 'active' : ''}" data-cs="upper">AA</button><button class="btn sm ${tx.textCase === 'lower' ? 'active' : ''}" data-cs="lower">aa</button><button class="btn sm ${tx.textCase === 'title' ? 'active' : ''}" data-cs="title">Aa</button><button class="btn sm ${(!tx.textCase || tx.textCase === 'none') ? 'active' : ''}" data-cs="none">Off</button></div>`;
            document.getElementById('stB').onclick = () => { tx.bold = tx.bold === false; drawStylePane(); IE.syncMonitor(false); };
            document.getElementById('stI').onclick = () => { tx.italic = !tx.italic; drawStylePane(); IE.syncMonitor(false); };
            document.getElementById('stU').onclick = () => { tx.underline = !tx.underline; drawStylePane(); IE.syncMonitor(false); };
            pane.querySelectorAll('[data-cs]').forEach(b => b.onclick = () => { tx.textCase = b.dataset.cs; drawStylePane(); IE.syncMonitor(false); });
          }
        };
        body.querySelectorAll('#ftStSubs .sub-tab').forEach(b => b.onclick = () => { styleSub = b.dataset.ss; body.querySelectorAll('#ftStSubs .sub-tab').forEach(x => x.classList.toggle('active', x === b)); drawStylePane(); });
        drawStylePane();
      }

      /* ----- TAB 4: 600+ TEXT EFFECTS (8 × 75+) ----- */
      else if (mainTab === 'effects') {
        body.innerHTML = `<div class="sub-tabs" id="ftFxCats">${FX_CATS.map(c => `<button class="sub-tab ${fxCat === c.id ? 'active' : ''}" data-xc="${c.id}">${c.label}</button>`).join('')}</div>
          <div class="ft-grid-wrap"><div class="ft-grid-4" id="ftFxGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="ftFxMore" style="display:none;">Load More ↓</button></div></div>`;
        const renderFx = () => {
          const list = TEXT_FX_DB[fxCat] || [];
          const sl = list.slice(0, limit);
          const g = document.getElementById('ftFxGrid');
          g.innerHTML = `<div class="ft-card" data-xid="none"><div style="font-size:15px;">🚫</div><span class="ft-nm">None</span></div>` + sl.map(f => `
            <div class="ft-card" data-xid="${f.id}">
              <div style="font-size:16px;font-weight:900;color:${f.color};${f.glowColor ? `text-shadow:0 0 10px ${f.glowColor};` : ''}${f.bgEnabled ? `background:${f.bgColor};padding:1px 6px;border-radius:4px;` : ''}">ART</div>
              <span class="ft-nm">${f.name}</span>
            </div>`).join('');
          const mb = document.getElementById('ftFxMore');
          mb.style.display = list.length > limit ? 'inline-flex' : 'none';
          mb.onclick = () => { limit += 24; renderFx(); };
          g.querySelectorAll('[data-xid]').forEach(c => c.onclick = () => {
            if (c.dataset.xid === 'none') { tx.fxStyle = 'none'; tx.glowColor = ''; tx.useGradient = false; }
            else {
              const f = sl.find(x => x.id === c.dataset.xid); if (!f) return;
              Object.assign(tx, { fxStyle: f.fxStyle, color: f.color, color2: f.color2, useGradient: f.useGradient, strokeColor: f.strokeColor, strokeWidth: f.strokeWidth, glowColor: f.glowColor, shadowBlur: f.shadowBlur, bgEnabled: f.bgEnabled, bgColor: f.bgColor });
            }
            IE.pushUndo(); IE.syncMonitor(false);
          });
        };
        body.querySelectorAll('#ftFxCats .sub-tab').forEach(b => b.onclick = () => { fxCat = b.dataset.xc; limit = 24; body.querySelectorAll('#ftFxCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderFx(); });
        renderFx();
      }

      /* ----- TAB 5: 225+ TEXT ANIMATIONS (IN 75+, OUT 75+, LOOP 75+) ----- */
      else if (mainTab === 'animations') {
        body.innerHTML = `
          <div class="row" style="margin-bottom:6px;">
            <button class="btn sm full ${animTab === 'in' ? 'active' : ''}" data-at="in">In (75+)</button>
            <button class="btn sm full ${animTab === 'out' ? 'active' : ''}" data-at="out">Out (75+)</button>
            <button class="btn sm full ${animTab === 'loop' ? 'active' : ''}" data-at="loop">Loop (75+)</button>
          </div>
          <div class="slider-row"><div class="slider-head"><span>Animation Speed</span><span id="ftASpV">${(tx.animSpeed || 1).toFixed(1)}x</span></div><input type="range" id="ftASp" min="0.3" max="3" step="0.1" value="${tx.animSpeed || 1}" /></div>
          <div class="ft-grid-wrap" style="max-height:145px;"><div class="ft-grid-4" id="ftAnGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="ftAnMore" style="display:none;">Load More ↓</button></div></div>
        `;
        document.getElementById('ftASp').oninput = e => { tx.animSpeed = Number(e.target.value); document.getElementById('ftASpV').textContent = tx.animSpeed.toFixed(1) + 'x'; IE.syncMonitor(false); };
        const renderAn = () => {
          const list = TEXT_ANIMS_DB[animTab] || [];
          const sl = list.slice(0, limit);
          const curVal = animTab === 'in' ? (tx.animIn || 'none') : animTab === 'out' ? (tx.animOut || 'none') : (tx.animLoop || 'none');
          const g = document.getElementById('ftAnGrid');
          g.innerHTML = sl.map(a => `<div class="ft-card ${curVal === a.id ? 'active' : ''}" data-aid="${a.id}"><div style="font-size:12px;font-weight:900;color:#5EEAD4;">ABC123</div><span class="ft-nm">${a.name}</span></div>`).join('');
          const mb = document.getElementById('ftAnMore');
          mb.style.display = list.length > limit ? 'inline-flex' : 'none';
          mb.onclick = () => { limit += 24; renderAn(); };
          g.querySelectorAll('[data-aid]').forEach(c => c.onclick = () => {
            const aid = c.dataset.aid;
            if (animTab === 'in') tx.animIn = aid;
            else if (animTab === 'out') tx.animOut = aid;
            else tx.animLoop = aid;
            IE.pushUndo(); IE.syncMonitor(false); renderAn();
          });
        };
        body.querySelectorAll('[data-at]').forEach(b => b.onclick = () => { animTab = b.dataset.at; limit = 24; body.querySelectorAll('[data-at]').forEach(x => x.classList.toggle('active', x === b)); renderAn(); });
        renderAn();
      }

      /* ----- TAB 6: 300+ SPEECH BUBBLES & CALLOUTS (4 × 75+) ----- */
      else if (mainTab === 'bubbles') {
        body.innerHTML = `
          <div class="sub-tabs" id="ftBbCats">${BUBBLE_CATS.map(c => `<button class="sub-tab ${bubCat === c.id ? 'active' : ''}" data-bc="${c.id}">${c.label}</button>`).join('')}</div>
          <div class="row" style="margin-bottom:6px;">
            <span style="font-size:10.5px;color:#94A3B8;">Bubble Fill:</span><input type="color" id="bbFill" value="${tx.bubbleBg || '#0F172A'}" style="width:32px;height:26px;border:none;background:none;" />
            <span style="font-size:10.5px;color:#94A3B8;">Border:</span><input type="color" id="bbBdr" value="${tx.bubbleBorder || '#22D3EE'}" style="width:32px;height:26px;border:none;background:none;" />
            <button class="btn sm" id="bbOff">Remove Bubble</button>
          </div>
          <div class="ft-grid-wrap" style="max-height:145px;"><div class="ft-grid-4" id="ftBbGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="ftBbMore" style="display:none;">Load More ↓</button></div></div>
        `;
        document.getElementById('bbFill').oninput = e => { tx.bubbleBg = e.target.value; if (!tx.bubbleShape || tx.bubbleShape === 'none') tx.bubbleShape = 'pill'; IE.syncMonitor(false); };
        document.getElementById('bbBdr').oninput = e => { tx.bubbleBorder = e.target.value; if (!tx.bubbleShape || tx.bubbleShape === 'none') tx.bubbleShape = 'pill'; IE.syncMonitor(false); };
        document.getElementById('bbOff').onclick = () => { tx.bubbleShape = 'none'; IE.pushUndo(); IE.syncMonitor(false); };
        const renderBb = () => {
          const list = BUBBLES_DB[bubCat] || [];
          const sl = list.slice(0, limit);
          const g = document.getElementById('ftBbGrid');
          g.innerHTML = sl.map(b => `<div class="ft-card" data-bid="${b.id}"><div style="background:${b.bubbleBg};border:2px solid ${b.bubbleBorder};color:${b.textColor};padding:3px 7px;border-radius:${b.bubbleShape === 'pill' ? '99px' : '6px'};font-size:10px;font-weight:900;">HELLO</div><span class="ft-nm">${b.name}</span></div>`).join('');
          const mb = document.getElementById('ftBbMore');
          mb.style.display = list.length > limit ? 'inline-flex' : 'none';
          mb.onclick = () => { limit += 24; renderBb(); };
          g.querySelectorAll('[data-bid]').forEach(c => c.onclick = () => {
            const b = sl.find(x => x.id === c.dataset.bid); if (!b) return;
            Object.assign(tx, { bubbleShape: b.bubbleShape, bubbleBg: b.bubbleBg, bubbleBorder: b.bubbleBorder, color: b.textColor, useGradient: false, bgEnabled: false });
            IE.pushUndo(); IE.syncMonitor(false);
          });
        };
        body.querySelectorAll('#ftBbCats .sub-tab').forEach(b => b.onclick = () => { bubCat = b.dataset.bc; limit = 24; body.querySelectorAll('#ftBbCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderBb(); });
        renderBb();
      }

      /* ----- TAB 7: CUSTOM PRESETS + AUTO CAPTIONS + .SRT + VIDEO DRAW ----- */
      else if (mainTab === 'presets') {
        const saved = loadPresets();
        body.innerHTML = `
          <div class="row">
            <button class="btn teal full" id="prSaveCur">💾 Save Current Style Preset</button>
            <button class="btn blue" id="prSrtIn">📥 Import .SRT</button>
          </div>
          ${saved.length ? `<div class="scroll-row" style="margin-bottom:8px;">${saved.map((p, i) => `<button class="btn sm" data-papply="${i}">★ ${p.name}</button>`).join('')}</div>` : ''}
          <div style="background:#0B0F19;border:1px solid #28344A;border-radius:10px;padding:8px;">
            <div style="font-size:11px;font-weight:800;color:#FACC15;margin-bottom:5px;">⚡ Auto Captions (Script → Timed Viral Subtitles)</div>
            <textarea id="acScript" class="input" style="min-height:54px;margin-bottom:6px;resize:none;" placeholder="Paste Hindi or English script here... It will auto-split into synced captions on timeline!"></textarea>
            <div class="row" style="margin-bottom:0;">
              <select id="acWords" class="select" style="width:96px;height:32px;font-size:11px;"><option value="2">2 Words</option><option value="3" selected>3 Words</option><option value="4">4 Words</option><option value="6">6 Words</option></select>
              <select id="acSec" class="select" style="width:92px;height:32px;font-size:11px;"><option value="1.0">1.0s / bar</option><option value="1.5" selected>1.5s / bar</option><option value="2.0">2.0s / bar</option><option value="2.5">2.5s / bar</option></select>
              <button class="btn primary full" id="acGenBtn">⚡ Generate Captions</button>
            </div>
          </div>
        `;
        document.getElementById('prSrtIn').onclick = () => document.getElementById('srtInput').click();
        document.getElementById('prSaveCur').onclick = () => {
          const nm = prompt('Preset Name:', 'My Preset ' + (saved.length + 1));
          if (!nm) return;
          const { id, text, start, duration, x, y, keyframes, ...styleOnly } = tx;
          saved.unshift({ name: nm.trim(), style: JSON.parse(JSON.stringify(styleOnly)) });
          savePresets(saved); IE.showToast('Preset saved!'); drawAll();
        };
        body.querySelectorAll('[data-papply]').forEach(b => b.onclick = () => {
          Object.assign(tx, JSON.parse(JSON.stringify(saved[Number(b.dataset.papply)].style)));
          IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Preset applied!');
        });
        document.getElementById('acGenBtn').onclick = () => {
          const raw = document.getElementById('acScript').value.trim();
          if (!raw) { IE.showToast('Paste a script first!'); return; }
          const wpc = Number(document.getElementById('acWords').value) || 3;
          const sec = Number(document.getElementById('acSec').value) || 1.5;
          const words = raw.split(/\s+/).filter(Boolean);
          let curT = IE.state.currentTime, added = 0;
          for (let i = 0; i < words.length; i += wpc) {
            const chunk = words.slice(i, i + wpc).join(' ');
            IE.state.texts.push({
              id: IE.uid('T'), text: chunk, start: Number(curT.toFixed(2)), duration: sec,
              x: 50, y: 80, fontSize: 46, font: tx.font || 'Montserrat',
              color: '#FACC15', color2: '#FFFFFF', useGradient: false,
              strokeColor: '#000000', strokeWidth: 5, shadowBlur: 8, glowColor: '',
              letterSpacing: 0, lineHeight: 1.15, bgEnabled: true, bgColor: 'rgba(15,23,42,0.82)', bgRadius: 10,
              opacity: 1, bold: true, italic: false, underline: false, textCase: 'upper',
              fxStyle: 'none', bubbleShape: 'none', animation: 'pop_in', animIn: 'in_pop_in_0', animOut: 'none', animLoop: 'none', animSpeed: 1.2, keyframes: []
            });
            curT += sec; added++;
          }
          IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
          IE.showToast(`Generated ${added} Auto Captions!`);
        };
      }

      bindDone();
    };

    drawAll();
    return true;
  }

  HUB.registerPack('fonts-text-pack', {
    FONTS_DB, TEXT_TEMPLATES_DB, TEXT_FX_DB, TEXT_ANIMS_DB, BUBBLES_DB,
    openVideoDrawStudio,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'text' || toolId === 'video_draw') return renderTextStudio(toolId, tray, head, bindDone);
      return false;
    }
  });
})();
