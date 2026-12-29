window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 1. AUTO EDGE-TRANSPARENCY CUTOUT LOADER ==================== */
  const textureCache = new Map();
  const thumbCache = new Map();

  function removeOuterWhiteBackground(ctx, w, h, strictEdge) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    // Strict threshold protects white Ball City heads, lab coats & Merc white torso
    const lumMin = strictEdge ? 241 : 226;
    const satMax = strictEdge ? 18 : 34;

    function isOuterBg(idx) {
      const p = idx * 4;
      const a = d[p + 3];
      if (a < 25) return true;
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

    for (let x = 0; x < w; x++) {
      pushIfBg(x, 0);
      pushIfBg(x, h - 1);
    }
    for (let y = 1; y < h - 1; y++) {
      pushIfBg(0, y);
      pushIfBg(w - 1, y);
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) pushIfBg(x - 1, y);
      if (x < w - 1) pushIfBg(x + 1, y);
      if (y > 0) pushIfBg(x, y - 1);
      if (y < h - 1) pushIfBg(x, y + 1);
    }

    // Clear outer background & 1px anti-halo edge feathering
    for (let i = 0; i < total; i++) {
      if (removed[i]) {
        d[i * 4 + 3] = 0;
      }
    }
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (!removed[idx]) {
          if (removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w]) {
            const p = idx * 4;
            const lum = (d[p] + d[p + 1] + d[p + 2]) / 3;
            if (lum > 205) {
              d[p + 3] = Math.round(d[p + 3] * 0.42);
            }
          }
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function buildFallbackTexture(label) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 384;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 384);
    grad.addColorStop(0, '#38e8ff');
    grad.addColorStop(1, '#102040');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(128, 92, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(72, 146, 112, 170);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label.slice(0, 10), 128, 240);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  C.CutoutLoader = {
    load(charId) {
      if (textureCache.has(charId)) return Promise.resolve(textureCache.get(charId));
      const info = C.CHARACTERS[charId];
      if (!info) return Promise.resolve(buildFallbackTexture(charId));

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

            // Lightweight thumbnail for UI cards
            const tc = document.createElement('canvas');
            tc.width = Math.round(140 * aspect);
            tc.height = 140;
            tc.getContext('2d').drawImage(canvas, 0, 0, tc.width, tc.height);
            thumbCache.set(charId, tc.toDataURL('image/png'));

            resolve(result);
          } catch (err) {
            const fb = { texture: buildFallbackTexture(info.name), aspect: 0.66 };
            textureCache.set(charId, fb);
            resolve(fb);
          }
        };
        img.onerror = () => {
          const fb = { texture: buildFallbackTexture(info.name), aspect: 0.66 };
          textureCache.set(charId, fb);
          resolve(fb);
        };
        img.src = './chars/' + info.file;
      });
    },
    getThumb(charId) {
      return thumbCache.get(charId) || ('./chars/' + (C.CHARACTERS[charId] ? C.CHARACTERS[charId].file : 'acp.png'));
    }
  };

  /* ==================== 2. PROCEDURAL HD SURFACE TEXTURES (NO DABBA LOOK) ==================== */
  const surfaceCache = new Map();

  function getSurfacePair(style) {
    if (surfaceCache.has(style)) return surfaceCache.get(style);

    const size = 256;
    const colC = document.createElement('canvas');
    const bmpC = document.createElement('canvas');
    colC.width = bmpC.width = size;
    colC.height = bmpC.height = size;
    const ctx = colC.getContext('2d');
    const btx = bmpC.getContext('2d');

    const palettes = {
      concrete: ['#2c3342', '#202633', '#3b4457'],
      metal: ['#2a343d', '#1c232a', '#4d5d6b'],
      sandstone: ['#705036', '#543925', '#8f6b49'],
      neon: ['#14122b', '#0b091c', '#38e8ff'],
      tile: ['#26323e', '#1a232c', '#3b4c5c'],
      moss_rock: ['#293b2a', '#1d291f', '#425c3e'],
      temple: ['#544a3d', '#3a3228', '#736552'],
      obsidian: ['#1c1618', '#0e0a0b', '#ff4d1a'],
      ice: ['#5887a8', '#3c6887', '#9dd8ff'],
      timber: ['#4a311e', '#2e1d10', '#69472c'],
      coral: ['#1b4d5c', '#0f3340', '#39a3b5'],
      astral: ['#191438', '#0d0921', '#8b6eff'],
      lunar: ['#3b404d', '#242833', '#5c6375'],
      wet_asphalt: ['#181d26', '#10141c', '#293242'],
      stone: ['#3d3c3a', '#262523', '#595753'],
      grass: ['#1f3822', '#132616', '#335933'],
      lava_rock: ['#211514', '#120a09', '#ff591a'],
      snow: ['#9bb8cc', '#7798b0', '#cde6f7'],
      sand: ['#8a6944', '#694d2f', '#ab865c'],
      dirt: ['#3d2b1f', '#261a12', '#573f2e']
    };
    const pal = palettes[style] || palettes.stone;

    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#808080';
    btx.fillRect(0, 0, size, size);

    // Architectural masonry / panels / organic grain
    if (style === 'neon' || style === 'astral') {
      ctx.strokeStyle = pal[2];
      ctx.lineWidth = 3;
      for (let i = 16; i < size; i += 64) {
        ctx.strokeRect(8, i, size - 16, 48);
        btx.strokeStyle = '#ffffff';
        btx.strokeRect(8, i, size - 16, 48);
      }
      ctx.fillStyle = pal[2];
      ctx.globalAlpha = 0.25;
      ctx.fillRect(0, 122, size, 10);
      ctx.globalAlpha = 1;
    } else if (style === 'obsidian' || style === 'lava_rock') {
      ctx.strokeStyle = pal[2];
      ctx.lineWidth = 3;
      for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo((i * 37) % size, 0);
        ctx.lineTo((i * 53 + 40) % size, size * 0.5);
        ctx.lineTo((i * 29 + 80) % size, size);
        ctx.stroke();
      }
    } else if (style === 'timber') {
      for (let x = 0; x < size; x += 32) {
        ctx.fillStyle = (x % 64 === 0) ? pal[0] : pal[1];
        ctx.fillRect(x, 0, 30, size);
        btx.fillStyle = '#505050';
        btx.fillRect(x + 30, 0, 2, size);
      }
    } else {
      // Realistic weathered stone / brick / tile blocks
      const rows = (style === 'grass' || style === 'sand' || style === 'snow') ? 0 : 8;
      for (let r = 0; r < rows; r++) {
        const y = r * 32;
        const offset = (r % 2) * 32;
        for (let c = -1; c < 5; c++) {
          const x = c * 64 + offset;
          ctx.fillStyle = ((r + c) % 3 === 0) ? pal[2] : ((r + c) % 2 === 0 ? pal[0] : pal[1]);
          ctx.fillRect(x + 2, y + 2, 60, 28);
          btx.fillStyle = '#b5b5b5';
          btx.fillRect(x + 2, y + 2, 60, 28);
          btx.strokeStyle = '#2a2a2a';
          btx.lineWidth = 3;
          btx.strokeRect(x, y, 64, 32);
        }
      }
    }

    // Fine realistic surface weathering noise
    for (let i = 0; i < 1600; i++) {
      const rx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const ry = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const px = Math.abs(rx) * size;
      const py = Math.abs(ry) * size;
      ctx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
      ctx.fillRect(px, py, 3, 3);
      btx.fillStyle = (i % 2 === 0) ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)';
      btx.fillRect(px, py, 3, 3);
    }

    const map = new THREE.CanvasTexture(colC);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.encoding = THREE.sRGBEncoding;

    const bump = new THREE.CanvasTexture(bmpC);
    bump.wrapS = bump.wrapT = THREE.RepeatWrapping;

    const pair = { map, bump };
    surfaceCache.set(style, pair);
    return pair;
  }

  /* ==================== 3. ENDLESS SEEDED CHAKRAVYUH GENERATOR ==================== */
  C.MazeGenerator = {
    generate(gateNumber, seedStr) {
      const rng = C.createRNG(seedStr + '-G' + gateNumber);
      const size = Math.min(25, 15 + Math.floor((gateNumber - 1) / 2) * 2); // Odd: 15..25
      const grid = Array.from({ length: size }, () => new Uint8Array(size).fill(1)); // 1 = wall, 0 = path

      // Recursive backtracker
      const stack = [[1, 1]];
      grid[1][1] = 0;
      const dirs = [[0, -2], [2, 0], [0, 2], [-2, 0]];

      while (stack.length) {
        const [cx, cy] = stack[stack.length - 1];
        const neighbors = [];
        for (const [dx, dy] of dirs) {
          const nx = cx + dx, ny = cy + dy;
          if (nx > 0 && ny > 0 && nx < size - 1 && ny < size - 1 && grid[ny][nx] === 1) {
            neighbors.push([nx, ny, cx + dx / 2, cy + dy / 2]);
          }
        }
        if (neighbors.length) {
          const pick = neighbors[Math.floor(rng() * neighbors.length)];
          grid[pick[3]][pick[2]] = 0;
          grid[pick[1]][pick[0]] = 0;
          stack.push([pick[0], pick[1]]);
        } else {
          stack.pop();
        }
      }

      // Braid loops (~15%) so player can outmaneuver Stalkers realistically
      const shiftCandidates = [];
      for (let y = 2; y < size - 2; y++) {
        for (let x = 2; x < size - 2; x++) {
          if (grid[y][x] === 1) {
            const horiz = grid[y][x - 1] === 0 && grid[y][x + 1] === 0 && grid[y - 1][x] === 1 && grid[y + 1][x] === 1;
            const vert = grid[y - 1][x] === 0 && grid[y + 1][x] === 0 && grid[y][x - 1] === 1 && grid[y][x + 1] === 1;
            if (horiz || vert) {
              if (rng() < 0.16) {
                grid[y][x] = 0;
              } else if (rng() < 0.18 && shiftCandidates.length < 7) {
                shiftCandidates.push({ gx: x, gy: y, closed: true });
              }
            }
          }
        }
      }

      // Open small courtyard around Exit Gate (bottom-right)
      const gateCell = { gx: size - 2, gy: size - 2 };
      grid[gateCell.gy][gateCell.gx] = 0;
      grid[gateCell.gy - 1][gateCell.gx] = 0;
      grid[gateCell.gy][gateCell.gx - 1] = 0;

      // Collect walkable cells away from start (1,1) & gate
      const openCells = [];
      for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
          if (grid[y][x] === 0) {
            const distStart = Math.hypot(x - 1, y - 1);
            const distGate = Math.hypot(x - gateCell.gx, y - gateCell.gy);
            if (distStart > 4 && distGate > 2.5) {
              openCells.push({ gx: x, gy: y });
            }
          }
        }
      }

      // Shuffle openCells with deterministic RNG
      for (let i = openCells.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = openCells[i];
        openCells[i] = openCells[j];
        openCells[j] = tmp;
      }

      const relicCount = Math.min(5, 3 + Math.floor((gateNumber - 1) / 3));
      const relics = openCells.slice(0, relicCount);
      const stalkerSpawns = openCells.slice(relicCount, relicCount + Math.min(3, 1 + Math.floor(gateNumber / 2)));
      const statueSpawns = openCells.slice(relicCount + 3, relicCount + 5);

      return {
        size,
        cellSize: 4.4,
        wallHeight: 4.2,
        grid,
        start: { gx: 1, gy: 1 },
        gate: gateCell,
        relics,
        stalkerSpawns,
        statueSpawns,
        shiftingWalls: shiftCandidates,
        rng
      };
    }
  };

  /* ==================== 4. 3D CINEMATIC WORLD ENGINE (ACES FILMIC) ==================== */
  C.World3D = {
    renderer: null,
    scene: null,
    camera: null,
    worldGroup: null,
    playerTorch: null,
    pulseLight: null,
    particles: null,
    particleType: 'dust',
    gateRings: [],
    relicMeshes: [],
    shiftingWallMeshes: [],
    billboards: [],
    maze: null,
    location: null,
    mercSprite: null,
    liquidMesh: null,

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
      this.renderer.toneMappingExposure = 1.18;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.12, 160);

      // Player Torch + Sonar Pulse Light attached to camera space
      this.playerTorch = new THREE.PointLight(0xffe0b0, 1.65, 22, 1.6);
      this.pulseLight = new THREE.PointLight(0x38e8ff, 0, 34, 1.4);
      this.scene.add(this.playerTorch);
      this.scene.add(this.pulseLight);

      window.addEventListener('resize', () => this.onResize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 200));
    },

    onResize() {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.fov = w > h ? 70 : 78; // Wider vertical comfort in Portrait, crisp FOV in Landscape
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    },

    cellToWorld(gx, gy) {
      const cs = this.maze.cellSize;
      return { x: gx * cs, z: gy * cs };
    },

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
      this.gateRings = [];
      this.relicMeshes = [];
      this.shiftingWallMeshes = [];
      this.billboards = [];
      this.particles = null;
      this.mercSprite = null;
      this.liquidMesh = null;
    },

    async buildWorld(maze, locId, torchUpgradeLvl) {
      this.disposeWorld();
      this.maze = maze;
      const loc = C.LOCATIONS.find((l) => l.id === locId) || C.LOCATIONS[0];
      this.location = loc;
      this.particleType = loc.particle;

      // Atmosphere & Fog
      this.scene.background = new THREE.Color(loc.skyBot);
      this.scene.fog = new THREE.FogExp2(loc.fog, Math.max(0.015, loc.fogDens - torchUpgradeLvl * 0.002));

      // Lighting (Hemisphere + Directional Rim + Torch)
      const hemi = new THREE.HemisphereLight(loc.amb, loc.skyTop, 0.85);
      const sun = new THREE.DirectionalLight(loc.sun, 0.9);
      sun.position.set(24, 48, 22);
      this.worldGroup.add(hemi, sun);

      this.playerTorch.color.setHex(loc.torch);
      this.playerTorch.distance = 22 + torchUpgradeLvl * 4.5;
      this.playerTorch.intensity = 1.65 + torchUpgradeLvl * 0.18;

      const worldSpan = maze.size * maze.cellSize;
      const halfSpan = worldSpan * 0.5;

      // Gradient Sky Dome
      const skyGeo = new THREE.SphereGeometry(120, 24, 16);
      const skyCanvas = document.createElement('canvas');
      skyCanvas.width = 16;
      skyCanvas.height = 128;
      const sctx = skyCanvas.getContext('2d');
      const sgrad = sctx.createLinearGradient(0, 0, 0, 128);
      sgrad.addColorStop(0, '#' + loc.skyTop.toString(16).padStart(6, '0'));
      sgrad.addColorStop(0.55, '#' + loc.skyBot.toString(16).padStart(6, '0'));
      sgrad.addColorStop(1, '#' + loc.fog.toString(16).padStart(6, '0'));
      sctx.fillStyle = sgrad;
      sctx.fillRect(0, 0, 16, 128);
      const skyTex = new THREE.CanvasTexture(skyCanvas);
      skyTex.encoding = THREE.sRGBEncoding;
      const skyMesh = new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false }));
      skyMesh.position.set(halfSpan, 0, halfSpan);
      this.worldGroup.add(skyMesh);

      // Moon / Eclipse Sun Orb in Sky
      const orbMesh = new THREE.Mesh(
        new THREE.SphereGeometry(5.5, 16, 16),
        new THREE.MeshBasicMaterial({ color: loc.sun, fog: false })
      );
      orbMesh.position.set(halfSpan + 38, 52, halfSpan - 42);
      this.worldGroup.add(orbMesh);

      // Realistic Ground Plane
      const floorPair = getSurfacePair(loc.floorStyle);
      const fMap = floorPair.map.clone();
      const fBmp = floorPair.bump.clone();
      fMap.needsUpdate = fBmp.needsUpdate = true;
      fMap.repeat.set(maze.size, maze.size);
      fBmp.repeat.set(maze.size, maze.size);

      const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(worldSpan + 16, worldSpan + 16),
        new THREE.MeshStandardMaterial({
          map: fMap,
          bumpMap: fBmp,
          bumpScale: 0.14,
          roughness: loc.floorStyle === 'wet_asphalt' || loc.floorStyle === 'ice' ? 0.28 : 0.82,
          metalness: loc.floorStyle === 'metal' ? 0.45 : 0.08
        })
      );
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.set(halfSpan - maze.cellSize * 0.5, 0, halfSpan - maze.cellSize * 0.5);
      this.worldGroup.add(floorMesh);

      // Optional Shimmering Water / Lava Border
      if (loc.liquid) {
        const liqMat = new THREE.MeshStandardMaterial({
          color: loc.liquid === 'lava' ? 0xff4514 : 0x127894,
          emissive: loc.liquid === 'lava' ? 0xcc2900 : 0x062c38,
          emissiveIntensity: loc.liquid === 'lava' ? 0.85 : 0.35,
          roughness: 0.2,
          transparent: true,
          opacity: 0.72
        });
        this.liquidMesh = new THREE.Mesh(new THREE.PlaneGeometry(worldSpan + 60, worldSpan + 60), liqMat);
        this.liquidMesh.rotation.x = -Math.PI / 2;
        this.liquidMesh.position.set(halfSpan, -0.08, halfSpan);
        this.worldGroup.add(this.liquidMesh);
      }

      // Architectural Maze Walls (Beveled top trim + pillars to avoid Minecraft flat-cube look)
      const wallPair = getSurfacePair(loc.wallStyle);
      const wallMat = new THREE.MeshStandardMaterial({
        map: wallPair.map,
        bumpMap: wallPair.bump,
        bumpScale: 0.18,
        roughness: loc.wallStyle === 'ice' ? 0.25 : 0.76,
        metalness: loc.wallStyle === 'metal' || loc.wallStyle === 'neon' ? 0.42 : 0.12
      });
      const trimMat = new THREE.MeshStandardMaterial({
        color: loc.sun,
        emissive: loc.wallStyle === 'neon' || loc.wallStyle === 'astral' ? loc.sun : 0x111111,
        emissiveIntensity: loc.wallStyle === 'neon' || loc.wallStyle === 'astral' ? 0.65 : 0.12,
        roughness: 0.45,
        metalness: 0.35
      });

      const cs = maze.cellSize;
      const wh = maze.wallHeight;
      const wallGeo = new THREE.BoxGeometry(cs, wh, cs);
      const trimGeo = new THREE.BoxGeometry(cs + 0.16, 0.28, cs + 0.16);
      const shiftSet = new Set(maze.shiftingWalls.map((w) => w.gx + ',' + w.gy));

      // Count static walls for InstancedMesh (massive 60 FPS boost on mobile!)
      const staticCoords = [];
      for (let y = 0; y < maze.size; y++) {
        for (let x = 0; x < maze.size; x++) {
          if (maze.grid[y][x] === 1 && !shiftSet.has(x + ',' + y)) {
            staticCoords.push([x, y]);
          }
        }
      }

      const wallInst = new THREE.InstancedMesh(wallGeo, wallMat, staticCoords.length);
      const trimInst = new THREE.InstancedMesh(trimGeo, trimMat, staticCoords.length);
      const dummy = new THREE.Object3D();

      staticCoords.forEach(([gx, gy], idx) => {
        const wx = gx * cs;
        const wz = gy * cs;
        dummy.position.set(wx, wh * 0.5, wz);
        dummy.updateMatrix();
        wallInst.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(wx, wh + 0.08, wz);
        dummy.updateMatrix();
        trimInst.setMatrixAt(idx, dummy.matrix);
      });
      wallInst.instanceMatrix.needsUpdate = true;
      trimInst.instanceMatrix.needsUpdate = true;
      this.worldGroup.add(wallInst, trimInst);

      // Shifting Walls (Glowing rune-etched movable barriers)
      const shiftMat = new THREE.MeshStandardMaterial({
        map: wallPair.map,
        color: 0xffd27d,
        emissive: 0x3b2208,
        emissiveIntensity: 0.55,
        roughness: 0.5
      });
      maze.shiftingWalls.forEach((sw) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(cs * 0.96, wh, cs * 0.96), shiftMat);
        mesh.position.set(sw.gx * cs, wh * 0.5, sw.gy * cs);
        this.worldGroup.add(mesh);
        this.shiftingWallMeshes.push({ data: sw, mesh, targetY: wh * 0.5 });
      });

      // Environment 3D Props (Trees, Pines, Braziers, Lamps, Totems, Pillars)
      this.buildProps(maze, loc);

      // Relics (Floating glowing crystal octahedrons)
      const relicGeo = new THREE.OctahedronGeometry(0.48, 0);
      const ringGeo = new THREE.TorusGeometry(0.72, 0.05, 8, 24);
      maze.relics.forEach((r, idx) => {
        const pos = this.cellToWorld(r.gx, r.gy);
        const grp = new THREE.Group();
        grp.position.set(pos.x, 1.45, pos.z);
        const crystal = new THREE.Mesh(relicGeo, new THREE.MeshStandardMaterial({
          color: 0xffe484,
          emissive: 0xf5a623,
          emissiveIntensity: 0.9,
          metalness: 0.4,
          roughness: 0.15
        }));
        const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x38e8ff }));
        grp.add(crystal, ring);
        this.worldGroup.add(grp);
        this.relicMeshes.push({ id: idx, gx: r.gx, gy: r.gy, x: pos.x, z: pos.z, group: grp, collected: false });
      });

      // Chakravyuh Exit Gate + White Jinn Merc
      await this.buildGateAndMerc(maze.gate);

      // Permadeath Scars from previous runs
      this.buildScars(maze);

      // Weather / Atmosphere Particle Field
      this.buildParticles(maze, loc);
    },

    buildProps(maze, loc) {
      const cs = maze.cellSize;
      const rng = maze.rng;
      let count = 0;

      for (let y = 1; y < maze.size - 1; y += 2) {
        for (let x = 1; x < maze.size - 1; x += 2) {
          if (maze.grid[y][x] === 1 && count < 36 && rng() < 0.34) {
            const wx = x * cs;
            const wz = y * cs;
            const topY = maze.wallHeight + 0.2;

            if (loc.prop === 'tree' || loc.prop === 'pine') {
              const trunk = new THREE.Mesh(
                new THREE.CylinderGeometry(0.24, 0.36, 3.2, 7),
                new THREE.MeshStandardMaterial({ color: 0x4a2e19, roughness: 0.9 })
              );
              trunk.position.set(wx, topY + 1.5, wz);
              const foliage = new THREE.Mesh(
                new THREE.ConeGeometry(loc.prop === 'pine' ? 1.5 : 2.0, 3.4, 7),
                new THREE.MeshStandardMaterial({ color: loc.prop === 'pine' ? 0x2a5448 : 0x1d5229, roughness: 0.85 })
              );
              foliage.position.set(wx, topY + 3.6, wz);
              this.worldGroup.add(trunk, foliage);
            } else if (loc.prop === 'brazier' || loc.prop === 'lamp' || loc.prop === 'neon_pillar') {
              const post = new THREE.Mesh(
                new THREE.CylinderGeometry(0.14, 0.22, 1.9, 8),
                new THREE.MeshStandardMaterial({ color: 0x2c3340, metalness: 0.6, roughness: 0.4 })
              );
              post.position.set(wx, topY + 0.9, wz);
              const flame = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.32, 0),
                new THREE.MeshBasicMaterial({ color: loc.torch })
              );
              flame.position.set(wx, topY + 2.05, wz);
              this.worldGroup.add(post, flame);
            } else {
              const pillar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.38, 0.46, 2.4, 8),
                new THREE.MeshStandardMaterial({ color: loc.amb, roughness: 0.8 })
              );
              pillar.position.set(wx, topY + 1.15, wz);
              this.worldGroup.add(pillar);
            }
            count++;
          }
        }
      }
    },

    async buildGateAndMerc(gateCell) {
      const pos = this.cellToWorld(gateCell.gx, gateCell.gy);
      const grp = new THREE.Group();
      grp.position.set(pos.x, 2.2, pos.z);

      const ringColors = [0xf5c451, 0x38e8ff, 0xff5a7e];
      [1.85, 1.38, 0.92].forEach((rad, i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(rad, 0.08, 10, 32),
          new THREE.MeshStandardMaterial({
            color: ringColors[i],
            emissive: ringColors[i],
            emissiveIntensity: 0.85,
            roughness: 0.2
          })
        );
        grp.add(ring);
        this.gateRings.push(ring);
      });

      // Vertical sky beacon so player can spot Gate direction from afar
      const beacon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.55, 36, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
      );
      beacon.position.y = 16;
      grp.add(beacon);

      const gateLight = new THREE.PointLight(0xf5c451, 2.2, 18);
      grp.add(gateLight);
      this.worldGroup.add(grp);

      // White Jinn Merc hovering near Gate
      this.mercSprite = await this.createCharacterBillboard('merc', pos.x, pos.z, {
        auraColor: 0x8beeff,
        hover: true
      });
    },

    buildScars(maze) {
      const scars = C.Storage.data.scars || [];
      scars.slice(0, 6).forEach((sc, idx) => {
        const gx = Math.min(maze.size - 2, Math.max(1, sc.gx || (2 + idx * 2)));
        const gy = Math.min(maze.size - 2, Math.max(1, sc.gy || (2 + idx)));
        if (maze.grid[gy] && maze.grid[gy][gx] === 0) {
          const pos = this.cellToWorld(gx, gy);
          const scar = new THREE.Mesh(
            new THREE.ConeGeometry(0.26, 1.4, 5),
            new THREE.MeshBasicMaterial({ color: 0xff2b55, transparent: true, opacity: 0.72 })
          );
          scar.position.set(pos.x, 0.75, pos.z);
          this.worldGroup.add(scar);
        }
      });
    },

    buildParticles(maze, loc) {
      const count = 320;
      const span = maze.size * maze.cellSize;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = Math.random() * span;
        positions[i * 3 + 1] = 0.5 + Math.random() * 14;
        positions[i * 3 + 2] = Math.random() * span;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const colorMap = {
        rain: 0x99d6ff,
        snow: 0xffffff,
        embers: 0xff7722,
        fireflies: 0x9eff66,
        dust: 0xd9b382,
        bubbles: 0x70f5ff,
        stars: 0xd4c2ff
      };
      const mat = new THREE.PointsMaterial({
        color: colorMap[loc.particle] || 0xffffff,
        size: loc.particle === 'rain' ? 0.14 : 0.22,
        transparent: true,
        opacity: 0.78
      });
      this.particles = new THREE.Points(geo, mat);
      this.worldGroup.add(this.particles);
    },

    async createCharacterBillboard(charId, x, z, opts = {}) {
      const info = C.CHARACTERS[charId] || C.CHARACTERS.acp;
      const loaded = await C.CutoutLoader.load(charId);
      const h = opts.scale || info.scale || 2.35;
      const w = h * (loaded.aspect || 0.68);

      const group = new THREE.Group();
      group.position.set(x, 0, z);

      // Cutout Character Mesh (responds to 3D torch & world lighting!)
      const mat = new THREE.MeshStandardMaterial({
        map: loaded.texture,
        transparent: true,
        alphaTest: 0.12,
        side: THREE.DoubleSide,
        roughness: 0.65,
        metalness: 0.08,
        emissive: opts.emissive || 0x0c0e14,
        emissiveIntensity: opts.emissiveIntensity || 0.25
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      plane.position.y = h * 0.5 + (opts.hover ? 0.45 : 0.04);
      group.add(plane);

      // Ground Contact Shadow (grounds the 2D cutout realistically into 3D floor)
      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(w * 0.42, 16),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.48, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.03;
      group.add(shadow);

      // Optional Aura Ring (Stalker / Companion / Statue / Merc)
      if (opts.auraColor) {
        const aura = new THREE.Mesh(
          new THREE.RingGeometry(w * 0.45, w * 0.58, 24),
          new THREE.MeshBasicMaterial({ color: opts.auraColor, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
        );
        aura.rotation.x = -Math.PI / 2;
        aura.position.y = 0.05;
        group.add(aura);
      }

      this.worldGroup.add(group);
      const entry = { charId, group, plane, baseY: plane.position.y, hover: !!opts.hover, bobPhase: Math.random() * 6.28 };
      this.billboards.push(entry);
      return entry;
    },

    /* ==================== COLLISION & LINE-OF-SIGHT PURE MATH ==================== */
    isWallAtWorld(wx, wz) {
      if (!this.maze) return true;
      const cs = this.maze.cellSize;
      const gx = Math.round(wx / cs);
      const gy = Math.round(wz / cs);
      if (gx < 0 || gy < 0 || gx >= this.maze.size || gy >= this.maze.size) return true;
      return this.maze.grid[gy][gx] === 1;
    },

    resolveMove(curX, curZ, nextX, nextZ, radius) {
      const r = radius || 0.58;
      let fx = nextX;
      let fz = nextZ;

      const blockedX =
        this.isWallAtWorld(fx + r, curZ) ||
        this.isWallAtWorld(fx - r, curZ) ||
        this.isWallAtWorld(fx, curZ + r * 0.6) ||
        this.isWallAtWorld(fx, curZ - r * 0.6);
      if (blockedX) fx = curX;

      const blockedZ =
        this.isWallAtWorld(fx, fz + r) ||
        this.isWallAtWorld(fx, fz - r) ||
        this.isWallAtWorld(fx + r * 0.6, fz) ||
        this.isWallAtWorld(fx - r * 0.6, fz);
      if (blockedZ) fz = curZ;

      return { x: fx, z: fz };
    },

    hasLineOfSight(x1, z1, x2, z2) {
      const dist = Math.hypot(x2 - x1, z2 - z1);
      const steps = Math.ceil(dist / 0.9);
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        if (this.isWallAtWorld(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t)) return false;
      }
      return true;
    },

    toggleShiftingWalls(playerX, playerZ) {
      if (!this.maze) return false;
      let changed = false;
      const cs = this.maze.cellSize;
      this.shiftingWallMeshes.forEach((sw) => {
        const wx = sw.data.gx * cs;
        const wz = sw.data.gy * cs;
        // Never crush player inside a wall
        if (Math.hypot(playerX - wx, playerZ - wz) < cs * 0.9) return;
        sw.data.closed = !sw.data.closed;
        this.maze.grid[sw.data.gy][sw.data.gx] = sw.data.closed ? 1 : 0;
        sw.targetY = sw.data.closed ? this.maze.wallHeight * 0.5 : -this.maze.wallHeight * 0.48;
        changed = true;
      });
      return changed;
    },

    /* ==================== REAL-TIME 60 FPS FRAME UPDATE ==================== */
    update(dt, time, playerPos, pulseStrength) {
      if (!this.worldGroup) return;

      this.playerTorch.position.set(playerPos.x, playerPos.y + 0.2, playerPos.z);
      this.pulseLight.position.set(playerPos.x, playerPos.y + 0.5, playerPos.z);
      this.pulseLight.intensity = pulseStrength * 4.2;

      // Rotate Exit Gate Chakra Rings
      this.gateRings.forEach((r, i) => {
        r.rotation.z = time * (i % 2 === 0 ? 1.1 : -1.4);
        r.rotation.y = Math.sin(time * 0.8 + i) * 0.45;
      });

      // Float Relics
      this.relicMeshes.forEach((r) => {
        if (!r.collected) {
          r.group.rotation.y = time * 1.8 + r.id;
          r.group.position.y = 1.45 + Math.sin(time * 3 + r.id) * 0.22;
        }
      });

      // Smoothly animate Shifting Walls
      this.shiftingWallMeshes.forEach((sw) => {
        sw.mesh.position.y += (sw.targetY - sw.mesh.position.y) * Math.min(1, dt * 4.5);
      });

      // Billboard characters smoothly face camera on Y-axis + gentle walk/hover bob
      const camX = this.camera.position.x;
      const camZ = this.camera.position.z;
      this.billboards.forEach((b) => {
        if (!b.group.visible) return;
        const dx = camX - b.group.position.x;
        const dz = camZ - b.group.position.z;
        b.group.rotation.y = Math.atan2(dx, dz);
        if (b.hover) {
          b.plane.position.y = b.baseY + Math.sin(time * 2.6 + b.bobPhase) * 0.22;
        }
      });

      // Weather Particle Motion
      if (this.particles) {
        const posAttr = this.particles.geometry.attributes.position;
        const arr = posAttr.array;
        const type = this.particleType;
        for (let i = 0; i < arr.length; i += 3) {
          if (type === 'rain') {
            arr[i + 1] -= dt * 15;
            if (arr[i + 1] < 0.2) arr[i + 1] = 14;
          } else if (type === 'snow') {
            arr[i + 1] -= dt * 2.2;
            arr[i] += Math.sin(time + i) * dt * 0.6;
            if (arr[i + 1] < 0.2) arr[i + 1] = 14;
          } else if (type === 'embers' || type === 'bubbles') {
            arr[i + 1] += dt * 1.8;
            if (arr[i + 1] > 14) arr[i + 1] = 0.4;
          } else {
            arr[i + 1] += Math.sin(time * 1.5 + i) * dt * 0.35;
          }
        }
        posAttr.needsUpdate = true;
      }

      if (this.liquidMesh) {
        this.liquidMesh.position.y = -0.08 + Math.sin(time * 1.6) * 0.03;
      }

      this.renderer.render(this.scene, this.camera);
    }
  };
})(window.CHAKRA);
