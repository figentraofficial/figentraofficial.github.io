/* IntraGraphic Pack 6C — elements-pack-3.js
 * 640+ Procedural HD SVG/Canvas Elements registering directly into window.IG_ELEMENTS_REG
 * Categories:
 *   - #Fashion/Dress (100): Male/Female Outfits, Saree, Kurta, Dhoti, Suits, Shoes, Slippers, Watches, Bags, Wedding/Birthday Dresses
 *   - #Beard/Lens/Jewel (80): Beards, Moustaches, Hairstyles, Rare Eye Lenses, Jewelry, Crowns & Body Parts
 *   - #Food/Grocery (100): Fast Food, Desi Food, Tea/Coffee, Fruits, Veggies, Utensils & Full Grocery Pack (Dal, Atta, Oil, Baskets)
 *   - #Animals/Dino (100): Animals, Birds, Insects/Bees/Creepers, Dinosaurs & Extinct Creatures (T-Rex, Raptor, Mammoth)
 *   - #Nature/Wonders (80): Trees, Tulsi, Flowers, Waterfalls, Mountains, Palaces/Huts & World Wonders/Landmarks
 *   - #Home/Vehicles (80): Furniture, AC/TV/Wi-Fi/Doors, Vehicles/Trains/Planes/JCB, Schools/Hospitals & Farmers/Tools/Electricity
 *   - #Kids/Sports (100): Kids, Toys, School Items, Cricket, Football, Gym, Trophies, Medals & Esports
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
      id: `el3_${uidN++}`, cat, name,
      tags: (name + ' ' + cat + ' ' + tags).toLowerCase(),
      kind: 'svg', svg: REG.svgWrap(vb, body)
    });
  };
  const addEmo = (cat, name, emoji, tags = '') => {
    out.push({
      id: `el3_${uidN++}`, cat, name,
      tags: (name + ' ' + cat + ' ' + tags).toLowerCase(),
      kind: 'emoji', emoji
    });
  };

  /* ==================== 1. #FASHION/DRESS (100 Items) ==================== */
  const dressCols = [
    ['Black', '#18181B', '#3F3F46', '#FACC15'],
    ['Royal Red', '#DC2626', '#7F1D1D', '#FEF08A'],
    ['Navy Blue', '#1E3A8A', '#0F172A', '#38BDF8'],
    ['White', '#F8FAFC', '#CBD5E1', '#0F172A'],
    ['Gold', '#D97706', '#78350F', '#FEF08A'],
    ['Pink', '#EC4899', '#831843', '#FCE7F3'],
    ['Emerald', '#059669', '#064E3B', '#A7F3D0'],
    ['Saffron', '#EA580C', '#7C2D12', '#FEF08A']
  ];
  const outfitBuilders = [
    ['Blazer Suit', (c1, c2, ac) => `<path d="M28 148 L36 52 L60 32 L80 56 L100 32 L124 52 L132 148 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><polygon points="62,34 80,82 98,34" fill="#FFFFFF"/><polygon points="75,44 85,44 87,96 80,106 73,96" fill="${ac}"/><circle cx="80" cy="118" r="4" fill="${ac}"/>`, 'suit blazer coat formal male'],
    ['T-Shirt', (c1, c2, ac) => `<path d="M16 64 L44 28 L64 34 Q80 46 96 34 L116 28 L144 64 L124 80 L114 68 L114 146 L46 146 L46 68 L36 80 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><rect x="60" y="72" width="40" height="8" rx="4" fill="${ac}"/>`, 'tshirt casual tee shirt'],
    ['Kurta Desi', (c1, c2, ac) => `<path d="M24 72 L46 28 L66 32 Q80 42 94 32 L114 28 L136 72 L120 84 L112 72 L112 148 L48 148 L48 72 L40 84 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><line x1="80" y1="38" x2="80" y2="88" stroke="${ac}" stroke-width="5"/><circle cx="80" cy="52" r="3" fill="#FFF"/><circle cx="80" cy="66" r="3" fill="#FFF"/><circle cx="80" cy="80" r="3" fill="#FFF"/>`, 'kurta indian ethnic wedding male'],
    ['Bridal Lehenga/Saree', (c1, c2, ac) => `<path d="M56 26 L104 26 L98 62 L62 62 Z" fill="${c1}" stroke="${ac}" stroke-width="3"/><path d="M62 66 L98 66 L132 148 L28 148 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><path d="M36 136 L124 136" stroke="${ac}" stroke-width="8"/><path d="M58 26 L126 118 L114 128 L52 36 Z" fill="${ac}" opacity="0.85"/>`, 'saree lehenga bridal dress female wedding'],
    ['Party Gown', (c1, c2, ac) => `<path d="M58 24 L102 24 L94 64 L66 64 Z" fill="${c1}" stroke="${c2}" stroke-width="3"/><path d="M66 64 L94 64 L138 148 Q80 156 22 148 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><rect x="64" y="60" width="32" height="10" rx="5" fill="${ac}"/>`, 'gown dress birthday female fashion'],
    ['Sneaker Shoe', (c1, c2, ac) => `<path d="M18 104 L26 62 L58 62 L78 82 L134 86 Q148 90 146 114 L18 114 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><rect x="16" y="110" width="132" height="16" rx="6" fill="#FFFFFF" stroke="${c2}" stroke-width="3"/><path d="M44 94 Q78 84 114 98" stroke="${ac}" stroke-width="6" fill="none" stroke-linecap="round"/>`, 'shoe sneaker footwear fashion'],
    ['Luxury Watch', (c1, c2, ac) => `<rect x="62" y="10" width="36" height="140" rx="8" fill="${c2}" stroke="${c1}" stroke-width="3"/><circle cx="80" cy="80" r="34" fill="${c1}" stroke="${ac}" stroke-width="6"/><circle cx="80" cy="80" r="24" fill="#0F172A"/><line x1="80" y1="80" x2="80" y2="62" stroke="${ac}" stroke-width="4" stroke-linecap="round"/><line x1="80" y1="80" x2="94" y2="80" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`, 'watch wrist timepiece luxury'],
    ['Sunglasses', (c1, c2, ac) => `<rect x="14" y="54" width="58" height="44" rx="14" fill="${c1}" stroke="${ac}" stroke-width="5"/><rect x="88" y="54" width="58" height="44" rx="14" fill="${c1}" stroke="${ac}" stroke-width="5"/><path d="M72 68 Q80 60 88 68" stroke="${ac}" stroke-width="5" fill="none"/><line x1="24" y1="64" x2="40" y2="86" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="4"/>`, 'sunglasses shades eyewear goggles']
  ];
  dressCols.forEach(([cn, c1, c2, ac]) => {
    outfitBuilders.forEach(([on, fn, tags]) => {
      addSvg('fashion', `${cn} ${on}`, '160 160', fn(c1, c2, ac), 'fashion dressing ' + cn + ' ' + tags);
    });
  });
  // + 36 Fashion, Footwear, Traditional, Shorts, Swimwear/Catalog & Accessory Emojis = 64 + 36 = 100!
  const fashionEmojis = [
    ['Sari / Saree','🥻','saree indian female'],['Dhoti / Shorts','🩳','shorts dhoti'],['Jeans Denim','👖','jeans pants'],['Dress Shirt','👔','shirt tie formal'],
    ['T-Shirt','👕','tshirt casual'],['Coat Jacket','🧥','coat winter jacket'],['Lab Coat','🥼','doctor coat'],['Safety Vest','🦺','construction vest'],
    ['Kimono / Robe','👘','robe ethnic'],['Evening Dress','👗','dress female'],['One-Piece Swimwear','🩱','swimwear catalog'],['Bikini Swimwear','🩲','swimwear innerwear catalog'],
    ['Briefs Catalog','🩲','innerwear catalog'],['Socks Pair','🧦','socks footwear'],['Running Shoe','👟','shoes sneaker'],['Dress Shoe','👞','formal shoes'],
    ['Hiking Boot','🥾','boots shoes'],['Flat Shoe','🥿','slipper sandal female'],['High Heel','👠','heels shoes female'],['Sandal','👡','sandal slipper'],
    ['Flip Flop Slipper','🩴','chappal slipper'],['Ballet Shoe','🩰','shoes dance'],['Cap Hat','🧢','cap hat'],['Top Hat','🎩','hat formal'],
    ['Graduation Cap','🎓','student cap'],['Woman Hat','👒','sun hat'],['Scarf','🧣','winter scarf'],['Gloves','🧤','winter gloves'],
    ['Handbag','👜','bag purse female'],['Clutch Bag','👝','purse bag'],['Backpack','🎒','school bag'],['Shopping Bags','🛍️','shopping store'],
    ['Glasses','👓','specs eyewear'],['Sunglasses','🕶️','shades goggles'],['Necktie','👔','tie office'],['Wristwatch','⌚','watch time']
  ];
  fashionEmojis.forEach(([nm, em, tags]) => addEmo('fashion', nm, em, 'fashion dress ' + tags));

  /* ==================== 2. #BEARD/LENS/JEWEL — FACE RETOUCH KIT, RARE EYE LENSES, JEWELRY & BODY PARTS (80 Items) ==================== */
  // 20 Rare Eye Lenses (Glowing, Sharing-style, Galaxy, Cat, Diamond, Dual-Color)
  const lensList = [
    ['Ocean Blue Lens', '#38BDF8', '#0369A1', 'ring'],
    ['Emerald Green Lens', '#4ADE80', '#15803D', 'ring'],
    ['Crimson Red Lens', '#EF4444', '#7F1D1D', 'star'],
    ['Golden Amber Lens', '#FACC15', '#B45309', 'ring'],
    ['Violet Galaxy Lens', '#C084FC', '#581C87', 'star'],
    ['Ice White Lens', '#F8FAFC', '#64748B', 'ring'],
    ['Neon Cyan Lens', '#22D3EE', '#0E7490', 'target'],
    ['Demon Red Target', '#DC2626', '#450A0A', 'target'],
    ['Cat Eye Gold', '#F59E0B', '#78350F', 'cat'],
    ['Cat Eye Green', '#22C55E', '#14532D', 'cat'],
    ['Cat Eye Cyan', '#06B6D4', '#083344', 'cat'],
    ['Pink Rose Lens', '#F472B6', '#9D174D', 'ring'],
    ['Dual Blue-Gold', '#38BDF8', '#FACC15', 'star'],
    ['Dual Red-Purple', '#EF4444', '#9333EA', 'target'],
    ['Flame Orange Lens', '#F97316', '#9A3412', 'star'],
    ['Pure Silver Lens', '#E2E8F0', '#334155', 'target'],
    ['Midnight Indigo', '#6366F1', '#1E1B4B', 'ring'],
    ['Toxic Lime Lens', '#84CC16', '#365314', 'cat'],
    ['Magenta Glow Lens', '#E879F9', '#701A75', 'star'],
    ['Diamond Crystal', '#BAE6FD', '#0284C7', 'star']
  ];
  lensList.forEach(([nm, c1, c2, style], i) => {
    const gid = `ln_${i}`;
    let iris = `<circle cx="60" cy="60" r="16" fill="#020617"/>`;
    if (style === 'cat') iris = `<ellipse cx="60" cy="60" rx="7" ry="26" fill="#020617"/>`;
    else if (style === 'target') iris = `<circle cx="60" cy="60" r="34" fill="none" stroke="#020617" stroke-width="3"/><circle cx="60" cy="60" r="22" fill="none" stroke="#020617" stroke-width="3"/><circle cx="60" cy="60" r="11" fill="#020617"/>`;
    else if (style === 'star') iris = `<polygon points="60,26 68,50 94,60 68,70 60,94 52,70 26,60 52,50" fill="#020617"/>`;
    const b = `<defs><radialGradient id="${gid}"><stop offset="0%" stop-color="${c1}"/><stop offset="70%" stop-color="${c2}"/><stop offset="100%" stop-color="#020617"/></radialGradient></defs>
      <circle cx="60" cy="60" r="52" fill="url(#${gid})" stroke="#0F172A" stroke-width="5"/>
      ${iris}
      <circle cx="44" cy="42" r="9" fill="#FFFFFF" opacity="0.85"/><circle cx="76" cy="74" r="4" fill="#FFFFFF" opacity="0.6"/>`;
    addSvg('facekit', nm, '120 120', b, 'rare eye lens contact iris retouch');
  });

  // 20 Beards, Moustaches & Hairstyles (Overlay PNGs for Face Retouch!)
  const hairCols = [['Black','#111827'], ['Dark Brown','#451A03'], ['Silver Grey','#94A3B8'], ['Golden','#D97706']];
  const beardStyles = [
    ['Full Royal Beard', (c) => `<path d="M22 36 Q26 108 80 126 Q134 108 138 36 L124 36 Q116 74 80 74 Q44 74 36 36 Z" fill="${c}"/><ellipse cx="80" cy="84" rx="22" ry="8" fill="#000" opacity="0.22"/>`, 'beard dadhi face'],
    ['Desi Rajwadi Moustache', (c) => `<path d="M80 62 Q62 44 36 58 Q16 68 12 46 Q24 88 58 76 Q72 72 80 66 Q88 72 102 76 Q136 88 148 46 Q144 68 124 58 Q98 44 80 62 Z" fill="${c}"/>`, 'moustache mooch desi'],
    ['Classic Handlebar', (c) => `<path d="M80 64 Q56 46 28 66 Q18 74 28 80 Q56 72 80 68 Q104 72 132 80 Q142 74 132 66 Q104 46 80 64 Z" fill="${c}"/>`, 'moustache mooch'],
    ['Goatee Beard', (c) => `<path d="M46 48 Q80 34 114 48 L108 98 Q80 122 52 98 Z" fill="${c}"/><ellipse cx="80" cy="70" rx="18" ry="10" fill="#FFF" opacity="0.18"/>`, 'goatee beard'],
    ['Spiky Hair Overlay', (c) => `<path d="M22 92 Q20 42 52 24 L62 42 L82 14 L96 40 L118 22 Q142 46 138 92 Q112 68 80 68 Q48 68 22 92 Z" fill="${c}"/>`, 'hairstyle hair boy']
  ];
  hairCols.forEach(([cn, col]) => {
    beardStyles.forEach(([bn, fn, tags]) => {
      addSvg('facekit', `${cn} ${bn}`, '160 140', fn(col), 'retouch makeup ' + cn + ' ' + tags);
    });
  });

  // 20 Crowns, Tiaras & Royal Jewelry (Gold, Diamond, Rose Gold, Emerald, Ruby)
  const jewCols = [['Gold','#FACC15','#B45309'], ['Diamond','#E0F2FE','#38BDF8'], ['Ruby','#F87171','#B91C1C'], ['Emerald','#4ADE80','#047857'], ['Rose Gold','#FDA4AF','#BE185D']];
  jewCols.forEach(([jn, c1, c2]) => {
    addSvg('facekit', `${jn} King Crown`, '160 110', `<path d="M16 92 L28 30 L56 58 L80 16 L104 58 L132 30 L144 92 Z" fill="${c1}" stroke="${c2}" stroke-width="5"/><rect x="16" y="88" width="128" height="14" rx="5" fill="${c2}"/><circle cx="80" cy="64" r="8" fill="#FFF"/><circle cx="48" cy="70" r="6" fill="#FFF"/><circle cx="112" cy="70" r="6" fill="#FFF"/>`, 'crown taj royal king');
    addSvg('facekit', `${jn} Bridal Necklace`, '160 120', `<path d="M20 20 Q80 112 140 20" fill="none" stroke="${c1}" stroke-width="10" stroke-linecap="round"/><path d="M32 24 Q80 96 128 24" fill="none" stroke="${c2}" stroke-width="4" stroke-dasharray="8,6"/><polygon points="80,72 94,94 80,114 66,94" fill="${c1}" stroke="${c2}" stroke-width="3"/>`, 'necklace jewelry bridal haar');
    addSvg('facekit', `${jn} Jhumka Earring`, '100 140', `<circle cx="50" cy="24" r="14" fill="${c1}" stroke="${c2}" stroke-width="4"/><path d="M22 88 Q50 34 78 88 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><g fill="${c2}"><circle cx="28" cy="98" r="5"/><circle cx="42" cy="102" r="5"/><circle cx="58" cy="102" r="5"/><circle cx="72" cy="98" r="5"/></g>`, 'earring jhumka jewelry');
    addSvg('facekit', `${jn} Royal Ring`, '120 120', `<circle cx="60" cy="72" r="34" fill="none" stroke="${c1}" stroke-width="10"/><polygon points="60,12 80,34 60,52 40,34" fill="${c1}" stroke="${c2}" stroke-width="3"/>`, 'ring jewelry wedding');
  });

  // 20 Body Parts & Beauty Makeup Emojis = 20 + 20 + 20 + 20 = 80!
  const bodyEmojis = [
    ['Eye Realistic','👁️','body eye'],['Eyes Pair','👀','body eyes'],['Lips Red','👄','body lips makeup'],['Kiss Mark','💋','lips lipstick'],
    ['Nose','👃','body nose'],['Ear','👂','body ear'],['Hand Open','✋','body hand'],['Point Finger','👉','body hand'],
    ['Bicep Muscle','💪','body gym muscle'],['Leg','🦵','body leg'],['Foot','🦶','body foot'],['Brain','🧠','body brain'],
    ['Lipstick','💄','makeup beauty'],['Nail Polish','💅','makeup beauty'],['Mirror','🪞','makeup beauty'],['Crown','👑','jewelry crown'],
    ['Diamond Ring','💍','jewelry ring'],['Gem Stone','💎','jewelry diamond'],['Haircut','💇','hair salon'],['Beard Man','🧔','beard hair']
  ];
  bodyEmojis.forEach(([nm, em, tags]) => addEmo('facekit', nm, em, 'body makeup jewelry ' + tags));

  /* ==================== 3. #FOOD/GROCERY (100 Items — Fast Food, Desi Food, Fruits, Veggies, Utensils & Full Grocery) ==================== */
  // 24 Custom Grocery & Shop Pack SVGs (Atta, Dal, Rice, Oil, Masala, Milk, Basket, Offer Tags)
  const grocPacks = [
    ['Atta 10kg Bag', 'ATTA', '#FEF3C7', '#B45309', 'grocery atta flour'],
    ['Basmati Rice 5kg', 'RICE', '#EFF6FF', '#1D4ED8', 'grocery chawal rice'],
    ['Toor Dal 1kg', 'DAL', '#FEF9C3', '#CA8A04', 'grocery dal lentils'],
    ['Mustard Oil 1L', 'OIL', '#FEF08A', '#EA580C', 'grocery tel oil'],
    ['Garam Masala', 'MASALA', '#FEE2E2', '#DC2626', 'grocery spices masala'],
    ['Pure Desi Ghee', 'GHEE', '#FFFBEB', '#D97706', 'grocery ghee dairy'],
    ['Fresh Milk 1L', 'MILK', '#F0F9FF', '#0284C7', 'grocery dudh milk'],
    ['Sugar 1kg Pack', 'SUGAR', '#F8FAFC', '#475569', 'grocery cheeni sugar'],
    ['Tea Leaves Pack', 'CHAI', '#ECFDF5', '#059669', 'grocery chai tea'],
    ['Biscuit Pack', 'COOKIES', '#FFF7ED', '#EA580C', 'grocery snacks biscuit'],
    ['Detergent Surf', 'WASH', '#EFF6FF', '#2563EB', 'grocery soap surf'],
    ['Bath Soap Bar', 'SOAP', '#FDF2F8', '#EC4899', 'grocery soap']
  ];
  grocPacks.forEach(([nm, lbl, c1, c2, tags]) => {
    addSvg('food', nm, '140 160', `<rect x="22" y="24" width="96" height="122" rx="14" fill="${c1}" stroke="${c2}" stroke-width="5"/><rect x="22" y="14" width="96" height="18" rx="6" fill="${c2}"/><rect x="34" y="56" width="72" height="44" rx="8" fill="${c2}"/><text x="70" y="85" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="18" fill="#FFF">${lbl}</text>`, tags);
    addSvg('food', `${lbl} Offer Tag`, '160 90', `<polygon points="10,14 128,14 152,45 128,76 10,76" fill="${c2}" stroke="${c1}" stroke-width="4"/><circle cx="128" cy="45" r="7" fill="${c1}"/><text x="68" y="53" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFF">${lbl}</text>`, 'offer price tag ' + tags);
  });
  // + 76 Food, Fruits, Vegetables, Tea/Drinks & Utensils Emojis = 24 + 76 = 100!
  const foodEmojis = [
    ['Burger','🍔','fast food burger'],['Pizza','🍕','fast food pizza'],['French Fries','🍟','fast food fries'],['Hot Dog','🌭','fast food'],
    ['Sandwich','🥪','snack'],['Taco','🌮','snack'],['Burrito Wrap','🌯','roll wrap'],['Samosa / Dumpling','🥟','samosa snack desi'],
    ['Curry Rice','🍛','desi food thali'],['Biryani / Paella','🥘','biryani desi food'],['Noodles','🍜','chowmein noodles'],['Spaghetti','🍝','pasta'],
    ['Fried Rice','🍚','rice chawal'],['Flatbread Roti','🫓','roti naan paratha'],['Bread Loaf','🍞','bread grocery'],['Croissant','🥐','bakery'],
    ['Birthday Cake','🎂','bakery cake'],['Cake Slice','🍰','bakery pastry'],['Cupcake','🧁','bakery'],['Donut','🍩','bakery'],
    ['Cookie','🍪','bakery biscuit'],['Chocolate','🍫','sweet'],['Ice Cream','🍨','dessert'],['Soft Serve','🍦','ice cream'],
    ['Chai / Hot Tea','☕','chai tea coffee'],['Teacup Green','🍵','tea chai'],['Cold Drink','🥤','drink juice'],['Juice Box','🧃','juice drink'],
    ['Milk Glass','🥛','milk dairy'],['Honey Jar','🍯','honey grocery'],['Salt Shaker','🧂','salt grocery'],['Butter','🧈','butter dairy'],
    ['Cheese','🧀','paneer cheese'],['Eggs','🥚','egg grocery'],['Red Apple','🍎','fruit apple'],['Green Apple','🍏','fruit'],
    ['Mango','🥭','fruit mango'],['Banana','🍌','fruit banana'],['Grapes','🍇','fruit grapes'],['Watermelon','🍉','fruit'],
    ['Orange','🍊','fruit orange'],['Lemon','🍋','lemon nimbu'],['Strawberry','🍓','fruit'],['Cherries','🍒','fruit'],
    ['Peach','🍑','fruit'],['Pineapple','🍍','fruit'],['Coconut','🥥','fruit coconut'],['Kiwi','🥝','fruit'],
    ['Tomato','🍅','vegetable tamatar'],['Potato','🥔','vegetable aloo'],['Onion','🧅','vegetable pyaz'],['Garlic','🧄','vegetable lahsun'],
    ['Carrot','🥕','vegetable gajar'],['Corn','🌽','vegetable bhutta'],['Hot Pepper Chilli','🌶️','mirchi spice'],['Bell Pepper','🫑','shimla mirch'],
    ['Cucumber','🥒','kheera vegetable'],['Leafy Greens','🥬','palak vegetable'],['Broccoli','🥦','vegetable'],['Mushroom','🍄','vegetable'],
    ['Eggplant Brinjal','🍆','baingan vegetable'],['Peanuts','🥜','dry fruit peanut'],['Ginger','🫚','adrak grocery'],['Beans','🫘','dal rajma grocery'],
    ['Shopping Cart','🛒','grocery supermarket'],['Shopping Basket','🧺','grocery basket'],['Cooking Pot','🍲','utensil bartan'],['Frying Pan','🍳','utensil bartan'],
    ['Plate Fork Knife','🍽️','utensil plate'],['Spoon','🥄','utensil spoon'],['Kitchen Knife','🔪','utensil knife'],['Bowl Spoon','🥣','utensil bowl'],
    ['Jar Bottle','🫙','grocery jar'],['Bento Box','🍱','tiffin food'],['Popcorn','🍿','snack movie'],['Sweet Ladoo','🍡','mithai sweet']
  ];
  foodEmojis.forEach(([nm, em, tags]) => addEmo('food', nm, em, 'food grocery ' + tags));

  /* ==================== 4. #ANIMALS/DINO (100 Items — Animals, Birds, Insects/Bees/Creepers & Dinosaurs/Extinct) ==================== */
  // 20 Custom Dinosaur & Extinct Creature Vector Stickers (T-Rex, Triceratops, Stego, Raptor, Bronto, Pterodactyl, Mammoth, Sabertooth)
  const dinoColors = [['Jungle Green','#16A34A','#14532D'], ['Volcano Red','#DC2626','#7F1D1D'], ['Amber Gold','#D97706','#78350F'], ['Cyber Blue','#0284C7','#0C4A6E']];
  const dinoShapes = [
    ['T-Rex Roar', (c1, c2) => `<path d="M24 126 L56 106 L64 62 Q70 28 104 28 L138 36 L138 56 L108 56 L132 68 L102 74 L92 108 L102 140 L84 140 L76 116 L58 140 L40 140 L52 114 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><circle cx="106" cy="40" r="4" fill="#FEF08A"/>`, 'dinosaur trex extinct'],
    ['Triceratops', (c1, c2) => `<path d="M24 114 Q36 66 86 68 L104 42 L116 66 L144 58 L136 88 L148 96 L122 106 L118 136 L100 136 L98 112 L58 112 L52 136 L34 136 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><circle cx="116" cy="80" r="4" fill="#FEF08A"/>`, 'dinosaur triceratops extinct'],
    ['Brontosaurus', (c1, c2) => `<path d="M22 130 Q36 92 78 92 L106 32 Q114 16 132 22 Q144 26 136 38 L120 42 L100 104 L106 138 L88 138 L82 114 L52 114 L46 138 L28 138 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><circle cx="128" cy="28" r="3.5" fill="#FEF08A"/>`, 'dinosaur brontosaurus longneck'],
    ['Pterodactyl Fly', (c1, c2) => `<path d="M12 52 Q52 24 80 62 Q108 24 148 52 L116 86 L88 78 L80 116 L72 78 L44 86 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><polygon points="80,62 98,38 72,48" fill="${c2}"/>`, 'dinosaur pterodactyl flying'],
    ['Woolly Mammoth', (c1, c2) => `<path d="M32 136 L36 74 Q42 36 86 36 Q124 36 126 76 L126 136 L104 136 L102 108 L62 108 L58 136 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><path d="M122 80 Q148 92 146 62" fill="none" stroke="#FEF3C7" stroke-width="8" stroke-linecap="round"/><circle cx="106" cy="64" r="4" fill="#FEF08A"/>`, 'extinct mammoth ice age']
  ];
  dinoColors.forEach(([cn, c1, c2]) => {
    dinoShapes.forEach(([dn, fn, tags]) => addSvg('animals', `${cn} ${dn}`, '160 150', fn(c1, c2), tags));
  });
  // + 80 Animals, Birds, Insects, Creepers & Sea Creatures = 20 + 80 = 100!
  const animalEmojis = [
    ['Lion','🦁','animal wild'],['Tiger','🐯','animal wild'],['Leopard','🐆','animal'],['Elephant','🐘','animal'],['Cow','🐄','animal farm'],
    ['Buffalo','🐃','animal farm'],['Horse','🐎','animal'],['Unicorn','🦄','fantasy animal'],['Zebra','🦓','animal'],['Deer','🦌','animal'],
    ['Camel','🐪','animal'],['Giraffe','🦒','animal'],['Rhino','🦏','animal'],['Hippo','🦛','animal'],['Bear','🐻','animal'],
    ['Panda','🐼','animal'],['Wolf','🐺','animal'],['Fox','🦊','animal'],['Dog','🐶','pet animal'],['Cat','🐱','pet animal'],
    ['Monkey','🐒','animal'],['Gorilla','🦍','animal'],['Rabbit','🐇','animal'],['Squirrel','🐿️','animal'],['Mouse','🐭','animal'],
    ['Goat','🐐','animal farm'],['Sheep','🐑','animal farm'],['Pig','🐖','animal'],['Kangaroo','🦘','animal'],['Bat','🦇','animal night'],
    ['T-Rex Dino','🦖','dinosaur extinct'],['Sauropod Dino','🦕','dinosaur extinct'],['Dragon','🐉','fantasy creature'],['Crocodile','🐊','reptile creeper'],
    ['Snake','🐍','snake creeper'],['Lizard','🦎','creeper reptile'],['Turtle','🐢','reptile'],['Frog','🐸','amphibian'],
    ['Peacock','🦚','bird india'],['Eagle','🦅','bird'],['Parrot','🦜','bird'],['Owl','🦉','bird night'],
    ['Dove','🕊️','bird peace'],['Swan','🦢','bird'],['Duck','🦆','bird'],['Flamingo','🦩','bird'],
    ['Rooster','🐓','bird farm'],['Chick','🐤','bird'],['Penguin','🐧','bird'],['Sparrow','🐦','bird'],
    ['Crow','🐦‍⬛','bird'],['Phoenix','🐦‍🔥','fantasy bird'],['Butterfly','🦋','insect'],['Honeybee','🐝','bee insect'],
    ['Ladybug','🐞','insect'],['Ant','🐜','insect'],['Spider','🕷️','insect creeper'],['Spider Web','🕸️','creeper horror'],
    ['Scorpion','🦂','creeper insect'],['Mosquito','🦟','insect'],['Beetle','🪲','insect'],['Cockroach','🪳','insect'],
    ['Caterpillar','🐛','creeper insect'],['Snail','🐌','creeper'],['Worm','🪱','creeper'],['Cricket Insect','🦗','insect'],
    ['Shark','🦈','sea animal'],['Whale','🐋','sea animal'],['Dolphin','🐬','sea animal'],['Octopus','🐙','sea animal'],
    ['Fish','🐟','sea animal'],['Tropical Fish','🐠','sea animal'],['Crab','🦀','sea animal'],['Lobster','🦞','sea animal'],
    ['Shrimp','🦐','sea animal'],['Jellyfish','🪼','sea animal'],['Paw Prints','🐾','animal pet'],['Feather','🪶','bird wing'],
    ['Mammoth','🦣','extinct animal'],['Dodo Extinct','🦤','extinct bird']
  ];
  animalEmojis.forEach(([nm, em, tags]) => addEmo('animals', nm, em, 'animal ' + tags));

  /* ==================== 5. #NATURE/WONDERS (80 Items — Trees, Tulsi, Flowers, Waterfalls, Mountains, Wonders & Palaces) ==================== */
  // 20 Custom Vector Landmarks, Palaces, Huts, Tulsi Pot & Waterfalls
  addSvg('nature', 'Taj Mahal Wonder', '180 140', `<rect x="16" y="114" width="148" height="16" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/><rect x="44" y="64" width="92" height="50" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/><path d="M64 64 Q90 12 116 64 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/><line x1="90" y1="12" x2="90" y2="26" stroke="#D97706" stroke-width="3"/><path d="M74 114 L74 86 Q90 68 106 86 L106 114 Z" fill="#1E293B"/><rect x="24" y="46" width="10" height="68" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/><rect x="146" y="46" width="10" height="68" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>`, 'taj mahal india wonder landmark');
  addSvg('nature', 'India Gate Monument', '160 150', `<rect x="22" y="128" width="116" height="14" fill="#D97706"/><rect x="34" y="28" width="92" height="100" fill="#F59E0B" stroke="#78350F" stroke-width="3"/><rect x="26" y="18" width="108" height="16" fill="#B45309"/><path d="M58 128 L58 76 Q80 50 102 76 L102 128 Z" fill="#0F172A"/>`, 'india gate delhi monument landmark');
  addSvg('nature', 'Sacred Tulsi Plant', '140 160', `<polygon points="40,148 100,148 110,92 30,92" fill="#C2410C" stroke="#7C2D12" stroke-width="4"/><rect x="24" y="82" width="92" height="14" rx="4" fill="#EA580C" stroke="#7C2D12" stroke-width="3"/><text x="70" y="128" text-anchor="middle" font-size="22" fill="#FEF08A">ॐ</text><path d="M70 82 L70 32" stroke="#15803D" stroke-width="5"/><ellipse cx="52" cy="58" rx="18" ry="9" fill="#22C55E" transform="rotate(-25 52 58)"/><ellipse cx="88" cy="58" rx="18" ry="9" fill="#22C55E" transform="rotate(25 88 58)"/><ellipse cx="54" cy="36" rx="15" ry="8" fill="#4ADE80" transform="rotate(-35 54 36)"/><ellipse cx="86" cy="36" rx="15" ry="8" fill="#4ADE80" transform="rotate(35 86 36)"/><ellipse cx="70" cy="20" rx="9" ry="14" fill="#16A34A"/>`, 'tulsi plant tree sacred hindu');
  addSvg('nature', 'Village Hut Jhopdi', '180 140', `<polygon points="14,76 90,18 166,76" fill="#D97706" stroke="#78350F" stroke-width="4"/><rect x="34" y="76" width="112" height="54" fill="#FDE68A" stroke="#92400E" stroke-width="4"/><rect x="74" y="92" width="32" height="38" rx="4" fill="#78350F"/>`, 'hut jhopdi village house');
  addSvg('nature', 'Royal Mahal Palace', '180 140', `<rect x="20" y="64" width="140" height="66" fill="#FEF3C7" stroke="#B45309" stroke-width="4"/><path d="M64 64 Q90 16 116 64 Z" fill="#D97706" stroke="#78350F" stroke-width="3"/><path d="M24 64 Q40 34 56 64 Z" fill="#F59E0B" stroke="#78350F" stroke-width="3"/><path d="M124 64 Q140 34 156 64 Z" fill="#F59E0B" stroke="#78350F" stroke-width="3"/><path d="M74 130 L74 96 Q90 80 106 96 L106 130 Z" fill="#78350F"/>`, 'palace mahal royal fort');
  addSvg('nature', 'Waterfall Cascade', '160 160', `<path d="M10 150 L48 36 L112 36 L150 150 Z" fill="#475569"/><rect x="58" y="36" width="44" height="106" fill="#38BDF8"/><g stroke="#FFFFFF" stroke-width="4" opacity="0.75"><line x1="68" y1="42" x2="68" y2="132"/><line x1="80" y1="48" x2="80" y2="136"/><line x1="92" y1="42" x2="92" y2="132"/></g><ellipse cx="80" cy="142" rx="58" ry="14" fill="#BAE6FD"/>`, 'waterfall jharna river nature');
  addSvg('nature', 'Eiffel Tower Paris', '140 160', `<path d="M70 10 L78 68 L114 148 L92 148 L80 116 Q70 102 60 116 L48 148 L26 148 L62 68 Z" fill="#64748B" stroke="#1E293B" stroke-width="3"/><line x1="48" y1="92" x2="92" y2="92" stroke="#1E293B" stroke-width="5"/><line x1="58" y1="62" x2="82" y2="62" stroke="#1E293B" stroke-width="4"/>`, 'eiffel tower paris wonder landmark');
  addSvg('nature', 'Pyramids of Giza', '180 120', `<polygon points="10,108 72,22 134,108" fill="#F59E0B" stroke="#92400E" stroke-width="3"/><polygon points="72,22 134,108 92,108" fill="#B45309" opacity="0.45"/><polygon points="86,108 132,44 174,108" fill="#FBBF24" stroke="#92400E" stroke-width="3"/>`, 'pyramid egypt wonder landmark');
  addSvg('nature', 'Banyan Green Tree', '140 160', `<rect x="58" y="88" width="24" height="62" rx="6" fill="#78350F"/><circle cx="70" cy="56" r="38" fill="#16A34A"/><circle cx="44" cy="70" r="26" fill="#15803D"/><circle cx="96" cy="70" r="26" fill="#22C55E"/>`, 'tree ped nature green');
  addSvg('nature', 'Snow Mountain Peak', '180 130', `<polygon points="12,120 90,14 168,120" fill="#475569" stroke="#1E293B" stroke-width="3"/><polygon points="90,14 114,48 98,42 90,54 80,42 66,48" fill="#FFFFFF"/>`, 'mountain pahad snow himalaya');
  // 10 more nature/flower vectors
  const flCols = [['Red Rose','#EF4444','#991B1B'], ['Pink Lotus','#F472B6','#BE185D'], ['Marigold Orange','#F97316','#C2410C'], ['Sunflower','#FACC15','#78350F'], ['White Jasmine','#FFFFFF','#94A3B8']];
  flCols.forEach(([fn, c1, c2]) => {
    addSvg('nature', `${fn} Blossom`, '120 120', `${[0,60,120,180,240,300].map(a=>`<ellipse cx="60" cy="30" rx="14" ry="24" fill="${c1}" stroke="${c2}" stroke-width="2" transform="rotate(${a} 60 60)"/>`).join('')}<circle cx="60" cy="60" r="14" fill="${c2}"/>`, 'flower phool nature');
    addSvg('nature', `${fn} Garland`, '200 80', `<path d="M12 20 Q100 82 188 20" fill="none" stroke="#15803D" stroke-width="6"/>${[26,56,86,114,144,174].map((x,i)=>`<circle cx="${x}" cy="${28 + Math.sin((i/5)*Math.PI)*30}" r="12" fill="${c1}" stroke="${c2}" stroke-width="2"/>`).join('')}`, 'garland mala wedding flower');
  });
  // + 60 Nature, Trees, Flowers, Weather, Houses & Landmarks Emojis = 20 + 60 = 80!
  const natEmojis = [
    ['Deciduous Tree','🌳','tree nature'],['Evergreen Tree','🌲','tree pine'],['Palm Tree','🌴','tree palm'],['Cactus','🌵','plant desert'],
    ['Seedling Plant','🌱','plant nature'],['Potted Plant','🪴','plant home'],['Herb Leaf','🌿','leaf nature'],['Four Leaf Clover','🍀','leaf lucky'],
    ['Maple Leaf','🍁','autumn leaf'],['Fallen Leaves','🍂','autumn leaf'],['Bamboo','🎋','tree nature'],['Bouquet','💐','flowers'],
    ['Rose','🌹','flower'],['Lotus','🪷','flower lotus'],['Hibiscus','🌺','flower'],['Cherry Blossom','🌸','flower sakura'],
    ['Tulip','🌷','flower'],['Sunflower','🌻','flower'],['Daisy','🌼','flower'],['Hyacinth','🪻','flower'],
    ['Snow Mountain','🏔️','mountain'],['Mountain','⛰️','mountain'],['Volcano','🌋','mountain fire'],['Mount Fuji','🗻','landmark mountain'],
    ['Desert Island','🏝️','beach nature'],['National Park','🏞️','nature river'],['Sunrise','🌅','sun nature'],['Sunset City','🌇','sunset'],
    ['Ocean Wave','🌊','water sea'],['Rainbow','🌈','sky rainbow'],['Sun Bright','☀️','sun weather'],['Full Moon','🌕','moon night'],
    ['Crescent Moon','🌙','moon night'],['Cloud','☁️','sky cloud'],['Rain Cloud','🌧️','rain weather'],['Lightning','⚡','storm weather'],
    ['Snowflake','❄️','winter snow'],['Fire Flame','🔥','fire'],['House Home','🏠','house ghar'],['Garden House','🏡','house ghar'],
    ['Hut','🛖','hut jhopdi'],['Castle Palace','🏰','palace mahal'],['Japanese Castle','🏯','palace'],['Statue of Liberty','🗽','wonder landmark usa'],
    ['Tokyo Tower','🗼','landmark japan'],['Kaaba','🕋','landmark islamic'],['Shinto Shrine','⛩️','landmark'],['Fountain','⛲','park'],
    ['Bridge Night','🌉','city bridge'],['Cityscape','🏙️','building city'],['Office Tower','🏢','building office'],['Hotel','🏨','building hotel'],
    ['Bank','🏦','building bank'],['Hospital','🏥','building hospital'],['School','🏫','building school'],['Store Shop','🏪','shop store'],
    ['Factory','🏭','building'],['Stadium','🏟️','sports building'],['Tent Camp','⛺','camping'],['Earth Globe','🌍','world earth']
  ];
  natEmojis.forEach(([nm, em, tags]) => addEmo('nature', nm, em, 'nature ' + tags));

  /* ==================== 6. #HOME/VEHICLES — FURNITURE, AC/TV, VEHICLES/JCB, FARMERS, TOOLS & ELECTRICITY (80 Items) ==================== */
  // 20 Custom Vector Stickers (AC, Smart TV, Wi-Fi, Wooden Door, JCB Excavator, Farm Tractor, Electric Tower)
  addSvg('home', 'Split AC Unit', '200 90', `<rect x="10" y="16" width="180" height="54" rx="10" fill="#F8FAFC" stroke="#475569" stroke-width="4"/><line x1="22" y1="54" x2="178" y2="54" stroke="#94A3B8" stroke-width="4"/><circle cx="164" cy="34" r="4" fill="#22C55E"/><path d="M56 76 Q50 86 58 88 M100 76 Q94 86 102 88 M144 76 Q138 86 146 88" stroke="#38BDF8" stroke-width="3" fill="none"/>`, 'ac cooler home appliance');
  addSvg('home', 'Smart LED TV', '180 130', `<rect x="10" y="14" width="160" height="92" rx="8" fill="#0F172A" stroke="#475569" stroke-width="5"/><rect x="18" y="22" width="144" height="76" fill="#1E3A8A"/><rect x="76" y="106" width="28" height="12" fill="#475569"/><rect x="52" y="116" width="76" height="8" rx="4" fill="#64748B"/>`, 'tv television screen home');
  addSvg('home', 'Wi-Fi Signal Pro', '140 120', `<path d="M18 46 Q70 2 122 46" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round"/><path d="M36 68 Q70 36 104 68" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round"/><path d="M54 88 Q70 72 86 88" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round"/><circle cx="70" cy="106" r="9" fill="#38BDF8"/>`, 'wifi internet router signal');
  addSvg('home', 'Wooden Door', '120 160', `<rect x="20" y="10" width="80" height="140" rx="4" fill="#92400E" stroke="#451A03" stroke-width="5"/><rect x="32" y="24" width="56" height="46" fill="none" stroke="#FDE68A" stroke-width="2"/><rect x="32" y="84" width="56" height="52" fill="none" stroke="#FDE68A" stroke-width="2"/><circle cx="86" cy="84" r="6" fill="#FACC15"/>`, 'door darwaza home furniture');
  addSvg('home', 'JCB Excavator', '200 140', `<rect x="24" y="102" width="96" height="24" rx="12" fill="#1E293B" stroke="#0F172A" stroke-width="4"/><rect x="36" y="54" width="66" height="48" rx="8" fill="#FACC15" stroke="#854D0E" stroke-width="4"/><rect x="46" y="64" width="32" height="24" rx="4" fill="#BAE6FD"/><path d="M102 74 L144 34 L176 72 L162 84 L140 56 L112 88 Z" fill="#FACC15" stroke="#854D0E" stroke-width="3"/><path d="M174 70 L192 94 L164 106 L160 84 Z" fill="#475569"/>`, 'jcb excavator construction machine');
  addSvg('home', 'Farm Tractor', '200 140', `<rect x="44" y="58" width="98" height="40" rx="8" fill="#16A34A" stroke="#14532D" stroke-width="4"/><rect x="52" y="28" width="44" height="32" rx="6" fill="#BAE6FD" stroke="#14532D" stroke-width="4"/><rect x="128" y="34" width="8" height="24" fill="#334155"/><circle cx="66" cy="104" r="28" fill="#1E293B" stroke="#FACC15" stroke-width="6"/><circle cx="144" cy="112" r="18" fill="#1E293B" stroke="#FACC15" stroke-width="5"/>`, 'tractor farmer kisan agriculture vehicle');
  addSvg('home', 'Farmer Sickle & Wheat', '140 140', `<path d="M34 112 L58 88 Q98 44 68 24 Q118 32 94 84 L68 106" fill="none" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/><line x1="22" y1="124" x2="54" y2="92" stroke="#92400E" stroke-width="14" stroke-linecap="round"/>`, 'farmer kisan tool sickle');
  addSvg('home', 'Electric Pole Tower', '140 160', `<polygon points="70,12 106,148 34,148" fill="none" stroke="#94A3B8" stroke-width="5"/><line x1="20" y1="48" x2="120" y2="48" stroke="#94A3B8" stroke-width="5"/><line x1="28" y1="84" x2="112" y2="84" stroke="#94A3B8" stroke-width="5"/><polygon points="74,24 58,52 72,52 66,76 86,44 72,44" fill="#FACC15"/>`, 'electricity power tower bijli');
  addSvg('home', 'Ceiling Fan', '160 120', `<rect x="74" y="10" width="12" height="36" fill="#64748B"/><ellipse cx="36" cy="54" rx="30" ry="8" fill="#E2E8F0" stroke="#475569" stroke-width="2"/><ellipse cx="124" cy="54" rx="30" ry="8" fill="#E2E8F0" stroke="#475569" stroke-width="2"/><circle cx="80" cy="54" r="16" fill="#F8FAFC" stroke="#475569" stroke-width="4"/>`, 'fan pankha home appliance');
  addSvg('home', 'Modern Sofa', '180 110', `<rect x="24" y="28" width="132" height="44" rx="12" fill="#2563EB" stroke="#1E3A8A" stroke-width="4"/><rect x="12" y="50" width="24" height="40" rx="8" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="3"/><rect x="144" y="50" width="24" height="40" rx="8" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="3"/><rect x="30" y="64" width="120" height="24" rx="6" fill="#3B82F6" stroke="#1E3A8A" stroke-width="3"/>`, 'sofa couch furniture home');
  // 10 more tools/construction/home SVGs
  const utilItems = [
    ['Fridge', '<rect x="36" y="12" width="68" height="126" rx="10" fill="#E2E8F0" stroke="#475569" stroke-width="4"/><line x1="36" y1="60" x2="104" y2="60" stroke="#475569" stroke-width="4"/><line x1="92" y1="30" x2="92" y2="48" stroke="#334155" stroke-width="4"/><line x1="92" y1="74" x2="92" y2="104" stroke="#334155" stroke-width="4"/>', 'fridge home appliance'],
    ['Study Table', '<rect x="16" y="42" width="128" height="14" rx="4" fill="#B45309"/><rect x="24" y="56" width="12" height="68" fill="#78350F"/><rect x="124" y="56" width="12" height="68" fill="#78350F"/>', 'table desk furniture'],
    ['King Bed', '<rect x="16" y="40" width="128" height="66" rx="8" fill="#92400E"/><rect x="24" y="52" width="50" height="22" rx="6" fill="#FFFFFF"/><rect x="86" y="52" width="50" height="22" rx="6" fill="#FFFFFF"/><rect x="16" y="76" width="128" height="36" rx="6" fill="#38BDF8"/>', 'bed furniture home'],
    ['Lamp Glow', '<polygon points="44,62 116,62 100,18 60,18" fill="#FACC15" stroke="#B45309" stroke-width="3"/><rect x="74" y="62" width="12" height="54" fill="#475569"/><rect x="52" y="114" width="56" height="12" rx="6" fill="#334155"/>', 'lamp light home'],
    ['Solar Panel', '<polygon points="26,34 134,34 148,104 12,104" fill="#1E3A8A" stroke="#CBD5E1" stroke-width="4"/><line x1="56" y1="34" x2="48" y2="104" stroke="#38BDF8" stroke-width="2"/><line x1="104" y1="34" x2="112" y2="104" stroke="#38BDF8" stroke-width="2"/><line x1="20" y1="68" x2="140" y2="68" stroke="#38BDF8" stroke-width="2"/>', 'solar electricity energy'],
    ['Brick Stack', '<rect x="20" y="76" width="56" height="26" rx="3" fill="#DC2626" stroke="#7F1D1D" stroke-width="3"/><rect x="84" y="76" width="56" height="26" rx="3" fill="#DC2626" stroke="#7F1D1D" stroke-width="3"/><rect x="52" y="44" width="56" height="26" rx="3" fill="#EF4444" stroke="#7F1D1D" stroke-width="3"/>', 'construction bricks building'],
    ['Water Tap', '<path d="M24 54 L104 54 Q124 54 124 78" fill="none" stroke="#94A3B8" stroke-width="14" stroke-linecap="round"/><rect x="58" y="28" width="28" height="10" rx="4" fill="#EF4444"/><path d="M124 92 Q136 112 124 124 Q112 112 124 92 Z" fill="#38BDF8"/>', 'water tap plumbing'],
    ['CCTV Camera', '<rect x="28" y="40" width="94" height="44" rx="10" fill="#F8FAFC" stroke="#334155" stroke-width="4"/><circle cx="118" cy="62" r="14" fill="#0F172A"/><circle cx="118" cy="62" r="6" fill="#EF4444"/><line x1="28" y1="62" x2="10" y2="88" stroke="#475569" stroke-width="8"/>', 'cctv security home'],
    ['Delivery Van', '<rect x="18" y="42" width="90" height="58" rx="6" fill="#F97316"/><path d="M108 54 L142 54 L152 78 L152 100 L108 100 Z" fill="#EA580C"/><circle cx="48" cy="104" r="16" fill="#1E293B" stroke="#CBD5E1" stroke-width="4"/><circle cx="128" cy="104" r="16" fill="#1E293B" stroke="#CBD5E1" stroke-width="4"/>', 'delivery truck vehicle'],
    ['House Key', '<circle cx="46" cy="68" r="24" fill="none" stroke="#FACC15" stroke-width="10"/><line x1="70" y1="68" x2="144" y2="68" stroke="#FACC15" stroke-width="10"/><line x1="118" y1="68" x2="118" y2="88" stroke="#FACC15" stroke-width="8"/><line x1="136" y1="68" x2="136" y2="86" stroke="#FACC15" stroke-width="8"/>', 'key real estate home']
  ];
  utilItems.forEach(([nm, b, tags]) => addSvg('home', nm, '160 140', b, tags));

  // + 60 Home, Vehicles, Farmers, Construction & Tools Emojis = 20 + 60 = 80!
  const homeVehEmojis = [
    ['Car Sedan','🚗','car vehicle'],['Sports Car','🏎️','car racing'],['SUV Car','🚙','car vehicle'],['Taxi Cab','🚕','taxi vehicle'],
    ['Police Car','🚓','police vehicle'],['Ambulance','🚑','hospital vehicle'],['Fire Truck','🚒','fire vehicle'],['Delivery Truck','🚚','truck vehicle'],
    ['Heavy Lorry','🚛','truck vehicle'],['Bus','🚌','bus vehicle'],['Auto Rickshaw','🛺','auto india vehicle'],['Motorcycle','🏍️','bike vehicle'],
    ['Scooter','🛵','scooty bike'],['Bicycle','🚲','cycle vehicle'],['Bullet Train','🚄','train rail'],['Metro Train','🚇','train metro'],
    ['Steam Train','🚂','train rail'],['Airplane','✈️','plane flight'],['Helicopter','🚁','helicopter'],['Rocket','🚀','space rocket'],
    ['Ship Cruise','🚢','ship boat'],['Speedboat','🚤','boat water'],['Sailboat','⛵','boat'],['Tractor','🚜','tractor farmer'],
    ['Crane Construction','🏗️','construction crane'],['Brick Wall','🧱','construction'],['Hammer','🔨','tool construction'],['Wrench','🔧','tool repair'],
    ['Screwdriver','🪛','tool'],['Axe','🪓','tool farmer'],['Saw','🪚','tool wood'],['Nut & Bolt','🔩','tool hardware'],
    ['Gear','⚙️','tool tech'],['Toolbox','🧰','tools'],['Electric Plug','🔌','electricity'],['Light Bulb','💡','electricity bulb'],
    ['Battery','🔋','electricity'],['Flashlight','🔦','light torch'],['Ladder','🪜','construction'],['Hard Hat','🪖','construction helmet'],
    ['Couch Lamp','🛋️','furniture sofa'],['Chair','🪑','furniture chair'],['Bed','🛏️','furniture bed'],['Door','🚪','home door'],
    ['Window','🪟','home window'],['Bathtub','🛁','home bath'],['Shower','🚿','home bath'],['Toilet','🚽','home'],
    ['Broom','🧹','home clean'],['Bucket','🪣','home'],['Telephone','☎️','office phone'],['Desktop PC','🖥️','office computer'],
    ['Laptop','💻','office laptop'],['Printer','🖨️','office'],['Farmer Man','👨‍🌾','farmer kisan'],['Farmer Woman','👩‍🌾','farmer kisan'],
    ['Wheat Crop','🌾','farmer crop'],['Sheaf Rice','🌾','farmer'],['Watering Can','🪴','farmer garden'],['Fuel Pump','⛽','petrol vehicle']
  ];
  homeVehEmojis.forEach(([nm, em, tags]) => addEmo('home', nm, em, 'home vehicle tool ' + tags));

  /* ==================== 7. #KIDS/SPORTS (100 Items — Kids, Toys, School, Cricket, Football, Gym & Trophies) ==================== */
  // 20 Custom Sports & Kids Vector Stickers (Cricket Bat, Ball, Stumps, Trophy, Gold Medal, Jersey, Dumbbell, Toy Blocks)
  addSvg('kids', 'Cricket Bat & Ball', '160 160', `<rect x="72" y="14" width="12" height="36" rx="4" fill="#1E293B"/><rect x="60" y="48" width="36" height="96" rx="6" fill="#FDE68A" stroke="#B45309" stroke-width="4"/><circle cx="118" cy="116" r="20" fill="#DC2626" stroke="#7F1D1D" stroke-width="3"/><path d="M104 104 Q118 116 132 128" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="4,3" fill="none"/>`, 'cricket bat ball sports india');
  addSvg('kids', 'Cricket Wicket Stumps', '140 160', `<rect x="34" y="34" width="12" height="114" rx="4" fill="#FACC15" stroke="#854D0E" stroke-width="3"/><rect x="64" y="34" width="12" height="114" rx="4" fill="#FACC15" stroke="#854D0E" stroke-width="3"/><rect x="94" y="34" width="12" height="114" rx="4" fill="#FACC15" stroke="#854D0E" stroke-width="3"/><rect x="34" y="24" width="34" height="8" rx="3" fill="#EF4444"/><rect x="72" y="24" width="34" height="8" rx="3" fill="#EF4444"/>`, 'cricket stumps wicket sports');
  addSvg('kids', 'Champion Gold Trophy', '160 160', `<path d="M40 24 L120 24 L112 78 Q80 112 48 78 Z" fill="#FACC15" stroke="#B45309" stroke-width="4"/><path d="M40 34 Q14 38 20 66 Q26 84 48 76" fill="none" stroke="#F59E0B" stroke-width="7"/><path d="M120 34 Q146 38 140 66 Q134 84 112 76" fill="none" stroke="#F59E0B" stroke-width="7"/><rect x="70" y="96" width="20" height="28" fill="#D97706"/><rect x="44" y="122" width="72" height="20" rx="5" fill="#78350F"/><polygon points="80,38 86,52 100,54 90,64 92,78 80,70 68,78 70,64 60,54 74,52" fill="#FFFBEB"/>`, 'trophy cup winner sports');
  addSvg('kids', 'No.1 Gold Medal', '140 160', `<polygon points="36,10 64,10 70,68 46,68" fill="#DC2626"/><polygon points="104,10 76,10 70,68 94,68" fill="#2563EB"/><circle cx="70" cy="102" r="44" fill="#FACC15" stroke="#B45309" stroke-width="6"/><text x="70" y="118" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="44" fill="#78350F">1</text>`, 'medal winner sports gold');
  addSvg('kids', 'Heavy Dumbbell Gym', '180 100', `<rect x="14" y="24" width="22" height="52" rx="6" fill="#1E293B" stroke="#F97316" stroke-width="3"/><rect x="38" y="32" width="14" height="36" rx="4" fill="#334155"/><rect x="52" y="44" width="76" height="12" fill="#94A3B8"/><rect x="128" y="32" width="14" height="36" rx="4" fill="#334155"/><rect x="144" y="24" width="22" height="52" rx="6" fill="#1E293B" stroke="#F97316" stroke-width="3"/>`, 'gym dumbbell fitness sports');
  const jerseyCols = [['India Blue','#2563EB','#F97316','18'], ['Red Striker','#DC2626','#FEF08A','07'], ['Green Pro','#16A34A','#FFFFFF','10'], ['Black Legend','#0F172A','#FACC15','01'], ['Yellow King','#EAB308','#0F172A','07']];
  jerseyCols.forEach(([jn, c1, c2, num]) => {
    addSvg('kids', `${jn} Jersey`, '160 160', `<path d="M20 62 L46 24 L66 32 Q80 42 94 32 L114 24 L140 62 L120 78 L112 68 L112 146 L48 146 L48 68 L40 78 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><text x="80" y="108" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="44" fill="${c2}">${num}</text>`, 'jersey sports cricket football');
  });
  const kidBlocks = [['ABC Block', 'A', '#EF4444'], ['123 Block', '1', '#3B82F6'], ['Star Block', '★', '#FACC15'], ['Heart Block', '♥', '#EC4899'], ['Fun Block', '☺', '#22C55E']];
  kidBlocks.forEach(([kn, ch, col]) => {
    addSvg('kids', `${kn} Toy`, '120 120', `<rect x="14" y="14" width="92" height="92" rx="16" fill="${col}" stroke="#FFFFFF" stroke-width="5"/><text x="60" y="78" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="52" fill="#FFFFFF">${ch}</text>`, 'kids toy block abc school');
    addSvg('kids', `${kn} Balloon`, '120 150', `<ellipse cx="60" cy="58" rx="42" ry="48" fill="${col}" stroke="#FFFFFF" stroke-width="3"/><ellipse cx="44" cy="40" rx="10" ry="18" fill="#FFFFFF" opacity="0.35" transform="rotate(-20 44 40)"/><path d="M60 106 Q52 126 64 146" fill="none" stroke="#CBD5E1" stroke-width="3"/>`, 'kids birthday balloon party');
  });

  // + 80 Kids, Toys, School & Sports Emojis = 20 + 80 = 100!
  const kidsSportsEmojis = [
    ['Baby Cute','👶','kids baby'],['Boy Kid','👦','kids boy'],['Girl Kid','👧','kids girl'],['Teddy Bear','🧸','kids toy'],
    ['Balloon','🎈','kids party'],['Gift Box','🎁','kids birthday'],['Kite','🪁','kids toy'],['Yo-Yo','🪀','kids toy'],
    ['Puzzle Piece','🧩','kids game'],['Magic Wand','🪄','kids magic'],['Carousel Horse','🎠','kids park'],['Ferris Wheel','🎡','kids park'],
    ['Roller Coaster','🎢','kids park'],['Circus Tent','🎪','kids fun'],['Robot Toy','🤖','kids toy'],['Rocket Toy','🚀','kids space'],
    ['School Bag','🎒','school kids'],['Books Stack','📚','school study'],['Notebook','📓','school'],['Pencil','✏️','school'],
    ['Crayon','🖍️','kids art'],['Paintbrush','🖌️','kids art'],['Art Palette','🎨','kids art'],['Ruler','📏','school'],
    ['Scissors','✂️','school craft'],['Globe Study','🌐','school'],['Microscope','🔬','school science'],['Telescope','🔭','school'],
    ['Abacus','🧮','kids math'],['Graduation Cap','🎓','school student'],['Cricket','🏏','sports cricket'],['Football Soccer','⚽','sports football'],
    ['Basketball','🏀','sports basketball'],['Volleyball','🏐','sports'],['Tennis','🎾','sports tennis'],['Badminton','🏸','sports badminton'],
    ['Table Tennis','🏓','sports'],['Hockey','🏑','sports hockey'],['Boxing Glove','🥊','sports boxing'],['Martial Arts','🥋','sports karate'],
    ['Baseball','⚾','sports'],['Softball','🥎','sports'],['Rugby','🏉','sports'],['Bowling','🎳','sports'],
    ['Golf','⛳','sports'],['Archery Target','🎯','sports target'],['Billiards 8-Ball','🎱','sports'],['Chess Pawn','♟️','sports chess'],
    ['Dice Game','🎲','game ludo'],['Video Game','🎮','gaming esports'],['Joystick','🕹️','gaming'],['Trophy','🏆','sports winner'],
    ['Gold Medal','🥇','sports medal'],['Silver Medal','🥈','sports medal'],['Bronze Medal','🥉','sports medal'],['Sports Medal','🏅','sports medal'],
    ['Goal Net','🥅','sports football'],['Flag Checkered','🏁','sports racing'],['Stopwatch','⏱️','sports timer'],['Running','🏃','sports fitness'],
    ['Cycling','🚴','sports cycle'],['Swimming','🏊','sports swim'],['Weight Lifting','🏋️','sports gym'],['Yoga','🧘','fitness yoga'],
    ['Skateboard','🛹','sports'],['Roller Skate','🛼','kids sports'],['Skiing','🎿','sports snow'],['Surfing','🏄','sports'],
    ['Rowing Boat','🚣','sports'],['Horse Racing','🏇','sports'],['Ice Skate','⛸️','sports'],['Fencing','🤺','sports'],
    ['Gymnastics','🤸','sports'],['Wrestling','🤼','sports'],['Handball','🤾','sports'],['Climbing','🧗','sports'],
    ['Parachute','🪂','sports adventure'],['Sled','🛷','kids snow'],['Drum Toy','🥁','kids music'],['Pinata Party','🪅','kids birthday']
  ];
  kidsSportsEmojis.forEach(([nm, em, tags]) => addEmo('kids', nm, em, 'kids sports ' + tags));

  REG.addItems(out);
  HUB.registerPack('elements-pack-3', { loaded: true, count: out.length });
})();
