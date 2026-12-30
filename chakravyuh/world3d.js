window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 1. CUTOUT LOADER + PROCEDURAL HERO ART ==================== */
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
      if (isOuterBg(idx)) {
        visited[idx] = 1;
        removed[idx] = 1;
        queue[tail++] = idx;
      }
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

    for (let i = 0; i < total; i++) {
      if (removed[i]) d[i * 4 + 3] = 0;
    }
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (!removed[idx] && (removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w])) {
          const p = idx * 4;
          if ((d[p] + d[p + 1] + d[p + 2]) / 3 > 205) d[p + 3] = Math.round(d[p + 3] * 0.42);
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  // Draws crisp high-detail warrior art for the 12 new code-generated heroes
  function buildProceduralHeroCanvas(info) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 340;
    const ctx = c.getContext('2d');
    const col = info.colors || { armor: '#1f3354', accent: '#38e8ff', visor: '#00ffd5', skin: '#dca47e' };

    // Energy Aura Backdrop
    const aura = ctx.createRadialGradient(128, 150, 20, 128, 150, 120);
    aura.addColorStop(0, col.accent + '55');
    aura.addColorStop(0.6, col.armor + '33');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 256, 340);

    // Flowing Cape / Shoulder Cloak
    ctx.fillStyle = col.armor;
    ctx.beginPath();
    ctx.moveTo(64, 130);
    ctx.lineTo(192, 130);
    ctx.lineTo(222, 315);
    ctx.lineTo(34, 315);
    ctx.closePath();
    ctx.fill();

    // Armored Legs
    ctx.fillStyle = '#0e1422';
    ctx.fillRect(88, 224, 32, 92);
    ctx.fillRect(136, 224, 32, 92);
    ctx.fillStyle = col.accent;
    ctx.fillRect(92, 260, 24, 10);
    ctx.fillRect(140, 260, 24, 10);

    // Heroic Armored Torso
    const bodyGrad = ctx.createLinearGradient(70, 126, 186, 230);
    bodyGrad.addColorStop(0, col.armor);
    bodyGrad.addColorStop(0.5, '#2b3954');
    bodyGrad.addColorStop(1, '#0d1220');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(72, 128);
    ctx.lineTo(184, 128);
    ctx.lineTo(168, 230);
    ctx.lineTo(88, 230);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = col.accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Shoulder Pauldrons
    ctx.fillStyle = col.armor;
    ctx.beginPath();
    ctx.ellipse(66, 142, 24, 18, -0.3, 0, Math.PI * 2);
    ctx.ellipse(190, 142, 24, 18, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = col.accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Chest Power Core
    const core = ctx.createRadialGradient(128, 168, 2, 128, 168, 20);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.45, col.visor);
    core.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(128, 168, 20, 0, Math.PI * 2);
    ctx.fill();

    // Neck & Helmeted / Armored Warrior Head
    ctx.fillStyle = col.skin;
    ctx.fillRect(114, 108, 28, 22);

    ctx.fillStyle = col.armor;
    ctx.beginPath();
    ctx.arc(128, 82, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = col.accent;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Face Plate / Lower Jaw
    ctx.fillStyle = col.skin;
    ctx.beginPath();
    ctx.arc(128, 89, 24, 0.15, Math.PI - 0.15);
    ctx.fill();

    // Glowing Tactical Visor / Eyes
    ctx.fillStyle = col.visor;
    ctx.shadowColor = col.visor;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.roundRect(102, 72, 52, 14, 6);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Helmet Crest
    ctx.fillStyle = col.accent;
    ctx.beginPath();
    ctx.moveTo(128, 34);
    ctx.lineTo(140, 56);
    ctx.lineTo(116, 56);
    ctx.closePath();
    ctx.fill();

    // Emblem & Weapon Badge
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(info.weaponIcon || '⚔️', 202, 198);
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(info.emblem || '⚡', 128, 175);

    return c;
  }

  C.CutoutLoader = {
    load(charId) {
      if (textureCache.has(charId)) return Promise.resolve(textureCache.get(charId));
      const info = C.CHARACTERS[charId];
      if (!info) return Promise.resolve({ texture: null, aspect: 0.72 });

      if (info.procedural) {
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
            const maxH = 512;
            const ratio = Math.min(1, maxH / Math.max(img.height, 1));
            const w = Math.max(64, Math.round(img.width * ratio));
            const h = Math.max(64, Math.round(img.height * ratio));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);

            removeOuterWhiteBackground(ctx, w, h, !!info.strictEdge);

            const tex = new THREE.CanvasTexture(canvas);
            tex.encoding = THREE.sRGBEncoding;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.needsUpdate = true;

            const aspect = w / h;
            const result = { texture: tex, aspect };
            textureCache.set(charId, result);

            const tc = document.createElement('canvas');
            tc.width = Math.round(140 * aspect);
            tc.height = 140;
            tc.getContext('2d').drawImage(canvas, 0, 0, tc.width, tc.height);
            thumbCache.set(charId, tc.toDataURL('image/png'));

            resolve(result);
          } catch (err) {
            const fb = buildProceduralHeroCanvas(info);
            const tex = new THREE.CanvasTexture(fb);
            const res = { texture: tex, aspect: 0.75 };
            textureCache.set(charId, res);
            resolve(res);
          }
        };
        img.onerror = () => {
          const fb = buildProceduralHeroCanvas(info);
          const tex = new THREE.CanvasTexture(fb);
          const res = { texture: tex, aspect: 0.75 };
          textureCache.set(charId, res);
          resolve(res);
        };
        img.src = './chars/' + info.file;
      });
    },
    getThumb(charId) {
      if (thumbCache.has(charId)) return thumbCache.get(charId);
      const info = C.CHARACTERS[charId];
      if (info && info.procedural) {
        const c = buildProceduralHeroCanvas(info);
        const url = c.toDataURL('image/png');
        thumbCache.set(charId, url);
        return url;
      }
      return './chars/' + (info && info.file ? info.file : 'acp.png');
    }
  };

  /* ==================== 2. SMOOTH HD TERRAIN TEXTURES (NO PIXEL BLOCKS) ==================== */
  const groundTexCache = new Map();

  function getSmoothGroundTexture(style) {
    if (groundTexCache.has(style)) return groundTexCache.get(style);

    const size = 512;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');

    const palettes = {
      grass: ['#264f2c', '#1e4023', '#366b3a', '#4d8242'],
      dirt_grass: ['#574b32', '#35542c', '#6e583b', '#3f6934'],
      asphalt: ['#232936', '#1a1f29', '#313a4a', '#3d485c'],
      stone: ['#4c4a46', '#383633', '#615e58', '#757169'],
      dirt: ['#5c3f28', '#422c1b', '#755336', '#8a6646'],
      lava_rock: ['#211615', '#140c0b', '#38221e', '#ff4d1a'],
      snow: ['#bfd6e6', '#9dbbd1', '#d9ebf7', '#eef7ff'],
      sand: ['#b8915e', '#997445', '#cfa872', '#e0be8b'],
      space: ['#111229', '#090a1a', '#1d224a', '#38e8ff'],
      metal: ['#2a333d', '#1c232b', '#3f4c59', '#576878'],
      alien: ['#173d32', '#0f2922', '#26614e', '#7b4dff'],
      lunar: ['#424754', '#2e323d', '#585f70', '#70788c']
    };
    const p = palettes[style] || palettes.grass;

    ctx.fillStyle = p[0];
    ctx.fillRect(0, 0, size, size);

    // Soft organic terrain patches (radial gradients — super smooth!)
    for (let i = 0; i < 65; i++) {
      const x = Math.abs(Math.sin(i * 19.13) * 43758.5) % size;
      const y = Math.abs(Math.cos(i * 31.71) * 29311.3) % size;
      const rad = 28 + (i % 5) * 22;
      const g = ctx.createRadialGradient(x, y, 2, x, y, rad);
      g.addColorStop(0, (i % 3 === 0 ? p[2] : p[1]) + '66');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle biome-specific details
    if (style === 'grass' || style === 'dirt_grass') {
      ctx.strokeStyle = p[3] + '55';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 420; i++) {
        const x = (i * 97) % size;
        const y = (i * 193) % size;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + ((i % 3) - 1) * 3, y - 9);
        ctx.stroke();
      }
    } else if (style === 'asphalt') {
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 4;
      ctx.setLineDash([24, 24]);
      ctx.beginPath();
      ctx.moveTo(size / 2, 0);
      ctx.lineTo(size / 2, size);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (style === 'space' || style === 'metal') {
      ctx.strokeStyle = p[3] + '38';
      ctx.lineWidth = 2;
      for (let i = 0; i <= size; i += 64) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
      }
    } else if (style === 'lava_rock') {
      ctx.strokeStyle = p[3];
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#ff5500';
      ctx.shadowBlur = 8;
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.moveTo((i * 53) % size, 0);
        ctx.quadraticCurveTo((i * 89) % size, size * 0.5, (i * 41 + 90) % size, size);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 14);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    groundTexCache.set(style, tex);
    return tex;
  }

  /* ==================== 3. 3D CODE-GENERATED RECOGNIZABLE VILLAINS ==================== */
  function createHealthBarSprite() {
    const grp = new THREE.Group();
    const bg = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.18),
      new THREE.MeshBasicMaterial({ color: 0x090c14, side: THREE.DoubleSide })
    );
    const fill = new THREE.Mesh(
      new THREE.PlaneGeometry(1.42, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xff3b5c, side: THREE.DoubleSide })
    );
    fill.position.z = 0.01;
    grp.add(bg, fill);
    return { group: grp, fill };
  }

  function buildProceduralVillain3D(vType, colHex, accHex, isBoss) {
    const root = new THREE.Group();
    const s = isBoss ? 1.68 : 1.0;
    const matMain = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.52, metalness: vType === 'robot' || vType === 'drone' ? 0.65 : 0.18 });
    const matAcc = new THREE.MeshStandardMaterial({ color: accHex, emissive: accHex, emissiveIntensity: 0.72, roughness: 0.25 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.7, metalness: 0.35 });

    if (vType === 'drone') {
      // Hovering Sci-Fi Attack Drone
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.68 * s, 1), matMain);
      core.position.y = 2.4 * s;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.26 * s, 12, 12), matAcc);
      eye.position.set(0, 2.4 * s, 0.58 * s);
      const rotor = new THREE.Mesh(new THREE.TorusGeometry(1.05 * s, 0.08 * s, 8, 24), matAcc);
      rotor.rotation.x = Math.PI / 2;
      rotor.position.y = 2.4 * s;
      const podL = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.12 * s, 0.6 * s, 8), matDark);
      podL.rotation.x = Math.PI / 2;
      podL.position.set(-0.55 * s, 2.0 * s, 0.25 * s);
      const podR = podL.clone();
      podR.position.x = 0.55 * s;
      root.add(core, eye, rotor, podL, podR);
      root.userData.rotor = rotor;
      root.userData.hpHeight = 3.5 * s;
    } else if (vType === 'robot') {
      // Heavy Armored Mecha Villain
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.38 * s, 1.05 * s, 0.42 * s), matDark);
      legL.position.set(-0.32 * s, 0.52 * s, 0);
      const legR = legL.clone(); legR.position.x = 0.32 * s;
      const torso = new THREE.Mesh(new THREE.BoxGeometry(1.15 * s, 1.1 * s, 0.72 * s), matMain);
      torso.position.y = 1.55 * s;
      const chestCore = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.22 * s, 0.12 * s, 12), matAcc);
      chestCore.rotation.x = Math.PI / 2;
      chestCore.position.set(0, 1.62 * s, 0.36 * s);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.64 * s, 0.52 * s, 0.58 * s), matMain);
      head.position.y = 2.38 * s;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56 * s, 0.16 * s, 0.12 * s), matAcc);
      visor.position.set(0, 2.4 * s, 0.28 * s);
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.22 * s, 1.0 * s, 8), matDark);
      armL.rotation.x = Math.PI / 2.4;
      armL.position.set(-0.78 * s, 1.58 * s, 0.35 * s);
      const armR = armL.clone(); armR.position.x = 0.78 * s;
      const shL = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.38 * s, 0.54 * s), matAcc);
      shL.position.set(-0.76 * s, 2.02 * s, 0);
      const shR = shL.clone(); shR.position.x = 0.76 * s;
      root.add(legL, legR, torso, chestCore, head, visor, armL, armR, shL, shR);
      root.userData.hpHeight = 3.15 * s;
    } else if (vType === 'alien') {
      // Recognizable Green Xeno Alien with Bulbous Head & Glowing Eyes
      const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.1 * s, 1.05 * s, 8), matMain);
      legL.position.set(-0.22 * s, 0.52 * s, 0);
      const legR = legL.clone(); legR.position.x = 0.22 * s;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * s, 0.28 * s, 1.05 * s, 10), matDark);
      torso.position.y = 1.52 * s;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.46 * s, 14, 12), matMain);
      head.scale.set(0.95, 1.25, 1.08);
      head.position.y = 2.42 * s;
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.14 * s, 10, 10), matAcc);
      eyeL.scale.set(1.2, 0.72, 0.6);
      eyeL.position.set(-0.18 * s, 2.44 * s, 0.38 * s);
      const eyeR = eyeL.clone(); eyeR.position.x = 0.18 * s;
      const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * s, 0.05 * s, 0.45 * s, 6), matAcc);
      antL.position.set(-0.24 * s, 2.95 * s, 0);
      antL.rotation.z = 0.35;
      const antR = antL.clone(); antR.position.x = 0.24 * s; antR.rotation.z = -0.35;
      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * s, 0.05 * s, 1.7 * s, 8), matAcc);
      staff.position.set(0.54 * s, 1.55 * s, 0.28 * s);
      root.add(legL, legR, torso, head, eyeL, eyeR, antL, antR, staff);
      root.userData.hpHeight = 3.45 * s;
    } else if (vType === 'daku') {
      // Armed Daku Raider with Turban/Bandana & Curved Blade
      const skinMat = new THREE.MeshStandardMaterial({ color: 0xc98a5b, roughness: 0.7 });
      const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.16 * s, 1.0 * s, 8), matDark);
      legL.position.set(-0.25 * s, 0.5 * s, 0);
      const legR = legL.clone(); legR.position.x = 0.25 * s;
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.86 * s, 1.02 * s, 0.52 * s), matMain);
      torso.position.y = 1.5 * s;
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.92 * s, 0.16 * s, 0.58 * s), matAcc);
      belt.position.y = 1.16 * s;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.34 * s, 12, 12), skinMat);
      head.position.y = 2.26 * s;
      const turban = new THREE.Mesh(new THREE.TorusGeometry(0.32 * s, 0.16 * s, 8, 16), matMain);
      turban.rotation.x = Math.PI / 2;
      turban.position.y = 2.48 * s;
      const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.36 * s, 0.09 * s, 0.08 * s), matAcc);
      eyes.position.set(0, 2.3 * s, 0.3 * s);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1 * s, 1.25 * s, 0.18 * s), new THREE.MeshStandardMaterial({ color: 0xdce6f2, metalness: 0.85, roughness: 0.2 }));
      blade.position.set(0.62 * s, 1.82 * s, 0.35 * s);
      blade.rotation.x = 0.45;
      root.add(legL, legR, torso, belt, head, turban, eyes, blade);
      root.userData.hpHeight = 3.1 * s;
    } else {
      // Fierce Horned Primal Shadow Beast
      const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75 * s, 0), matMain);
      body.scale.set(1.0, 1.35, 0.9);
      body.position.y = 1.35 * s;
      const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 * s, 0), matDark);
      head.position.set(0, 2.3 * s, 0.25 * s);
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.65 * s, 6), matAcc);
      hornL.position.set(-0.34 * s, 2.72 * s, 0.18 * s); hornL.rotation.z = 0.45;
      const hornR = hornL.clone(); hornR.position.x = 0.34 * s; hornR.rotation.z = -0.45;
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.09 * s, 8, 8), matAcc);
      eyeL.position.set(-0.16 * s, 2.36 * s, 0.62 * s);
      const eyeR = eyeL.clone(); eyeR.position.x = 0.16 * s;
      root.add(body, head, hornL, hornR, eyeL, eyeR);
      root.userData.hpHeight = 3.3 * s;
    }

    // Contact shadow + enemy red ground ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.7 * s, 0.92 * s, 20),
      new THREE.MeshBasicMaterial({ color: isBoss ? 0xf5c451 : 0xff2b55, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    root.add(ring);

    const hpBar = createHealthBarSprite();
    hpBar.group.position.y = root.userData.hpHeight || 3.2;
    root.add(hpBar.group);

    return { group: root, hpBar };
  }

  /* ==================== 4. 3D OPEN-WORLD ENGINE (NO BOX WALLS!) ==================== */
  C.World3D = {
    renderer: null,
    scene: null,
    camera: null,
    worldGroup: null,
    weaponRig: null,
    rideRig: null,
    playerLight: null,
    location: null,
    arenaRadius: 62,
    colliders: [],
    swayProps: [],
    billboards: [],
    projectiles: [],
    explosions: [],
    lootOrbs: [],
    chests: [],
    particles: null,
    particleType: 'dust',
    riverMesh: null,
    mercPortal: null,
    shakeTime: 0,
    shakeAmp: 0,
    swingAnim: 0,
    recoilAnim: 0,
    baseFov: 74,
    zoomOffset: 0,

    init(canvas) {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.22;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, 0.1, 260);
      this.scene.add(this.camera);

      // Dynamic Player Aura Light
      this.playerLight = new THREE.PointLight(0xffe7c2, 1.15, 24, 1.5);
      this.scene.add(this.playerLight);

      // First-Person Weapon & Ride Rigs attached to Camera
      this.weaponRig = new THREE.Group();
      this.weaponRig.position.set(0.42, -0.34, -0.68);
      this.camera.add(this.weaponRig);

      this.rideRig = new THREE.Group();
      this.rideRig.position.set(0, -0.62, -0.95);
      this.rideRig.visible = false;
      this.camera.add(this.rideRig);

      this.setHandWeapon('axe');

      window.addEventListener('resize', () => this.onResize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 180));
    },

    onResize() {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth, h = window.innerHeight;
      this.camera.aspect = w / h;
      this.baseFov = w > h ? 70 : 78;
      this.applyZoom();
      this.renderer.setSize(w, h);
    },

    applyZoom() {
      if (!this.camera) return;
      this.camera.fov = Math.max(42, Math.min(96, this.baseFov + this.zoomOffset));
      this.camera.updateProjectionMatrix();
    },

    adjustZoom(delta) {
      this.zoomOffset = Math.max(-28, Math.min(18, this.zoomOffset + delta));
      this.applyZoom();
    },

    triggerShake(amp, dur) {
      this.shakeAmp = Math.max(this.shakeAmp, amp || 0.25);
      this.shakeTime = Math.max(this.shakeTime, dur || 0.24);
    },

    /* ==================== FIRST-PERSON 3D WEAPON & RIDE MODELS ==================== */
    setHandWeapon(weaponId) {
      while (this.weaponRig.children.length) this.weaponRig.remove(this.weaponRig.children[0]);
      const grp = new THREE.Group();
      const handleMat = new THREE.MeshStandardMaterial({ color: 0x5c3818, roughness: 0.7 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0xe6effa, metalness: 0.85, roughness: 0.18 });

      if (weaponId === 'sword') {
        const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.26, 8), handleMat);
        const guard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.06), new THREE.MeshStandardMaterial({ color: 0xf5c451, metalness: 0.7 }));
        guard.position.y = 0.14;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.78, 0.025), new THREE.MeshStandardMaterial({ color: 0x38e8ff, emissive: 0x1278aa, emissiveIntensity: 0.6, metalness: 0.8 }));
        blade.position.y = 0.54;
        grp.add(grip, guard, blade);
      } else if (weaponId === 'trident') {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.95, 8), new THREE.MeshStandardMaterial({ color: 0xd49b2a, metalness: 0.7 }));
        shaft.position.y = 0.25;
        const mid = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0xb37400, emissiveIntensity: 0.6 }));
        mid.position.y = 0.85;
        const left = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 6), mid.material);
        left.position.set(-0.11, 0.78, 0); left.rotation.z = 0.22;
        const right = left.clone(); right.position.x = 0.11; right.rotation.z = -0.22;
        grp.add(shaft, mid, left, right);
      } else if (weaponId === 'mace') {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.68, 8), handleMat);
        shaft.position.y = 0.18;
        const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0x7a2b00, emissiveIntensity: 0.45, metalness: 0.8, roughness: 0.25 }));
        head.position.y = 0.58;
        grp.add(shaft, head);
      } else {
        // Parashu Battle Axe
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.72, 8), handleMat);
        shaft.position.y = 0.2;
        const axeHead = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.05), metalMat);
        axeHead.position.set(-0.08, 0.48, 0);
        const edge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.06), new THREE.MeshStandardMaterial({ color: 0xff8c24, emissive: 0xff4500, emissiveIntensity: 0.8 }));
        edge.position.set(-0.22, 0.48, 0);
        grp.add(shaft, axeHead, edge);
      }

      grp.rotation.set(-0.25, -0.35, 0.18);
      this.weaponRig.add(grp);
    },

    setRideVisual(seasonId, active) {
      while (this.rideRig.children.length) this.rideRig.remove(this.rideRig.children[0]);
      this.rideRig.visible = !!active;
      if (!active) return;

      const rDef = C.RIDES[seasonId] || C.RIDES.cdb;
      const bodyMat = new THREE.MeshStandardMaterial({ color: rDef.color, metalness: 0.55, roughness: 0.3 });
      const glowMat = new THREE.MeshStandardMaterial({ color: rDef.accent, emissive: rDef.accent, emissiveIntensity: 0.85 });

      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.65), bodyMat);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.05, 8), new THREE.MeshStandardMaterial({ color: 0x1e2430, metalness: 0.8 }));
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 0.16, 0.1);
      const light = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.12), glowMat);
      light.position.set(0, 0.06, -0.34);
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.5), glowMat);
      wingL.position.set(-0.42, 0, -0.1);
      const wingR = wingL.clone(); wingR.position.x = 0.42;

      this.rideRig.add(dash, bar, light, wingL, wingR);
    },

    triggerSwing() { this.swingAnim = 1.0; },
    triggerRecoil() { this.recoilAnim = 1.0; },

    /* ==================== DISPOSE & BUILD OPEN-WORLD BIOME ==================== */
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
      this.colliders = [];
      this.swayProps = [];
      this.billboards = [];
      this.projectiles = [];
      this.explosions = [];
      this.lootOrbs = [];
      this.chests = [];
      this.particles = null;
      this.riverMesh = null;
      this.mercPortal = null;
    },

    buildOpenWorld(locId, seedStr) {
      this.disposeWorld();
      const loc = C.LOCATIONS.find((l) => l.id === locId) || C.LOCATIONS[0];
      this.location = loc;
      this.particleType = loc.particle;
      const rng = C.createRNG(seedStr + '-' + loc.id);
      const R = this.arenaRadius;

      // Rich Daylight / Twilight / Sci-Fi Atmosphere
      this.scene.background = new THREE.Color(loc.skyBot);
      this.scene.fog = new THREE.FogExp2(loc.fog, loc.fogDens);

      const hemi = new THREE.HemisphereLight(loc.amb, loc.skyTop, 1.08);
      const sun = new THREE.DirectionalLight(loc.sun, 1.12);
      sun.position.set(42, 68, 30);
      this.worldGroup.add(hemi, sun);

      // 1. Seamless Gradient Sky Dome + Sun / Planets
      const skyC = document.createElement('canvas');
      skyC.width = 16; skyC.height = 128;
      const sctx = skyC.getContext('2d');
      const sg = sctx.createLinearGradient(0, 0, 0, 128);
      sg.addColorStop(0, '#' + loc.skyTop.toString(16).padStart(6, '0'));
      sg.addColorStop(0.58, '#' + loc.skyBot.toString(16).padStart(6, '0'));
      sg.addColorStop(1, '#' + loc.fog.toString(16).padStart(6, '0'));
      sctx.fillStyle = sg;
      sctx.fillRect(0, 0, 16, 128);
      const skyTex = new THREE.CanvasTexture(skyC);
      skyTex.encoding = THREE.sRGBEncoding;
      this.worldGroup.add(new THREE.Mesh(
        new THREE.SphereGeometry(200, 24, 16),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
      ));

      // Celestial Sun / Ringed Space Planet
      const sunOrb = new THREE.Mesh(
        new THREE.SphereGeometry(9, 20, 20),
        new THREE.MeshBasicMaterial({ color: loc.sun, fog: false })
      );
      sunOrb.position.set(78, 86, -92);
      this.worldGroup.add(sunOrb);

      if (loc.ground === 'space' || loc.ground === 'alien' || loc.ground === 'lunar') {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(13, 19, 32),
          new THREE.MeshBasicMaterial({ color: 0xb56dff, side: THREE.DoubleSide, transparent: true, opacity: 0.55, fog: false })
        );
        ring.position.copy(sunOrb.position);
        ring.rotation.set(1.2, 0.3, 0.2);
        this.worldGroup.add(ring);
      }

      // 2. Smooth Expansive Ground Plane
      const gTex = getSmoothGroundTexture(loc.ground);
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(R * 3.2, R * 3.2),
        new THREE.MeshStandardMaterial({
          map: gTex,
          roughness: loc.ground === 'snow' || loc.ground === 'asphalt' ? 0.45 : 0.88,
          metalness: loc.ground === 'metal' || loc.ground === 'space' ? 0.38 : 0.04
        })
      );
      ground.rotation.x = -Math.PI / 2;
      this.worldGroup.add(ground);

      // 3. Distant Scenic Mountain / Skyline Horizon Ring (natural open-world boundary)
      const hillCount = 34;
      const hillMat = new THREE.MeshStandardMaterial({ color: loc.fog, roughness: 0.92 });
      for (let i = 0; i < hillCount; i++) {
        const ang = (i / hillCount) * Math.PI * 2;
        const dist = R + 24 + rng() * 14;
        const h = 16 + rng() * 24;
        const w = 14 + rng() * 12;
        const mesh = loc.features.includes('buildings')
          ? new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, h * 1.4, w * 0.7), hillMat)
          : new THREE.Mesh(new THREE.ConeGeometry(w, h, 6), hillMat);
        mesh.position.set(Math.cos(ang) * dist, h * 0.45, Math.sin(ang) * dist);
        this.worldGroup.add(mesh);
      }

      // Subtle glowing perimeter boundary beacons so player knows arena edge
      const boundaryRing = new THREE.Mesh(
        new THREE.RingGeometry(R - 0.3, R + 0.3, 64),
        new THREE.MeshBasicMaterial({ color: loc.sun, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      boundaryRing.rotation.x = -Math.PI / 2;
      boundaryRing.position.y = 0.04;
      this.worldGroup.add(boundaryRing);

      // 4. River / Lava Stream + Bridges
      const hasRiver = loc.features.includes('river') || loc.features.includes('lava_river');
      const isLava = loc.features.includes('lava_river');
      if (hasRiver) {
        const riverMat = new THREE.MeshStandardMaterial({
          color: isLava ? 0xff4514 : 0x168bb8,
          emissive: isLava ? 0xd42c00 : 0x073b52,
          emissiveIntensity: isLava ? 0.9 : 0.35,
          roughness: 0.16,
          transparent: true,
          opacity: 0.85
        });
        this.riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.5, R * 2.4), riverMat);
        this.riverMesh.rotation.x = -Math.PI / 2;
        this.riverMesh.position.set(0, 0.03, 0);
        this.worldGroup.add(this.riverMesh);
      }

      if (loc.features.includes('bridge')) {
        [-22, 0, 22].forEach((bz) => this.addBridge(0, bz, isLava || loc.ground === 'asphalt' || loc.ground === 'space'));
      }

      // 5. Biome-Specific Open-World Props (Keep center spawn clear!)
      const isClear = (x, z, minR) => {
        if (Math.hypot(x, z) < 11) return false;
        if (hasRiver && Math.abs(x) < 9.5) return false;
        for (const c of this.colliders) {
          if (Math.hypot(x - c.x, z - c.z) < c.r + minR) return false;
        }
        return true;
      };

      const placeRandom = (count, minR, fn) => {
        for (let i = 0; i < count; i++) {
          for (let tries = 0; tries < 10; tries++) {
            const ang = rng() * Math.PI * 2;
            const d = 12 + rng() * (R - 16);
            const x = Math.cos(ang) * d;
            const z = Math.sin(ang) * d;
            if (isClear(x, z, minR)) { fn(x, z, rng); break; }
          }
        }
      };

      if (loc.features.includes('trees')) placeRandom(28, 3.2, (x, z) => this.addTree(x, z, false, rng));
      if (loc.features.includes('pines')) placeRandom(30, 3.0, (x, z) => this.addTree(x, z, true, rng));
      if (loc.features.includes('houses')) placeRandom(8, 6.5, (x, z) => this.addHouse(x, z, rng));
      if (loc.features.includes('buildings')) placeRandom(10, 7.2, (x, z) => this.addBuilding(x, z, loc, rng));
      if (loc.features.includes('ruins')) placeRandom(10, 4.8, (x, z) => this.addRuinArch(x, z, loc, rng));
      if (loc.features.includes('space_towers')) placeRandom(12, 4.6, (x, z) => this.addSpaceTower(x, z, loc, rng));
      if (loc.features.includes('rocks')) placeRandom(18, 2.8, (x, z) => this.addBoulder(x, z, loc, rng));
      if (loc.features.includes('crates')) placeRandom(12, 2.6, (x, z) => this.addCrateStack(x, z, rng));
      if (loc.features.includes('lamps')) placeRandom(14, 2.2, (x, z) => this.addLamp(x, z, loc));
      if (loc.features.includes('well')) placeRandom(2, 4.0, (x, z) => this.addWell(x, z));

      // Non-blocking lush Bushes & Tall Grass tufts (player can run right through!)
      if (loc.features.includes('bushes')) {
        for (let i = 0; i < 42; i++) {
          const ang = rng() * Math.PI * 2;
          const d = 8 + rng() * (R - 10);
          const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
          if (hasRiver && Math.abs(x) < 7.5) continue;
          this.addBush(x, z, loc.ground === 'alien' ? 0x6242b8 : 0x2a6e34, rng);
        }
      }
      if (loc.features.includes('grass')) {
        for (let i = 0; i < 75; i++) {
          const ang = rng() * Math.PI * 2;
          const d = 5 + rng() * (R - 8);
          const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
          if (hasRiver && Math.abs(x) < 7.2) continue;
          this.addGrassTuft(x, z, rng);
        }
      }

      // 6. Secret Power Supply Chests hidden across the open world
      placeRandom(4, 2.2, (x, z) => this.spawnChest(x, z));

      // 7. Weather & Atmosphere Particles
      this.buildParticles(loc);
    },

    /* ==================== REALISTIC 3D PROPS ==================== */
    addTree(x, z, isPine, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const scale = 0.85 + rng() * 0.65;
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26 * scale, 0.44 * scale, 3.8 * scale, 8),
        new THREE.MeshStandardMaterial({ color: 0x52341c, roughness: 0.92 })
      );
      trunk.position.y = 1.9 * scale;
      grp.add(trunk);

      if (isPine) {
        [3.4, 4.9, 6.2].forEach((yy, i) => {
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry((2.4 - i * 0.55) * scale, 2.4 * scale, 8),
            new THREE.MeshStandardMaterial({ color: i === 2 ? 0xd9eefc : 0x245242, roughness: 0.85 })
          );
          cone.position.y = yy * scale;
          grp.add(cone);
        });
      } else {
        const leafMat = new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0x236630 : 0x2f7d3a, roughness: 0.85 });
        const crown = new THREE.Group();
        crown.position.y = 4.2 * scale;
        [[0, 0.4, 0, 2.1], [-1.1, -0.2, 0.7, 1.4], [1.1, -0.1, -0.6, 1.45], [0.2, 1.1, 0.3, 1.3]].forEach(([cx, cy, cz, cr]) => {
          const b = new THREE.Mesh(new THREE.DodecahedronGeometry(cr * scale, 1), leafMat);
          b.position.set(cx * scale, cy * scale, cz * scale);
          crown.add(b);
        });
        grp.add(crown);
        this.swayProps.push({ obj: crown, phase: rng() * 6.28, amp: 0.03 });
      }
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 0.75 * scale });
    },

    addBush(x, z, col, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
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
      const g = new THREE.Group();
      g.position.set(x, h * 0.5, z);
      const p1 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, h), mat);
      const p2 = p1.clone(); p2.rotation.y = Math.PI / 2;
      g.add(p1, p2);
      this.worldGroup.add(g);
      this.swayProps.push({ obj: g, phase: rng() * 6.28, amp: 0.09 });
    },

    addBridge(x, z, isModern) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const deckMat = new THREE.MeshStandardMaterial({ color: isModern ? 0x2c3647 : 0x734b2a, roughness: 0.65, metalness: isModern ? 0.45 : 0.05 });
      const railMat = new THREE.MeshStandardMaterial({ color: isModern ? 0x38e8ff : 0x4d3018, emissive: isModern ? 0x165e73 : 0x000000, emissiveIntensity: 0.5 });

      const deck = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.35, 5.2), deckMat);
      deck.position.y = 0.22;
      grp.add(deck);

      [-2.4, 2.4].forEach((rz) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.16, 0.16), railMat);
        rail.position.set(0, 1.25, rz);
        grp.add(rail);
        for (let px = -6.5; px <= 6.5; px += 3.25) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.2, 0.22), deckMat);
          post.position.set(px, 0.72, rz);
          grp.add(post);
        }
      });
      this.worldGroup.add(grp);
    },

    addHouse(x, z, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      grp.rotation.y = rng() * Math.PI * 2;
      const w = 5.4, h = 3.8, d = 4.6;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: 0xb59b7c, roughness: 0.85 }));
      wall.position.y = h / 2;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.4, 4), new THREE.MeshStandardMaterial({ color: 0x8c3926, roughness: 0.8 }));
      roof.rotation.y = Math.PI / 4;
      roof.position.y = h + 1.15;
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.15), new THREE.MeshStandardMaterial({ color: 0x452714 }));
      door.position.set(0, 1.0, d / 2 + 0.02);
      const winMat = new THREE.MeshBasicMaterial({ color: 0xffe08a });
      const w1 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), winMat);
      w1.position.set(-1.5, 2.2, d / 2 + 0.04);
      const w2 = w1.clone(); w2.position.x = 1.5;
      grp.add(wall, roof, door, w1, w2);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 3.4 });
    },

    addBuilding(x, z, loc, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const w = 5.5 + rng() * 3.0;
      const h = 11 + rng() * 14;
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshStandardMaterial({ color: 0x1b2336, roughness: 0.45, metalness: 0.45 })
      );
      b.position.y = h / 2;
      const neonStrip = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.18, 0.42, w + 0.18),
        new THREE.MeshBasicMaterial({ color: loc.sun })
      );
      neonStrip.position.y = h - 0.8;
      const midStrip = neonStrip.clone();
      midStrip.position.y = h * 0.52;
      grp.add(b, neonStrip, midStrip);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: w * 0.62 });
    },

    addRuinArch(x, z, loc, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      grp.rotation.y = rng() * Math.PI;
      const mat = new THREE.MeshStandardMaterial({ color: 0x7a6c5a, roughness: 0.9 });
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 5.2, 8), mat);
      pL.position.set(-2.2, 2.6, 0);
      const pR = pL.clone(); pR.position.x = 2.2;
      const top = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.85, 1.2), mat);
      top.position.y = 5.4;
      grp.add(pL, pR, top);
      this.worldGroup.add(grp);
      this.colliders.push({ x: x - Math.cos(grp.rotation.y) * 2.2, z: z + Math.sin(grp.rotation.y) * 2.2, r: 0.7 });
      this.colliders.push({ x: x + Math.cos(grp.rotation.y) * 2.2, z: z - Math.sin(grp.rotation.y) * 2.2, r: 0.7 });
    },

    addSpaceTower(x, z, loc, rng) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const h = 7 + rng() * 9;
      const spire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 1.6, h, 6),
        new THREE.MeshStandardMaterial({ color: 0x1d2442, metalness: 0.75, roughness: 0.25 })
      );
      spire.position.y = h / 2;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.1, 0.12, 8, 20),
        new THREE.MeshBasicMaterial({ color: loc.sun })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = h * 0.68;
      grp.add(spire, ring);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 1.7 });
    },

    addBoulder(x, z, loc, rng) {
      const r = 1.2 + rng() * 1.4;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r, 0),
        new THREE.MeshStandardMaterial({ color: loc.ground === 'snow' ? 0x6f8599 : 0x57524c, roughness: 0.92 })
      );
      rock.position.set(x, r * 0.62, z);
      rock.scale.set(1.2, 0.85, 1.0);
      this.worldGroup.add(rock);
      this.colliders.push({ x, z, r: r * 1.05 });
    },

    addCrateStack(x, z, rng) {
      const mat = new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0x7d4c26 : 0x2a4f6e, roughness: 0.75 });
      const c1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.0, 2.2), mat);
      c1.position.set(x, 1.0, z);
      this.worldGroup.add(c1);
      this.colliders.push({ x, z, r: 1.55 });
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
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.65, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0x6e665d, roughness: 0.9 }));
      base.position.y = 0.6;
      const water = new THREE.Mesh(new THREE.CircleGeometry(1.3, 12), new THREE.MeshBasicMaterial({ color: 0x1688b8 }));
      water.rotation.x = -Math.PI / 2; water.position.y = 1.05;
      grp.add(base, water);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 1.8 });
    },

    buildParticles(loc) {
      const count = 340;
      const span = this.arenaRadius * 2.2;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * span;
        pos[i * 3 + 1] = 0.6 + Math.random() * 18;
        pos[i * 3 + 2] = (Math.random() - 0.5) * span;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const cMap = { rain: 0x99d6ff, snow: 0xffffff, embers: 0xff7722, fireflies: 0xaaff66, dust: 0xe6c493, bubbles: 0x70f5ff, stars: 0xd9ccff };
      const mat = new THREE.PointsMaterial({ color: cMap[loc.particle] || 0xffffff, size: loc.particle === 'rain' ? 0.16 : 0.25, transparent: true, opacity: 0.82 });
      this.particles = new THREE.Points(geo, mat);
      this.worldGroup.add(this.particles);
    },

    /* ==================== ENTITY, LOOT, CHEST, MERC & VFX SPAWNERS ==================== */
    async createVillainVisual(spec, x, z, isBoss) {
      if (spec.type === 'png' && spec.pngId) {
        const bb = await this.createCharacterBillboard(spec.pngId, x, z, {
          scale: isBoss ? 4.4 : 2.5,
          auraColor: isBoss ? 0xf5c451 : 0xff2b55,
          emissive: 0x2b0a12,
          emissiveIntensity: 0.45
        });
        const hpBar = createHealthBarSprite();
        hpBar.group.position.y = isBoss ? 4.9 : 3.0;
        bb.group.add(hpBar.group);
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
      const w = h * (loaded.aspect || 0.7);

      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const mat = new THREE.MeshStandardMaterial({
        map: loaded.texture,
        transparent: true,
        alphaTest: 0.12,
        side: THREE.DoubleSide,
        roughness: 0.6,
        emissive: opts.emissive || 0x101420,
        emissiveIntensity: opts.emissiveIntensity || 0.3
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      plane.position.y = h * 0.5 + (opts.hover ? 0.5 : 0.05);
      group.add(plane);

      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(w * 0.42, 16),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.04;
      group.add(shadow);

      if (opts.auraColor) {
        const aura = new THREE.Mesh(
          new THREE.RingGeometry(w * 0.46, w * 0.6, 24),
          new THREE.MeshBasicMaterial({ color: opts.auraColor, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
        );
        aura.rotation.x = -Math.PI / 2;
        aura.position.y = 0.06;
        group.add(aura);
      }

      this.worldGroup.add(group);
      const entry = { charId, group, plane, baseY: plane.position.y, hover: !!opts.hover, bobPhase: Math.random() * 6.28 };
      this.billboards.push(entry);
      return entry;
    },

    spawnProjectile(x, y, z, vx, vy, vz, color, isEnemy, isBomb, dmg, blastRadius) {
      const geo = isBomb ? new THREE.SphereGeometry(0.28, 12, 12) : new THREE.SphereGeometry(isEnemy ? 0.22 : 0.16, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: color || 0x38e8ff });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      this.worldGroup.add(mesh);
      const p = { mesh, x, y, z, vx, vy, vz, isEnemy, isBomb, dmg, blastRadius: blastRadius || 7, life: isBomb ? 2.6 : 1.8 };
      this.projectiles.push(p);
      return p;
    },

    spawnExplosion(x, y, z, radius, color) {
      const grp = new THREE.Group();
      grp.position.set(x, y, z);
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1, 14, 14),
        new THREE.MeshBasicMaterial({ color: color || 0xff6b24, transparent: true, opacity: 0.75 })
      );
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.7, 1.15, 24),
        new THREE.MeshBasicMaterial({ color: 0xffe478, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      grp.add(sphere, ring);
      this.worldGroup.add(grp);
      this.explosions.push({ grp, sphere, ring, maxR: radius || 6.5, age: 0, dur: 0.48 });
    },

    spawnLootOrb(x, z, lootDef) {
      const grp = new THREE.Group();
      grp.position.set(x, 1.15, z);
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({ color: lootDef.color, emissive: lootDef.color, emissiveIntensity: 0.9, roughness: 0.15 })
      );
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.25, 9, 8, 1, true),
        new THREE.MeshBasicMaterial({ color: lootDef.color, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
      );
      beam.position.y = 4;
      grp.add(orb, beam);
      this.worldGroup.add(grp);
      const entry = { grp, x, z, lootDef, collected: false, age: 0 };
      this.lootOrbs.push(entry);
      return entry;
    },

    spawnChest(x, z) {
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 0.95), new THREE.MeshStandardMaterial({ color: 0x6b3e14, roughness: 0.6 }));
      box.position.y = 0.45;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.16, 1.02), new THREE.MeshStandardMaterial({ color: 0xf5c451, emissive: 0xb37400, emissiveIntensity: 0.7, metalness: 0.8 }));
      trim.position.y = 0.86;
      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.35, 14, 10, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xf5c451, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
      );
      beacon.position.y = 7;
      grp.add(box, trim, beacon);
      this.worldGroup.add(grp);
      this.chests.push({ grp, x, z, opened: false });
    },

    async spawnMercPortal(x, z) {
      if (this.mercPortal) {
        this.mercPortal.grp.visible = true;
        this.mercPortal.grp.position.set(x, 0, z);
        this.mercPortal.x = x; this.mercPortal.z = z;
        return this.mercPortal;
      }
      const grp = new THREE.Group();
      grp.position.set(x, 0, z);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.1, 10, 32), new THREE.MeshBasicMaterial({ color: 0xf5c451 }));
      r1.position.y = 2.4;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.08, 10, 32), new THREE.MeshBasicMaterial({ color: 0x38e8ff }));
      r2.position.y = 2.4;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.9, 44, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide }));
      beam.position.y = 22;
      grp.add(r1, r2, beam);
      this.worldGroup.add(grp);

      const merc = await this.createCharacterBillboard('merc', x, z, { auraColor: 0x8beeff, hover: true, scale: 3.0 });
      this.mercPortal = { grp, r1, r2, merc, x, z };
      return this.mercPortal;
    },

    /* ==================== SMOOTH OPEN-WORLD CIRCLE COLLISION ==================== */
    resolveMove(curX, curZ, nextX, nextZ, radius) {
      const r = radius || 0.65;
      let fx = nextX, fz = nextZ;

      // Soft circular open-world arena boundary
      const maxR = this.arenaRadius - 1.2;
      const dist = Math.hypot(fx, fz);
      if (dist > maxR) {
        fx = (fx / dist) * maxR;
        fz = (fz / dist) * maxR;
      }

      // Smooth slide around trees, houses, rocks & buildings
      for (let i = 0; i < this.colliders.length; i++) {
        const c = this.colliders[i];
        const dx = fx - c.x;
        const dz = fz - c.z;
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

    /* ==================== 60 FPS WORLD & VFX FRAME UPDATE ==================== */
    update(dt, time, playerPos) {
      if (!this.worldGroup) return;

      this.playerLight.position.set(playerPos.x, playerPos.y + 0.6, playerPos.z);

      // Camera Shake Overlay
      if (this.shakeTime > 0) {
        this.shakeTime -= dt;
        const s = this.shakeAmp * Math.max(0, this.shakeTime * 3.5);
        this.camera.position.x += (Math.random() - 0.5) * s;
        this.camera.position.y += (Math.random() - 0.5) * s;
      }

      // First-Person Weapon Swing & Gun Recoil Animation
      if (this.swingAnim > 0) {
        this.swingAnim = Math.max(0, this.swingAnim - dt * 4.5);
        const p = Math.sin(this.swingAnim * Math.PI);
        this.weaponRig.position.set(0.42 - p * 0.45, -0.34 - p * 0.08, -0.68 - p * 0.25);
        this.weaponRig.rotation.set(-p * 1.15, p * 0.9, p * 0.55);
      } else if (this.recoilAnim > 0) {
        this.recoilAnim = Math.max(0, this.recoilAnim - dt * 7);
        this.weaponRig.position.set(0.42, -0.34 + this.recoilAnim * 0.05, -0.68 + this.recoilAnim * 0.14);
        this.weaponRig.rotation.set(this.recoilAnim * 0.22, 0, 0);
      } else {
        this.weaponRig.position.set(0.42, -0.34 + Math.sin(time * 3.2) * 0.015, -0.68);
        this.weaponRig.rotation.set(0, 0, 0);
      }

      if (this.rideRig.visible) {
        this.rideRig.position.y = -0.62 + Math.sin(time * 12) * 0.012;
      }

      // Gentle Wind Sway on Trees & Grass
      for (let i = 0; i < this.swayProps.length; i++) {
        const sp = this.swayProps[i];
        sp.obj.rotation.z = Math.sin(time * 2.1 + sp.phase) * sp.amp;
      }

      // Face Cutout Billboards to Camera
      const cx = this.camera.position.x, cz = this.camera.position.z;
      for (let i = 0; i < this.billboards.length; i++) {
        const b = this.billboards[i];
        if (!b.group.visible) continue;
        b.group.rotation.y = Math.atan2(cx - b.group.position.x, cz - b.group.position.z);
        if (b.hover) b.plane.position.y = b.baseY + Math.sin(time * 2.8 + b.bobPhase) * 0.2;
      }

      // Spin Loot Orbs & Chests
      for (let i = 0; i < this.lootOrbs.length; i++) {
        const lo = this.lootOrbs[i];
        if (!lo.collected) {
          lo.grp.rotation.y = time * 2.4;
          lo.grp.position.y = 1.1 + Math.sin(time * 3.5 + i) * 0.22;
        }
      }

      if (this.mercPortal && this.mercPortal.grp.visible) {
        this.mercPortal.r1.rotation.z = time * 1.4;
        this.mercPortal.r2.rotation.z = -time * 1.8;
        this.mercPortal.merc.group.position.set(this.mercPortal.x, 0, this.mercPortal.z);
      }

      // Update Explosions
      for (let i = this.explosions.length - 1; i >= 0; i--) {
        const ex = this.explosions[i];
        ex.age += dt;
        const k = Math.min(1, ex.age / ex.dur);
        const sc = 0.5 + k * ex.maxR;
        ex.sphere.scale.setScalar(sc * 0.65);
        ex.sphere.material.opacity = (1 - k) * 0.72;
        ex.ring.scale.setScalar(sc);
        ex.ring.material.opacity = (1 - k) * 0.9;
        if (ex.age >= ex.dur) {
          this.worldGroup.remove(ex.grp);
          this.explosions.splice(i, 1);
        }
      }

      // River shimmer
      if (this.riverMesh) {
        this.riverMesh.position.y = 0.03 + Math.sin(time * 2.0) * 0.015;
      }

      // Weather Particles
      if (this.particles) {
        const attr = this.particles.geometry.attributes.position;
        const arr = attr.array;
        const type = this.particleType;
        for (let i = 0; i < arr.length; i += 3) {
          if (type === 'rain') {
            arr[i + 1] -= dt * 16;
            if (arr[i + 1] < 0.2) arr[i + 1] = 18;
          } else if (type === 'snow') {
            arr[i + 1] -= dt * 2.3;
            arr[i] += Math.sin(time + i) * dt * 0.6;
            if (arr[i + 1] < 0.2) arr[i + 1] = 18;
          } else if (type === 'embers' || type === 'bubbles') {
            arr[i + 1] += dt * 1.9;
            if (arr[i + 1] > 18) arr[i + 1] = 0.5;
          } else {
            arr[i + 1] += Math.sin(time * 1.4 + i) * dt * 0.35;
          }
        }
        attr.needsUpdate = true;
      }

      this.renderer.render(this.scene, this.camera);
    }
  };
})(window.CHAKRA);
