window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 1. CUTOUT LOADER (PRESERVES ALL 26 PNGs + PROCEDURAL PORTRAITS) ==================== */
  const textureCache = new Map();
  const thumbCache = new Map();

  function removeOuterWhiteBackground(ctx, w, h, strictEdge) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0, tail = 0;

    const lumMin = strictEdge ? 241 : 226;
    const satMax = strictEdge ? 18 : 34;

    function isOuterBg(idx) {
      const p = idx * 4;
      if (d[p + 3] < 25) return true;
      const r = d[p], g = d[p + 1], b = d[p + 2];
      const maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
      const minC = r < g ? (r < b ? r : b) : (g < b ? g : b);
      return minC >= lumMin && (maxC - minC) <= satMax;
    }

    function pushIfBg(x, y) {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (isOuterBg(idx)) { visited[idx] = 1; removed[idx] = 1; queue[tail++] = idx; }
    }

    for (let x = 0; x < w; x++) { pushIfBg(x, 0); pushIfBg(x, h - 1); }
    for (let y = 1; y < h - 1; y++) { pushIfBg(0, y); pushIfBg(w - 1, y); }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) pushIfBg(x - 1, y);
      if (x < w - 1) pushIfBg(x + 1, y);
      if (y > 0) pushIfBg(x, y - 1);
      if (y < h - 1) pushIfBg(x, y + 1);
    }

    for (let i = 0; i < total; i++) if (removed[i]) d[i * 4 + 3] = 0;
    ctx.putImageData(imgData, 0, 0);
  }

  function buildProceduralHeroCanvas(info) {
    const c = document.createElement('canvas');
    c.width = 160; c.height = 200;
    const ctx = c.getContext('2d');
    const col = info.colors || { armor: '#1f3354', accent: '#38e8ff', visor: '#00ffd5', skin: '#dca47e' };

    const aura = ctx.createRadialGradient(80, 92, 12, 80, 92, 82);
    aura.addColorStop(0, col.accent + '66');
    aura.addColorStop(0.65, col.armor + '44');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 160, 200);

    // Armored Torso
    ctx.fillStyle = col.armor;
    ctx.beginPath();
    ctx.moveTo(42, 84); ctx.lineTo(118, 84); ctx.lineTo(106, 162); ctx.lineTo(54, 162); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = col.accent; ctx.lineWidth = 3; ctx.stroke();

    // Shoulders
    ctx.beginPath();
    ctx.ellipse(38, 94, 16, 12, -0.3, 0, Math.PI * 2);
    ctx.ellipse(122, 94, 16, 12, 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Head
    ctx.fillStyle = col.skin;
    ctx.beginPath(); ctx.arc(80, 52, 24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = col.accent; ctx.lineWidth = 3; ctx.stroke();

    // Visor / Eyes
    ctx.fillStyle = col.visor;
    ctx.fillRect(62, 46, 36, 9);

    // Emblem
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(info.emblem || '⚡', 80, 128);
    return c;
  }

  C.CutoutLoader = {
    load(charId) {
      if (textureCache.has(charId)) return Promise.resolve(textureCache.get(charId));
      const info = C.CHARACTERS[charId];
      if (!info) return Promise.resolve({ texture: null, aspect: 0.75 });

      if (info.procedural || !info.file) {
        const canvas = buildProceduralHeroCanvas(info);
        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        const result = { texture: tex, aspect: canvas.width / canvas.height };
        textureCache.set(charId, result);
        thumbCache.set(charId, canvas.toDataURL('image/png'));
        return Promise.resolve(result);
      }

      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const maxH = 384;
            const ratio = Math.min(1, maxH / Math.max(img.height, 1));
            const w = Math.max(64, Math.round(img.width * ratio));
            const h = Math.max(64, Math.round(img.height * ratio));
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);
            removeOuterWhiteBackground(ctx, w, h, !!info.strictEdge);

            const tex = new THREE.CanvasTexture(canvas);
            tex.encoding = THREE.sRGBEncoding;
            tex.needsUpdate = true;
            const aspect = w / h;
            const result = { texture: tex, aspect };
            textureCache.set(charId, result);

            const tc = document.createElement('canvas');
            tc.width = Math.round(120 * aspect); tc.height = 120;
            tc.getContext('2d').drawImage(canvas, 0, 0, tc.width, tc.height);
            thumbCache.set(charId, tc.toDataURL('image/png'));
            resolve(result);
          } catch (e) {
            const fb = buildProceduralHeroCanvas(info);
            const res = { texture: new THREE.CanvasTexture(fb), aspect: 0.8 };
            textureCache.set(charId, res);
            resolve(res);
          }
        };
        img.onerror = () => {
          const fb = buildProceduralHeroCanvas(info);
          const res = { texture: new THREE.CanvasTexture(fb), aspect: 0.8 };
          textureCache.set(charId, res);
          resolve(res);
        };
        img.src = './chars/' + info.file;
      });
    },
    getThumb(charId) {
      if (thumbCache.has(charId)) return thumbCache.get(charId);
      const info = C.CHARACTERS[charId];
      if (info && info.file) return './chars/' + info.file;
      if (info) {
        const c = buildProceduralHeroCanvas(info);
        const u = c.toDataURL('image/png');
        thumbCache.set(charId, u);
        return u;
      }
      return './icon-192.png';
    }
  };

  /* ==================== 2. SMOOTH HD GROUND TEXTURES ==================== */
  const groundTexCache = new Map();
  function getSmoothGroundTexture(style) {
    if (groundTexCache.has(style)) return groundTexCache.get(style);
    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const palettes = {
      grass: ['#234d28', '#1b3d20', '#336937', '#4b8240'],
      dirt_grass: ['#574a30', '#325229', '#6e5739', '#3d6932'],
      asphalt: ['#222836', '#181e29', '#2f384a', '#424f66'],
      stone: ['#4d4a45', '#383632', '#635f59', '#78736b'],
      dirt: ['#5c3e26', '#422b19', '#755234', '#8c6644'],
      lava_rock: ['#211514', '#140b0a', '#38201d', '#ff4d1a'],
      snow: ['#bfd6e6', '#9dbbd1', '#d9ebf7', '#eef7ff'],
      sand: ['#b8915e', '#997445', '#cfa872', '#e0be8b'],
      space: ['#101129', '#08091a', '#1d214a', '#38e8ff'],
      metal: ['#2a333d', '#1c232b', '#3f4c59', '#576878'],
      alien: ['#163d32', '#0e2922', '#24614e', '#7b4dff'],
      lunar: ['#424754', '#2e323d', '#585f70', '#70788c']
    };
    const p = palettes[style] || palettes.grass;
    ctx.fillStyle = p[0]; ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 60; i++) {
      const x = Math.abs(Math.sin(i * 19.13) * 43758.5) % size;
      const y = Math.abs(Math.cos(i * 31.71) * 29311.3) % size;
      const rad = 28 + (i % 5) * 22;
      const g = ctx.createRadialGradient(x, y, 2, x, y, rad);
      g.addColorStop(0, (i % 3 === 0 ? p[2] : p[1]) + '66');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }

    if (style === 'asphalt') {
      ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 4; ctx.setLineDash([24, 24]);
      ctx.beginPath(); ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size); ctx.stroke();
      ctx.setLineDash([]);
    } else if (style === 'space' || style === 'metal') {
      ctx.strokeStyle = p[3] + '38'; ctx.lineWidth = 2;
      for (let i = 0; i <= size; i += 64) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    groundTexCache.set(style, tex);
    return tex;
  }

  /* ==================== 3. TRUE 3D ARTICULATED HERO & GIANT/BEAST RIG BUILDER ==================== */
  function buildArticulatedHero3D(heroInfo, morphObj) {
    const root = new THREE.Group();
    const parts = {};

    if (morphObj) {
      const mc = morphObj.colors;
      const matBody = new THREE.MeshStandardMaterial({ color: mc.main, roughness: 0.55, metalness: 0.18 });
      const matAcc = new THREE.MeshStandardMaterial({ color: mc.accent, emissive: mc.accent, emissiveIntensity: 0.4, roughness: 0.4 });
      const matEye = new THREE.MeshBasicMaterial({ color: mc.eye });
      const sc = morphObj.scale || 2.5;

      // Legs
      const legGeo = new THREE.BoxGeometry(0.42, 0.95, 0.46);
      parts.legL = new THREE.Mesh(legGeo, matBody); parts.legL.position.set(-0.36, 0.48, 0);
      parts.legR = new THREE.Mesh(legGeo, matBody); parts.legR.position.set(0.36, 0.48, 0);

      // Torso (Massive for Hulk/Gorilla/Dino)
      const torsoW = morphObj.form === 'dino' ? 1.05 : 1.35;
      const torsoD = morphObj.form === 'dino' ? 1.35 : 0.82;
      parts.torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 1.25, torsoD), matBody);
      parts.torso.position.y = 1.55;
      const chest = new THREE.Mesh(new THREE.BoxGeometry(torsoW * 0.78, 0.55, torsoD + 0.08), matAcc);
      chest.position.set(0, 0.15, 0);
      parts.torso.add(chest);

      // Arms / Giant Wings
      parts.armL = new THREE.Group(); parts.armL.position.set(-torsoW * 0.65, 2.0, 0);
      parts.armR = new THREE.Group(); parts.armR.position.set(torsoW * 0.65, 2.0, 0);
      if (morphObj.form === 'bat') {
        const wingL = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.15), matAcc); wingL.position.x = -1.05;
        const wingR = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.15), matAcc); wingR.position.x = 1.05;
        parts.armL.add(wingL); parts.armR.add(wingR);
      } else {
        const aGeo = new THREE.BoxGeometry(0.42, 1.18, 0.42);
        const mL = new THREE.Mesh(aGeo, matBody); mL.position.y = -0.5;
        const mR = new THREE.Mesh(aGeo, matBody); mR.position.y = -0.5;
        const fistL = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), matAcc); fistL.position.y = -1.12;
        const fistR = fistL.clone();
        parts.armL.add(mL, fistL); parts.armR.add(mR, fistR);
      }

      // Head
      parts.head = new THREE.Group(); parts.head.position.set(0, 2.48, morphObj.form === 'dino' ? 0.38 : 0.08);
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.64, morphObj.form === 'dino' ? 1.05 : 0.68), matBody);
      const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.08), matEye); eyeL.position.set(-0.17, 0.08, morphObj.form === 'dino' ? -0.52 : -0.34);
      const eyeR = eyeL.clone(); eyeR.position.x = 0.17;
      parts.head.add(skull, eyeL, eyeR);

      // Tail for Monkey / Dino
      if (morphObj.form === 'dino' || morphObj.form === 'monkey') {
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.9, 7), matAcc);
        tail.rotation.x = Math.PI / 2.4;
        tail.position.set(0, 1.1, 1.1);
        root.add(tail);
      }

      // Giant Ground Energy Ring
      const gRing = new THREE.Mesh(
        new THREE.RingGeometry(1.1, 1.45, 28),
        new THREE.MeshBasicMaterial({ color: mc.accent, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
      );
      gRing.rotation.x = -Math.PI / 2; gRing.position.y = 0.05;

      parts.weaponMount = new THREE.Group();
      parts.weaponMount.position.set(0, -1.05, -0.35);
      parts.armR.add(parts.weaponMount);

      root.add(parts.legL, parts.legR, parts.torso, parts.armL, parts.armR, parts.head, gRing);
      root.scale.setScalar(sc * 0.68);
      root.userData = { parts, isMorph: true, morphForm: morphObj.form };
      return root;
    }

    // Standard Full 3D Articulated Hero Body (Never Paper-Flat!)
    const col = (heroInfo && heroInfo.colors) || { armor: '#1c2b4a', accent: '#38e8ff', visor: '#00ffd5', skin: '#dca47e' };
    const bType = (heroInfo && heroInfo.bodyType) || 'human';
    const matArmor = new THREE.MeshStandardMaterial({ color: col.armor, roughness: 0.45, metalness: bType === 'robot' ? 0.78 : 0.35 });
    const matAcc = new THREE.MeshStandardMaterial({ color: col.accent, emissive: col.accent, emissiveIntensity: 0.48, roughness: 0.28, metalness: 0.5 });
    const matSkin = new THREE.MeshStandardMaterial({ color: col.skin, roughness: 0.65 });
    const matVisor = new THREE.MeshBasicMaterial({ color: col.visor });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.75 });

    // Legs (with boot highlights)
    parts.legL = new THREE.Group(); parts.legL.position.set(-0.2, 0.88, 0);
    parts.legR = new THREE.Group(); parts.legR.position.set(0.2, 0.88, 0);
    const thighGeo = new THREE.BoxGeometry(0.24, 0.86, 0.26);
    const bootGeo = new THREE.BoxGeometry(0.27, 0.24, 0.34);
    const lMesh = new THREE.Mesh(thighGeo, matDark); lMesh.position.y = -0.42;
    const lBoot = new THREE.Mesh(bootGeo, matArmor); lBoot.position.set(0, -0.76, -0.04);
    parts.legL.add(lMesh, lBoot);
    const rMesh = new THREE.Mesh(thighGeo, matDark); rMesh.position.y = -0.42;
    const rBoot = new THREE.Mesh(bootGeo, matArmor); rBoot.position.set(0, -0.76, -0.04);
    parts.legR.add(rMesh, rBoot);

    // Torso & Chest Armor
    const tw = bType === 'heavy' || bType === 'dino' ? 0.82 : 0.68;
    parts.torso = new THREE.Group(); parts.torso.position.set(0, 1.32, 0);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(tw, 0.86, 0.42), matArmor);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12), matVisor);
    core.rotation.x = Math.PI / 2; core.position.set(0, 0.12, -0.22);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.06, 0.14, 0.46), matAcc);
    belt.position.y = -0.34;
    // Tactical Backpack / Cape (Visible from 3rd-Person Free Fire / PUBG camera!)
    const pack = new THREE.Mesh(new THREE.BoxGeometry(tw * 0.68, 0.62, 0.22), matDark);
    pack.position.set(0, 0.06, 0.28);
    const packLight = new THREE.Mesh(new THREE.BoxGeometry(tw * 0.42, 0.08, 0.04), matAcc);
    packLight.position.set(0, 0.18, 0.40);
    parts.torso.add(chest, core, belt, pack, packLight);

    // Articulated Arms + Weapon Mount on Right Hand
    parts.armL = new THREE.Group(); parts.armL.position.set(-tw * 0.62, 1.66, 0);
    parts.armR = new THREE.Group(); parts.armR.position.set(tw * 0.62, 1.66, 0);
    const shGeo = new THREE.SphereGeometry(0.17, 10, 10);
    const armGeo = new THREE.BoxGeometry(0.20, 0.72, 0.22);
    const aL = new THREE.Mesh(armGeo, matArmor); aL.position.y = -0.34;
    const sL = new THREE.Mesh(shGeo, matAcc);
    parts.armL.add(sL, aL);

    const aR = new THREE.Mesh(armGeo, matArmor); aR.position.y = -0.34;
    const sR = new THREE.Mesh(shGeo, matAcc);
    parts.weaponMount = new THREE.Group();
    parts.weaponMount.position.set(0, -0.66, -0.25);
    parts.armR.add(sR, aR, parts.weaponMount);

    // Head (Custom silhouette for Robot / Animal / Dino / Alien / Daku / Ninja / Human)
    parts.head = new THREE.Group(); parts.head.position.set(0, 2.02, 0);
    if (bType === 'robot') {
      const hBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.46), matArmor);
      const vis = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.08), matVisor); vis.position.set(0, 0.04, -0.22);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 6), matAcc); ant.position.set(0.18, 0.32, 0);
      parts.head.add(hBox, vis, ant);
    } else if (bType === 'dino' || bType === 'animal') {
      const hSph = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.56), matSkin);
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), matAcc); snout.position.set(0, -0.06, -0.34);
      const eL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 6), matAcc); eL.position.set(-0.18, 0.28, 0.04);
      const eR = eL.clone(); eR.position.x = 0.18;
      const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.06), matVisor); eyes.position.set(0, 0.08, -0.28);
      parts.head.add(hSph, snout, eL, eR, eyes);
    } else if (bType === 'alien') {
      const hBulb = new THREE.Mesh(new THREE.SphereGeometry(0.30, 14, 12), matSkin); hBulb.scale.set(0.95, 1.25, 1.05);
      const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.08), matVisor); eyes.position.set(0, 0.02, -0.28);
      parts.head.add(hBulb, eyes);
    } else {
      const hSph = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), matSkin);
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.285, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), bType === 'daku' ? matAcc : matArmor);
      helm.position.y = 0.03;
      const vis = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.1), matVisor); vis.position.set(0, 0.02, -0.23);
      parts.head.add(hSph, helm, vis);
    }

    // Hero Ground Ring (Bright Emerald/Cyan so player always stands out)
    const hRing = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.72, 24),
      new THREE.MeshBasicMaterial({ color: 0x2ee59d, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
    );
    hRing.rotation.x = -Math.PI / 2; hRing.position.y = 0.04;

    // Optional PNG Face/Emblem Badge on back of pack for original 26 PNG heroes
    if (heroInfo && heroInfo.file) {
      C.CutoutLoader.load(heroInfo.id).then((ld) => {
        if (ld && ld.texture) {
          const badge = new THREE.Mesh(
            new THREE.PlaneGeometry(0.46, 0.56),
            new THREE.MeshBasicMaterial({ map: ld.texture, transparent: true, alphaTest: 0.15 })
          );
          badge.position.set(0, 0.05, 0.41);
          parts.torso.add(badge);
        }
      });
    }

    root.add(parts.legL, parts.legR, parts.torso, parts.armL, parts.armR, parts.head, hRing);
    root.userData = { parts, isMorph: false };
    return root;
  }

  /* ==================== 4. 3D WEAPON MODEL FOR HERO'S HAND ==================== */
  function buildWeapon3D(weaponObj) {
    const grp = new THREE.Group();
    if (!weaponObj) return grp;
    const col = weaponObj.color || 0x38e8ff;
    const matMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 });
    const matGlow = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.75, metalness: 0.6, roughness: 0.2 });

    if (weaponObj.isBow) {
      // Curved 3D Bow (Teer-Dhanush) + Glowing Arrow!
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 8, 18, Math.PI), matGlow);
      arc.rotation.y = Math.PI / 2;
      arc.rotation.z = -Math.PI / 2;
      const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.95, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      arrow.rotation.x = Math.PI / 2;
      arrow.position.z = -0.25;
      grp.add(arc, arrow);
    } else if (weaponObj.category === 'gun') {
      const len = weaponObj.subClass === 'sniper' ? 1.25 : weaponObj.subClass === 'pistol' ? 0.45 : 0.88;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, len * 0.62), matMetal);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, len, 8), matMetal);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.04, -len * 0.36);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.04, len * 0.48), matGlow);
      strip.position.set(0, 0.04, -len * 0.12);
      grp.add(body, barrel, strip);
      if (weaponObj.subClass === 'sniper' || weaponObj.scopeZoom >= 2.2) {
        const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.32, 8), matGlow);
        scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.15, -0.1);
        grp.add(scope);
      }
    } else if (weaponObj.subClass === 'trident' || weaponObj.icon === '🔱') {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 8), matGlow);
      shaft.rotation.x = Math.PI / 2; shaft.position.z = -0.45;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 6), matGlow);
      tip.rotation.x = -Math.PI / 2; tip.position.z = -1.2;
      grp.add(shaft, tip);
    } else if (weaponObj.icon === '☸️') {
      const disc = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 8, 20), matGlow);
      disc.rotation.x = Math.PI / 2; disc.position.z = -0.3;
      grp.add(disc);
    } else {
      // Sword / Axe / Knife / Gada
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.32, 8), matMetal);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.04), matGlow);
      blade.position.y = 0.56;
      grp.add(hilt, blade);
      grp.rotation.x = -Math.PI / 2.6;
    }
    return grp;
  }

  /* ==================== 5. 36 GROUND & FLYING 3D VEHICLE BUILDER ==================== */
  function buildVehicle3D(veh) {
    const grp = new THREE.Group();
    const matMain = new THREE.MeshStandardMaterial({ color: veh.color, roughness: 0.35, metalness: 0.58 });
    const matAcc = new THREE.MeshStandardMaterial({ color: veh.accent, emissive: veh.accent, emissiveIntensity: 0.65, roughness: 0.25 });
    const matGlass = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.12, metalness: 0.85, transparent: true, opacity: 0.72 });
    const matWheel = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });

    if (veh.cat === 'tank') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 4.1), matMain); hull.position.y = 0.72;
      const treadL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.68, 4.3), matWheel); treadL.position.set(-1.35, 0.42, 0);
      const treadR = treadL.clone(); treadR.position.x = 1.35;
      const turret = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.65, 2.0), matMain); turret.position.set(0, 1.48, 0.1);
      const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.0, 10), matAcc);
      cannon.rotation.x = Math.PI / 2; cannon.position.set(0, 1.52, -1.9);
      grp.add(hull, treadL, treadR, turret, cannon);
    } else if (veh.cat === 'helicopter') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.35, 3.8), matMain); body.position.y = 1.35;
      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.88, 1.35), matGlass); cockpit.position.set(0, 1.45, -1.85);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 3.2), matMain); tail.position.set(0, 1.55, 3.0);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.55, 8), matWheel); mast.position.y = 2.25;
      const rotor = new THREE.Group(); rotor.position.y = 2.52;
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.06, 0.24), matAcc);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 6.8), matAcc);
      rotor.add(b1, b2);
      const skidL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 3.2), matWheel); skidL.position.set(-0.95, 0.22, -0.2);
      const skidR = skidL.clone(); skidR.position.x = 0.95;
      grp.add(body, cockpit, tail, mast, rotor, skidL, skidR);
      grp.userData.rotor = rotor;
    } else if (veh.cat === 'flying_car' || veh.cat === 'car') {
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 4.2), matMain); chassis.position.y = 0.72;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.74, 2.05), matGlass); cabin.position.set(0, 1.38, 0.1);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.12, 2.0), matMain); roof.position.set(0, 1.76, 0.1);
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.1), matAcc); hlL.position.set(-0.68, 0.78, -2.12);
      const hlR = hlL.clone(); hlR.position.x = 0.68;
      grp.add(chassis, cabin, roof, hlL, hlR);
      if (veh.flying) {
        [[-1.25, -1.2], [1.25, -1.2], [-1.25, 1.2], [1.25, 1.2]].forEach(([wx, wz]) => {
          const thr = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 8, 16), matAcc);
          thr.rotation.x = Math.PI / 2; thr.position.set(wx, 0.48, wz);
          grp.add(thr);
        });
      } else {
        const wGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 12);
        [[-1.08, -1.3], [1.08, -1.3], [-1.08, 1.3], [1.08, 1.3]].forEach(([wx, wz]) => {
          const wh = new THREE.Mesh(wGeo, matWheel);
          wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.42, wz);
          grp.add(wh);
        });
      }
    } else {
      // Bike / Scooter / Cycle / Flying Bike
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.52, 2.05), matMain); frame.position.y = 0.72;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.92, 8), matAcc);
      bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.15, -0.78);
      const wGeo = new THREE.TorusGeometry(0.36, 0.09, 8, 16);
      const wF = new THREE.Mesh(wGeo, veh.flying ? matAcc : matWheel); wF.rotation.y = Math.PI / 2; wF.position.set(0, 0.42, -0.92);
      const wB = wF.clone(); wB.position.z = 0.92;
      grp.add(frame, bar, wF, wB);
      if (veh.flying) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.65), matAcc); wing.position.set(0, 0.78, 0.15);
        grp.add(wing);
      }
    }
    return grp;
  }

  /* ==================== 6. 3D VILLAIN BUILDER (DISTINCT HEAD HITBOX + HEALTH BAR) ==================== */
  function createHealthBarSprite() {
    const grp = new THREE.Group();
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.18), new THREE.MeshBasicMaterial({ color: 0x090c14, side: THREE.DoubleSide }));
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.12), new THREE.MeshBasicMaterial({ color: 0xff3b5c, side: THREE.DoubleSide }));
    fill.position.z = 0.01;
    grp.add(bg, fill);
    return { group: grp, fill };
  }

  function buildProceduralVillain3D(vType, colHex, accHex, isBoss) {
    const root = new THREE.Group();
    const s = isBoss ? 1.72 : 1.05;
    const matMain = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.48, metalness: vType === 'robot' || vType === 'drone' ? 0.7 : 0.22 });
    const matAcc = new THREE.MeshStandardMaterial({ color: accHex, emissive: accHex, emissiveIntensity: 0.78, roughness: 0.22 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.72, metalness: 0.35 });

    if (vType === 'drone' || vType === 'ufo_scout' || vType === 'blood_bat' || vType === 'bhoot_wraith') {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.68 * s, 1), matMain); core.position.y = 2.4 * s;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.26 * s, 10, 10), matAcc); eye.position.set(0, 2.4 * s, 0.56 * s);
      const rotor = new THREE.Mesh(new THREE.TorusGeometry(1.08 * s, 0.08 * s, 8, 22), matAcc);
      rotor.rotation.x = Math.PI / 2; rotor.position.y = 2.4 * s;
      root.add(core, eye, rotor);
      root.userData.rotor = rotor;
      root.userData.headY = 2.4 * s;
      root.userData.hpHeight = 3.5 * s;
    } else {
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.32 * s, 1.0 * s, 0.34 * s), matDark); legL.position.set(-0.28 * s, 0.5 * s, 0);
      const legR = legL.clone(); legR.position.x = 0.28 * s;
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.96 * s, 1.08 * s, 0.62 * s), matMain); torso.position.y = 1.52 * s;
      const chest = new THREE.Mesh(new THREE.BoxGeometry(0.56 * s, 0.32 * s, 0.66 * s), matAcc); chest.position.y = 1.62 * s;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.52 * s, 0.50 * s, 0.52 * s), vType === 'alien' ? matMain : matDark);
      head.position.y = 2.34 * s;
      const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.12 * s, 0.08 * s), matAcc); eyes.position.set(0, 2.36 * s, 0.26 * s);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24 * s, 0.92 * s, 0.26 * s), matMain); armL.position.set(-0.66 * s, 1.52 * s, 0.18 * s); armL.rotation.x = 0.45;
      const armR = armL.clone(); armR.position.x = 0.66 * s;
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.1 * s, 0.45 * s, 6), matAcc); hornL.position.set(-0.26 * s, 2.72 * s, 0); hornL.rotation.z = 0.35;
      const hornR = hornL.clone(); hornR.position.x = 0.26 * s; hornR.rotation.z = -0.35;
      root.add(legL, legR, torso, chest, head, eyes, armL, armR, hornL, hornR);
      root.userData.legL = legL;
      root.userData.legR = legR;
      root.userData.headY = 2.34 * s;
      root.userData.hpHeight = 3.25 * s;
    }

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.68 * s, 0.92 * s, 20),
      new THREE.MeshBasicMaterial({ color: isBoss ? 0xf5c451 : 0xff2b55, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05;
    root.add(ring);

    const hpBar = createHealthBarSprite();
    hpBar.group.position.y = root.userData.hpHeight || 3.25;
    root.add(hpBar.group);
    return { group: root, hpBar };
  }

  /* ==================== 7. MAIN 3D ENGINE (400 UNIQUE REAL WORLDS + TPS/SCOPE/TOP CAMERA) ==================== */
  C.World3D = {
    renderer: null,
    scene: null,
    camera: null,
    worldGroup: null,
    playerRig: null,
    playerVehicleMesh: null,
    playerWeaponMesh: null,
    playerLight: null,
    location: null,
    arenaRadius: 68,
    colliders: [],
    coverPoints: [],
    parkedVehicles: [],
    swayProps: [],
    movingProps: [], // Birds, aeroplanes, boats, blinking railway lights
    billboards: [],
    projectiles: [],
    explosions: [],
    lootOrbs: [],
    chests: [],
    airdrops: [],
    particles: null,
    particleType: 'dust',
    riverMesh: null,
    mercEntity: null,
    stormRingMesh: null,

    // Camera & Animation States
    cameraMode: 'tps', // tps | fps | top
    scopeActive: false,
    scopeZoom: 1.0,
    baseFov: 70,
    zoomOffset: 0,
    shakeTime: 0,
    shakeAmp: 0,
    swingAnim: 0,
    recoilAnim: 0,
    dashAnim: 0,

    init(canvas) {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      this.applyGraphicsPreset(C.Storage.data.graphics || 'medium');
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.2;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.15, 280);
      this.scene.add(this.camera);

      this.playerLight = new THREE.PointLight(0xffe7c2, 1.15, 26, 1.5);
      this.scene.add(this.playerLight);

      window.addEventListener('resize', () => this.onResize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 180));
    },

    applyGraphicsPreset(level) {
      const p = C.GRAPHICS_PRESETS[level] || C.GRAPHICS_PRESETS.medium;
      if (this.renderer) {
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.pixelRatio));
      }
      if (this.camera) {
        this.camera.far = p.viewDist;
        this.camera.updateProjectionMatrix();
      }
      return p;
    },

    onResize() {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth, h = window.innerHeight;
      this.camera.aspect = w / h;
      this.baseFov = w > h ? 68 : 76;
      this.applyZoom();
      this.renderer.setSize(w, h);
    },

    applyZoom() {
      if (!this.camera) return;
      let targetFov = this.baseFov + this.zoomOffset;
      if (this.scopeActive) {
        targetFov = Math.max(14, this.baseFov / Math.max(1.5, this.scopeZoom || 2.5));
      }
      this.camera.fov = Math.max(14, Math.min(96, targetFov));
      this.camera.updateProjectionMatrix();
    },

    adjustZoom(delta) {
      this.zoomOffset = Math.max(-24, Math.min(18, this.zoomOffset + delta));
      this.applyZoom();
    },

    setScope(active, zoomLevel) {
      this.scopeActive = !!active;
      if (zoomLevel) this.scopeZoom = zoomLevel;
      this.applyZoom();
    },

    triggerShake(amp, dur) {
      this.shakeAmp = Math.max(this.shakeAmp, amp || 0.25);
      this.shakeTime = Math.max(this.shakeTime, dur || 0.24);
    },

    triggerSwing() { this.swingAnim = 1.0; },
    triggerRecoil() { this.recoilAnim = 1.0; },
    triggerDash() { this.dashAnim = 1.0; },

    /* ==================== PLAYER 3D AVATAR, WEAPON, VEHICLE & GIANT ==================== */
    setPlayerHero(heroId, morphObj, weaponObj) {
      if (this.playerRig && this.worldGroup) {
        this.worldGroup.remove(this.playerRig);
      }
      const info = C.CHARACTERS[heroId] || C.CHARACTERS.acp;
      this.playerRig = buildArticulatedHero3D(info, morphObj || null);
      if (this.worldGroup) this.worldGroup.add(this.playerRig);
      if (weaponObj) this.setPlayerWeapon(weaponObj);
    },

    setPlayerWeapon(weaponObj) {
      if (!this.playerRig || !this.playerRig.userData.parts) return;
      const mount = this.playerRig.userData.parts.weaponMount;
      while (mount.children.length) mount.remove(mount.children[0]);
      if (weaponObj) {
        this.playerWeaponMesh = buildWeapon3D(weaponObj);
        mount.add(this.playerWeaponMesh);
      }
    },

    setPlayerVehicle(vehObj) {
      if (this.playerVehicleMesh && this.worldGroup) {
        this.worldGroup.remove(this.playerVehicleMesh);
        this.playerVehicleMesh = null;
      }
      if (vehObj && this.worldGroup) {
        this.playerVehicleMesh = buildVehicle3D(vehObj);
        this.worldGroup.add(this.playerVehicleMesh);
      }
    },

    parkVehicleAsCover(x, z, yaw, vehObj) {
      if (!vehObj || !vehObj.canCover || !this.worldGroup) return;
      const mesh = buildVehicle3D(vehObj);
      mesh.position.set(x, 0, z);
      mesh.rotation.y = yaw;
      this.worldGroup.add(mesh);
      const col = { x, z, r: vehObj.cat === 'tank' ? 2.4 : 2.0, isCover: true };
      this.colliders.push(col);
      this.coverPoints.push(col);
      this.parkedVehicles.push({ mesh, vehObj, x, z, yaw });
      // Keep max 4 parked vehicles per zone for mobile performance
      if (this.parkedVehicles.length > 4) {
        const old = this.parkedVehicles.shift();
        this.worldGroup.remove(old.mesh);
      }
    },

    setStormRing(radius) {
      if (!this.worldGroup) return;
      if (!this.stormRingMesh) {
        this.stormRingMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(1, 1, 32, 48, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xff1e4d, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
        );
        this.stormRingMesh.position.y = 16;
        this.worldGroup.add(this.stormRingMesh);
      }
      this.stormRingMesh.visible = radius > 0 && radius < this.arenaRadius + 5;
      this.stormRingMesh.scale.set(Math.max(4, radius), 1, Math.max(4, radius));
    },

    /* ==================== DISPOSE & BUILD 400 UNIQUE REALISTIC WORLDS ==================== */
    disposeWorld() {
      if (this.worldGroup) {
        this.worldGroup.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        this.scene.remove(this.worldGroup);
      }
      this.worldGroup = new THREE.Group();
      this.scene.add(this.worldGroup);
      this.playerRig = null;
      this.playerVehicleMesh = null;
      this.stormRingMesh = null;
      this.colliders = [];
      this.coverPoints = [];
      this.parkedVehicles = [];
      this.swayProps = [];
      this.movingProps = [];
      this.billboards = [];
      this.projectiles = [];
      this.explosions = [];
      this.lootOrbs = [];
      this.chests = [];
      this.airdrops = [];
      this.particles = null;
      this.riverMesh = null;
      this.mercEntity = null;
    },

    buildOpenWorld(locId, seedStr) {
      this.disposeWorld();
      const loc = C.LOCATIONS.find((l) => l.id === locId) || C.LOCATIONS[0];
      const gfx = this.applyGraphicsPreset(C.Storage.data.graphics || 'medium');
      this.location = loc;
      this.particleType = loc.particle;
      const rng = C.createRNG(seedStr + '-' + loc.id);
      const R = this.arenaRadius;

      this.scene.background = new THREE.Color(loc.skyBot);
      this.scene.fog = new THREE.FogExp2(loc.fog, loc.fogDens * gfx.fogMult);

      const hemi = new THREE.HemisphereLight(loc.amb, loc.skyTop, 1.08);
      const sun = new THREE.DirectionalLight(loc.sun, 1.15);
      sun.position.set(45, 72, 32);
      this.worldGroup.add(hemi, sun);

      // 1. Gradient Sky Dome + Sun / Ringed Space Planet
      const skyC = document.createElement('canvas');
      skyC.width = 16; skyC.height = 128;
      const sctx = skyC.getContext('2d');
      const sg = sctx.createLinearGradient(0, 0, 0, 128);
      sg.addColorStop(0, '#' + loc.skyTop.toString(16).padStart(6, '0'));
      sg.addColorStop(0.58, '#' + loc.skyBot.toString(16).padStart(6, '0'));
      sg.addColorStop(1, '#' + loc.fog.toString(16).padStart(6, '0'));
      sctx.fillStyle = sg; sctx.fillRect(0, 0, 16, 128);
      const skyTex = new THREE.CanvasTexture(skyC); skyTex.encoding = THREE.sRGBEncoding;
      this.worldGroup.add(new THREE.Mesh(
        new THREE.SphereGeometry(220, 24, 16),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
      ));

      const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(9.5, 20, 20), new THREE.MeshBasicMaterial({ color: loc.sun, fog: false }));
      sunOrb.position.set(82, 90, -98);
      this.worldGroup.add(sunOrb);

      if (loc.ground === 'space' || loc.ground === 'alien' || loc.ground === 'lunar') {
        const ring = new THREE.Mesh(new THREE.RingGeometry(14, 21, 32), new THREE.MeshBasicMaterial({ color: 0xb56dff, side: THREE.DoubleSide, transparent: true, opacity: 0.55, fog: false }));
        ring.position.copy(sunOrb.position); ring.rotation.set(1.2, 0.3, 0.2);
        this.worldGroup.add(ring);
      }

      // 2. Smooth HD Ground Plane
      const gTex = getSmoothGroundTexture(loc.ground);
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(R * 3.4, R * 3.4),
        new THREE.MeshStandardMaterial({
          map: gTex,
          roughness: loc.ground === 'snow' || loc.ground === 'asphalt' ? 0.45 : 0.88,
          metalness: loc.ground === 'metal' || loc.ground === 'space' ? 0.4 : 0.05
        })
      );
      ground.rotation.x = -Math.PI / 2;
      this.worldGroup.add(ground);

      // 3. Distant Horizon Mountains / City Skyline
      const hillMat = new THREE.MeshStandardMaterial({ color: loc.fog, roughness: 0.9 });
      for (let i = 0; i < 32; i++) {
        const ang = (i / 32) * Math.PI * 2;
        const dist = R + 28 + rng() * 16;
        const h = 18 + rng() * 26, w = 14 + rng() * 12;
        const m = loc.features.includes('buildings')
          ? new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 1.4, w * 0.72), hillMat)
          : new THREE.Mesh(new THREE.ConeGeometry(w, h, 6), hillMat);
        m.position.set(Math.cos(ang) * dist, h * 0.45, Math.sin(ang) * dist);
        this.worldGroup.add(m);
      }

      const boundaryRing = new THREE.Mesh(
        new THREE.RingGeometry(R - 0.35, R + 0.35, 64),
        new THREE.MeshBasicMaterial({ color: loc.sun, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
      );
      boundaryRing.rotation.x = -Math.PI / 2; boundaryRing.position.y = 0.04;
      this.worldGroup.add(boundaryRing);

      // 4. River / Lava + Bridges + Floating Boats
      const hasRiver = loc.features.includes('river') || loc.features.includes('lava_river');
      const isLava = loc.features.includes('lava_river');
      if (hasRiver) {
        const rMat = new THREE.MeshStandardMaterial({
          color: isLava ? 0xff4514 : 0x168bb8, emissive: isLava ? 0xd42c00 : 0x073b52,
          emissiveIntensity: isLava ? 0.9 : 0.35, roughness: 0.16, transparent: true, opacity: 0.86
        });
        this.riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.5, R * 2.4), rMat);
        this.riverMesh.rotation.x = -Math.PI / 2; this.riverMesh.position.set(0, 0.03, 0);
        this.worldGroup.add(this.riverMesh);
      }
      if (loc.features.includes('bridge')) [-24, 0, 24].forEach((bz) => this.addBridge(0, bz, isLava || loc.ground === 'asphalt' || loc.ground === 'space'));
      if (loc.features.includes('boat') && hasRiver) {
        [-14, 14, -36].forEach((bz, bi) => this.addBoat(bi % 2 ? -2.2 : 2.2, bz));
      }

      // 5. SPECIAL SIGNATURE STRUCTURES (Railway Phatak, Airport Runway & Planes, Chakravyuh Labyrinth Rings!)
      if (loc.features.includes('railway_tracks')) this.addRailwayLine(loc.features.includes('railway_phatak'), loc.features.includes('train_coach'), loc.features.includes('platform_shed'));
      if (loc.features.includes('runway')) this.addAirportRunway(loc.features.includes('aeroplane'), loc.features.includes('control_tower'), loc.features.includes('hangar'));
      if (loc.features.includes('labyrinth_rings')) this.addChakravyuhRings(loc.labyrinthRings || 2, loc);

      // 6. Smart Placement Helper (keeps center spawn + railway/runway clear)
      const scaleN = (n) => Math.max(2, Math.round(n * gfx.propDensity));
      const isClear = (x, z, minR) => {
        if (Math.hypot(x, z) < 12) return false;
        if (hasRiver && Math.abs(x) < 10) return false;
        if (loc.features.includes('railway_tracks') && Math.abs(z + 18) < 8) return false;
        if (loc.features.includes('runway') && Math.abs(x) < 11) return false;
        for (const c of this.colliders) {
          if (Math.hypot(x - c.x, z - c.z) < c.r + minR) return false;
        }
        return true;
      };
      const placeRandom = (count, minR, fn) => {
        for (let i = 0; i < count; i++) {
          for (let tries = 0; tries < 10; tries++) {
            const ang = rng() * Math.PI * 2;
            const d = 13 + rng() * (R - 17);
            const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
            if (isClear(x, z, minR)) { fn(x, z, rng); break; }
          }
        }
      };

      if (loc.features.includes('enterable_houses')) placeRandom(scaleN(6), 7.5, (x, z) => this.addEnterableHouse(x, z, loc, rng));
      if (loc.features.includes('village_huts')) placeRandom(scaleN(9), 5.4, (x, z) => this.addVillageHut(x, z, rng));
      if (loc.features.includes('palace_domes')) placeRandom(scaleN(7), 6.5, (x, z) => this.addPalaceDome(x, z, loc, rng));
      if (loc.features.includes('buildings')) placeRandom(scaleN(9), 7.2, (x, z) => this.addBuilding(x, z, loc, rng));
      if (loc.features.includes('ruins')) placeRandom(scaleN(9), 4.8, (x, z) => this.addRuinArch(x, z, loc, rng));
      if (loc.features.includes('space_towers')) placeRandom(scaleN(10), 4.6, (x, z) => this.addSpaceTower(x, z, loc, rng));
      if (loc.features.includes('trees')) placeRandom(scaleN(22), 3.0, (x, z) => this.addTree(x, z, false, rng));
      if (loc.features.includes('pines')) placeRandom(scaleN(24), 2.8, (x, z) => this.addTree(x, z, true, rng));
      if (loc.features.includes('rocks')) placeRandom(scaleN(15), 2.8, (x, z) => this.addBoulder(x, z, loc, rng));
      if (loc.features.includes('dino_bones')) placeRandom(scaleN(6), 4.2, (x, z) => this.addDinoBones(x, z, rng));
      if (loc.features.includes('crates') || loc.features.includes('labyrinth_cover')) placeRandom(scaleN(14), 2.8, (x, z) => this.addTacticalCover(x, z, loc, rng));
      if (loc.features.includes('lamps')) placeRandom(scaleN(12), 2.2, (x, z) => this.addLamp(x, z, loc));
      if (loc.features.includes('well')) placeRandom(2, 4.0, (x, z) => this.addWell(x, z));

      // Living Village / Nature Wildlife: Circling Birds & Grazing Animals!
      if (loc.features.includes('birds')) {
        for (let i = 0; i < 8; i++) this.addFlyingBird(rng);
      }
      if (loc.features.includes('animals')) {
        placeRandom(6, 2.2, (x, z) => this.addVillageAnimal(x, z, rng));
      }

      if (loc.features.includes('bushes')) {
        for (let i = 0; i < scaleN(32); i++) {
          const ang = rng() * Math.PI * 2, d = 8 + rng() * (R - 10);
          const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
          if (hasRiver && Math.abs(x) < 7.5) continue;
          this.addBush(x, z, loc.ground === 'alien' ? 0x6242b8 : 0x2a6e34, rng);
        }
      }
      if (loc.features.includes('grass')) {
        for (let i = 0; i < scaleN(55); i++) {
          const ang = rng() * Math.PI * 2, d = 5 + rng() * (R - 8);
          const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
          if (hasRiver && Math.abs(x) < 7.2) continue;
          this.addGrassTuft(x, z, rng);
        }
      }

      // 7. Secret Supply Chests
      placeRandom(4, 2.4, (x, z) => this.spawnChest(x, z));

      // 8. Weather Particles
      this.buildParticles(loc, gfx.particles);
    },

    /* ==================== REALISTIC ARCHITECTURAL & WORLD PROPS ==================== */
    addChakravyuhRings(ringCount, loc) {
      const matWall = new THREE.MeshStandardMaterial({
        color: loc.ground === 'space' ? 0x1e1b4b : loc.ground === 'metal' ? 0x334155 : 0x6b5b47,
        roughness: 0.72, metalness: loc.ground === 'space' || loc.ground === 'metal' ? 0.55 : 0.1
      });
      const matTrim = new THREE.MeshBasicMaterial({ color: loc.sun });

      for (let rIdx = 0; rIdx < ringCount; rIdx++) {
        const rad = 22 + rIdx * 18;
        const segs = 12 + rIdx * 4;
        for (let i = 0; i < segs; i++) {
          // Leave wide strategic entry gates (Chakravyuh openings!)
          if (i % 3 === 0) continue;
          const ang = (i / segs) * Math.PI * 2;
          const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
          const wallLen = (2 * Math.PI * rad) / segs * 0.72;
          const wall = new THREE.Mesh(new THREE.BoxGeometry(wallLen, 3.6, 1.4), matWall);
          wall.position.set(x, 1.8, z);
          wall.rotation.y = -ang + Math.PI / 2;
          const cap = new THREE.Mesh(new THREE.BoxGeometry(wallLen + 0.1, 0.22, 1.5), matTrim);
          cap.position.y = 1.85;
          wall.add(cap);
          this.worldGroup.add(wall);
          // Multi-circle colliders along wall so hero & villains can hide behind cleanly
          const dirX = Math.cos(wall.rotation.y), dirZ = -Math.sin(wall.rotation.y);
          [-wallLen * 0.28, 0, wallLen * 0.28].forEach((off) => {
            const c = { x: x + dirX * off, z: z + dirZ * off, r: 1.45, isCover: true };
            this.colliders.push(c);
            this.coverPoints.push(c);
          });
        }
      }
    },

    addEnterableHouse(x, z, loc, rng) {
      // Real Enterable Room: 3 solid walls + 1 front wall with wide open Doorway + Roof!
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const rot = Math.floor(rng() * 4) * (Math.PI / 2);
      grp.rotation.y = rot;
      const W = 7.2, H = 4.0, D = 6.2;
      const wallCol = loc.era === 'adim' ? 0x8a755c : loc.era === 'cdb' ? 0x64748b : 0xb59b7c;
      const matW = new THREE.MeshStandardMaterial({ color: wallCol, roughness: 0.82 });
      const matRoof = new THREE.MeshStandardMaterial({ color: loc.era === 'cdb' ? 0x334155 : 0x7c2d12, roughness: 0.78 });

      // Interior Floor
      const flr = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 }));
      flr.rotation.x = -Math.PI / 2; flr.position.y = 0.04;

      // Back, Left, Right Walls
      const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.45), matW); back.position.set(0, H / 2, -D / 2);
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.45, H, D), matW); left.position.set(-W / 2, H / 2, 0);
      const right = new THREE.Mesh(new THREE.BoxGeometry(0.45, H, D), matW); right.position.set(W / 2, H / 2, 0);
      // Front wall split around wide 2.4m doorway
      const fL = new THREE.Mesh(new THREE.BoxGeometry(2.3, H, 0.45), matW); fL.position.set(-W / 2 + 1.15, H / 2, D / 2);
      const fR = new THREE.Mesh(new THREE.BoxGeometry(2.3, H, 0.45), matW); fR.position.set(W / 2 - 1.15, H / 2, D / 2);
      const fTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 0.45), matW); fTop.position.set(0, H - 0.55, D / 2);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.35, D + 0.6), matRoof); roof.position.y = H + 0.15;

      grp.add(flr, back, left, right, fL, fR, fTop, roof);
      this.worldGroup.add(grp);

      // Add corner colliders leaving doorway open so player can walk inside and hide!
      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      const addLocalCol = (lx, lz, r) => {
        const wx = x + lx * cosR + lz * sinR;
        const wz = z - lx * sinR + lz * cosR;
        const c = { x: wx, z: wz, r, isCover: true };
        this.colliders.push(c);
        this.coverPoints.push(c);
      };
      addLocalCol(-W / 2, -D / 2, 1.2); addLocalCol(0, -D / 2, 1.3); addLocalCol(W / 2, -D / 2, 1.2);
      addLocalCol(-W / 2, 0, 1.2); addLocalCol(W / 2, 0, 1.2);
      addLocalCol(-W / 2 + 0.9, D / 2, 1.05); addLocalCol(W / 2 - 0.9, D / 2, 1.05);
    },

    addVillageHut(x, z, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      grp.rotation.y = rng() * Math.PI * 2;
      const mud = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 2.7, 10), new THREE.MeshStandardMaterial({ color: 0xb8966e, roughness: 0.92 }));
      mud.position.y = 1.35;
      const thatch = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0x926829, roughness: 0.95 }));
      thatch.position.y = 3.65;
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.8, 0.2), new THREE.MeshStandardMaterial({ color: 0x3b2312 }));
      door.position.set(0, 0.9, 2.35);
      grp.add(mud, thatch, door);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 2.7, isCover: true });
    },

    addRailwayLine(hasPhatak, hasTrain, hasShed) {
      const rz = -18;
      const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x452a16, roughness: 0.9 });
      [-1.0, 1.0].forEach((off) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(this.arenaRadius * 2.1, 0.14, 0.14), railMat);
        rail.position.set(0, 0.08, rz + off);
        this.worldGroup.add(rail);
      });
      for (let rx = -this.arenaRadius; rx <= this.arenaRadius; rx += 2.2) {
        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 2.8), woodMat);
        tie.position.set(rx, 0.04, rz);
        this.worldGroup.add(tie);
      }

      if (hasPhatak) {
        // Black & Yellow Railway Phatak Barrier Gate + Blinking Red Signal!
        [-4.2, 4.2].forEach((pz, idx) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.2, 0.45), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
          post.position.set(-7, 1.1, rz + pz);
          const arm = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.18, 0.18), new THREE.MeshStandardMaterial({ color: idx === 0 ? 0xfacc15 : 0x111827 }));
          arm.position.set(-1.5, 1.65, rz + pz);
          const light = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), new THREE.MeshBasicMaterial({ color: 0xff1e4d }));
          light.position.set(-7, 2.45, rz + pz);
          this.worldGroup.add(post, arm, light);
          this.movingProps.push({ type: 'blink', mesh: light, phase: idx * 3.14 });
        });
      }

      if (hasTrain) {
        // Detailed Indian Railway Express Coaches (Great Cover!)
        const coachMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4, metalness: 0.45 });
        const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        const winMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd });
        [18, 32].forEach((cx) => {
          const grp = new THREE.Group(); grp.position.set(cx, 0, rz);
          const body = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.2, 3.0), coachMat); body.position.y = 2.05;
          const stripe = new THREE.Mesh(new THREE.BoxGeometry(12.25, 0.28, 3.05), stripeMat); stripe.position.y = 1.6;
          grp.add(body, stripe);
          for (let wx = -4.5; wx <= 4.5; wx += 1.8) {
            const w1 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9), winMat); w1.position.set(wx, 2.5, 1.52);
            const w2 = w1.clone(); w2.position.z = -1.52; w2.rotation.y = Math.PI;
            grp.add(w1, w2);
          }
          this.worldGroup.add(grp);
          [-4.2, 0, 4.2].forEach((ox) => {
            const c = { x: cx + ox, z: rz, r: 2.0, isCover: true };
            this.colliders.push(c); this.coverPoints.push(c);
          });
        });
      }

      if (hasShed) {
        const plat = new THREE.Mesh(new THREE.BoxGeometry(34, 0.7, 5.2), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 }));
        plat.position.set(-16, 0.35, rz - 5.2);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(32, 0.25, 5.0), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
        roof.position.set(-16, 4.8, rz - 5.2);
        this.worldGroup.add(plat, roof);
      }
    },

    addAirportRunway(hasPlanes, hasTower, hasHangar) {
      const rw = new THREE.Mesh(new THREE.PlaneGeometry(14, this.arenaRadius * 2.1), new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.6 }));
      rw.rotation.x = -Math.PI / 2; rw.position.y = 0.03;
      this.worldGroup.add(rw);
      for (let z = -this.arenaRadius + 6; z <= this.arenaRadius - 6; z += 9) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 4.2), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
        dash.rotation.x = -Math.PI / 2; dash.position.set(0, 0.05, z);
        this.worldGroup.add(dash);
      }

      const makePlane = (isFlying) => {
        const p = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.5, roughness: 0.25 });
        const accMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.3 });
        const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.95, 13, 12), bodyMat); fuse.rotation.x = Math.PI / 2; fuse.position.y = 2.0;
        const wing = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.24, 2.8), bodyMat); wing.position.set(0, 1.85, -0.5);
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 2.2), accMat); tail.position.set(0, 3.5, 5.4);
        const engL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.8, 10), accMat); engL.rotation.x = Math.PI / 2; engL.position.set(-3.4, 1.35, -0.8);
        const engR = engL.clone(); engR.position.x = 3.4;
        p.add(fuse, wing, tail, engL, engR);
        if (isFlying) p.scale.setScalar(0.85);
        return p;
      };

      if (hasPlanes) {
        // Parked Jet on Tarmac
        const parked = makePlane(false);
        parked.position.set(-22, 0, -14); parked.rotation.y = 0.6;
        this.worldGroup.add(parked);
        this.colliders.push({ x: -22, z: -14, r: 5.5, isCover: true });
        // Flying Aeroplane circling high overhead!
        const flyer = makePlane(true);
        flyer.position.set(0, 36, 0);
        this.worldGroup.add(flyer);
        this.movingProps.push({ type: 'orbit', mesh: flyer, rad: 48, height: 34, speed: 0.32, phase: 0 });
      }

      if (hasTower) {
        const grp = new THREE.Group(); grp.position.set(24, 0, -20);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.4, 15, 8), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.5 })); shaft.position.y = 7.5;
        const deck = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 2.8, 2.8, 8), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8, roughness: 0.1 })); deck.position.y = 16.2;
        grp.add(shaft, deck);
        this.worldGroup.add(grp);
        this.colliders.push({ x: 24, z: -20, r: 3.2, isCover: true });
      }

      if (hasHangar) {
        const h = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 14, 14, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x475569, side: THREE.DoubleSide }));
        h.rotation.z = Math.PI / 2; h.position.set(28, 0, 14);
        this.worldGroup.add(h);
        this.colliders.push({ x: 28, z: 14, r: 6.5, isCover: true });
      }
    },

    addPalaceDome(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const stone = new THREE.MeshStandardMaterial({ color: loc.ground === 'sand' ? 0xcfa46b : 0xb59c82, roughness: 0.78 });
      const gold = new THREE.MeshStandardMaterial({ color: 0xf5c451, metalness: 0.75, roughness: 0.25 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.4, 5.8), stone); base.position.y = 2.2;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(2.6, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.65), gold); dome.position.y = 4.3;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.4, 8), gold); spire.position.y = 7.4;
      grp.add(base, dome, spire);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 3.6, isCover: true });
    },

    addBoat(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 0.25, z);
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.65, 4.6), new THREE.MeshStandardMaterial({ color: 0x6b3e1a, roughness: 0.85 }));
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0x452710 })); mast.position.y = 1.6;
      const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.2), new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide })); sail.position.set(0.6, 1.8, 0); sail.rotation.y = Math.PI / 2;
      grp.add(hull, mast, sail);
      this.worldGroup.add(grp);
      this.movingProps.push({ type: 'bob', mesh: grp, baseY: 0.25, phase: z * 0.2 });
    },

    addFlyingBird(rng) {
      const grp = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.28), mat); wL.position.x = -0.38;
      const wR = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.28), mat); wR.position.x = 0.38;
      grp.add(wL, wR);
      this.worldGroup.add(grp);
      this.movingProps.push({ type: 'bird', mesh: grp, wL, wR, rad: 18 + rng() * 34, height: 11 + rng() * 14, speed: 0.45 + rng() * 0.35, phase: rng() * 6.28 });
    },

    addVillageAnimal(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const col = rng() > 0.5 ? 0xd6b48a : 0x5c3c24;
      const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 1.45), mat); body.position.y = 0.85;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.55), mat); head.position.set(0, 1.18, 0.82);
      const legGeo = new THREE.BoxGeometry(0.16, 0.58, 0.16);
      [[-0.25, -0.5], [0.25, -0.5], [-0.25, 0.5], [0.25, 0.5]].forEach(([lx, lz]) => {
        const lg = new THREE.Mesh(legGeo, mat); lg.position.set(lx, 0.29, lz); grp.add(lg);
      });
      grp.add(body, head);
      grp.rotation.y = rng() * Math.PI * 2;
      this.worldGroup.add(grp);
      this.movingProps.push({ type: 'graze', mesh: grp, phase: rng() * 6.28 });
    },

    addDinoBones(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = rng() * Math.PI;
      const boneMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.78 });
      for (let i = -2; i <= 2; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.18, 6, 12, Math.PI), boneMat);
        rib.position.set(0, 0.1, i * 1.15);
        grp.add(rib);
      }
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 2.5, isCover: true });
    },

    addTacticalCover(x, z, loc, rng) {
      const mat = new THREE.MeshStandardMaterial({ color: loc.era === 'cdb' ? 0x475569 : loc.era === 'ballcity' ? 0x1e293b : 0x785536, roughness: 0.8 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.45, 1.1), mat);
      b.position.set(x, 0.72, z); b.rotation.y = rng() * Math.PI;
      this.worldGroup.add(b);
      const c = { x, z, r: 1.65, isCover: true };
      this.colliders.push(c);
      this.coverPoints.push(c);
    },

    addTree(x, z, isPine, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const scale = 0.85 + rng() * 0.65;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * scale, 0.44 * scale, 3.8 * scale, 8), new THREE.MeshStandardMaterial({ color: 0x52341c, roughness: 0.92 }));
      trunk.position.y = 1.9 * scale; grp.add(trunk);
      if (isPine) {
        [3.4, 4.9, 6.2].forEach((yy, i) => {
          const cone = new THREE.Mesh(new THREE.ConeGeometry((2.4 - i * 0.55) * scale, 2.4 * scale, 8), new THREE.MeshStandardMaterial({ color: i === 2 ? 0xd9eefc : 0x245242, roughness: 0.85 }));
          cone.position.y = yy * scale; grp.add(cone);
        });
      } else {
        const leafMat = new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0x236630 : 0x2f7d3a, roughness: 0.85 });
        const crown = new THREE.Group(); crown.position.y = 4.2 * scale;
        [[0, 0.4, 0, 2.1], [-1.1, -0.2, 0.7, 1.4], [1.1, -0.1, -0.6, 1.45]].forEach(([cx, cy, cz, cr]) => {
          const b = new THREE.Mesh(new THREE.DodecahedronGeometry(cr * scale, 1), leafMat);
          b.position.set(cx * scale, cy * scale, cz * scale); crown.add(b);
        });
        grp.add(crown);
        this.swayProps.push({ obj: crown, phase: rng() * 6.28, amp: 0.03 });
      }
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 0.8 * scale });
    },

    addBush(x, z, col, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 });
      for (let i = 0; i < 3; i++) {
        const r = 0.65 + rng() * 0.55;
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), mat);
        m.position.set((rng() - 0.5) * 1.1, r * 0.55, (rng() - 0.5) * 1.1);
        grp.add(m);
      }
      this.worldGroup.add(grp);
    },

    addGrassTuft(x, z, rng) {
      const h = 0.65 + rng() * 0.65;
      const mat = new THREE.MeshStandardMaterial({ color: 0x438f3d, side: THREE.DoubleSide, roughness: 0.9 });
      const g = new THREE.Group(); g.position.set(x, h * 0.5, z);
      const p1 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, h), mat);
      const p2 = p1.clone(); p2.rotation.y = Math.PI / 2;
      g.add(p1, p2); this.worldGroup.add(g);
      this.swayProps.push({ obj: g, phase: rng() * 6.28, amp: 0.09 });
    },

    addBridge(x, z, isModern) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const deckMat = new THREE.MeshStandardMaterial({ color: isModern ? 0x2c3647 : 0x734b2a, roughness: 0.65, metalness: isModern ? 0.45 : 0.05 });
      const railMat = new THREE.MeshStandardMaterial({ color: isModern ? 0x38e8ff : 0x4d3018, emissive: isModern ? 0x165e73 : 0x000000, emissiveIntensity: 0.5 });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.35, 5.4), deckMat); deck.position.y = 0.22; grp.add(deck);
      [-2.5, 2.5].forEach((rz) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.16, 0.16), railMat); rail.position.set(0, 1.25, rz); grp.add(rail);
      });
      this.worldGroup.add(grp);
    },

    addBuilding(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const w = 5.5 + rng() * 3.0, h = 11 + rng() * 14;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), new THREE.MeshStandardMaterial({ color: 0x1b2336, roughness: 0.45, metalness: 0.45 }));
      b.position.y = h / 2;
      const s1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, 0.42, w + 0.18), new THREE.MeshBasicMaterial({ color: loc.sun }));
      s1.position.y = h - 0.8;
      const s2 = s1.clone(); s2.position.y = h * 0.52;
      grp.add(b, s1, s2);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: w * 0.62, isCover: true });
    },

    addRuinArch(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = rng() * Math.PI;
      const mat = new THREE.MeshStandardMaterial({ color: 0x7a6c5a, roughness: 0.9 });
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 5.2, 8), mat); pL.position.set(-2.2, 2.6, 0);
      const pR = pL.clone(); pR.position.x = 2.2;
      const top = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.85, 1.2), mat); top.position.y = 5.4;
      grp.add(pL, pR, top); this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 1.5, isCover: true });
    },

    addSpaceTower(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const h = 7 + rng() * 9;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.6, h, 6), new THREE.MeshStandardMaterial({ color: 0x1d2442, metalness: 0.75, roughness: 0.25 }));
      spire.position.y = h / 2;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 8, 20), new THREE.MeshBasicMaterial({ color: loc.sun }));
      ring.rotation.x = Math.PI / 2; ring.position.y = h * 0.68;
      grp.add(spire, ring); this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 1.75, isCover: true });
    },

    addBoulder(x, z, loc, rng) {
      const r = 1.2 + rng() * 1.4;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), new THREE.MeshStandardMaterial({ color: loc.ground === 'snow' ? 0x6f8599 : 0x57524c, roughness: 0.92 }));
      rock.position.set(x, r * 0.62, z); rock.scale.set(1.2, 0.85, 1.0);
      this.worldGroup.add(rock);
      this.colliders.push({ x, z, r: r * 1.05, isCover: true });
    },

    addLamp(x, z, loc) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 4.6, 8), new THREE.MeshStandardMaterial({ color: 0x262d3b, metalness: 0.7 }));
      post.position.set(x, 2.3, z);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), new THREE.MeshBasicMaterial({ color: loc.sun }));
      bulb.position.set(x, 4.7, z);
      this.worldGroup.add(post, bulb);
      this.colliders.push({ x, z, r: 0.35 });
    },

    addWell(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.65, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0x6e665d, roughness: 0.9 })); base.position.y = 0.6;
      const water = new THREE.Mesh(new THREE.CircleGeometry(1.3, 12), new THREE.MeshBasicMaterial({ color: 0x1688b8 })); water.rotation.x = -Math.PI / 2; water.position.y = 1.05;
      grp.add(base, water); this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 1.8, isCover: true });
    },

    buildParticles(loc, count) {
      const n = count || 240;
      const span = this.arenaRadius * 2.2;
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = (Math.random() - 0.5) * span;
        pos[i * 3 + 1] = 0.6 + Math.random() * 20;
        pos[i * 3 + 2] = (Math.random() - 0.5) * span;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const cMap = { rain: 0x99d6ff, snow: 0xffffff, embers: 0xff7722, fireflies: 0xaaff66, dust: 0xe6c493, bubbles: 0x70f5ff, stars: 0xd9ccff };
      this.particles = new THREE.Points(geo, new THREE.PointsMaterial({ color: cMap[loc.particle] || 0xffffff, size: loc.particle === 'rain' ? 0.16 : 0.25, transparent: true, opacity: 0.8 }));
      this.worldGroup.add(this.particles);
    },

    /* ==================== ENTITIES, COLORFUL BLASTS, AIRDROPS & 3D IN-WORLD MERC ==================== */
    async createVillainVisual(spec, x, z, isBoss) {
      if (spec.type === 'png' && spec.pngId) {
        const bb = await this.createCharacterBillboard(spec.pngId, x, z, {
          scale: isBoss ? 4.4 : 2.6, auraColor: isBoss ? 0xf5c451 : 0xff2b55, emissive: 0x2b0a12, emissiveIntensity: 0.45
        });
        const hpBar = createHealthBarSprite();
        hpBar.group.position.y = isBoss ? 4.9 : 3.0;
        bb.group.add(hpBar.group);
        bb.group.userData.headY = isBoss ? 3.8 : 2.2;
        return { group: bb.group, hpBar, isBillboard: true };
      }
      const res = buildProceduralVillain3D(spec.type || spec.id, spec.color, spec.accent, isBoss);
      res.group.position.set(x, 0, z);
      this.worldGroup.add(res.group);
      return res;
    },

    async createCharacterBillboard(charId, x, z, opts = {}) {
      const info = C.CHARACTERS[charId] || C.CHARACTERS.acp;
      const loaded = await C.CutoutLoader.load(charId);
      const h = opts.scale || info.scale || 2.35;
      const w = h * (loaded.aspect || 0.72);
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const mat = new THREE.MeshStandardMaterial({
        map: loaded.texture, transparent: true, alphaTest: 0.12, side: THREE.DoubleSide,
        roughness: 0.55, emissive: opts.emissive || 0x101420, emissiveIntensity: opts.emissiveIntensity || 0.3
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      plane.position.y = h * 0.5 + (opts.hover ? 0.55 : 0.05);
      group.add(plane);

      if (opts.auraColor) {
        const aura = new THREE.Mesh(new THREE.RingGeometry(w * 0.46, w * 0.62, 24), new THREE.MeshBasicMaterial({ color: opts.auraColor, transparent: true, opacity: 0.78, side: THREE.DoubleSide }));
        aura.rotation.x = -Math.PI / 2; aura.position.y = 0.06;
        group.add(aura);
      }
      this.worldGroup.add(group);
      const entry = { charId, group, plane, baseY: plane.position.y, hover: !!opts.hover, bobPhase: Math.random() * 6.28 };
      this.billboards.push(entry);
      return entry;
    },

    spawnProjectile(x, y, z, vx, vy, vz, color, isEnemy, isBomb, dmg, blastRadius, meta) {
      const m = meta || {};
      let geo;
      if (isBomb) geo = new THREE.SphereGeometry(0.32, 12, 12);
      else if (m.isArrow) geo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 6);
      else geo = new THREE.SphereGeometry(isEnemy ? 0.22 : 0.17, 8, 8);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: color || 0x38e8ff }));
      mesh.position.set(x, y, z);
      if (m.isArrow) mesh.lookAt(x + vx, y + vy, z + vz);
      this.worldGroup.add(mesh);
      const p = {
        mesh, x, y, z, vx, vy, vz, isEnemy, isBomb, dmg, blastRadius: blastRadius || 8,
        life: isBomb ? 2.6 : 1.9, fxType: m.fxType || 'shockwave', color: color || 0xff6b24,
        color2: m.color2 || 0xfacc15, miniKills: m.miniKills || 0, source: m.source || 'gun'
      };
      this.projectiles.push(p);
      return p;
    },

    spawnExplosion(x, y, z, radius, color, color2, fxType) {
      const grp = new THREE.Group(); grp.position.set(x, y, z);
      const c1 = color || 0xff6b24, c2 = color2 || 0xffe478;
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 14), new THREE.MeshBasicMaterial({ color: c1, transparent: true, opacity: 0.78 }));
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.65, 1.18, 28), new THREE.MeshBasicMaterial({ color: c2, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 8, 24), new THREE.MeshBasicMaterial({ color: fxType === 'rainbow_nova' ? 0x38e8ff : c1, transparent: true, opacity: 0.85 }));
      ring2.rotation.x = Math.PI / 3;
      grp.add(sphere, ring, ring2);
      this.worldGroup.add(grp);
      this.explosions.push({ grp, sphere, ring, ring2, maxR: radius || 7, age: 0, dur: 0.56 });
    },

    spawnLootOrb(x, z, lootDef) {
      const grp = new THREE.Group(); grp.position.set(x, 1.15, z);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshStandardMaterial({ color: lootDef.color, emissive: lootDef.color, emissiveIntensity: 0.9, roughness: 0.15 }));
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.25, 9, 8, 1, true), new THREE.MeshBasicMaterial({ color: lootDef.color, transparent: true, opacity: 0.24, side: THREE.DoubleSide }));
      beam.position.y = 4; grp.add(orb, beam);
      this.worldGroup.add(grp);
      const entry = { grp, x, z, lootDef, collected: false, age: 0 };
      this.lootOrbs.push(entry);
      return entry;
    },

    spawnChest(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.9, 0.95), new THREE.MeshStandardMaterial({ color: 0x6b3e14, roughness: 0.6 })); box.position.y = 0.45;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.16, 1.02), new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0xb37400, emissiveIntensity: 0.7, metalness: 0.8 })); trim.position.y = 0.86;
      const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.35, 14, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xf5c451, transparent: true, opacity: 0.18, side: THREE.DoubleSide })); beacon.position.y = 7;
      grp.add(box, trim, beacon); this.worldGroup.add(grp);
      this.chests.push({ grp, x, z, opened: false });
    },

    spawnAirdrop(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 32, z);
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 1.6), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 })); crate.position.y = 0.7;
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.25, 1.66), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); band.position.y = 0.7;
      const chute = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide }));
      chute.position.y = 4.6;
      const smoke = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.9, 26, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xff2b55, transparent: true, opacity: 0.22, side: THREE.DoubleSide }));
      smoke.position.y = 13; smoke.visible = false;
      grp.add(crate, band, chute, smoke);
      this.worldGroup.add(grp);
      const ad = { grp, chute, smoke, x, y: 32, z, landed: false, opened: false };
      this.airdrops.push(ad);
      return ad;
    },

    /* ==================== 3D IN-WORLD APPEARING WHITE JINN MERC (NO PLAIN POPUP!) ==================== */
    async spawnInWorldMerc(x, z, advanceZone, titleText) {
      if (this.mercEntity && this.mercEntity.grp) {
        this.worldGroup.remove(this.mercEntity.grp);
      }
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);

      // Swirling Magic Smoke Vortex + Light Beam
      const vortex = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.2, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.42, side: THREE.DoubleSide }));
      vortex.rotation.x = Math.PI; vortex.position.y = 1.6;
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.1, 10, 32), new THREE.MeshBasicMaterial({ color: 0xf5c451 })); r1.position.y = 2.6;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.08, 10, 32), new THREE.MeshBasicMaterial({ color: 0x38e8ff })); r2.position.y = 2.6;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.1, 46, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.24, side: THREE.DoubleSide })); beam.position.y = 23;

      // 3D White Jinn Body + Golden Turban + Floating Merc Cutout Crest
      const jinnMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.55, roughness: 0.2 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0xd97706, emissiveIntensity: 0.5, metalness: 0.8 });
      const jTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.22, 1.9, 12), jinnMat); jTorso.position.y = 2.2;
      const jHead = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), jinnMat); jHead.position.y = 3.55;
      const turban = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.16, 8, 16), goldMat); turban.rotation.x = Math.PI / 2; turban.position.y = 3.88;
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 1.1, 8), jinnMat); armL.position.set(-0.95, 2.55, 0.2); armL.rotation.z = 0.6;
      const armR = armL.clone(); armR.position.x = 0.95; armR.rotation.z = -0.6;

      grp.add(vortex, r1, r2, beam, jTorso, jHead, turban, armL, armR);
      this.worldGroup.add(grp);

      // Dramatic smoke explosion when Merc materializes in 3D space!
      this.spawnExplosion(x, 1.8, z, 6.5, 0x38e8ff, 0xf5c451, 'rainbow_nova');

      this.mercEntity = { grp, vortex, r1, r2, x, z, advanceZone: !!advanceZone, titleText: titleText || '', age: 0, active: true };
      return this.mercEntity;
    },

    hideMerc() {
      if (this.mercEntity && this.mercEntity.grp) {
        this.mercEntity.grp.visible = false;
        this.mercEntity.active = false;
      }
    },

    /* ==================== COLLISION RESOLUTION ==================== */
    resolveMove(curX, curZ, nextX, nextZ, radius, isFlying) {
      const r = radius || 0.65;
      let fx = nextX, fz = nextZ;
      const maxR = this.arenaRadius - 1.2;
      const dist = Math.hypot(fx, fz);
      if (dist > maxR) { fx = (fx / dist) * maxR; fz = (fz / dist) * maxR; }
      if (isFlying) return { x: fx, z: fz };

      for (let i = 0; i < this.colliders.length; i++) {
        const c = this.colliders[i];
        const dx = fx - c.x, dz = fz - c.z;
        const minDist = r + c.r;
        const dSq = dx * dx + dz * dz;
        if (dSq < minDist * minDist && dSq > 0.0001) {
          const d = Math.sqrt(dSq);
          fx = c.x + (dx / d) * minDist;
          fz = c.z + (dz / d) * minDist;
        }
      }
      return { x: fx, z: fz };
    },

    isNearCover(x, z) {
      for (let i = 0; i < this.coverPoints.length; i++) {
        const c = this.coverPoints[i];
        if (Math.hypot(x - c.x, z - c.z) <= c.r + 2.3) return true;
      }
      return false;
    },

    /* ==================== 60 FPS CAMERA, HERO ANIMATION & WORLD UPDATE ==================== */
    update(dt, time, player, opts) {
      if (!this.worldGroup) return;
      const st = opts || {};
      const moveMag = st.moveMag || 0;
      const crouch = !!st.crouch;
      const flying = !!st.flying;
      const giantScale = st.giantScale || 1.0;

      // 1. Update 3D Hero Position, Limbs & Combat Animations
      if (this.playerRig) {
        this.playerRig.position.set(player.x, player.groundY || 0, player.z);
        this.playerRig.rotation.y = player.yaw;
        this.playerRig.visible = (this.cameraMode !== 'fps' && !this.scopeActive);

        const parts = this.playerRig.userData && this.playerRig.userData.parts;
        if (parts) {
          const walkSpd = st.sprinting ? 14 : 9.5;
          const swing = moveMag > 0.1 && !flying ? Math.sin(time * walkSpd) * 0.65 * moveMag : 0;
          if (parts.legL) parts.legL.rotation.x = swing;
          if (parts.legR) parts.legR.rotation.x = -swing;

          // Crouch posture
          const baseTorsoY = this.playerRig.userData.isMorph ? 1.55 : 1.32;
          const baseHeadY = this.playerRig.userData.isMorph ? 2.48 : 2.02;
          if (parts.torso) parts.torso.position.y = crouch ? baseTorsoY - 0.36 : baseTorsoY;
          if (parts.head) parts.head.position.y = crouch ? baseHeadY - 0.40 : baseHeadY;

          // Wing Flap for Giant Bat
          if (this.playerRig.userData.morphForm === 'bat') {
            const flap = Math.sin(time * 12) * 0.55;
            parts.armL.rotation.z = flap;
            parts.armR.rotation.z = -flap;
          } else {
            // Combat Swing / Recoil / Aiming Arm Animation
            if (this.swingAnim > 0) {
              this.swingAnim = Math.max(0, this.swingAnim - dt * 4.8);
              const p = Math.sin(this.swingAnim * Math.PI);
              parts.armR.rotation.set(-1.35 * p - 0.4, 0.8 * p, 0);
              parts.armL.rotation.set(-0.6 * p, 0, 0);
            } else if (this.recoilAnim > 0) {
              this.recoilAnim = Math.max(0, this.recoilAnim - dt * 7.5);
              parts.armR.rotation.set(1.35 + this.recoilAnim * 0.35, 0, 0);
            } else {
              parts.armL.rotation.set(-swing * 0.65, 0, 0);
              parts.armR.rotation.set(st.aiming ? 1.32 : (0.55 + swing * 0.45), 0, 0);
            }
          }
        }
      }

      // 2. Update Active 3D Vehicle Mesh
      if (this.playerVehicleMesh) {
        this.playerVehicleMesh.position.set(player.x, Math.max(0, (player.groundY || 0) - 0.1), player.z);
        this.playerVehicleMesh.rotation.y = player.yaw;
        if (this.playerVehicleMesh.userData.rotor) {
          this.playerVehicleMesh.userData.rotor.rotation.y = time * 24;
        }
      }

      // 3. Free Fire / PUBG 3rd-Person, Scope ADS, FPS & Top-Down Camera Positioning!
      const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
      const baseH = (player.groundY || 0) + (crouch ? 1.25 : 1.85) * Math.min(2.2, giantScale * 0.72 + 0.28);
      let camX = player.x, camY = baseH, camZ = player.z;

      if (this.scopeActive) {
        // Precision ADS Scope Camera (Clean forward view over sights)
        camX = player.x - sinY * 0.45;
        camY = baseH + 0.15;
        camZ = player.z - cosY * 0.45;
        this.camera.position.set(camX, camY, camZ);
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.y = player.yaw;
        this.camera.rotation.x = player.pitch;
      } else if (this.cameraMode === 'top') {
        // High Tactical Top-Down View (Hunter Assassin / PUBG Map View!)
        const dist = (this.playerVehicleMesh ? 16 : 12.5) * (giantScale > 1.3 ? 1.35 : 1);
        const h = (this.playerVehicleMesh ? 18 : 14.5) * (giantScale > 1.3 ? 1.25 : 1);
        camX = player.x + sinY * dist;
        camY = (player.groundY || 0) + h;
        camZ = player.z + cosY * dist;
        this.camera.position.set(camX, camY, camZ);
        this.camera.lookAt(player.x - sinY * 4, (player.groundY || 0) + 1.2, player.z - cosY * 4);
      } else if (this.cameraMode === 'fps') {
        this.camera.position.set(player.x, baseH, player.z);
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.y = player.yaw;
        this.camera.rotation.x = player.pitch;
      } else {
        // DEFAULT: Free Fire / PUBG Over-the-Shoulder 3rd-Person 360° Camera!
        const extraDist = this.playerVehicleMesh ? 4.2 : (giantScale > 1.3 ? 3.8 : 0);
        const camDist = 6.2 + extraDist;
        const camH = baseH + (this.playerVehicleMesh ? 2.6 : 1.55) - Math.sin(player.pitch) * 2.6;
        const shoulderOff = this.playerVehicleMesh ? 0 : 0.72;
        camX = player.x + sinY * camDist + cosY * shoulderOff;
        camZ = player.z + cosY * camDist - sinY * shoulderOff;
        camY = Math.max((player.groundY || 0) + 0.9, camH);
        this.camera.position.set(camX, camY, camZ);
        const lookDist = 18;
        const lookY = baseH + Math.sin(player.pitch) * lookDist * 0.75;
        this.camera.lookAt(player.x - sinY * lookDist, lookY, player.z - cosY * lookDist);
      }

      // Camera Shake
      if (this.shakeTime > 0) {
        this.shakeTime -= dt;
        const s = this.shakeAmp * Math.max(0, this.shakeTime * 3.5);
        this.camera.position.x += (Math.random() - 0.5) * s;
        this.camera.position.y += (Math.random() - 0.5) * s;
      }

      this.playerLight.position.set(player.x, baseH + 1.5, player.z);

      // 4. Living World Props Animation (Birds, Flying Aeroplanes, Boats, Railway Lights, Grazing)
      for (let i = 0; i < this.swayProps.length; i++) {
        const sp = this.swayProps[i];
        sp.obj.rotation.z = Math.sin(time * 2.1 + sp.phase) * sp.amp;
      }

      for (let i = 0; i < this.movingProps.length; i++) {
        const mp = this.movingProps[i];
        if (mp.type === 'bird') {
          const a = time * mp.speed + mp.phase;
          mp.mesh.position.set(Math.cos(a) * mp.rad, mp.height + Math.sin(a * 2) * 1.2, Math.sin(a) * mp.rad);
          mp.mesh.rotation.y = -a;
          const f = Math.sin(time * 11 + mp.phase) * 0.6;
          mp.wL.rotation.z = f; mp.wR.rotation.z = -f;
        } else if (mp.type === 'orbit') {
          const a = time * mp.speed + mp.phase;
          mp.mesh.position.set(Math.cos(a) * mp.rad, mp.height, Math.sin(a) * mp.rad);
          mp.mesh.rotation.y = -a + Math.PI;
        } else if (mp.type === 'bob') {
          mp.mesh.position.y = mp.baseY + Math.sin(time * 2.4 + mp.phase) * 0.1;
          mp.mesh.rotation.z = Math.sin(time * 1.7 + mp.phase) * 0.06;
        } else if (mp.type === 'blink') {
          mp.mesh.visible = Math.sin(time * 7 + mp.phase) > 0;
        } else if (mp.type === 'graze') {
          mp.mesh.rotation.x = Math.sin(time * 1.4 + mp.phase) * 0.06;
        }
      }

      // 5. Face Billboards (Companions & PNG Bosses) to Camera
      const cx = this.camera.position.x, cz = this.camera.position.z;
      for (let i = 0; i < this.billboards.length; i++) {
        const b = this.billboards[i];
        if (!b.group.visible) continue;
        b.group.rotation.y = Math.atan2(cx - b.group.position.x, cz - b.group.position.z);
        if (b.hover) b.plane.position.y = b.baseY + Math.sin(time * 2.8 + b.bobPhase) * 0.2;
      }

      // 6. Spin Loot Orbs & Update Parachute Airdrops
      for (let i = 0; i < this.lootOrbs.length; i++) {
        const lo = this.lootOrbs[i];
        if (!lo.collected) {
          lo.grp.rotation.y = time * 2.4;
          lo.grp.position.y = 1.1 + Math.sin(time * 3.5 + i) * 0.22;
        }
      }

      for (let i = 0; i < this.airdrops.length; i++) {
        const ad = this.airdrops[i];
        if (ad.opened) continue;
        if (!ad.landed) {
          ad.y = Math.max(0, ad.y - dt * 5.2);
          ad.grp.position.y = ad.y;
          ad.grp.rotation.y = Math.sin(time * 1.5) * 0.2;
          if (ad.y <= 0.05) {
            ad.landed = true;
            ad.chute.visible = false;
            ad.smoke.visible = true;
          }
        }
      }

      // 7. Animate 3D In-World White Jinn Merc
      if (this.mercEntity && this.mercEntity.active && this.mercEntity.grp.visible) {
        const m = this.mercEntity;
        m.age += dt;
        m.vortex.rotation.y = time * 3.2;
        m.r1.rotation.z = time * 1.6;
        m.r2.rotation.z = -time * 2.0;
        m.grp.position.y = Math.sin(time * 2.5) * 0.22;
      }

      // 8. Update Colorful Explosions
      for (let i = this.explosions.length - 1; i >= 0; i--) {
        const ex = this.explosions[i];
        ex.age += dt;
        const k = Math.min(1, ex.age / ex.dur);
        const sc = 0.5 + k * ex.maxR;
        ex.sphere.scale.setScalar(sc * 0.65);
        ex.sphere.material.opacity = (1 - k) * 0.72;
        ex.ring.scale.setScalar(sc);
        ex.ring.material.opacity = (1 - k) * 0.92;
        if (ex.ring2) {
          ex.ring2.scale.setScalar(sc * 0.85);
          ex.ring2.rotation.y = time * 5;
          ex.ring2.material.opacity = (1 - k) * 0.85;
        }
        if (ex.age >= ex.dur) {
          this.worldGroup.remove(ex.grp);
          this.explosions.splice(i, 1);
        }
      }

      if (this.riverMesh) this.riverMesh.position.y = 0.03 + Math.sin(time * 2.0) * 0.015;

      // 9. Weather Particles
      if (this.particles) {
        const attr = this.particles.geometry.attributes.position;
        const arr = attr.array;
        const type = this.particleType;
        for (let i = 0; i < arr.length; i += 3) {
          if (type === 'rain') { arr[i + 1] -= dt * 16; if (arr[i + 1] < 0.2) arr[i + 1] = 20; }
          else if (type === 'snow') { arr[i + 1] -= dt * 2.3; arr[i] += Math.sin(time + i) * dt * 0.6; if (arr[i + 1] < 0.2) arr[i + 1] = 20; }
          else if (type === 'embers' || type === 'bubbles') { arr[i + 1] += dt * 1.9; if (arr[i + 1] > 20) arr[i + 1] = 0.5; }
          else { arr[i + 1] += Math.sin(time * 1.4 + i) * dt * 0.35; }
        }
        attr.needsUpdate = true;
      }

      this.renderer.render(this.scene, this.camera);
    }
  };
})(window.CHAKRA);
