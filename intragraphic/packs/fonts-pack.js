/* IntraGraphic Pack 2 — fonts-pack.js
 * 135+ Free Fonts (40 Hindi + 95 English across Topic Packs + My Fonts)
 * 80 Ready Text Styles (48 English + 32 Hindi) + My Styles + Copy/Paste
 * Stylish Letters & Glyphs Studio (A-Z, a-z, 0-9, Symbols, अ-अः, क-ज्ञ)
 * Universal Search, Favorites (❤️), Recent (🕒), Smart Lazy Google Font Loader
 */
(() => {
  'use strict';
  const IG = window.IG;
  const HUB = window.IG_HUB;
  if (!IG || !HUB) return;

  /* ==================== 1. 135+ GENUINE GOOGLE FONTS (40 HINDI + 95 ENGLISH TOPIC-WISE) ==================== */
  const FONT_CATS = [
    {
      id: 'hindi',
      label: 'Hindi (40)',
      sample: 'नमस्ते भारत',
      fonts: [
        { name: 'Rozha One', family: 'Rozha One', sample: 'नमस्ते भारत', tag: 'Poster' },
        { name: 'Yatra One', family: 'Yatra One', sample: 'कमाल का डिज़ाइन', tag: 'Bold' },
        { name: 'Kalam', family: 'Kalam', sample: 'सुंदर लिखावट', tag: 'Handwriting' },
        { name: 'Amita', family: 'Amita', sample: 'शुभ विवाह', tag: 'Brush' },
        { name: 'Tillana', family: 'Tillana', sample: 'रंगीन पोस्टर', tag: 'Stylish' },
        { name: 'Teko', family: 'Teko', sample: 'ब्रेकिंग न्यूज़', tag: 'Headline' },
        { name: 'Khand', family: 'Khand', sample: 'दमदार टाइटल', tag: 'Condensed' },
        { name: 'Modak', family: 'Modak', sample: 'मज़ेदार स्टाइल', tag: 'Rounded' },
        { name: 'Bakbak One', family: 'Bakbak One', sample: 'महाबचत ऑफर', tag: 'Heavy' },
        { name: 'Baloo 2', family: 'Baloo 2', sample: 'साफ़ और मॉडर्न', tag: 'Modern' },
        { name: 'Noto Devanagari', family: 'Noto Sans Devanagari', sample: 'परफेक्ट मात्रा', tag: 'Crisp' },
        { name: 'Tiro Hindi', family: 'Tiro Devanagari Hindi', sample: 'श्री गणेशाय नमः', tag: 'Wedding' },
        { name: 'Gotu', family: 'Gotu', sample: 'हार्दिक शुभकामना', tag: 'Elegant' },
        { name: 'Laila', family: 'Laila', sample: 'शाही निमंत्रण', tag: 'Card' },
        { name: 'Sura', family: 'Sura', sample: 'पारंपरिक हिंदी', tag: 'Classic' },
        { name: 'Mukta', family: 'Mukta', sample: 'थंबनेल हिंदी', tag: 'Clean' },
        { name: 'Hind', family: 'Hind', sample: 'डिजिटल इंडिया', tag: 'UI Bold' },
        { name: 'Karma', family: 'Karma', sample: 'दिल की शायरी', tag: 'Poetry' },
        { name: 'Halant', family: 'Halant', sample: 'सच्ची कहानी', tag: 'Serif' },
        { name: 'Martel', family: 'Martel', sample: 'समाचार पत्र', tag: 'News' },
        { name: 'Martel Sans', family: 'Martel Sans', sample: 'आधुनिक पोस्टर', tag: 'Modern' },
        { name: 'Rajdhani', family: 'Rajdhani', sample: 'टेक व गेमिंग', tag: 'Tech' },
        { name: 'Yantramanav', family: 'Yantramanav', sample: 'सिंपल और तेज़', tag: 'Minimal' },
        { name: 'Sarala', family: 'Sarala', sample: 'आसान लिखाई', tag: 'Smooth' },
        { name: 'Khula', family: 'Khula', sample: 'नया सवेरा', tag: 'Open' },
        { name: 'Pragati Narrow', family: 'Pragati Narrow', sample: 'टॉप हेडलाइन', tag: 'Tall' },
        { name: 'Biryani', family: 'Biryani', sample: 'स्वादिष्ट खाना', tag: 'Shop' },
        { name: 'Arya', family: 'Arya', sample: 'वीर योद्धा', tag: 'Strong' },
        { name: 'Eczar', family: 'Eczar', sample: 'शाही अंदाज़', tag: 'Royal' },
        { name: 'Glegoo', family: 'Glegoo', sample: 'किताब का कवर', tag: 'Book' },
        { name: 'Kurale', family: 'Kurale', sample: 'प्यारा निमंत्रण', tag: 'Curvy' },
        { name: 'Sahitya', family: 'Sahitya', sample: 'साहित्यिक भाव', tag: 'Shayari' },
        { name: 'Sumana', family: 'Sumana', sample: 'सुमधुर कविता', tag: 'Classic' },
        { name: 'Vesper Libre', family: 'Vesper Libre', sample: 'भक्ति संगीत', tag: 'Devotional' },
        { name: 'Palanquin Dark', family: 'Palanquin Dark', sample: 'बड़ा धमाका', tag: 'Heavy' },
        { name: 'Kadwa', family: 'Kadwa', sample: 'अख़बार टाइटल', tag: 'Editorial' },
        { name: 'Asar', family: 'Asar', sample: 'गहरी बात', tag: 'Quote' },
        { name: 'Dekko', family: 'Dekko', sample: 'कॉमिक डायलॉग', tag: 'Comic' },
        { name: 'Jaldi', family: 'Jaldi', sample: 'जल्दी देखें!', tag: 'Compact' },
        { name: 'Noto Serif Hindi', family: 'Noto Serif Devanagari', sample: 'शुभ आरंभ', tag: 'Formal' }
      ]
    },
    {
      id: 'trending',
      label: 'Main (20)',
      sample: 'VIRAL DESIGN',
      fonts: [
        { name: 'Bebas Neue', family: 'Bebas Neue', sample: 'CINEMA TITLE', tag: 'Trending' },
        { name: 'Anton', family: 'Anton', sample: 'VIRAL POSTER', tag: 'YouTube' },
        { name: 'Montserrat', family: 'Montserrat', sample: 'CLEAN BOLD', tag: 'Pro Sans' },
        { name: 'Poppins', family: 'Poppins', sample: 'Modern Studio', tag: 'Clean' },
        { name: 'Oswald', family: 'Oswald', sample: 'THUMBNAIL PRO', tag: 'Tall' },
        { name: 'Syne', family: 'Syne', sample: 'CREATOR VIBE', tag: 'Artistic' },
        { name: 'Righteous', family: 'Righteous', sample: 'MODERN POP', tag: 'Display' },
        { name: 'Playfair Display', family: 'Playfair Display', sample: 'Editorial Look', tag: 'Luxury' },
        { name: 'Abril Fatface', family: 'Abril Fatface', sample: 'Fashion Bold', tag: 'Magazine' },
        { name: 'Bungee', family: 'Bungee', sample: 'BLOCK IMPACT', tag: 'Heavy' },
        { name: 'Archivo Black', family: 'Archivo Black', sample: 'MEGA VIEWS', tag: 'Impact' },
        { name: 'Inter', family: 'Inter', sample: 'Crisp Clean UI', tag: 'Minimal' },
        { name: 'Raleway', family: 'Raleway', sample: 'ELEGANT BRAND', tag: 'Brand' },
        { name: 'Rubik', family: 'Rubik', sample: 'Rounded Pro', tag: 'Smooth' },
        { name: 'Outfit', family: 'Outfit', sample: 'Next Gen App', tag: 'Modern' },
        { name: 'Sora', family: 'Sora', sample: 'Digital Craft', tag: 'Geometric' },
        { name: 'Manrope', family: 'Manrope', sample: 'Sharp Business', tag: 'Agency' },
        { name: 'DM Sans', family: 'DM Sans', sample: 'Simple Classy', tag: 'Clean' },
        { name: 'Space Grotesk', family: 'Space Grotesk', sample: 'FUTURE STUDIO', tag: 'Trendy' },
        { name: 'Plus Jakarta Sans', family: 'Plus Jakarta Sans', sample: 'Creator Hub', tag: 'Startup' }
      ]
    },
    {
      id: 'funny',
      label: 'Funny (15)',
      sample: 'HAHA FUN!',
      fonts: [
        { name: 'Bangers', family: 'Bangers', sample: 'COMIC BOOM!', tag: 'Comic' },
        { name: 'Luckiest Guy', family: 'Luckiest Guy', sample: 'SO FUNNY!', tag: 'Cartoon' },
        { name: 'Fredoka', family: 'Fredoka', sample: 'Cute Kids Fun', tag: 'Bubbly' },
        { name: 'Chewy', family: 'Chewy', sample: 'Wacky Meme', tag: 'Playful' },
        { name: 'Boogaloo', family: 'Boogaloo', sample: 'PARTY TIME!', tag: 'Retro' },
        { name: 'Patrick Hand', family: 'Patrick Hand', sample: 'Daily Vlog Note', tag: 'Hand' },
        { name: 'Bubblegum Sans', family: 'Bubblegum Sans', sample: 'Pop Candy!', tag: 'Cute' },
        { name: 'Gloria Hallelujah', family: 'Gloria Hallelujah', sample: 'Funny Story!', tag: 'Doodle' },
        { name: 'Comic Neue', family: 'Comic Neue', sample: 'Comic Speech', tag: 'Bubble' },
        { name: 'Indie Flower', family: 'Indie Flower', sample: 'Happy Vibes', tag: 'Casual' },
        { name: 'Lilita One', family: 'Lilita One', sample: 'SUPER WOW!', tag: 'Chunky' },
        { name: 'Titan One', family: 'Titan One', sample: 'MEGA PRANK!', tag: 'Thick' },
        { name: 'Spicy Rice', family: 'Spicy Rice', sample: 'CRAZY OFFER!', tag: 'Funky' },
        { name: 'Sigmar One', family: 'Sigmar One', sample: 'BIG LAUGH!', tag: 'Block' },
        { name: 'Concert One', family: 'Concert One', sample: 'Fun Poster', tag: 'Rounded' }
      ]
    },
    {
      id: 'tech',
      label: 'Tech/Game (15)',
      sample: 'CYBER PRO',
      fonts: [
        { name: 'Orbitron', family: 'Orbitron', sample: 'CYBER TECH', tag: 'Sci-Fi' },
        { name: 'Russo One', family: 'Russo One', sample: 'GAMING PRO', tag: 'Esports' },
        { name: 'Black Ops One', family: 'Black Ops One', sample: 'ACTION FORCE', tag: 'Military' },
        { name: 'Audiowide', family: 'Audiowide', sample: 'FUTURE TECH', tag: 'Neon' },
        { name: 'Press Start 2P', family: 'Press Start 2P', sample: 'GAME OVER', tag: '8-Bit' },
        { name: 'Chakra Petch', family: 'Chakra Petch', sample: 'MECH SQUAD', tag: 'Cyber' },
        { name: 'Silkscreen', family: 'Silkscreen', sample: 'PIXEL HUD', tag: 'Retro' },
        { name: 'Oxanium', family: 'Oxanium', sample: 'RANK PUSH', tag: 'Stream' },
        { name: 'Share Tech Mono', family: 'Share Tech Mono', sample: 'CODE_SYS_01', tag: 'Hacker' },
        { name: 'Exo 2', family: 'Exo 2', sample: 'AI & GADGETS', tag: 'Tech' },
        { name: 'Syncopate', family: 'Syncopate', sample: 'WIDE SCI-FI', tag: 'Wide' },
        { name: 'Michroma', family: 'Michroma', sample: 'HYPER SPEED', tag: 'Sleek' },
        { name: 'Aldrich', family: 'Aldrich', sample: 'PRO REVIEW', tag: 'Square' },
        { name: 'VT323', family: 'VT323', sample: 'TERMINAL 99', tag: 'CRT' },
        { name: 'Quantico', family: 'Quantico', sample: 'VICTORY 1ST', tag: 'Tactical' }
      ]
    },
    {
      id: 'vlog',
      label: 'Vlog/Script (15)',
      sample: 'My Daily Vlog',
      fonts: [
        { name: 'Dancing Script', family: 'Dancing Script', sample: 'Stylish Cursive', tag: 'Script' },
        { name: 'Pacifico', family: 'Pacifico', sample: 'Smooth Brush', tag: 'Travel' },
        { name: 'Caveat', family: 'Caveat', sample: 'Handwritten Note', tag: 'Mini Vlog' },
        { name: 'Permanent Marker', family: 'Permanent Marker', sample: 'MARKER STYLE', tag: 'Marker' },
        { name: 'Satisfy', family: 'Satisfy', sample: 'Flowing Pen', tag: 'Signature' },
        { name: 'Shadows Into Light', family: 'Shadows Into Light', sample: 'A Day In My Life', tag: 'Journal' },
        { name: 'Amatic SC', family: 'Amatic SC', sample: 'TALL QUOTE', tag: 'Tall Hand' },
        { name: 'Sacramento', family: 'Sacramento', sample: 'Minimal Script', tag: 'Soft' },
        { name: 'Kaushan Script', family: 'Kaushan Script', sample: 'Adventure Vlog', tag: 'Brush' },
        { name: 'Courgette', family: 'Courgette', sample: 'Warm Greeting', tag: 'Friendly' },
        { name: 'Yellowtail', family: 'Yellowtail', sample: 'Retro Brush', tag: 'Vintage' },
        { name: 'Cookie', family: 'Cookie', sample: 'Sweet Birthday', tag: 'Cute' },
        { name: 'Marck Script', family: 'Marck Script', sample: 'Soft Aesthetic', tag: 'Poetic' },
        { name: 'Homemade Apple', family: 'Homemade Apple', sample: 'Real Pen Sign', tag: 'Autograph' },
        { name: 'Rock Salt', family: 'Rock Salt', sample: 'RAW STREET', tag: 'Grunge' }
      ]
    },
    {
      id: 'luxury',
      label: 'Cinema/Card (15)',
      sample: 'ROYAL INVITE',
      fonts: [
        { name: 'Cinzel', family: 'Cinzel', sample: 'ROYAL CINEMA', tag: 'Movie' },
        { name: 'Great Vibes', family: 'Great Vibes', sample: 'Save the Date', tag: 'Wedding' },
        { name: 'Alex Brush', family: 'Alex Brush', sample: 'Wedding Invite', tag: 'Calligraphy' },
        { name: 'Cormorant Garamond', family: 'Cormorant Garamond', sample: 'Luxury Editorial', tag: 'Serif' },
        { name: 'Bodoni Moda', family: 'Bodoni Moda', sample: 'VOGUE STYLE', tag: 'Fashion' },
        { name: 'Marcellus', family: 'Marcellus', sample: 'CLASSIC TITLE', tag: 'Elegant' },
        { name: 'Prata', family: 'Prata', sample: 'Fine Jewelry', tag: 'Classy' },
        { name: 'Yeseva One', family: 'Yeseva One', sample: 'Grand Opening', tag: 'Bold Serif' },
        { name: 'Poiret One', family: 'Poiret One', sample: 'ART DECO', tag: 'Slim' },
        { name: 'Forum', family: 'Forum', sample: 'PALACE CARD', tag: 'Roman' },
        { name: 'Julius Sans One', family: 'Julius Sans One', sample: 'CINEMA CREDITS', tag: 'Thin Caps' },
        { name: 'Cinzel Decorative', family: 'Cinzel Decorative', sample: 'KINGDOM EPIC', tag: 'Ornate' },
        { name: 'Italianno', family: 'Italianno', sample: 'Forever Together', tag: 'Romantic' },
        { name: 'Tangerine', family: 'Tangerine', sample: 'Happy Anniversary', tag: 'Formal' },
        { name: 'Allura', family: 'Allura', sample: 'Special Invitation', tag: 'Graceful' }
      ]
    },
    {
      id: 'comic',
      label: 'Comic/Bold (15)',
      sample: 'POW! ACTION',
      fonts: [
        { name: 'Rubik Mono One', family: 'Rubik Mono One', sample: 'MEGA BOLD', tag: 'Block' },
        { name: 'Alfa Slab One', family: 'Alfa Slab One', sample: 'HEAVY SLAB', tag: 'Poster' },
        { name: 'Passion One', family: 'Passion One', sample: 'VIRAL CLICK!', tag: 'Thumbnail' },
        { name: 'Staatliches', family: 'Staatliches', sample: 'EXPOSED NOW', tag: 'Tall Bold' },
        { name: 'Ultra', family: 'Ultra', sample: 'EXTRA THICK', tag: 'Vintage' },
        { name: 'Bowlby One SC', family: 'Bowlby One SC', sample: 'SUPER TITLE', tag: 'Chunky' },
        { name: 'Fugaz One', family: 'Fugaz One', sample: 'FAST RACING', tag: 'Italic' },
        { name: 'Racing Sans One', family: 'Racing Sans One', sample: 'SPEED BOOST', tag: 'Sport' },
        { name: 'Carter One', family: 'Carter One', sample: 'HERO COMIC', tag: 'Comic' },
        { name: 'Shrikhand', family: 'Shrikhand', sample: 'DESI SWAG!', tag: 'Festive' },
        { name: 'Changa One', family: 'Changa One', sample: 'HEADLINE PRO', tag: 'Heavy' },
        { name: 'Rammetto One', family: 'Rammetto One', sample: 'BIG OFFER', tag: 'Wide' },
        { name: 'Bungee Shade', family: 'Bungee Shade', sample: '3D SHADOW', tag: '3D' },
        { name: 'Creepster', family: 'Creepster', sample: 'HORROR NIGHT', tag: 'Horror' },
        { name: 'Monoton', family: 'Monoton', sample: 'RETRO NEON', tag: 'Lines' }
      ]
    }
  ];

  // Flatten all fonts for global search / favorites
  const ALL_FONTS = [];
  const fontCatByFamily = {};
  FONT_CATS.forEach(cat => {
    cat.fonts.forEach(f => {
      if (!fontCatByFamily[f.family]) {
        fontCatByFamily[f.family] = cat.id;
        ALL_FONTS.push({ ...f, cat: cat.id });
      }
    });
  });

  /* ==================== 2. SMART LAZY GOOGLE FONTS LOADER (ZERO APP LAG) ==================== */
  const preloadedFamilies = new Set([
    'Amita','Bakbak One','Baloo 2','Gotu','Kalam','Khand','Laila','Modak','Noto Sans Devanagari',
    'Rozha One','Sura','Teko','Tillana','Tiro Devanagari Hindi','Yatra One',
    'Abril Fatface','Alex Brush','Amatic SC','Anton','Bangers','Bebas Neue','Black Ops One',
    'Bungee','Caveat','Cinzel','Dancing Script','Great Vibes','Lobster','Montserrat','Orbitron',
    'Oswald','Pacifico','Permanent Marker','Playfair Display','Poppins','Righteous','Rubik Mono One',
    'Russo One','Satisfy','Syne'
  ]);
  const loadedBatches = new Set();
  const loadedSingles = new Set(preloadedFamilies);

  function loadGoogleFamilies(families) {
    const needed = families.filter(f => f && !loadedSingles.has(f));
    if (!needed.length) return;
    needed.forEach(f => loadedSingles.add(f));
    // Bare family names ensure 100% 200-OK on Google Fonts API v2
    const q = needed.map(f => 'family=' + encodeURIComponent(f).replace(/%20/g, '+')).join('&');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${q}&display=swap`;
    link.onload = () => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => IG.requestRender());
      } else {
        setTimeout(() => IG.requestRender(), 250);
      }
    };
    document.head.appendChild(link);
  }

  function ensureCatFontsLoaded(catId) {
    if (loadedBatches.has(catId)) return;
    loadedBatches.add(catId);
    const cat = FONT_CATS.find(c => c.id === catId);
    if (cat) loadGoogleFamilies(cat.fonts.map(f => f.family));
  }

  function ensureSingleFontLoaded(family) {
    if (!family || loadedSingles.has(family)) return;
    loadGoogleFamilies([family]);
  }

  /* ==================== 3. 80 READY TEXT STYLES (48 ENGLISH + 32 HINDI) ==================== */
  const READY_TEXT_STYLES = [
    // --- 48 ENGLISH STYLES ---
    { id:'en_01', lang:'en', cat:'viral', name:'Viral Yellow 3D', sample:'VIRAL', font:'Anton', color:'#FEF08A', color2:'#F59E0B', useGradient:true, strokeWidth:7, strokeColor:'#000000', stroke2Width:13, stroke2Color:'#FFFFFF', shadowBlur:16, shadowColor:'#000000', shadowY:6, emboss:true, uppercase:true },
    { id:'en_02', lang:'en', cat:'viral', name:'Income Green', sample:'$5,000', font:'Archivo Black', color:'#86EFAC', color2:'#16A34A', useGradient:true, strokeWidth:7, strokeColor:'#052E16', stroke2Width:12, stroke2Color:'#DCFCE7', shadowBlur:18, shadowColor:'#16A34A', emboss:true },
    { id:'en_03', lang:'en', cat:'viral', name:'Exposed Red', sample:'EXPOSED', font:'Bebas Neue', color:'#FFFFFF', color2:'#FCA5A5', useGradient:true, strokeWidth:5, strokeColor:'#7F1D1D', bgEnabled:true, bgColor:'#DC2626', bgRadius:6, shadowBlur:14, shadowColor:'#000000', uppercase:true },
    { id:'en_04', lang:'en', cat:'viral', name:'Shock White-Blk', sample:'SHOCK!', font:'Anton', color:'#FFFFFF', strokeWidth:8, strokeColor:'#000000', shadowBlur:18, shadowColor:'#000000', shadowX:4, shadowY:6, uppercase:true },
    { id:'en_05', lang:'en', cat:'viral', name:'Fire Gaming', sample:'RANK UP', font:'Russo One', color:'#FEF08A', color2:'#F97316', color3:'#DC2626', useGradient:true, strokeWidth:6, strokeColor:'#450A0A', stroke2Width:11, stroke2Color:'#FACC15', shadowBlur:20, shadowColor:'#EF4444' },
    { id:'en_06', lang:'en', cat:'viral', name:'Clickbait Pop', sample:'5X VIEWS', font:'Passion One', color:'#FFFFFF', strokeWidth:6, strokeColor:'#0F172A', bgEnabled:true, bgGradient:true, bgColor:'#2563EB', bgColor2:'#7C3AED', bgRadius:14, shadowBlur:16, shadowColor:'#000000' },
    { id:'en_07', lang:'en', cat:'viral', name:'Yellow Tape Box', sample:'SECRET!', font:'Oswald', color:'#0F172A', strokeWidth:0, bgEnabled:true, bgColor:'#FACC15', bgRadius:6, shadowBlur:12, shadowColor:'#000000', uppercase:true },
    { id:'en_08', lang:'en', cat:'viral', name:'Before / After', sample:'AFTER', font:'Montserrat', color:'#FFFFFF', strokeWidth:3, strokeColor:'#052E16', bgEnabled:true, bgColor:'#16A34A', bgRadius:20, shadowBlur:12, shadowColor:'#000000', uppercase:true },
    { id:'en_09', lang:'en', cat:'viral', name:'Danger Alert', sample:'WARNING', font:'Black Ops One', color:'#FACC15', strokeWidth:4, strokeColor:'#000000', bgEnabled:true, bgColor:'#991B1B', bgRadius:8, shadowBlur:14, shadowColor:'#000000' },
    { id:'en_10', lang:'en', cat:'viral', name:'Tech Blue Pop', sample:'PRO EDIT', font:'Montserrat', color:'#E0F2FE', color2:'#38BDF8', useGradient:true, strokeWidth:6, strokeColor:'#0C4A6E', stroke2Width:11, stroke2Color:'#FFFFFF', shadowBlur:18, shadowColor:'#0284C7' },
    { id:'en_11', lang:'en', cat:'viral', name:'Sunset Creator', sample:'VLOG 01', font:'Bungee', color:'#FDE047', color2:'#FB7185', useGradient:true, strokeWidth:6, strokeColor:'#1E1B4B', shadowBlur:16, shadowColor:'#000000', shadowY:6 },
    { id:'en_12', lang:'en', cat:'viral', name:'Triple Punch', sample:'BOOM!', font:'Bangers', color:'#FACC15', strokeWidth:6, strokeColor:'#000000', stroke2Width:12, stroke2Color:'#EF4444', stroke3Width:18, stroke3Color:'#FFFFFF', shadowBlur:14, shadowColor:'#000000' },

    { id:'en_13', lang:'en', cat:'gold', name:'Royal Gold 3D', sample:'ROYAL', font:'Cinzel', color:'#FEF9C3', color2:'#D97706', color3:'#FEF08A', useGradient:true, strokeWidth:4, strokeColor:'#451A03', shadowBlur:16, shadowColor:'#000000', emboss:true },
    { id:'en_14', lang:'en', cat:'gold', name:'Chrome Silver', sample:'CHROME', font:'Orbitron', color:'#FFFFFF', color2:'#94A3B8', color3:'#F8FAFC', useGradient:true, strokeWidth:4, strokeColor:'#0F172A', shadowBlur:14, shadowColor:'#000000', emboss:true, reflection:true },
    { id:'en_15', lang:'en', cat:'gold', name:'Rose Gold Lux', sample:'LUXURY', font:'Playfair Display', color:'#FFE4E6', color2:'#FB7185', color3:'#FDE68A', useGradient:true, strokeWidth:3, strokeColor:'#4C0519', shadowBlur:14, shadowColor:'#000000', emboss:true },
    { id:'en_16', lang:'en', cat:'gold', name:'Cinema Epics', sample:'CINEMA', font:'Cinzel Decorative', color:'#FDE68A', color2:'#B45309', useGradient:true, strokeWidth:3, strokeColor:'#1C1917', shadowBlur:20, shadowColor:'#000000', letterSpacing:6 },
    { id:'en_17', lang:'en', cat:'gold', name:'Bronze Trophy', sample:'CHAMPION', font:'Alfa Slab One', color:'#FED7AA', color2:'#9A3412', color3:'#FDBA74', useGradient:true, strokeWidth:5, strokeColor:'#431407', shadowBlur:14, shadowColor:'#000000', emboss:true },
    { id:'en_18', lang:'en', cat:'gold', name:'Diamond Ice', sample:'ICE PRO', font:'Montserrat', color:'#FFFFFF', color2:'#BAE6FD', color3:'#38BDF8', useGradient:true, strokeWidth:4, strokeColor:'#0369A1', shadowBlur:22, shadowColor:'#7DD3FC', emboss:true },
    { id:'en_19', lang:'en', cat:'gold', name:'Emerald Crown', sample:'EMERALD', font:'Cinzel', color:'#D1FAE5', color2:'#059669', color3:'#6EE7B7', useGradient:true, strokeWidth:4, strokeColor:'#022C22', shadowBlur:16, shadowColor:'#000000', emboss:true },
    { id:'en_20', lang:'en', cat:'gold', name:'Golden Script', sample:'Wedding', font:'Great Vibes', color:'#FEF08A', color2:'#CA8A04', useGradient:true, strokeWidth:2, strokeColor:'#451A03', shadowBlur:12, shadowColor:'#000000' },

    { id:'en_21', lang:'en', cat:'neon', name:'Cyber Cyan', sample:'CYBER', font:'Orbitron', color:'#E0F2FE', color2:'#22D3EE', useGradient:true, strokeWidth:3, strokeColor:'#083344', shadowBlur:28, shadowColor:'#06B6D4', innerShadowBlur:8, innerShadowColor:'#FFFFFF' },
    { id:'en_22', lang:'en', cat:'neon', name:'Neon Pink Glow', sample:'GLOW UP', font:'Righteous', color:'#FCE7F3', color2:'#EC4899', useGradient:true, strokeWidth:3, strokeColor:'#500724', shadowBlur:30, shadowColor:'#EC4899', innerShadowBlur:8, innerShadowColor:'#FFFFFF' },
    { id:'en_23', lang:'en', cat:'neon', name:'Matrix Green', sample:'HACKER', font:'Share Tech Mono', color:'#BBF7D0', color2:'#22C55E', useGradient:true, strokeWidth:2, strokeColor:'#052E16', shadowBlur:26, shadowColor:'#22C55E' },
    { id:'en_24', lang:'en', cat:'neon', name:'Electric Purple', sample:'GAMING', font:'Audiowide', color:'#F3E8FF', color2:'#A855F7', useGradient:true, strokeWidth:3, strokeColor:'#2E1065', shadowBlur:30, shadowColor:'#9333EA' },
    { id:'en_25', lang:'en', cat:'neon', name:'Laser Red', sample:'DANGER', font:'Chakra Petch', color:'#FEE2E2', color2:'#EF4444', useGradient:true, strokeWidth:3, strokeColor:'#450A0A', shadowBlur:28, shadowColor:'#EF4444' },
    { id:'en_26', lang:'en', cat:'neon', name:'Synthwave 80s', sample:'RETRO', font:'Monoton', color:'#FDE047', color2:'#EC4899', color3:'#38BDF8', useGradient:true, strokeWidth:2, strokeColor:'#0F172A', shadowBlur:22, shadowColor:'#EC4899' },
    { id:'en_27', lang:'en', cat:'neon', name:'Neon Gold Sign', sample:'OPEN 24H', font:'Pacifico', color:'#FEF9C3', color2:'#FACC15', useGradient:true, strokeWidth:2, strokeColor:'#713F12', shadowBlur:28, shadowColor:'#FACC15' },
    { id:'en_28', lang:'en', cat:'neon', name:'Dual Ice-Fire', sample:'VS BATTLE', font:'Russo One', color:'#38BDF8', color2:'#FFFFFF', color3:'#F97316', useGradient:true, strokeWidth:5, strokeColor:'#0F172A', shadowBlur:20, shadowColor:'#F97316' },

    { id:'en_29', lang:'en', cat:'box', name:'Breaking Red', sample:'BREAKING', font:'Teko', color:'#FFFFFF', strokeWidth:3, strokeColor:'#000000', bgEnabled:true, bgColor:'#DC2626', bgRadius:8, shadowBlur:10, shadowColor:'#000000' },
    { id:'en_30', lang:'en', cat:'box', name:'Matte Black Tag', sample:'BRAND PRO', font:'Montserrat', color:'#FFFFFF', strokeWidth:0, bgEnabled:true, bgColor:'#0F172A', bgRadius:18, shadowBlur:14, shadowColor:'rgba(0,0,0,0.5)' },
    { id:'en_31', lang:'en', cat:'box', name:'Clean White Pill', sample:'MINIMAL', font:'Poppins', color:'#0F172A', strokeWidth:0, bgEnabled:true, bgColor:'#FFFFFF', bgRadius:26, shadowBlur:14, shadowColor:'rgba(0,0,0,0.35)' },
    { id:'en_32', lang:'en', cat:'box', name:'Orange Sale Tag', sample:'50% OFF', font:'Oswald', color:'#FFFFFF', strokeWidth:2, strokeColor:'#7C2D12', bgEnabled:true, bgGradient:true, bgColor:'#F97316', bgColor2:'#EA580C', bgRadius:12, shadowBlur:12, shadowColor:'#000000' },
    { id:'en_33', lang:'en', cat:'box', name:'Teal Verified', sample:'OFFICIAL', font:'DM Sans', color:'#FFFFFF', strokeWidth:0, bgEnabled:true, bgGradient:true, bgColor:'#0D9488', bgColor2:'#0284C7', bgRadius:22, shadowBlur:12, shadowColor:'rgba(0,0,0,0.4)' },
    { id:'en_34', lang:'en', cat:'box', name:'Newspaper Box', sample:'DAILY NEWS', font:'Playfair Display', color:'#1C1917', strokeWidth:0, bgEnabled:true, bgColor:'#F5F5F4', bgRadius:4, shadowBlur:8, shadowColor:'rgba(0,0,0,0.35)' },
    { id:'en_35', lang:'en', cat:'box', name:'Pink Aesthetic', sample:'AESTHETIC', font:'Poppins', color:'#FFFFFF', strokeWidth:0, bgEnabled:true, bgGradient:true, bgColor:'#EC4899', bgColor2:'#F43F5E', bgRadius:24, shadowBlur:14, shadowColor:'rgba(236,72,153,0.4)' },
    { id:'en_36', lang:'en', cat:'box', name:'Gold Luxury Box', sample:'VIP CLUB', font:'Cinzel', color:'#FEF08A', strokeWidth:0, bgEnabled:true, bgColor:'#1E293B', bgRadius:10, shadowBlur:14, shadowColor:'#000000' },

    { id:'en_37', lang:'en', cat:'comic', name:'Comic Hero Pop', sample:'POW!!', font:'Bangers', color:'#FACC15', color2:'#F97316', useGradient:true, strokeWidth:7, strokeColor:'#000000', shadowBlur:0, shadowX:7, shadowY:7, shadowColor:'#000000' },
    { id:'en_38', lang:'en', cat:'comic', name:'Cartoon Sky', sample:'FUNNY!', font:'Luckiest Guy', color:'#38BDF8', color2:'#2563EB', useGradient:true, strokeWidth:7, strokeColor:'#FFFFFF', stroke2Width:13, stroke2Color:'#0F172A', shadowBlur:12, shadowColor:'#000000' },
    { id:'en_39', lang:'en', cat:'comic', name:'Bubblegum Cute', sample:'HAPPY DAY', font:'Fredoka', color:'#F472B6', color2:'#EC4899', useGradient:true, strokeWidth:6, strokeColor:'#FFFFFF', shadowBlur:12, shadowColor:'rgba(0,0,0,0.35)' },
    { id:'en_40', lang:'en', cat:'comic', name:'Horror Night', sample:'SCARY!', font:'Creepster', color:'#EF4444', color2:'#7F1D1D', useGradient:true, strokeWidth:5, strokeColor:'#000000', shadowBlur:24, shadowColor:'#DC2626' },
    { id:'en_41', lang:'en', cat:'comic', name:'Retro Street', sample:'STREET', font:'Permanent Marker', color:'#FEF08A', strokeWidth:5, strokeColor:'#0F172A', shadowBlur:10, shadowColor:'#EF4444', shadowX:5, shadowY:5 },
    { id:'en_42', lang:'en', cat:'comic', name:'Vlog Brush White', sample:'My Vlog', font:'Caveat', color:'#FFFFFF', strokeWidth:4, strokeColor:'#0F172A', shadowBlur:12, shadowColor:'rgba(0,0,0,0.6)' },
    { id:'en_43', lang:'en', cat:'comic', name:'Mirror Reflect', sample:'REFLECT', font:'Bebas Neue', color:'#FFFFFF', color2:'#CBD5E1', useGradient:true, strokeWidth:3, strokeColor:'#0F172A', reflection:true, shadowBlur:12, shadowColor:'#000000' },
    { id:'en_44', lang:'en', cat:'comic', name:'Magazine Bold', sample:'STYLE 26', font:'Abril Fatface', color:'#FFFFFF', strokeWidth:0, shadowBlur:20, shadowColor:'rgba(0,0,0,0.75)', letterSpacing:3 },
    { id:'en_45', lang:'en', cat:'comic', name:'Birthday Script', sample:'Birthday', font:'Dancing Script', color:'#FDE047', color2:'#F472B6', useGradient:true, strokeWidth:3, strokeColor:'#4C0519', shadowBlur:14, shadowColor:'#000000' },
    { id:'en_46', lang:'en', cat:'comic', name:'8-Bit Arcade', sample:'LEVEL UP', font:'Press Start 2P', color:'#4ADE80', strokeWidth:5, strokeColor:'#052E16', shadowBlur:10, shadowColor:'#000000' },
    { id:'en_47', lang:'en', cat:'comic', name:'Hollow Outline', sample:'OUTLINE', font:'Rubik Mono One', color:'rgba(255,255,255,0.12)', strokeWidth:5, strokeColor:'#FFFFFF', shadowBlur:14, shadowColor:'#000000' },
    { id:'en_48', lang:'en', cat:'comic', name:'Speed Racer', sample:'TURBO X', font:'Fugaz One', color:'#FFFFFF', color2:'#FACC15', useGradient:true, strokeWidth:5, strokeColor:'#DC2626', stroke2Width:10, stroke2Color:'#0F172A', shadowBlur:14, shadowColor:'#000000' },

    // --- 32 HINDI STYLES ---
    { id:'hi_01', lang:'hi', cat:'viral', name:'देसी वायरल येलो', sample:'बड़ा खुलासा', font:'Bakbak One', color:'#FEF08A', color2:'#F59E0B', useGradient:true, strokeWidth:7, strokeColor:'#000000', stroke2Width:13, stroke2Color:'#FFFFFF', shadowBlur:16, shadowColor:'#000000', emboss:true },
    { id:'hi_02', lang:'hi', cat:'viral', name:'महाबचत रेड', sample:'महाबचत!', font:'Yatra One', color:'#FFFFFF', color2:'#FEF08A', useGradient:true, strokeWidth:6, strokeColor:'#7F1D1D', bgEnabled:true, bgColor:'#DC2626', bgRadius:12, shadowBlur:14, shadowColor:'#000000' },
    { id:'hi_03', lang:'hi', cat:'viral', name:'ब्रेकिंग न्यूज़', sample:'बड़ी खबर', font:'Teko', color:'#FFFFFF', strokeWidth:4, strokeColor:'#000000', bgEnabled:true, bgColor:'#DC2626', bgRadius:8, shadowBlur:10, shadowColor:'#000000' },
    { id:'hi_04', lang:'hi', cat:'viral', name:'थंबनेल धमाका', sample:'धमाका!', font:'Rozha One', color:'#FACC15', color2:'#F97316', useGradient:true, strokeWidth:7, strokeColor:'#0F172A', stroke2Width:13, stroke2Color:'#EF4444', shadowBlur:16, shadowColor:'#000000' },
    { id:'hi_05', lang:'hi', cat:'viral', name:'अर्निंग ग्रीन', sample:'लाखों कमाएं', font:'Bakbak One', color:'#BBF7D0', color2:'#16A34A', useGradient:true, strokeWidth:6, strokeColor:'#052E16', stroke2Width:11, stroke2Color:'#FFFFFF', shadowBlur:16, shadowColor:'#000000' },
    { id:'hi_06', lang:'hi', cat:'viral', name:'सस्पेंस डार्क', sample:'असली सच?', font:'Khand', color:'#FFFFFF', strokeWidth:5, strokeColor:'#000000', bgEnabled:true, bgColor:'#0F172A', bgRadius:10, shadowBlur:16, shadowColor:'#EF4444' },
    { id:'hi_07', lang:'hi', cat:'viral', name:'यूट्यूब व्लॉग', sample:'मेरा व्लॉग', font:'Baloo 2', color:'#FFFFFF', color2:'#E0F2FE', useGradient:true, strokeWidth:6, strokeColor:'#1D4ED8', stroke2Width:11, stroke2Color:'#FFFFFF', shadowBlur:14, shadowColor:'#000000' },
    { id:'hi_08', lang:'hi', cat:'viral', name:'ऑफर येलो बॉक्स', sample:'50% छूट', font:'Palanquin Dark', color:'#0F172A', strokeWidth:0, bgEnabled:true, bgColor:'#FACC15', bgRadius:12, shadowBlur:12, shadowColor:'#000000' },

    { id:'hi_09', lang:'hi', cat:'gold', name:'शुभ विवाह गोल्ड', sample:'शुभ विवाह', font:'Amita', color:'#FEF9C3', color2:'#D97706', color3:'#FDE047', useGradient:true, strokeWidth:4, strokeColor:'#4C0519', shadowBlur:14, shadowColor:'#000000', emboss:true },
    { id:'hi_10', lang:'hi', cat:'gold', name:'रॉयल निमंत्रण', sample:'निमंत्रण', font:'Tiro Devanagari Hindi', color:'#FEF08A', color2:'#B45309', useGradient:true, strokeWidth:3, strokeColor:'#450A0A', bgEnabled:true, bgColor:'#881337', bgRadius:18, shadowBlur:14, shadowColor:'#000000' },
    { id:'hi_11', lang:'hi', cat:'gold', name:'भक्ति केसरिया', sample:'जय श्री राम', font:'Rozha One', color:'#FEF08A', color2:'#F97316', color3:'#DC2626', useGradient:true, strokeWidth:6, strokeColor:'#431407', shadowBlur:18, shadowColor:'#F97316', emboss:true },
    { id:'hi_12', lang:'hi', cat:'gold', name:'शाही कैलीग्राफी', sample:'हार्दिक स्वागत', font:'Laila', color:'#FDE68A', color2:'#CA8A04', useGradient:true, strokeWidth:4, strokeColor:'#1C1917', shadowBlur:12, shadowColor:'#000000', emboss:true },
    { id:'hi_13', lang:'hi', cat:'gold', name:'तिरंगा गौरव', sample:'जय हिन्द', font:'Rozha One', color:'#F97316', color2:'#FFFFFF', color3:'#16A34A', useGradient:true, strokeWidth:6, strokeColor:'#0F172A', shadowBlur:14, shadowColor:'#000000' },
    { id:'hi_14', lang:'hi', cat:'gold', name:'सिल्वर शाही', sample:'अभिनंदन', font:'Eczar', color:'#FFFFFF', color2:'#94A3B8', color3:'#F8FAFC', useGradient:true, strokeWidth:4, strokeColor:'#0F172A', shadowBlur:14, shadowColor:'#000000', emboss:true },
    { id:'hi_15', lang:'hi', cat:'gold', name:'मंदिर गोल्ड', sample:'ॐ नमः शिवाय', font:'Vesper Libre', color:'#FEF9C3', color2:'#EA580C', useGradient:true, strokeWidth:4, strokeColor:'#431407', shadowBlur:18, shadowColor:'#F59E0B' },
    { id:'hi_16', lang:'hi', cat:'gold', name:'शादी कार्ड क्रीम', sample:'परिणय सूत्र', font:'Gotu', color:'#7F1D1D', strokeWidth:0, bgEnabled:true, bgColor:'#FEF3C7', bgRadius:16, shadowBlur:10, shadowColor:'rgba(0,0,0,0.25)' },

    { id:'hi_17', lang:'hi', cat:'neon', name:'नियॉन ब्लू हिंदी', sample:'टेक टिप्स', font:'Rajdhani', color:'#E0F2FE', color2:'#38BDF8', useGradient:true, strokeWidth:3, strokeColor:'#082F49', shadowBlur:26, shadowColor:'#06B6D4' },
    { id:'hi_18', lang:'hi', cat:'neon', name:'नियॉन पिंक प्यार', sample:'मेरी जान', font:'Tillana', color:'#FCE7F3', color2:'#EC4899', useGradient:true, strokeWidth:3, strokeColor:'#500724', shadowBlur:26, shadowColor:'#EC4899' },
    { id:'hi_19', lang:'hi', cat:'neon', name:'गेमिंग फायर', sample:'किंग आया', font:'Arya', color:'#FEF08A', color2:'#EF4444', useGradient:true, strokeWidth:5, strokeColor:'#0F172A', shadowBlur:24, shadowColor:'#EF4444' },
    { id:'hi_20', lang:'hi', cat:'neon', name:'पर्पल ग्लो', sample:'जन्मदिन बधाई', font:'Modak', color:'#F3E8FF', color2:'#A855F7', useGradient:true, strokeWidth:5, strokeColor:'#3B0764', shadowBlur:22, shadowColor:'#A855F7' },

    { id:'hi_21', lang:'hi', cat:'box', name:'शायरी क्लासिक', sample:'दिल की बात', font:'Kalam', color:'#FFFFFF', strokeWidth:2, strokeColor:'#0F172A', shadowBlur:16, shadowColor:'#000000' },
    { id:'hi_22', lang:'hi', cat:'box', name:'दर्द शायरी ग्रे', sample:'खामोशी...', font:'Karma', color:'#E2E8F0', strokeWidth:0, bgEnabled:true, bgColor:'rgba(15,23,42,0.85)', bgRadius:16, shadowBlur:12, shadowColor:'#000000' },
    { id:'hi_23', lang:'hi', cat:'box', name:'मोटिवेशन ऑरेंज', sample:'जीत पक्की', font:'Mukta', color:'#FFFFFF', strokeWidth:0, bgEnabled:true, bgGradient:true, bgColor:'#EA580C', bgColor2:'#B91C1C', bgRadius:14, shadowBlur:12, shadowColor:'#000000' },
    { id:'hi_24', lang:'hi', cat:'box', name:'दुकान बोर्ड नीला', sample:'हमारी दुकान', font:'Hind', color:'#FEF08A', strokeWidth:2, strokeColor:'#0F172A', bgEnabled:true, bgColor:'#1E3A8A', bgRadius:10, shadowBlur:10, shadowColor:'#000000' },
    { id:'hi_25', lang:'hi', cat:'box', name:'कोचिंग पट्टी', sample:'नया बैच शुरू', font:'Khand', color:'#FFFFFF', strokeWidth:0, bgEnabled:true, bgGradient:true, bgColor:'#059669', bgColor2:'#0F766E', bgRadius:12, shadowBlur:10, shadowColor:'#000000' },
    { id:'hi_26', lang:'hi', cat:'box', name:'श्रद्धांजलि सादा', sample:'विनम्र श्रद्धांजलि', font:'Noto Serif Devanagari', color:'#F8FAFC', strokeWidth:2, strokeColor:'#0F172A', bgEnabled:true, bgColor:'#1E293B', bgRadius:12, shadowBlur:10, shadowColor:'#000000' },

    { id:'hi_27', lang:'hi', cat:'comic', name:'कॉमिक धड़ाम!', sample:'धड़ाम!', font:'Modak', color:'#FACC15', color2:'#F97316', useGradient:true, strokeWidth:7, strokeColor:'#000000', shadowBlur:0, shadowX:6, shadowY:6, shadowColor:'#000000' },
    { id:'hi_28', lang:'hi', cat:'comic', name:'मज़ेदार कार्टून', sample:'हा हा हा!', font:'Dekko', color:'#38BDF8', color2:'#2563EB', useGradient:true, strokeWidth:6, strokeColor:'#FFFFFF', stroke2Width:11, stroke2Color:'#0F172A', shadowBlur:10, shadowColor:'#000000' },
    { id:'hi_29', lang:'hi', cat:'comic', name:'बर्थडे पिंक', sample:'हैप्पी बर्थडे', font:'Kurale', color:'#FDE047', color2:'#F472B6', useGradient:true, strokeWidth:4, strokeColor:'#831843', shadowBlur:14, shadowColor:'#000000' },
    { id:'hi_30', lang:'hi', cat:'comic', name:'कहानी टाइटल', sample:'रहस्यमयी रात', font:'Yatra One', color:'#FCA5A5', color2:'#DC2626', useGradient:true, strokeWidth:5, strokeColor:'#000000', shadowBlur:20, shadowColor:'#991B1B' },
    { id:'hi_31', lang:'hi', cat:'comic', name:'रिफ्लेक्शन हिंदी', sample:'शानदार', font:'Rozha One', color:'#FFFFFF', color2:'#FDE047', useGradient:true, strokeWidth:4, strokeColor:'#0F172A', reflection:true, shadowBlur:12, shadowColor:'#000000' },
    { id:'hi_32', lang:'hi', cat:'comic', name:'साहित्य बुक कवर', sample:'मेरी कहानी', font:'Sahitya', color:'#FEF3C7', strokeWidth:2, strokeColor:'#451A03', shadowBlur:16, shadowColor:'#000000' }
  ];

  /* ==================== 4. STYLISH LETTERS STUDIO (A-Z, a-z, 0-9, SYMBOLS, अ-अः, क-ज्ञ) ==================== */
  const LETTER_SETS = {
    AZ: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
    az: 'abcdefghijklmnopqrstuvwxyz'.split(''),
    num: ['0','1','2','3','4','5','6','7','8','9','₹','$','€','%','&','@','#','!','?','+','×','★','ॐ','卐','❤️','🔥','👑'],
    hi_swar: ['अ','आ','इ','ई','उ','ऊ','ऋ','ए','ऐ','ओ','औ','अं','अः','०','१','२','३','४','५','६','७','८','९'],
    hi_vyanjan: ['क','ख','ग','घ','ङ','च','छ','ज','झ','ञ','ट','ठ','ड','ढ','ण','त','थ','द','ध','न','प','फ','ब','भ','म','य','र','ल','व','श','ष','स','ह','क्ष','त्र','ज्ञ','श्र']
  };

  const LETTER_THEMES = [
    { name:'3D Gold', enFont:'Cinzel', hiFont:'Rozha One', color:'#FEF08A', color2:'#B45309', useGradient:true, strokeWidth:6, strokeColor:'#451A03', shadowBlur:16, shadowColor:'#000000', emboss:true },
    { name:'Viral Yellow', enFont:'Anton', hiFont:'Bakbak One', color:'#FEF08A', color2:'#F97316', useGradient:true, strokeWidth:8, strokeColor:'#000000', stroke2Width:14, stroke2Color:'#FFFFFF', shadowBlur:14, shadowColor:'#000000' },
    { name:'Neon Cyan', enFont:'Orbitron', hiFont:'Rajdhani', color:'#E0F2FE', color2:'#06B6D4', useGradient:true, strokeWidth:4, strokeColor:'#083344', shadowBlur:26, shadowColor:'#06B6D4' },
    { name:'Fire Red', enFont:'Bangers', hiFont:'Yatra One', color:'#FEF08A', color2:'#EF4444', useGradient:true, strokeWidth:7, strokeColor:'#450A0A', shadowBlur:18, shadowColor:'#EF4444' },
    { name:'Neon Pink', enFont:'Righteous', hiFont:'Tillana', color:'#FCE7F3', color2:'#EC4899', useGradient:true, strokeWidth:5, strokeColor:'#500724', shadowBlur:24, shadowColor:'#EC4899' },
    { name:'Cash Green', enFont:'Archivo Black', hiFont:'Bakbak One', color:'#BBF7D0', color2:'#16A34A', useGradient:true, strokeWidth:7, strokeColor:'#052E16', shadowBlur:14, shadowColor:'#000000' },
    { name:'Royal Maroon', enFont:'Playfair Display', hiFont:'Amita', color:'#FEF08A', color2:'#D97706', useGradient:true, strokeWidth:5, strokeColor:'#4C0519', bgEnabled:true, bgColor:'#881337', bgRadius:22 },
    { name:'Chrome 3D', enFont:'Russo One', hiFont:'Rozha One', color:'#FFFFFF', color2:'#94A3B8', color3:'#F8FAFC', useGradient:true, strokeWidth:5, strokeColor:'#0F172A', emboss:true, reflection:true },
    { name:'Comic Pop', enFont:'Luckiest Guy', hiFont:'Modak', color:'#38BDF8', color2:'#2563EB', useGradient:true, strokeWidth:7, strokeColor:'#FFFFFF', stroke2Width:13, stroke2Color:'#000000' },
    { name:'Clean White', enFont:'Montserrat', hiFont:'Baloo 2', color:'#FFFFFF', strokeWidth:6, strokeColor:'#0F172A', shadowBlur:16, shadowColor:'#000000' },
    { name:'Saffron Bhakti', enFont:'Cinzel', hiFont:'Rozha One', color:'#FEF08A', color2:'#EA580C', useGradient:true, strokeWidth:6, strokeColor:'#431407', shadowBlur:18, shadowColor:'#F97316' },
    { name:'Dark Badge', enFont:'Bebas Neue', hiFont:'Teko', color:'#FACC15', strokeWidth:0, bgEnabled:true, bgColor:'#0F172A', bgRadius:18, shadowBlur:14, shadowColor:'#000000' }
  ];

  /* ==================== 5. STYLES FOR PACK 2 UI ==================== */
  const packStyle = document.createElement('style');
  packStyle.textContent = `
    .fp-style-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:7px; max-height:200px; overflow-y:auto; }
    .fp-style-card { position:relative; border:1px solid #334155; border-radius:11px; padding:10px 6px 6px; background:linear-gradient(135deg,#1E293B,#0F172A); cursor:pointer; text-align:center; overflow:hidden; }
    .fp-style-card:active { border-color:#F97316; transform:scale(0.98); }
    .fp-style-prev { font-size:18px; font-weight:900; line-height:1.25; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:3px 6px; display:inline-block; max-width:100%; }
    .fp-style-nm { font-size:9.5px; color:#94A3B8; margin-top:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .fp-letter-grid { display:grid; grid-template-columns:repeat(6,1fr); gap:6px; max-height:185px; overflow-y:auto; }
    .fp-letter-btn { height:46px; border-radius:10px; border:1px solid #334155; background:#1E293B; color:#FFF; font-size:21px; font-weight:800; cursor:pointer; display:grid; place-items:center; }
    .fp-letter-btn:active { background:#F97316; border-color:#F97316; }
  `;
  document.head.appendChild(packStyle);

  /* ==================== 6. HELPER: APPLY READY STYLE TO TEXT LAYER ==================== */
  function applyStyleToLayer(targetLayer, stDef) {
    ensureSingleFontLoaded(stDef.font);
    const props = {
      font: stDef.font,
      fillMode: stDef.useGradient ? 'gradient' : 'solid',
      useGradient: !!stDef.useGradient,
      color: stDef.color || '#FFFFFF',
      color2: stDef.color2 || '#FACC15',
      color3: stDef.color3 || '',
      textureSrc: null,
      strokeWidth: stDef.strokeWidth ?? 0,
      strokeColor: stDef.strokeColor || '#000000',
      stroke2Width: stDef.stroke2Width ?? 0,
      stroke2Color: stDef.stroke2Color || '#FFFFFF',
      stroke3Width: stDef.stroke3Width ?? 0,
      stroke3Color: stDef.stroke3Color || '#EF4444',
      shadowBlur: stDef.shadowBlur ?? 0,
      shadowColor: stDef.shadowColor || '#000000',
      shadowX: stDef.shadowX ?? 0,
      shadowY: stDef.shadowY ?? 4,
      innerShadowBlur: stDef.innerShadowBlur ?? 0,
      innerShadowColor: stDef.innerShadowColor || '#000000',
      emboss: !!stDef.emboss,
      reflection: !!stDef.reflection,
      bgEnabled: !!stDef.bgEnabled,
      bgGradient: !!stDef.bgGradient,
      bgColor: stDef.bgColor || '#0F172A',
      bgColor2: stDef.bgColor2 || '#F97316',
      bgTextureSrc: null,
      bgRadius: stDef.bgRadius ?? 14,
      uppercase: !!stDef.uppercase,
      letterSpacing: stDef.letterSpacing ?? 0
    };
    Object.assign(targetLayer, props);
    IG.recordRecentFont(stDef.font);
    IG.requestRender();
    IG.pushHistory();
  }

  function styleCardPreviewCss(s) {
    const col = s.color || '#FFFFFF';
    const bg = s.bgEnabled
      ? (s.bgGradient ? `background:linear-gradient(135deg,${s.bgColor},${s.bgColor2});border-radius:${Math.min(12, Math.round((s.bgRadius||10)/2))}px;` : `background:${s.bgColor};border-radius:${Math.min(12, Math.round((s.bgRadius||10)/2))}px;`)
      : '';
    const strokeCss = s.strokeWidth > 0 ? `-webkit-text-stroke:${Math.min(1.6, s.strokeWidth * 0.18).toFixed(1)}px ${s.strokeColor || '#000'};` : '';
    const shadowCss = s.shadowBlur > 0 ? `text-shadow:0 2px ${Math.min(12, s.shadowBlur)}px ${s.shadowColor || '#000'};` : 'text-shadow:1px 2px 0 #000;';
    const textFill = s.useGradient
      ? `background-image:linear-gradient(180deg,${col},${s.color2 || '#FACC15'}${s.color3 ? ',' + s.color3 : ''});-webkit-background-clip:text;-webkit-text-fill-color:transparent;`
      : `color:${col};`;
    return `font-family:'${s.font}',sans-serif;${s.bgEnabled ? bg + `color:${col};` : textFill}${strokeCss}${shadowCss}`;
  }

  /* ==================== 7. RENDERERS FOR FONTS, STYLES & LETTERS ==================== */
  function renderFontsStudio(tray, head, bindDone) {
    const sel = IG.getSelected();
    if (!sel || sel.type !== 'text') {
      IG.addTextLayer('IntraGraphic');
    }
    let activeCat = 'hindi';
    let query = '';
    let filterMode = 'all'; // all | fav | rec

    tray.innerHTML = head('Aa 135+ Free Fonts (Hindi + English + My Fonts)') +
      HUB.searchBarHtml('Search 135+ fonts (Hindi, Comic, Bold, Vlog)...', 'fpFnt') +
      `<div class="sub-tabs" id="fpFontCats">
        ${FONT_CATS.map(c => `<button class="sub-tab ${c.id === activeCat ? 'active' : ''}" data-fc="${c.id}">${c.label}</button>`).join('')}
        <button class="sub-tab" data-fc="my">My Fonts</button>
        <button class="sub-tab" data-fc="letters">🔤 A–Z / क–ज्ञ</button>
      </div>
      <div id="fpFontBody"></div>`;

    const body = document.getElementById('fpFontBody');
    const srchIn = document.getElementById('fpFntIn');
    const favBtn = document.getElementById('fpFntFavBtn');
    const recBtn = document.getElementById('fpFntRecBtn');

    function drawFonts() {
      const curSel = IG.getSelected();
      favBtn.classList.toggle('active', filterMode === 'fav');
      recBtn.classList.toggle('active', filterMode === 'rec');

      if (activeCat === 'letters' && !query && filterMode === 'all') {
        renderLettersInner(body);
        return;
      }

      if (activeCat === 'my' && !query && filterMode === 'all') {
        const customs = IG.state.customFonts || [];
        body.innerHTML = `
          <div class="row"><button class="btn primary full" id="fpAddCustFont">+ Upload .TTF / .OTF Font from Phone</button></div>
          <div class="font-grid">${customs.length ? customs.map(f => `
            <button class="font-card ${curSel?.font === f.name ? 'active' : ''}" data-ffam="${f.name}">
              <div class="font-sample" style="font-family:'${f.name}',sans-serif;">Abc नमस्ते 123</div>
              <div class="font-name">${f.name} • Custom</div>
            </button>
          `).join('') : '<div style="grid-column:1/-1;font-size:11.5px;color:#94A3B8;padding:8px;">No custom fonts yet. Tap button above to load .TTF or .OTF fonts.</div>'}</div>`;
        document.getElementById('fpAddCustFont').onclick = () => {
          const inp = document.getElementById('uploadFontInput');
          if (!inp) return;
          IG.state.activeTool = null;
          inp.click();
        };
        bindFontClicks();
        return;
      }

      let list = [];
      if (filterMode === 'fav') {
        const favIds = HUB.favs.fonts || [];
        list = ALL_FONTS.filter(f => favIds.includes(f.family));
      } else if (filterMode === 'rec') {
        const recIds = HUB.getRecents('fonts').concat(IG.state.recentFonts || []);
        const uniq = [...new Set(recIds)];
        list = uniq.map(fam => ALL_FONTS.find(f => f.family === fam) || { name: fam, family: fam, sample: 'Abc नमस्ते', tag: 'Recent' });
      } else if (query) {
        const q = query.toLowerCase();
        list = ALL_FONTS.filter(f => f.name.toLowerCase().includes(q) || f.tag.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q));
        loadGoogleFamilies(list.slice(0, 20).map(f => f.family));
      } else {
        ensureCatFontsLoaded(activeCat);
        const catObj = FONT_CATS.find(c => c.id === activeCat);
        list = catObj ? catObj.fonts : [];
      }

      if (!list.length) {
        body.innerHTML = `<div style="font-size:12px;color:#94A3B8;padding:12px;text-align:center;">No fonts found. Try another search or category.</div>`;
        return;
      }

      body.innerHTML = `<div class="font-grid">${list.map(f => {
        const isF = HUB.isFav('fonts', f.family);
        return `<div class="font-card ${curSel?.font === f.family ? 'active' : ''}" data-ffam="${f.family}" style="position:relative;">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-ffav="${f.family}" title="Favorite">♥</button>
          <div class="font-sample" style="font-family:'${f.family}',sans-serif;padding-right:20px;">${f.sample}</div>
          <div class="font-name">${f.name} • ${f.tag || ''}</div>
        </div>`;
      }).join('')}</div>`;
      bindFontClicks();
    }

    function bindFontClicks() {
      body.querySelectorAll('[data-ffav]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('fonts', btn.dataset.ffav);
        drawFonts();
      });
      body.querySelectorAll('[data-ffam]').forEach(card => card.onclick = () => {
        let curSel = IG.getSelected();
        if (!curSel || curSel.type !== 'text') curSel = IG.addTextLayer('IntraGraphic');
        const fam = card.dataset.ffam;
        ensureSingleFontLoaded(fam);
        curSel.font = fam;
        IG.recordRecentFont(fam);
        HUB.pushRecent('fonts', fam);
        IG.requestRender();
        IG.pushHistory();
        drawFonts();
      });
    }

    srchIn.oninput = e => { query = e.target.value.trim(); filterMode = 'all'; drawFonts(); };
    document.getElementById('fpFntClr').onclick = () => { srchIn.value = ''; query = ''; drawFonts(); };
    favBtn.onclick = () => { filterMode = filterMode === 'fav' ? 'all' : 'fav'; drawFonts(); };
    recBtn.onclick = () => { filterMode = filterMode === 'rec' ? 'all' : 'rec'; drawFonts(); };
    tray.querySelectorAll('#fpFontCats .sub-tab').forEach(b => b.onclick = () => {
      activeCat = b.dataset.fc;
      filterMode = 'all';
      tray.querySelectorAll('#fpFontCats .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      drawFonts();
    });

    drawFonts();
    bindDone();
    return true;
  }

  function renderStylesStudio(tray, head, bindDone) {
    let sel = IG.getSelected();
    if (!sel || sel.type !== 'text') sel = IG.addTextLayer('IntraGraphic');
    let sub = 'all'; // all | en | hi | viral | gold | neon | box | comic | my
    let query = '';
    let filterMode = 'all';

    tray.innerHTML = head('𝐁 80 Ready Text Styles (48 Eng + 32 Hindi)') +
      `<div class="scroll-row" style="margin-bottom:7px;">
        <button class="btn sm ${sel.bold ? 'active' : ''}" id="fpsB"><b>B</b></button>
        <button class="btn sm ${sel.italic ? 'active' : ''}" id="fpsI"><i>I</i></button>
        <button class="btn sm ${sel.underline ? 'active' : ''}" id="fpsU"><u>U</u></button>
        <button class="btn sm ${sel.uppercase ? 'active' : ''}" id="fpsAA">AA</button>
        <button class="btn sm ${sel.align === 'left' ? 'active' : ''}" data-fpal="left">⬅</button>
        <button class="btn sm ${sel.align === 'center' ? 'active' : ''}" data-fpal="center">⬌</button>
        <button class="btn sm ${sel.align === 'right' ? 'active' : ''}" data-fpal="right">➡</button>
        <button class="btn sm" id="fpsCopy">📋 Copy</button>
        <button class="btn sm" id="fpsPaste" ${IG.state.copiedStyle ? '' : 'disabled'}>📥 Paste</button>
        <button class="btn sm teal" id="fpsSave">💾 Save</button>
      </div>` +
      HUB.searchBarHtml('Search 80 styles (Gold, Viral, Neon, विवाह, न्यूज़)...', 'fpSt') +
      `<div class="sub-tabs" id="fpStTabs">
        <button class="sub-tab active" data-stcat="all">All (80)</button>
        <button class="sub-tab" data-stcat="en">English (48)</button>
        <button class="sub-tab" data-stcat="hi">Hindi (32)</button>
        <button class="sub-tab" data-stcat="viral">Thumbnail</button>
        <button class="sub-tab" data-stcat="gold">Gold/3D</button>
        <button class="sub-tab" data-stcat="neon">Neon</button>
        <button class="sub-tab" data-stcat="box">Box/News</button>
        <button class="sub-tab" data-stcat="comic">Comic</button>
        <button class="sub-tab" data-stcat="my">My Styles</button>
      </div>
      <div id="fpStBody"></div>`;

    const body = document.getElementById('fpStBody');
    const srchIn = document.getElementById('fpStIn');
    const favBtn = document.getElementById('fpStFavBtn');
    const recBtn = document.getElementById('fpStRecBtn');

    // Quick format buttons
    const refreshFmtBtns = () => {
      const s = IG.getSelected();
      if (!s || s.type !== 'text') return;
      document.getElementById('fpsB').classList.toggle('active', !!s.bold);
      document.getElementById('fpsI').classList.toggle('active', !!s.italic);
      document.getElementById('fpsU').classList.toggle('active', !!s.underline);
      document.getElementById('fpsAA').classList.toggle('active', !!s.uppercase);
      tray.querySelectorAll('[data-fpal]').forEach(b => b.classList.toggle('active', (s.align || 'center') === b.dataset.fpal));
      document.getElementById('fpsPaste').disabled = !IG.state.copiedStyle;
    };
    document.getElementById('fpsB').onclick = () => { const s = IG.getSelected(); if (s?.type === 'text') { s.bold = !s.bold; refreshFmtBtns(); IG.requestRender(); } };
    document.getElementById('fpsI').onclick = () => { const s = IG.getSelected(); if (s?.type === 'text') { s.italic = !s.italic; refreshFmtBtns(); IG.requestRender(); } };
    document.getElementById('fpsU').onclick = () => { const s = IG.getSelected(); if (s?.type === 'text') { s.underline = !s.underline; refreshFmtBtns(); IG.requestRender(); } };
    document.getElementById('fpsAA').onclick = () => { const s = IG.getSelected(); if (s?.type === 'text') { s.uppercase = !s.uppercase; refreshFmtBtns(); IG.requestRender(); } };
    tray.querySelectorAll('[data-fpal]').forEach(b => b.onclick = () => { const s = IG.getSelected(); if (s?.type === 'text') { s.align = b.dataset.fpal; refreshFmtBtns(); IG.requestRender(); } });
    document.getElementById('fpsCopy').onclick = () => {
      const s = IG.getSelected(); if (!s || s.type !== 'text') return;
      const { id, name, text, x, y, ...only } = s;
      IG.state.copiedStyle = JSON.parse(JSON.stringify(only));
      refreshFmtBtns(); IG.showToast('Style copied!');
    };
    document.getElementById('fpsPaste').onclick = () => {
      const s = IG.getSelected(); if (!s || s.type !== 'text' || !IG.state.copiedStyle) return;
      Object.assign(s, JSON.parse(JSON.stringify(IG.state.copiedStyle)));
      IG.requestRender(); IG.pushHistory(); IG.showToast('Style pasted!');
    };
    document.getElementById('fpsSave').onclick = () => {
      const s = IG.getSelected(); if (!s || s.type !== 'text') return;
      const nm = prompt('Save Style Name:', 'My Style ' + ((IG.state.savedStyles || []).length + 1));
      if (!nm) return;
      const { id, name, text, x, y, ...only } = s;
      const entry = { id: 'S_' + Date.now(), name: nm.trim(), style: JSON.parse(JSON.stringify(only)) };
      IG.state.savedStyles.push(entry);
      try {
        const req = indexedDB.open('IntraGraphicDB', 2);
        req.onsuccess = () => { req.result.transaction('styles', 'readwrite').objectStore('styles').put(entry); };
      } catch (_) {}
      IG.showToast('Saved to My Styles!');
      if (sub === 'my') drawStyles();
    };

    function drawStyles() {
      favBtn.classList.toggle('active', filterMode === 'fav');
      recBtn.classList.toggle('active', filterMode === 'rec');

      if (sub === 'my' && !query && filterMode === 'all') {
        const mine = IG.state.savedStyles || [];
        body.innerHTML = mine.length
          ? `<div class="fp-style-grid">${mine.map((m, i) => `
              <div class="fp-style-card" data-myst="${i}">
                <div class="fp-style-prev" style="${styleCardPreviewCss(m.style)}">SAMPLE</div>
                <div class="fp-style-nm">★ ${m.name}</div>
              </div>
            `).join('')}</div>`
          : `<div style="font-size:12px;color:#94A3B8;padding:12px;text-align:center;">No saved styles yet. Design any text and tap <strong>💾 Save</strong> above!</div>`;
        body.querySelectorAll('[data-myst]').forEach(el => el.onclick = () => {
          const cur = IG.getSelected();
          if (!cur || cur.type !== 'text') return;
          Object.assign(cur, JSON.parse(JSON.stringify(mine[Number(el.dataset.myst)].style)));
          IG.requestRender(); IG.pushHistory(); IG.showToast('My Style applied!');
        });
        return;
      }

      let list = READY_TEXT_STYLES;
      if (filterMode === 'fav') {
        const favIds = HUB.favs.text_styles || [];
        list = list.filter(s => favIds.includes(s.id));
      } else if (filterMode === 'rec') {
        const recIds = HUB.getRecents('text_styles');
        list = recIds.map(id => READY_TEXT_STYLES.find(s => s.id === id)).filter(Boolean);
      } else if (query) {
        const q = query.toLowerCase();
        list = list.filter(s => s.name.toLowerCase().includes(q) || s.sample.toLowerCase().includes(q) || s.cat.includes(q) || s.font.toLowerCase().includes(q));
      } else if (sub === 'en' || sub === 'hi') {
        list = list.filter(s => s.lang === sub);
      } else if (sub !== 'all') {
        list = list.filter(s => s.cat === sub);
      }

      // Lazy load fonts visible in this style view
      loadGoogleFamilies([...new Set(list.map(s => s.font))]);

      if (!list.length) {
        body.innerHTML = `<div style="font-size:12px;color:#94A3B8;padding:12px;text-align:center;">No styles matched.</div>`;
        return;
      }

      body.innerHTML = `<div class="fp-style-grid">${list.map(s => {
        const isF = HUB.isFav('text_styles', s.id);
        return `<div class="fp-style-card" data-stid="${s.id}">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-stfav="${s.id}" title="Favorite">♥</button>
          <div class="fp-style-prev" style="${styleCardPreviewCss(s)}">${s.sample}</div>
          <div class="fp-style-nm">${s.name}</div>
        </div>`;
      }).join('')}</div>`;

      body.querySelectorAll('[data-stfav]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('text_styles', btn.dataset.stfav);
        drawStyles();
      });
      body.querySelectorAll('[data-stid]').forEach(card => card.onclick = () => {
        const stDef = READY_TEXT_STYLES.find(x => x.id === card.dataset.stid);
        if (!stDef) return;
        let cur = IG.getSelected();
        if (!cur || cur.type !== 'text') cur = IG.addTextLayer(stDef.sample);
        applyStyleToLayer(cur, stDef);
        HUB.pushRecent('text_styles', stDef.id);
        IG.showToast('Style: ' + stDef.name);
      });
    }

    srchIn.oninput = e => { query = e.target.value.trim(); filterMode = 'all'; drawStyles(); };
    document.getElementById('fpStClr').onclick = () => { srchIn.value = ''; query = ''; drawStyles(); };
    favBtn.onclick = () => { filterMode = filterMode === 'fav' ? 'all' : 'fav'; drawStyles(); };
    recBtn.onclick = () => { filterMode = filterMode === 'rec' ? 'all' : 'rec'; drawStyles(); };
    tray.querySelectorAll('#fpStTabs .sub-tab').forEach(b => b.onclick = () => {
      sub = b.dataset.stcat; filterMode = 'all';
      tray.querySelectorAll('#fpStTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      drawStyles();
    });

    drawStyles();
    bindDone();
    return true;
  }

  let activeLetterSet = 'AZ';
  let activeLetterThemeIdx = 0;

  function renderLettersInner(container) {
    const theme = LETTER_THEMES[activeLetterThemeIdx] || LETTER_THEMES[0];
    const isHindi = activeLetterSet === 'hi_swar' || activeLetterSet === 'hi_vyanjan';
    const fontFam = isHindi ? theme.hiFont : theme.enFont;
    ensureSingleFontLoaded(fontFam);
    const chars = LETTER_SETS[activeLetterSet] || LETTER_SETS.AZ;

    container.innerHTML = `
      <div class="sub-tabs" id="fpLetSets" style="margin-bottom:6px;">
        <button class="sub-tab ${activeLetterSet==='AZ'?'active':''}" data-ls="AZ">A–Z</button>
        <button class="sub-tab ${activeLetterSet==='az'?'active':''}" data-ls="az">a–z</button>
        <button class="sub-tab ${activeLetterSet==='num'?'active':''}" data-ls="num">0–9 &amp; ₹</button>
        <button class="sub-tab ${activeLetterSet==='hi_vyanjan'?'active':''}" data-ls="hi_vyanjan">क–ज्ञ</button>
        <button class="sub-tab ${activeLetterSet==='hi_swar'?'active':''}" data-ls="hi_swar">अ–अः / ०–९</button>
      </div>
      <div class="scroll-row" id="fpLetThemes" style="margin-bottom:7px;">
        ${LETTER_THEMES.map((t, i) => `<button class="btn sm ${i===activeLetterThemeIdx?'active':''}" data-lt="${i}">${t.name}</button>`).join('')}
      </div>
      <div class="fp-letter-grid">
        ${chars.map(ch => `<button class="fp-letter-btn" data-lch="${ch}" style="font-family:'${fontFam}',sans-serif;color:${theme.color};">${ch}</button>`).join('')}
      </div>
    `;

    container.querySelectorAll('[data-ls]').forEach(b => b.onclick = () => {
      activeLetterSet = b.dataset.ls;
      renderLettersInner(container);
    });
    container.querySelectorAll('[data-lt]').forEach(b => b.onclick = () => {
      activeLetterThemeIdx = Number(b.dataset.lt);
      renderLettersInner(container);
    });
    container.querySelectorAll('[data-lch]').forEach(b => b.onclick = () => {
      const ch = b.dataset.lch;
      const t = LETTER_THEMES[activeLetterThemeIdx] || LETTER_THEMES[0];
      const f = (activeLetterSet === 'hi_swar' || activeLetterSet === 'hi_vyanjan') ? t.hiFont : t.enFont;
      const layer = IG.addTextLayer(ch, { fontSize: Math.round(IG.state.width * 0.22) });
      applyStyleToLayer(layer, { ...t, font: f });
      IG.showToast(`Added "${ch}" (${t.name})`);
    });
  }

  function renderLettersStandalone(tray, head, bindDone) {
    tray.innerHTML = head('🔤 Stylish Letters & Glyphs (A–Z, 0–9, क–ज्ञ)') + `<div id="fpLetWrap"></div>`;
    renderLettersInner(document.getElementById('fpLetWrap'));
    bindDone();
    return true;
  }

  /* ==================== 8. HOOK TEXT TAB FOR DIRECT LETTERS BUTTON & 135+ LABEL ==================== */
  const _prevRenderActionStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    _prevRenderActionStrip();
    if (IG.state.activeTab === 'text') {
      // Update "Font (40)" label to "Fonts 135+"
      IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
        if (lb.textContent.trim().startsWith('Font')) lb.textContent = 'Fonts 135+';
        if (lb.textContent.trim() === 'Styles') lb.textContent = 'Styles 80+';
      });
      // Add direct "A-Z / क-ज्ञ" button before Save
      const saveBtn = IG.actionStrip.lastElementChild;
      const letBtn = document.createElement('button');
      letBtn.className = 'act-btn' + (IG.state.activeTool === 'text_letters' ? ' active' : '');
      letBtn.innerHTML = '<span class="ic">🔤</span><span class="lb">A–Z/क–ज्ञ</span>';
      letBtn.onclick = () => IG.openToolTray('text_letters');
      if (saveBtn) IG.actionStrip.insertBefore(letBtn, saveBtn);
      else IG.actionStrip.appendChild(letBtn);
    }
  };

  const _prevOpenToolTray = IG.openToolTray;
  IG.openToolTray = async function (toolId) {
    if (toolId === 'text_letters') {
      if (IG.state.activeTool === 'text_letters') { IG.closeToolTray(); return; }
      IG.state.activeTool = 'text_letters';
      IG.toolTray.classList.add('open');
      IG.renderActionStrip();
      const head = (title) => `<div class="tray-head"><span class="tray-title">${title}</span><button class="tray-done" id="trayDoneBtn">✓ Done</button></div>`;
      const bindDone = () => { const d = document.getElementById('trayDoneBtn'); if (d) d.onclick = () => { IG.pushHistory(); IG.closeToolTray(); }; };
      renderLettersStandalone(IG.toolTray, head, bindDone);
      return;
    }
    return _prevOpenToolTray(toolId);
  };

  /* ==================== 9. REGISTER PACK WITH IG_HUB ==================== */
  HUB.registerPack('fonts-pack', {
    ALL_FONTS,
    FONT_CATS,
    READY_TEXT_STYLES,
    LETTER_SETS,
    ensureSingleFontLoaded,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'text_font') return renderFontsStudio(tray, head, bindDone);
      if (toolId === 'text_style') return renderStylesStudio(tray, head, bindDone);
      if (toolId === 'text_letters') return renderLettersStandalone(tray, head, bindDone);
      return false;
    }
  });

  // Update Text tab strip labels immediately once loaded
  IG.renderActionStrip();
})();
