/* ==========================================================================
   VARNOVYA: ASTRAGUARD v4 — ULTIMATE 3D ENDLESS MULTIVERSE RUNNER ENGINE
   76 Free Heroes + Custom Dress Studio, 105 Multi-Color Worlds, Curvy Roads,
   20 Cars/Bikes/Tanks/Helicopters/Planes, 5 Giant Morphs, Unlimited Weapons
   & Colorful Bombs, Sky-Ramps, Dynamic Weather, Fever Overdrive & AdMob Hooks
   ========================================================================== */

(function (global) {
  'use strict';

  const LANES = [-2.7, 0, 2.7];

  class AstraGameEngine {
    constructor(canvasEl, uiHooks) {
      this.canvas = canvasEl;
      this.ui = uiHooks || {};

      // Three.js core
      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.ambientLight = null;
      this.sunLight = null;
      this.rimLight = null;
      this.roadMesh = null;
      this.roadMat = null;
      this.terrainMesh = null;
      this.terrainMat = null;
      this.skyMesh = null;
      this.weatherPoints = null;

      // Entities
      this.heroObj = null;
      this.vehicleObj = null;
      this.ghostMesh = null;
      this.bossGroup = null;
      this.obstacles = [];
      this.ramps = [];
      this.attacks = [];
      this.bombs = [];
      this.explosions = [];
      this.coins = [];
      this.pickups = [];
      this.props = [];
      this.particles = [];
      this.scarsMeshes = [];

      // State & Loadout (Saved in localStorage)
      this.state = 'menu'; // menu | playing | gameover
      this.selectedHeroId = localStorage.getItem('astra_v4_hero') || localStorage.getItem('astra_v3_hero') || 'veer';
      this.selectedWeaponId = localStorage.getItem('astra_v4_weapon') || 'hero_power';
      this.selectedBombId = localStorage.getItem('astra_v4_bomb') || 'bomb_rainbow';
      this.selectedVehicleId = localStorage.getItem('astra_v4_vehicle') || 'none';
      this.selectedMorphId = localStorage.getItem('astra_v4_morph') || 'none';
      this.lightingMode = localStorage.getItem('astra_v4_light') || 'day';
      this.customDress = this._loadCustomDress();

      this.worldIndex = global.AstraV2 ? (AstraV2.selectedWorldIndex % ASTRA_DATA.WORLDS.length) : 0;
      this.currentWorld = ASTRA_DATA.getWorldByIndex(this.worldIndex);
      this.worldsCleared = 0;
      this.nextPortalDist = ASTRA_DATA.V4_CONFIG.worldSegmentMeters;

      // Player Physics (Subway-Surfers responsive feel + Curvy Track)
      this.lane = 1;
      this.targetX = 0;
      this.playerX = 0;
      this.playerY = 0;
      this.velY = 0;
      this.isGrounded = true;
      this.lastGroundedTime = 0;
      this.slideTimer = 0;
      this.invulnTimer = 0;

      // Curvy Road & Weather State
      this.curvePhase = 0;
      this.curveOffset = 0;
      this.thunderTimer = 9;

      // Input Buffers
      this.bufferedJumpUntil = 0;
      this.bufferedSlideUntil = 0;

      // Run Metrics
      this.speed = 27;
      this.baseSpeed = 27;
      this.distance = 0;
      this.score = 0;
      this.coinCount = 0;
      this.goldBars = 0;
      this.kills = 0;
      this.combo = 0;
      this.feverTimer = 0;
      this.bestScore = Number(localStorage.getItem('astra_v4_best') || localStorage.getItem('astra_v3_best') || 0);
      this.hazardBoost = 1.0;

      // Unlimited Attack & Bomb Timers
      this.lastAttackTime = 0;
      this.lastBombTime = 0;
      this.attackAnimTimer = 0;

      // Unique Divine Pickups Timers
      this.buffs = { trishul: 0, magnet: 0, kavach: 0, jetpack: 0, double_gold: 0 };

      // Spawners
      this.spawnTimer = 0;
      this.rampTimer = 9.0;
      this.villainTimer = 3.0;
      this.pickupTimer = 7.0;
      this.propTimer = 0;

      // Boss MWOSA
      this.bossActive = false;
      this.bossTimer = 0;
      this.bossHp = 6;
      this.bossHitsTotal = 0;
      this.bossAttackTimer = 2.0;

      // Juice & AdMob Timing
      this.slowMoTimer = 0;
      this.shakeTimer = 0;
      this.shakeIntensity = 0;
      this.camTilt = 0;
      this.runAnimTime = 0;
      this.rewindSampleAccum = 0;
      this.runStartTime = performance.now();
      this.lastAdTime = performance.now();

      this.lastFrameTime = 0;
      this.rafId = null;

      this._initThree();
      this._initControls();
      this._rebuildPlayerVisual();
      this._applyWorld(this.worldIndex, false);
      this._prepopulateScenery();
      this._loop(performance.now());
    }

    _loadCustomDress() {
      try {
        const raw = localStorage.getItem('astra_v4_dress');
        return raw ? JSON.parse(raw) : { enabled: false, suitPrimary: '', suitSecondary: '', capeColor: undefined, accessory: 'default', glowColor: '' };
      } catch (e) {
        return { enabled: false, suitPrimary: '', suitSecondary: '', capeColor: undefined, accessory: 'default', glowColor: '' };
      }
    }

    setCustomDress(patch) {
      this.customDress = Object.assign({}, this.customDress, patch, { enabled: true });
      try { localStorage.setItem('astra_v4_dress', JSON.stringify(this.customDress)); } catch (e) {}
      this._rebuildPlayerVisual();
    }

    resetCustomDress() {
      this.customDress = { enabled: false, suitPrimary: '', suitSecondary: '', capeColor: undefined, accessory: 'default', glowColor: '' };
      try { localStorage.removeItem('astra_v4_dress'); } catch (e) {}
      this._rebuildPlayerVisual();
    }

    /* ---------------- THREE.JS CORE SETUP ---------------- */
    _initThree() {
      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x141519, 0.006);

      const w = this.canvas.clientWidth || global.innerWidth;
      const h = this.canvas.clientHeight || global.innerHeight;
      this.camera = new THREE.PerspectiveCamera(w > h ? 58 : 66, w / h, 0.1, 240);
      this.camera.position.set(0, 4.9, 8.0);
      this.camera.lookAt(0, 1.45, -16);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true
      });
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.6));
      this.renderer.setSize(w, h, false);
      this.renderer.shadowMap.enabled = false;

      this.ambientLight = new THREE.HemisphereLight(0xfff2d6, 0x2a2f3a, 1.0);
      this.scene.add(this.ambientLight);

      this.sunLight = new THREE.DirectionalLight(0xffe4a8, 1.42);
      this.sunLight.position.set(16, 28, 14);
      this.scene.add(this.sunLight);

      this.rimLight = new THREE.DirectionalLight(0xffb347, 0.85);
      this.rimLight.position.set(-14, 12, -20);
      this.scene.add(this.rimLight);

      this.skyMesh = new THREE.Mesh(
        new THREE.SphereGeometry(165, 18, 12),
        new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false })
      );
      this.scene.add(this.skyMesh);

      this.terrainMat = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.95, metalness: 0.02 });
      this.terrainMesh = new THREE.Mesh(new THREE.PlaneGeometry(190, 250), this.terrainMat);
      this.terrainMesh.rotation.x = -Math.PI / 2;
      this.terrainMesh.position.set(0, -0.06, -95);
      this.scene.add(this.terrainMesh);

      this.roadMat = new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.14 });
      this.roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 250), this.roadMat);
      this.roadMesh.rotation.x = -Math.PI / 2;
      this.roadMesh.position.set(0, 0, -95);
      this.scene.add(this.roadMesh);

      // Dynamic Weather Particles (Rain / Snow / Embers / Stars)
      const pCount = 130;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 32;
        pPos[i * 3 + 1] = 0.5 + Math.random() * 14;
        pPos[i * 3 + 2] = -Math.random() * 70;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      this.weatherPoints = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, transparent: true, opacity: 0.65 }));
      this.scene.add(this.weatherPoints);

      this.ghostMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.34, 1.8, 10),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, wireframe: true })
      );
      this.ghostMesh.visible = false;
      this.scene.add(this.ghostMesh);

      this.bossGroup = AstraTextures.buildBossMesh(ASTRA_DATA.BOSS);
      this.bossGroup.visible = false;
      this.scene.add(this.bossGroup);

      global.addEventListener('resize', () => this._onResize());
      global.addEventListener('orientationchange', () => setTimeout(() => this._onResize(), 180));
    }

    _onResize() {
      const w = global.innerWidth;
      const h = global.innerHeight;
      this.camera.aspect = w / h;
      this.camera.fov = w > h ? 56 : 66;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    /* ---------------- HERO, VEHICLE, GIANT, WEAPON & WORLD SWITCHERS ---------------- */
    _rebuildPlayerVisual() {
      if (this.heroObj && this.heroObj.group) this.scene.remove(this.heroObj.group);
      if (this.vehicleObj) { this.scene.remove(this.vehicleObj); this.vehicleObj = null; }

      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      const morph = ASTRA_DATA.getMorph(this.selectedMorphId);
      const veh = ASTRA_DATA.getVehicle(this.selectedVehicleId);
      const dress = this.customDress && this.customDress.enabled ? this.customDress : null;

      this.heroObj = AstraTextures.buildHeroMesh(hero, dress, morph.id !== 'none' ? morph : null);
      this.heroObj.group.position.set(this.playerX, this.playerY, 0);
      this.scene.add(this.heroObj.group);

      if (veh.id !== 'none' && morph.id === 'none') {
        this.vehicleObj = AstraTextures.buildVehicleMesh(veh);
        this.vehicleObj.position.set(this.playerX, this.playerY, 0);
        this.scene.add(this.vehicleObj);
      }
    }

    setHero(heroId) {
      const data = ASTRA_DATA.getHero(heroId);
      this.selectedHeroId = data.id;
      localStorage.setItem('astra_v4_hero', data.id);
      this._rebuildPlayerVisual();
      return data;
    }

    setWeapon(weaponId) {
      const w = ASTRA_DATA.getWeapon(weaponId);
      this.selectedWeaponId = w.id;
      localStorage.setItem('astra_v4_weapon', w.id);
      return w;
    }

    setBomb(bombId) {
      const b = ASTRA_DATA.getBomb(bombId);
      this.selectedBombId = b.id;
      localStorage.setItem('astra_v4_bomb', b.id);
      return b;
    }

    setVehicle(vehId) {
      const v = ASTRA_DATA.getVehicle(vehId);
      this.selectedVehicleId = v.id;
      if (v.id !== 'none') this.selectedMorphId = 'none';
      localStorage.setItem('astra_v4_vehicle', v.id);
      localStorage.setItem('astra_v4_morph', this.selectedMorphId);
      this._rebuildPlayerVisual();
      if (global.AstraSound) AstraSound.playVehicleSwitch(v.cat);
      if (this.ui.onAlert) this.ui.onAlert(v.icon + ' ' + v.name.toUpperCase() + (v.flying ? ' (FLYING!)' : v.smash ? ' (SMASH!)' : ''), 'gold');
      return v;
    }

    setMorph(morphId) {
      const m = ASTRA_DATA.getMorph(morphId);
      this.selectedMorphId = m.id;
      if (m.id !== 'none') this.selectedVehicleId = 'none';
      localStorage.setItem('astra_v4_morph', m.id);
      localStorage.setItem('astra_v4_vehicle', this.selectedVehicleId);
      this._rebuildPlayerVisual();
      if (m.id !== 'none' && global.AstraSound) AstraSound.playGiantRoar();
      if (this.ui.onAlert) this.ui.onAlert(m.icon + ' ' + m.name.toUpperCase() + (m.smash ? ' — SMASH ALL!' : ''), 'gold');
      return m;
    }

    cycleLightingMode() {
      const order = ['day', 'sunset', 'night'];
      this.lightingMode = order[(order.indexOf(this.lightingMode) + 1) % order.length];
      localStorage.setItem('astra_v4_light', this.lightingMode);
      this._applyWorld(this.worldIndex, false);
      return this.lightingMode;
    }

    previewWorld(worldIdx) {
      if (global.AstraV2) AstraV2.selectedWorldIndex = worldIdx;
      this._applyWorld(worldIdx, false);
      this._clearPropsOnly();
      this._prepopulateScenery();
    }

    switchWorldManual(step) {
      const len = ASTRA_DATA.WORLDS.length;
      const nextIdx = (this.worldIndex + (step || 1) + len) % len;
      if (global.AstraV2) AstraV2.selectedWorldIndex = nextIdx;
      this._clearPropsOnly();
      this._applyWorld(nextIdx, true);
      this._prepopulateScenery();
      if (global.AstraSound) AstraSound.playPortal();
      this._spawnDebris(this.playerX, 1.4, -3, '#FFD166', 14);
    }

    selectWorldByIndex(idx) {
      if (global.AstraV2) AstraV2.selectedWorldIndex = idx;
      this._clearPropsOnly();
      this._applyWorld(idx, true);
      this._prepopulateScenery();
      if (global.AstraSound) AstraSound.playPortal();
    }

    _applyWorld(idx, announce) {
      const len = ASTRA_DATA.WORLDS.length;
      this.worldIndex = ((idx % len) + len) % len;
      this.currentWorld = ASTRA_DATA.getWorldByIndex(this.worldIndex);
      const w = this.currentWorld;
      const L = w.lighting;

      const isMidnight = (global.AstraV2 && AstraV2.isMidnightActive()) || this.lightingMode === 'night';
      const isSunset = this.lightingMode === 'sunset' && !isMidnight;
      const isBattery = global.AstraV2 && AstraV2.isBatteryAlertActive();

      this.roadMat.map = AstraTextures.getRoadTexture(w.road);
      this.roadMat.needsUpdate = true;

      const terrainCol = w.road.propStyle === 'space' ? '#050814' : w.road.shoulderColor;
      this.terrainMat.color.set(isMidnight ? '#121826' : terrainCol);

      this.skyMesh.material.map = AstraTextures.getSkyTexture(w, isMidnight ? 'night' : (isSunset ? 'sunset' : 'day'));
      this.skyMesh.material.color.set(isBattery ? '#994444' : '#FFFFFF');
      this.skyMesh.material.needsUpdate = true;

      this.scene.fog.color.set(isMidnight ? '#090D1A' : (isSunset ? '#D99B73' : (isBattery ? '#2B0D12' : L.fogColor)));
      this.scene.fog.density = isMidnight ? L.fogDensity * 1.2 : L.fogDensity;

      this.ambientLight.color.set(isSunset ? '#FFE0B5' : L.ambientColor);
      this.ambientLight.intensity = isMidnight ? L.ambientIntensity * 0.65 : L.ambientIntensity;
      this.sunLight.color.set(isSunset ? '#FFAE52' : L.sunColor);
      this.sunLight.intensity = isMidnight ? L.sunIntensity * 0.6 : L.sunIntensity;
      this.rimLight.color.set(isBattery ? '#FF3B30' : L.rimColor);
      this.rimLight.intensity = L.rimIntensity;

      // Update weather particles appearance
      if (this.weatherPoints) {
        const wt = w.weather || 'clear';
        this.weatherPoints.visible = wt !== 'clear';
        const colMap = { rain: 0x99d6ff, snow: 0xffffff, embers: 0xff6b24, dust: 0xf5deb3, storm: 0xc4b5fd, stars: 0xffffff };
        this.weatherPoints.material.color.setHex(colMap[wt] || 0xffffff);
        this.weatherPoints.material.size = wt === 'snow' ? 0.24 : 0.16;
      }

      if (global.AstraSound) AstraSound.setWorldTheme(w.audioTheme);
      this._refreshScars(w.id);

      if (announce && this.ui.onWorldChange) {
        const split = global.AstraV2 ? AstraV2.recordWorldSplit(w.id) : null;
        this.ui.onWorldChange(w, split);
      }
    }

    _refreshScars(worldId) {
      this.scarsMeshes.forEach((m) => this.scene.remove(m));
      this.scarsMeshes = [];
      if (!global.AstraV2 || !AstraV2.permadeathEnabled) return;
      AstraV2.getScarsForWorld(worldId).forEach((s) => {
        const marker = new THREE.Mesh(
          new THREE.RingGeometry(0.45, 0.72, 12),
          new THREE.MeshBasicMaterial({ color: 0xa81824, side: THREE.DoubleSide })
        );
        marker.rotation.x = -Math.PI / 2;
        marker.position.set(LANES[s.l] || 0, 0.05, -24 - (s.d % 80));
        this.scene.add(marker);
        this.scarsMeshes.push(marker);
      });
    }

    /* ---------------- CONTROLS (SWIPE + KEYBOARD FOR PORTRAIT, LANDSCAPE & PC) ---------------- */
    _initControls() {
      let sx = 0, sy = 0, activeTouch = false;

      this.canvas.addEventListener('touchstart', (e) => {
        if (this.state !== 'playing') return;
        const t = e.touches[0];
        sx = t.clientX; sy = t.clientY; activeTouch = true;
      }, { passive: true });

      this.canvas.addEventListener('touchend', (e) => {
        if (!activeTouch || this.state !== 'playing') return;
        activeTouch = false;
        const t = e.changedTouches[0];
        const dx = t.clientX - sx, dy = t.clientY - sy;
        if (Math.abs(dx) < 16 && Math.abs(dy) < 16) return;
        if (Math.abs(dx) > Math.abs(dy)) this.moveLane(dx > 0 ? 1 : -1);
        else if (dy < 0) this.triggerJump();
        else this.triggerSlide();
      }, { passive: true });

      global.addEventListener('keydown', (e) => {
        if (this.state !== 'playing') return;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.moveLane(-1);
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') this.moveLane(1);
        else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') { e.preventDefault(); this.triggerJump(); }
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') this.triggerSlide();
        else if (e.code === 'KeyE' || e.code === 'KeyF' || e.code === 'ShiftLeft') this.triggerHeroAttack();
        else if (e.code === 'KeyB') this.triggerBombThrow();
        else if (e.code === 'KeyR') this.triggerRewind();
        else if (e.code === 'KeyN') this.switchWorldManual(1);
      });
    }

    moveLane(dir) {
      const next = Math.max(0, Math.min(2, this.lane + dir));
      if (next !== this.lane) {
        this.lane = next;
        this.targetX = LANES[this.lane];
        this.camTilt = -dir * 0.085;
        if (global.AstraSound) AstraSound.playSwipe();
      }
    }

    _isFlyingMode() {
      const veh = ASTRA_DATA.getVehicle(this.selectedVehicleId);
      const morph = ASTRA_DATA.getMorph(this.selectedMorphId);
      return this.buffs.jetpack > 0 || (veh && veh.flying) || (morph && morph.flying);
    }

    _isSmashMode() {
      const veh = ASTRA_DATA.getVehicle(this.selectedVehicleId);
      const morph = ASTRA_DATA.getMorph(this.selectedMorphId);
      return this.feverTimer > 0 || this.buffs.trishul > 0 || (veh && veh.smash) || (morph && morph.smash);
    }

    triggerJump() {
      if (this._isFlyingMode()) return;
      const now = performance.now();
      const canCoyote = this.isGrounded || (now - this.lastGroundedTime <= ASTRA_DATA.V4_CONFIG.coyoteTimeMs);
      if (canCoyote) {
        const hero = ASTRA_DATA.getHero(this.selectedHeroId);
        this.velY = 15.6 * hero.stats.jump;
        this.isGrounded = false;
        this.slideTimer = 0;
        if (global.AstraSound) AstraSound.playJump();
      } else {
        this.bufferedJumpUntil = now + ASTRA_DATA.V4_CONFIG.inputBufferMs;
      }
    }

    triggerSlide() {
      if (this._isFlyingMode()) return;
      const now = performance.now();
      if (this.isGrounded) {
        this.slideTimer = 0.62;
        if (global.AstraSound) AstraSound.playSlide();
      } else {
        this.velY = -26;
        this.bufferedSlideUntil = now + ASTRA_DATA.V4_CONFIG.inputBufferMs;
      }
    }

    /* ---------------- UNLIMITED WEAPON / HERO POWER ATTACK ---------------- */
    triggerHeroAttack() {
      if (this.state !== 'playing') return;
      const now = performance.now();
      const wpn = ASTRA_DATA.getWeapon(this.selectedWeaponId);
      const fireMs = this.feverTimer > 0 ? Math.max(90, wpn.fireMs * 0.65) : wpn.fireMs;
      if (now - this.lastAttackTime < fireMs) return;
      this.lastAttackTime = now;
      this.attackAnimTimer = 0.26;

      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      const count = wpn.spread || 1;
      for (let i = 0; i < count; i++) {
        const mesh = AstraTextures.buildWeaponProjectileMesh(wpn, hero);
        const offsetX = count === 1 ? 0 : (i - (count - 1) / 2) * 1.1;
        mesh.position.set(this.playerX + offsetX, this.playerY + 1.25, -1.6);
        this.scene.add(mesh);

        this.attacks.push({
          mesh,
          type: wpn.cat === 'hero' ? hero.powerType : wpn.id,
          color: wpn.cat === 'hero' ? hero.powerColor : wpn.color,
          wideRadius: (wpn.radius || 2.0) * (this.feverTimer > 0 ? 1.35 : 1.0),
          speed: 74,
          life: 1.4,
          dmg: wpn.dmg || 2,
          pierce: wpn.dmg >= 3 ? 3 : 2
        });
      }

      this._addShake(0.12, 0.14);
      if (global.AstraSound) AstraSound.playWeaponFire(wpn.sfx, hero.powerType);
    }

    /* ---------------- UNLIMITED COLORFUL BLAST BOMB ---------------- */
    triggerBombThrow() {
      if (this.state !== 'playing') return;
      const now = performance.now();
      if (now - this.lastBombTime < 1100) return;
      this.lastBombTime = now;
      this.attackAnimTimer = 0.3;

      const bObj = ASTRA_DATA.getBomb(this.selectedBombId);
      const mesh = AstraTextures.buildBombProjectileMesh(bObj);
      mesh.position.set(this.playerX, this.playerY + 1.5, -1.4);
      this.scene.add(mesh);

      this.bombs.push({ mesh, bomb: bObj, vy: 8.5, vz: -46, life: 1.8 });
      if (global.AstraSound) AstraSound.playBombThrow();
    }

    _detonateBomb(x, z, bObj) {
      const grp = new THREE.Group();
      grp.position.set(x, 0.9, z);
      const sph = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(bObj.color), transparent: true, opacity: 0.78 }));
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.6, 1.2, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(bObj.color2), transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      grp.add(sph, ring);
      this.scene.add(grp);
      this.explosions.push({ grp, sph, ring, maxR: bObj.radius || 9.5, age: 0, dur: 0.55 });

      this._addShake(0.38, 0.35);
      if (global.AstraSound) AstraSound.playBombBlast();

      // Clear all obstacles & villains in blast radius!
      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const o = this.obstacles[i];
        if (o.kind === 'boss_counter') continue;
        if (Math.hypot(o.mesh.position.x - x, o.mesh.position.z - z) <= (bObj.radius || 9.5) + 4) {
          this.score += o.kind === 'villain' ? 140 : 60;
          if (o.kind === 'villain') this.kills += 1;
          this._spawnDebris(o.mesh.position.x, 1.4, o.mesh.position.z, bObj.color, 10);
          this.scene.remove(o.mesh);
          this.obstacles.splice(i, 1);
        }
      }
      if (this.bossActive && Math.abs(z - this.bossGroup.position.z) < 16) {
        this._damageBoss(2, this.bossGroup.position.x);
      }
    }

    /* ---------------- 5-SECOND TIME REWIND ---------------- */
    triggerRewind() {
      if (!global.AstraV2 || !AstraV2.canRewind()) return false;
      const snap = AstraV2.consumeRewindSnapshot();
      if (!snap) return false;

      this.state = 'playing';
      this.lane = snap.lane;
      this.targetX = LANES[this.lane];
      this.playerX = snap.playerX;
      this.playerY = snap.playerY;
      this.velY = 0;
      this.distance = snap.distance;
      this.score = snap.score;
      this.invulnTimer = 2.4;

      this.obstacles = this.obstacles.filter((o) => {
        if (o.mesh.position.z > -38) { this.scene.remove(o.mesh); return false; }
        return true;
      });

      if (global.AstraSound) { AstraSound.playRewind(); AstraSound.startBgm(this.currentWorld.audioTheme); }
      if (this.ui.onRewind) this.ui.onRewind();
      if (this.ui.onAlert) this.ui.onAlert('⏪ 5s TIME REWOUND! GO!', 'gold');
      return true;
    }

    /* ---------------- START / RESTART ---------------- */
    startGame(mode) {
      this._clearEntities();
      const initCfg = global.AstraV2 ? AstraV2.startRun(mode) : { startDistance: 0, startScore: 0, startWorldIndex: this.worldIndex, hazardBoost: 1.0 };

      this.state = 'playing';
      this.lane = 1; this.targetX = 0; this.playerX = 0; this.playerY = 0; this.velY = 0;
      this.isGrounded = true; this.slideTimer = 0; this.invulnTimer = 1.2;

      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      this.baseSpeed = 27 * hero.stats.speed;
      this.speed = this.baseSpeed;
      this.distance = initCfg.startDistance;
      this.score = initCfg.startScore;
      this.coinCount = 0; this.goldBars = 0; this.kills = 0; this.combo = 0; this.feverTimer = 0;
      this.worldsCleared = 0;
      this.hazardBoost = initCfg.hazardBoost;
      this.nextPortalDist = this.distance + ASTRA_DATA.V4_CONFIG.worldSegmentMeters;
      this.runStartTime = performance.now();

      this.buffs = { trishul: 0, magnet: 0, kavach: 0, jetpack: 0, double_gold: 0 };
      this.spawnTimer = 0.75; this.rampTimer = 8.0; this.villainTimer = 2.8; this.pickupTimer = 6.5; this.propTimer = 0.1;
      this.bossActive = false; this.bossGroup.visible = false; this.bossHitsTotal = 0;

      this._rebuildPlayerVisual();
      this._applyWorld(initCfg.startWorldIndex, true);
      this._prepopulateScenery();

      if (global.AstraSound) { AstraSound.init(); AstraSound.startBgm(this.currentWorld.audioTheme); }
      if (this.ui.onStateChange) this.ui.onStateChange('playing');
    }

    _clearPropsOnly() { this.props.forEach((p) => this.scene.remove(p.mesh)); this.props = []; }

    _clearEntities() {
      [this.obstacles, this.ramps, this.attacks, this.bombs, this.coins, this.pickups, this.props, this.particles].forEach((arr) => {
        arr.forEach((x) => this.scene.remove(x.mesh));
        arr.length = 0;
      });
      this.explosions.forEach((ex) => this.scene.remove(ex.grp));
      this.explosions = [];
    }

    _prepopulateScenery() { for (let z = -14; z >= -130; z -= 11) this._spawnSidePropAt(z); }
    _rand() { return global.AstraV2 ? AstraV2.nextRandom() : Math.random(); }

    /* ---------------- SPAWNERS ---------------- */
    _spawnPattern() {
      const laneIdx = Math.floor(this._rand() * 3);
      const roll = this._rand();
      const kind = roll < 0.38 ? 'low' : (roll < 0.68 ? 'high' : 'tall');
      const mesh = AstraTextures.buildObstacleMesh(kind, this.currentWorld);
      mesh.position.set(LANES[laneIdx], 0, -122);
      this.scene.add(mesh);

      this.obstacles.push({ kind: 'obstacle', mesh, lane: laneIdx, isLow: kind === 'low', isHigh: kind === 'high', closeCallDone: false });

      const coinLane = (laneIdx + 1 + Math.floor(this._rand() * 2)) % 3;
      const coinY = this._isFlyingMode() ? 3.5 : 1.05;
      if (this._rand() < 0.25) {
        const gMesh = AstraTextures.buildGoldBarMesh();
        gMesh.position.set(LANES[coinLane], coinY + 0.2, -112);
        this.scene.add(gMesh);
        this.coins.push({ mesh: gMesh, value: 5, isGoldBar: true });
      } else {
        for (let i = 0; i < 4; i++) {
          const cMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.36, 0.12, 12),
            new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xd4a84b, emissiveIntensity: 0.5, metalness: 0.85, roughness: 0.18 })
          );
          cMesh.rotation.x = Math.PI / 2;
          cMesh.position.set(LANES[coinLane], coinY, -108 - i * 4.0);
          this.scene.add(cMesh);
          this.coins.push({ mesh: cMesh, value: 1, isGoldBar: false });
        }
      }
    }

    _spawnSkyRamp() {
      const laneIdx = Math.floor(this._rand() * 3);
      const mesh = AstraTextures.buildSkyRampMesh();
      mesh.position.set(LANES[laneIdx], 0, -120);
      this.scene.add(mesh);
      this.ramps.push({ mesh, lane: laneIdx, used: false });
      // Spawn aerial gold arc above ramp!
      for (let i = 0; i < 5; i++) {
        const cMesh = AstraTextures.buildGoldBarMesh();
        cMesh.position.set(LANES[laneIdx], 3.8 + Math.sin((i / 4) * Math.PI) * 1.4, -106 - i * 4.5);
        this.scene.add(cMesh);
        this.coins.push({ mesh: cMesh, value: 5, isGoldBar: true });
      }
    }

    _spawnUniquePickup() {
      const keys = Object.keys(ASTRA_DATA.UNIQUE_PICKUPS);
      const id = this._rand() < 0.3 ? 'trishul' : keys[Math.floor(this._rand() * keys.length)];
      const laneIdx = Math.floor(this._rand() * 3);
      const mesh = AstraTextures.buildPickupMesh(id);
      mesh.position.set(LANES[laneIdx], 1.35, -120);
      this.scene.add(mesh);
      this.pickups.push({ id, mesh, lane: laneIdx });
    }

    _spawnWorldVillain() {
      const w = this.currentWorld, list = w.villains || [];
      if (!list.length) return;
      const vData = list[Math.floor(this._rand() * list.length)];
      const spawnLane = this.lane;
      const mesh = AstraTextures.buildVillainMesh(vData, w);
      mesh.position.set(LANES[spawnLane], 0, -114);
      this.scene.add(mesh);

      if (global.AstraSound) { AstraSound.playTelegraph(); AstraSound.setTension(0.75); }
      if (this.ui.onAlert) this.ui.onAlert('👽 ' + vData.telegraphText + ' (' + vData.dodgeHint + ')', 'danger');

      this.obstacles.push({
        kind: 'villain', villain: vData, mesh, lane: spawnLane, targetLane: spawnLane,
        isLow: ['mud_rush', 'ground_grab', 'ground_drill', 'charge_ram', 'ground_erupt', 'rolling_boulder', 'pumpkin_roll'].includes(vData.attackType),
        isHigh: ['sky_dive', 'fog_jumpscare', 'arrow_rain', 'boxing_punch', 'beam_sweep'].includes(vData.attackType),
        attackExecuted: false, closeCallDone: false
      });
    }

    _spawnSidePropAt(zPos) {
      const style = this.currentWorld.road.propStyle;
      [-1, 1].forEach((side) => {
        const mesh = AstraTextures.buildWorldProp(style, side);
        mesh.position.set(side * (7.5 + Math.random() * 4.2), 0, zPos);
        this.scene.add(mesh);
        this.props.push({ mesh });
      });
    }

    /* ---------------- BOSS MWOSA ---------------- */
    _startBossFight() {
      this.bossActive = true;
      this.bossHp = ASTRA_DATA.BOSS.baseHp + Math.floor(this.worldsCleared / 3);
      this.bossTimer = ASTRA_DATA.BOSS.durationSeconds;
      this.bossAttackTimer = 1.9;
      this.bossGroup.visible = true;
      this.bossGroup.position.set(0, 0.3, -27);
      this._addShake(0.55, 0.4);
      if (global.AstraSound) { AstraSound.playBossEntrance(); AstraSound.setTension(1.0); }
      if (this.ui.onAlert) this.ui.onAlert('🔥 BOSS MWOSA! GUN, BOMB YA POWER SE BLAST KARO!', 'danger');
    }

    _spawnBossOrb() {
      const laneIdx = Math.floor(this._rand() * 3), isCounterOrb = this._rand() < 0.45;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 12, 10),
        new THREE.MeshStandardMaterial({ color: isCounterOrb ? 0xffd166 : 0xc1121f, emissive: isCounterOrb ? 0xd4a84b : 0xff2a2a, emissiveIntensity: 0.95 })
      );
      orb.position.set(LANES[laneIdx], 1.25, -25);
      this.scene.add(orb);
      if (global.AstraSound) AstraSound.playTelegraph();
      this.obstacles.push({ kind: isCounterOrb ? 'boss_counter' : 'boss_hazard', mesh: orb, lane: laneIdx, isLow: false, isHigh: false, closeCallDone: false });
    }

    _damageBoss(amount, hitX) {
      this.bossHp -= amount; this.bossHitsTotal += 1; this.score += 160;
      this._spawnDebris(hitX || 0, 2.5, -25, '#FFD166', 16);
      this._addShake(0.24, 0.28);
      if (global.AstraSound) AstraSound.playBossHit();
      if (this.bossHp <= 0) {
        this.bossActive = false; this.bossGroup.visible = false; this.score += 650;
        if (global.AstraSound) AstraSound.setTension(0.25);
        this._spawnDebris(0, 3.0, -25, '#FFD700', 28);
        if (this.ui.onAlert) this.ui.onAlert('⚔️ MWOSA DEFEATED! +650 BONUS!', 'gold');
      }
    }

    _spawnDebris(x, y, z, colorHex, count) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex || '#FFD166') });
      for (let i = 0; i < (count || 10); i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), mat);
        p.position.set(x, y, z); this.scene.add(p);
        this.particles.push({ mesh: p, vx: (Math.random() - 0.5) * 12, vy: 3.5 + Math.random() * 8.5, vz: (Math.random() - 0.5) * 12, life: 0.65 });
      }
    }

    _addShake(duration, intensity) {
      this.shakeTimer = Math.max(this.shakeTimer, duration);
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    }

    /* ---------------- MAIN 60 FPS LOOP ---------------- */
    _loop(now) {
      this.rafId = requestAnimationFrame((t) => this._loop(t));
      const rawDt = Math.min(0.05, (now - (this.lastFrameTime || now)) / 1000);
      this.lastFrameTime = now;

      let dt = rawDt;
      if (this.slowMoTimer > 0) { this.slowMoTimer -= rawDt * 1000; dt = rawDt * ASTRA_DATA.V4_CONFIG.slowMoFactor; }

      if (this.state === 'playing') {
        this._updatePlaying(dt, now);
      } else {
        if (this.heroObj) { this.heroObj.group.rotation.y = Math.sin(now * 0.0014) * 0.45; this.heroObj.parts.body.position.y = Math.sin(now * 0.003) * 0.05; }
        if (this.vehicleObj) this.vehicleObj.rotation.y = Math.sin(now * 0.0014) * 0.35;
        if (this.roadMat.map) this.roadMat.map.offset.y += dt * 0.5;
      }
      this.renderer.render(this.scene, this.camera);
    }

    _updatePlaying(dt, now) {
      if (global.AstraV2 && AstraV2.checkMicJumpTrigger()) this.triggerJump();

      const beat = global.AstraSound ? AstraSound.getBeatData() : { active: false, bass: 0, isBeat: false };
      if (beat.isBeat) this.rimLight.intensity = this.currentWorld.lighting.rimIntensity * (1.3 + beat.bass * 0.5);
      else this.rimLight.intensity += (this.currentWorld.lighting.rimIntensity - this.rimLight.intensity) * 0.12;

      Object.keys(this.buffs).forEach((k) => { if (this.buffs[k] > 0) this.buffs[k] = Math.max(0, this.buffs[k] - dt); });
      if (this.feverTimer > 0) this.feverTimer = Math.max(0, this.feverTimer - dt);

      const veh = ASTRA_DATA.getVehicle(this.selectedVehicleId);
      const vehMult = veh ? veh.speedMult : 1.0;
      const feverMult = this.feverTimer > 0 ? 1.25 : 1.0;
      const jetBoost = this.buffs.jetpack > 0 ? 1.35 : 1.0;
      this.speed = Math.min(62, (this.baseSpeed + this.distance * 0.006) * vehMult * feverMult * jetBoost + (beat.active ? beat.bass * 4 : 0));
      const moveZ = this.speed * dt;
      this.distance += moveZ;

      const mult = (global.AstraV2 ? AstraV2.getScoreMultiplier() : 1) * (this.buffs.double_gold > 0 ? 2 : 1) * (this.feverTimer > 0 ? 2 : 1);
      this.score += moveZ * 1.5 * mult;
      if (this.roadMat.map) this.roadMat.map.offset.y += moveZ * 0.068;

      // Curvy & Winding Track Feel (Subtle rhythmic road sway!)
      this.curvePhase += dt * 0.42;
      const curveTarget = Math.sin(this.curvePhase) * (0.9 + Math.abs(this.currentWorld.curveFactor || 0.4));
      this.curveOffset += (curveTarget - this.curveOffset) * Math.min(1, dt * 2.5);

      this.playerX += (this.targetX - this.playerX) * Math.min(1, dt * 16);

      // Vertical physics (Flying Helicopter/Aeroplane/Giant Bat/Jetpack vs Grounded Jump)
      if (this._isFlyingMode()) {
        const targetY = this.buffs.jetpack > 0 ? 3.2 : 2.35;
        this.playerY += (targetY - this.playerY) * Math.min(1, dt * 6);
        this.velY = 0; this.isGrounded = false;
      } else if (!this.isGrounded || this.playerY > 0) {
        this.velY -= 39 * dt;
        this.playerY += this.velY * dt;
        if (this.playerY <= 0) {
          this.playerY = 0; this.velY = 0; this.isGrounded = true; this.lastGroundedTime = now;
          if (now <= this.bufferedJumpUntil) { this.bufferedJumpUntil = 0; this.triggerJump(); }
          else if (now <= this.bufferedSlideUntil) { this.bufferedSlideUntil = 0; this.triggerSlide(); }
        }
      } else {
        this.lastGroundedTime = now;
      }

      if (this.slideTimer > 0) this.slideTimer -= dt;
      if (this.invulnTimer > 0) this.invulnTimer -= dt;
      if (this.attackAnimTimer > 0) this.attackAnimTimer -= dt;

      this._animatePlayer(dt, now);
      this._updateWeather(dt);

      // Dynamic Follow Camera with Curvy Horizon Lean
      this.camTilt += (this.curveOffset * 0.025 - this.camTilt) * Math.min(1, dt * 6);
      let sx = 0, sy = 0;
      if (this.shakeTimer > 0) { this.shakeTimer -= dt; sx = (Math.random() - 0.5) * this.shakeIntensity; sy = (Math.random() - 0.5) * this.shakeIntensity; }
      this.camera.position.x += (this.playerX * 0.58 + this.curveOffset * 0.45 + sx - this.camera.position.x) * Math.min(1, dt * 9);
      this.camera.position.y = 4.9 + this.playerY * 0.42 + sy;
      this.camera.rotation.z = this.camTilt;

      // Rewind & Ghost
      this.rewindSampleAccum += dt;
      if (global.AstraV2 && this.rewindSampleAccum >= 0.033) {
        this.rewindSampleAccum = 0;
        AstraV2.pushRewindFrame({ lane: this.lane, playerX: this.playerX, playerY: this.playerY, distance: this.distance, score: this.score });
        AstraV2.recordGhostPoint(this.distance, this.lane, this.playerY);
      }
      if (global.AstraV2 && AstraV2.mode === 'ghost') {
        const gp = AstraV2.getGhostPoseAt(this.distance);
        if (gp) { this.ghostMesh.visible = true; this.ghostMesh.position.set(LANES[Math.round(gp.lane)] || 0, 0.9 + gp.y, -2.2); }
        else this.ghostMesh.visible = false;
      } else this.ghostMesh.visible = false;

      // Endless 105-World Switch
      if (this.distance >= this.nextPortalDist && !this.bossActive) {
        this.worldsCleared += 1;
        this.nextPortalDist = this.distance + ASTRA_DATA.V4_CONFIG.worldSegmentMeters;
        if (!global.AstraV2 || AstraV2.autoSwitchWorlds) {
          if (global.AstraSound) AstraSound.playPortal();
          this._spawnDebris(this.playerX, 1.5, -4, '#FFD166', 18);
          this._clearPropsOnly();
          this._applyWorld(this.worldIndex + 1, true);
          this._prepopulateScenery();
        }
        if (this.worldsCleared % ASTRA_DATA.V4_CONFIG.bossEveryNWorlds === 0) this._startBossFight();
      }

      if (this.bossActive) {
        this.bossTimer -= dt; this.bossAttackTimer -= dt;
        this.bossGroup.position.x = Math.sin(now * 0.0023) * 3.1;
        this.bossGroup.position.y = 0.35 + Math.sin(now * 0.0045) * 0.32;
        if (this.bossAttackTimer <= 0) { this.bossAttackTimer = 1.65; this._spawnBossOrb(); }
        if (this.bossTimer <= 0) { this.bossActive = false; this.bossGroup.visible = false; if (global.AstraSound) AstraSound.setTension(0.25); }
      } else {
        this.spawnTimer -= dt * this.hazardBoost;
        if (this.spawnTimer <= 0) { this._spawnPattern(); this.spawnTimer = Math.max(0.64, 1.45 - this.speed * 0.015); }
        this.rampTimer -= dt;
        if (this.rampTimer <= 0) { this._spawnSkyRamp(); this.rampTimer = 12.5 + this._rand() * 5.0; }
        this.villainTimer -= dt * this.hazardBoost;
        if (this.villainTimer <= 0) { this._spawnWorldVillain(); this.villainTimer = Math.max(2.3, 4.7 - this.worldsCleared * 0.1); }
      }

      this.pickupTimer -= dt;
      if (this.pickupTimer <= 0) { this._spawnUniquePickup(); this.pickupTimer = 10.0 + this._rand() * 4.5; }
      this.propTimer -= dt;
      if (this.propTimer <= 0) { this._spawnSidePropAt(-132); this.propTimer = Math.max(0.22, 11.0 / this.speed); }

      this._updateHeroAttacks(dt);
      this._updateBombsAndExplosions(dt);
      this._updateRamps(dt, moveZ);
      this._updateObstacles(dt, moveZ);
      this._updateCoins(dt, moveZ);
      this._updatePickups(dt, moveZ);
      this._updatePropsAndParticles(dt, moveZ);

      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({
          score: Math.floor(this.score), distance: Math.floor(this.distance),
          coins: this.coinCount, goldBars: this.goldBars, kills: this.kills,
          combo: this.combo, feverTimer: this.feverTimer,
          world: this.currentWorld, buffs: this.buffs,
          canRewind: global.AstraV2 ? AstraV2.canRewind() : false
        });
      }
    }

    _updateWeather(dt) {
      if (!this.weatherPoints || !this.weatherPoints.visible) return;
      const attr = this.weatherPoints.geometry.attributes.position, arr = attr.array;
      const wt = this.currentWorld.weather || 'clear';
      const fallSpd = wt === 'rain' || wt === 'storm' ? 18 : wt === 'snow' ? 3.2 : 1.8;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] -= fallSpd * dt;
        arr[i + 2] += this.speed * 0.55 * dt;
        if (arr[i + 1] < 0.2) arr[i + 1] = 14;
        if (arr[i + 2] > 6) arr[i + 2] = -68;
      }
      attr.needsUpdate = true;

      if (wt === 'storm') {
        this.thunderTimer -= dt;
        if (this.thunderTimer <= 0) {
          this.thunderTimer = 8 + Math.random() * 10;
          this.sunLight.intensity = 3.2;
          if (global.AstraSound) AstraSound.playThunder();
        }
      }
    }

    _animatePlayer(dt, now) {
      if (!this.heroObj) return;
      const p = this.heroObj.parts;
      this.runAnimTime += dt * (this.speed * 0.44);
      const swing = Math.sin(this.runAnimTime);

      const inVehicle = !!this.vehicleObj;
      this.heroObj.group.position.set(this.playerX, this.playerY + (inVehicle ? 0.55 : 0), 0);
      this.heroObj.group.rotation.y = 0;

      if (this.vehicleObj) {
        this.vehicleObj.position.set(this.playerX, this.playerY, 0);
        this.vehicleObj.rotation.z = (this.playerX - this.targetX) * 0.08;
        if (this.vehicleObj.userData.rotor) this.vehicleObj.userData.rotor.rotation.y = now * 0.028;
      }

      p.body.rotation.z = (this.playerX - this.targetX) * 0.08;
      if (this.slideTimer > 0 && !inVehicle) {
        p.body.scale.set(1.06, 0.52, 1.15); p.body.position.y = -0.08; p.chest.rotation.x = 0.35;
      } else {
        const morph = ASTRA_DATA.getMorph(this.selectedMorphId);
        const s = morph.id !== 'none' ? (morph.scale * 0.72) : (ASTRA_DATA.getHero(this.selectedHeroId).visual.scale || 1.0);
        p.body.scale.setScalar(inVehicle ? s * 0.78 : s);
        p.body.position.y = (this.isGrounded && !inVehicle) ? Math.abs(swing) * 0.09 : 0.12;
        p.chest.rotation.x = this._isFlyingMode() ? -0.3 : -0.12;
      }

      if (this.isGrounded && !inVehicle) {
        p.leftLeg.rotation.x = swing * 0.88; p.rightLeg.rotation.x = -swing * 0.88;
        p.leftKnee.rotation.x = Math.max(0, -swing * 0.95); p.rightKnee.rotation.x = Math.max(0, swing * 0.95);
      } else {
        p.leftLeg.rotation.x = 0.4; p.rightLeg.rotation.x = -0.3;
      }

      if (this.attackAnimTimer > 0) { p.leftArm.rotation.x = -1.45; p.rightArm.rotation.x = -1.45; }
      else { p.leftArm.rotation.x = inVehicle ? -0.8 : -swing * 0.78; p.rightArm.rotation.x = inVehicle ? -0.8 : swing * 0.78; }

      if (p.cape) p.cape.rotation.x = 0.35 + Math.sin(this.runAnimTime * 1.4) * 0.16;
      if (p.leftWing && p.rightWing) { const fl = Math.sin(this.runAnimTime * 1.8) * 0.42; p.leftWing.rotation.y = fl; p.rightWing.rotation.y = -fl; }

      p.auraRing.material.opacity = (this.attackAnimTimer > 0 || this.buffs.trishul > 0 || this.feverTimer > 0) ? 0.88 : 0.0;
      p.auraRing.rotation.z += dt * 6;
      p.kavachSphere.material.opacity = this.buffs.kavach > 0 ? 0.38 : 0.0;
      p.kavachSphere.rotation.y += dt * 1.8;
      p.trishulOrbit.visible = this.buffs.trishul > 0;
      if (p.trishulOrbit.visible) p.trishulOrbit.rotation.y += dt * 7.5;
      p.jetpack.visible = this.buffs.jetpack > 0;
      if (p.shadow) {
        const sc = Math.max(0.3, 1 - this.playerY * 0.14);
        p.shadow.scale.set(sc, sc, 1); p.shadow.position.y = -this.playerY + 0.03;
      }
    }

    _updateHeroAttacks(dt) {
      for (let i = this.attacks.length - 1; i >= 0; i--) {
        const atk = this.attacks[i];
        atk.life -= dt; atk.mesh.position.z -= atk.speed * dt;
        if (atk.type === 'shield_throw' || atk.type === 'shell_spin' || atk.type === 'astra_chakra') atk.mesh.rotation.y += dt * 18;

        let consumed = false;
        if (this.bossActive && atk.mesh.position.z <= -23 && Math.abs(atk.mesh.position.x - this.bossGroup.position.x) < 3.2) {
          this._damageBoss(atk.dmg || 1, this.bossGroup.position.x); consumed = true;
        }
        if (!consumed) {
          for (let j = this.obstacles.length - 1; j >= 0; j--) {
            const o = this.obstacles[j];
            if (o.kind === 'boss_counter') continue;
            if (Math.abs(atk.mesh.position.z - o.mesh.position.z) < 2.8 && Math.abs(atk.mesh.position.x - o.mesh.position.x) < atk.wideRadius) {
              const isEnemy = o.kind === 'villain' || o.kind === 'boss_hazard';
              this.score += isEnemy ? 120 : 45;
              if (isEnemy) { this.kills += 1; this._addCombo(2); }
              this._spawnDebris(o.mesh.position.x, 1.3, o.mesh.position.z, atk.color, 14);
              this._addShake(0.16, 0.18);
              if (global.AstraSound) AstraSound.playSmash();
              this.scene.remove(o.mesh); this.obstacles.splice(j, 1);
              atk.pierce -= 1; if (atk.pierce <= 0) { consumed = true; break; }
            }
          }
        }
        if (consumed || atk.life <= 0 || atk.mesh.position.z < -112) { this.scene.remove(atk.mesh); this.attacks.splice(i, 1); }
      }
    }

    _updateBombsAndExplosions(dt) {
      for (let i = this.bombs.length - 1; i >= 0; i--) {
        const b = this.bombs[i];
        b.life -= dt; b.vy -= 22 * dt;
        b.mesh.position.y += b.vy * dt; b.mesh.position.z += b.vz * dt; b.mesh.rotation.x += dt * 10;
        if (b.mesh.position.y <= 0.4 || b.life <= 0) {
          this._detonateBomb(b.mesh.position.x, b.mesh.position.z, b.bomb);
          this.scene.remove(b.mesh); this.bombs.splice(i, 1);
        }
      }
      for (let i = this.explosions.length - 1; i >= 0; i--) {
        const ex = this.explosions[i]; ex.age += dt;
        const k = Math.min(1, ex.age / ex.dur), sc = 0.6 + k * ex.maxR;
        ex.sph.scale.setScalar(sc * 0.55); ex.sph.material.opacity = (1 - k) * 0.72;
        ex.ring.scale.setScalar(sc); ex.ring.material.opacity = (1 - k) * 0.9;
        if (ex.age >= ex.dur) { this.scene.remove(ex.grp); this.explosions.splice(i, 1); }
      }
    }

    _updateRamps(dt, moveZ) {
      for (let i = this.ramps.length - 1; i >= 0; i--) {
        const r = this.ramps[i];
        r.mesh.position.z += moveZ;
        if (!r.used && Math.abs(r.mesh.position.z) < 1.8 && Math.abs(r.mesh.position.x - this.playerX) < 1.4 && this.playerY < 1.4) {
          r.used = true; this.velY = 21.5; this.isGrounded = false; this.score += 100;
          if (global.AstraSound) AstraSound.playRampBoost();
          if (this.ui.onAlert) this.ui.onAlert('🚀 SKY-RAMP NITRO BOOST! +100', 'gold');
        }
        if (r.mesh.position.z > 14) { this.scene.remove(r.mesh); this.ramps.splice(i, 1); }
      }
    }

    _addCombo(n) {
      this.combo += (n || 1);
      if (this.combo >= ASTRA_DATA.V4_CONFIG.feverTargetCombo && this.feverTimer <= 0) {
        this.combo = 0;
        this.feverTimer = ASTRA_DATA.V4_CONFIG.feverDurationSec;
        if (global.AstraSound) AstraSound.playFeverStart();
        if (this.ui.onAlert) this.ui.onAlert('🔥 GOLDEN FEVER OVERDRIVE! 2X SCORE & SMASH!', 'gold');
      }
    }

    _updateObstacles(dt, moveZ) {
      const canSmash = this._isSmashMode();
      const isFlying = this._isFlyingMode();

      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const o = this.obstacles[i];
        const speedBoost = o.kind === 'villain' ? 1.2 : (o.kind.startsWith('boss_') ? 1.36 : 1.0);
        o.mesh.position.z += moveZ * speedBoost;

        if (o.kind === 'villain' && !o.attackExecuted && o.mesh.position.z > -48) {
          o.attackExecuted = true;
          if (global.AstraSound) AstraSound.playVillainAttack();
          const atk = o.villain.attackType;
          if (atk === 'side_charge' || atk === 'lane_swerve' || atk === 'leap_ambush' || atk === 'cavalry_charge') o.targetLane = this.lane;
          else if (atk === 'gravity_pull') { if (o.lane < this.lane) this.moveLane(-1); else if (o.lane > this.lane) this.moveLane(1); }
        }
        if (o.kind === 'villain') {
          o.mesh.position.x += (LANES[o.targetLane] - o.mesh.position.x) * Math.min(1, dt * 5.0);
          if (o.villain.attackType === 'rolling_boulder' || o.villain.attackType === 'pumpkin_roll') o.mesh.rotation.x += dt * 6;
        }

        const dz = Math.abs(o.mesh.position.z), dx = Math.abs(o.mesh.position.x - this.playerX);

        if (canSmash && o.kind !== 'boss_counter' && dz < 4.2 && dx < 2.2) {
          this.score += 95; if (o.kind === 'villain') this.kills += 1;
          this._spawnDebris(o.mesh.position.x, 1.4, o.mesh.position.z, '#FFD700', 14);
          if (global.AstraSound) AstraSound.playSmash();
          this.scene.remove(o.mesh); this.obstacles.splice(i, 1); continue;
        }

        if (dz < 1.38 && dx < 1.15) {
          if (o.kind === 'boss_counter') { this._damageBoss(1, o.mesh.position.x); this.scene.remove(o.mesh); this.obstacles.splice(i, 1); continue; }
          const clearedLow = o.isLow && this.playerY > 1.0;
          const clearedHigh = o.isHigh && this.slideTimer > 0;
          if (!clearedLow && !clearedHigh && !isFlying) {
            if (this.invulnTimer > 0) { this._spawnDebris(o.mesh.position.x, 1.2, 0, '#FFD166', 12); this.scene.remove(o.mesh); this.obstacles.splice(i, 1); continue; }
            else if (this.buffs.kavach > 0) {
              this.buffs.kavach = 0; this.invulnTimer = 1.6;
              this._spawnDebris(this.playerX, 1.2, 0, '#38BDF8', 20); this._addShake(0.32, 0.35);
              if (global.AstraSound) AstraSound.playSmash();
              if (this.ui.onAlert) this.ui.onAlert('🛡️ VAJRA KAVACH SAVED YOU!', 'gold');
              this.scene.remove(o.mesh); this.obstacles.splice(i, 1); continue;
            } else { this._triggerGameOver(); return; }
          }
        } else if (!o.closeCallDone && dz < 1.55 && dx < ASTRA_DATA.V4_CONFIG.closeCallRadius && dx >= 1.15) {
          o.closeCallDone = true; this.slowMoTimer = ASTRA_DATA.V4_CONFIG.slowMoDurationMs; this.score += 55;
          if (global.AstraSound) AstraSound.playCloseCall();
          if (this.ui.onAlert) this.ui.onAlert('⚡ CLOSE CALL! +55', 'gold');
        }
        if (o.mesh.position.z > 14) { this.scene.remove(o.mesh); this.obstacles.splice(i, 1); }
      }
    }

    _updateCoins(dt, moveZ) {
      const magnet = this.buffs.magnet > 0 || this._isFlyingMode() || this.feverTimer > 0;
      const mult = (this.buffs.double_gold > 0 ? 2 : 1) * (this.feverTimer > 0 ? 2 : 1);

      for (let i = this.coins.length - 1; i >= 0; i--) {
        const c = this.coins[i]; c.mesh.position.z += moveZ;
        if (c.isGoldBar) c.mesh.rotation.y += dt * 3.5; else c.mesh.rotation.z += dt * 4.5;
        if (magnet && c.mesh.position.z > -22 && c.mesh.position.z < 2) {
          c.mesh.position.x += (this.playerX - c.mesh.position.x) * Math.min(1, dt * 14);
          c.mesh.position.y += (this.playerY + 1.1 - c.mesh.position.y) * Math.min(1, dt * 14);
        }
        if (Math.abs(c.mesh.position.z) < 1.5 && Math.abs(c.mesh.position.x - this.playerX) < 1.4 && Math.abs(c.mesh.position.y - (this.playerY + 1.1)) < 1.6) {
          this.coinCount += c.value * mult; this._addCombo(1);
          this.score += (c.isGoldBar ? 100 : 18) * mult;
          if (c.isGoldBar) { this.goldBars += 1; if (global.AstraSound) AstraSound.playGoldBar(); }
          else if (global.AstraSound) AstraSound.playCoin(this.combo);
          this.scene.remove(c.mesh); this.coins.splice(i, 1); continue;
        }
        if (c.mesh.position.z > 12) { this.scene.remove(c.mesh); this.coins.splice(i, 1); }
      }
    }

    _updatePickups(dt, moveZ) {
      for (let i = this.pickups.length - 1; i >= 0; i--) {
        const pk = this.pickups[i]; pk.mesh.position.z += moveZ; pk.mesh.rotation.y += dt * 3.2;
        if (Math.abs(pk.mesh.position.z) < 1.6 && Math.abs(pk.mesh.position.x - this.playerX) < 1.45) {
          const info = ASTRA_DATA.UNIQUE_PICKUPS[pk.id];
          this.buffs[pk.id] = info.duration; this.score += 125;
          this._spawnDebris(pk.mesh.position.x, 1.3, 0, info.color, 18);
          if (global.AstraSound) AstraSound.playPickup(pk.id);
          if (this.ui.onAlert) this.ui.onAlert(info.icon + ' ' + info.name.toUpperCase() + '! ' + info.desc, 'gold');
          this.scene.remove(pk.mesh); this.pickups.splice(i, 1); continue;
        }
        if (pk.mesh.position.z > 12) { this.scene.remove(pk.mesh); this.pickups.splice(i, 1); }
      }
    }

    _updatePropsAndParticles(dt, moveZ) {
      for (let i = this.props.length - 1; i >= 0; i--) {
        const p = this.props[i]; p.mesh.position.z += moveZ;
        if (p.mesh.position.z > 18) { this.scene.remove(p.mesh); this.props.splice(i, 1); }
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i]; pt.life -= dt; pt.vy -= 22 * dt;
        pt.mesh.position.x += pt.vx * dt; pt.mesh.position.y += pt.vy * dt; pt.mesh.position.z += pt.vz * dt; pt.mesh.rotation.x += dt * 7;
        if (pt.life <= 0) { this.scene.remove(pt.mesh); this.particles.splice(i, 1); }
      }
    }

    _triggerGameOver() {
      this.state = 'gameover';
      this._addShake(0.45, 0.45);
      this._spawnDebris(this.playerX, 1.2, 0, '#EF233C', 20);
      if (global.AstraV2) AstraV2.recordScar(this.currentWorld.id, this.distance, this.lane);
      if (this.score > this.bestScore) { this.bestScore = Math.floor(this.score); localStorage.setItem('astra_v4_best', String(this.bestScore)); }
      if (global.AstraSound) { AstraSound.stopBgm(); AstraSound.playGameOver(); }

      // Policy-safe AdMob event hook for astraguard-android
      const now = performance.now();
      if ((now - this.runStartTime) > 120000 && (now - this.lastAdTime) > 150000) {
        this.lastAdTime = now;
        try { global.dispatchEvent(new CustomEvent('astraguard:game_over', { detail: { score: Math.floor(this.score) } })); } catch (e) {}
      }

      if (this.ui.onGameOver) {
        this.ui.onGameOver({
          score: Math.floor(this.score), bestScore: this.bestScore, distance: Math.floor(this.distance),
          coins: this.coinCount, goldBars: this.goldBars, kills: this.kills, worldsCleared: this.worldsCleared,
          bossHits: this.bossHitsTotal, worldName: this.currentWorld.name, heroId: this.selectedHeroId,
          heroName: ASTRA_DATA.getHero(this.selectedHeroId).name,
          canRewind: global.AstraV2 ? AstraV2.canRewind() : false
        });
      }
    }
  }

  global.AstraGameEngine = AstraGameEngine;
})(window);
