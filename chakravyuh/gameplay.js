window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ==================== GLOBAL MODAL HELPER ==================== */
  window.closeAllModals = function () {
    ['mercModal', 'sanctuaryModal', 'viralModal', 'endModal'].forEach((id) => {
      const el = $(id);
      if (el) el.classList.remove('active');
    });
    const fm = $('fullMapOverlay');
    if (fm) fm.classList.remove('active');
  };

  const Game = {
    running: false,
    paused: false,
    lastTime: 0,
    elapsed: 0,
    fpsFrames: 0,
    fpsAccum: 0,

    // Lobby selection
    selectedSeasonId: C.Storage.data.lastSeason || 'cdb',
    selectedHeroId: C.Storage.data.lastHero || 'acp',
    selectedLocId: C.Storage.data.lastLoc || 'bureau_hq',
    deferredInstallPrompt: null,

    // Active Run State
    state: null,
    player: { x: 0, y: 1.65, z: 0, yaw: 0, pitch: 0, stepAccum: 0 },
    input: {
      fwd: 0, strafe: 0, sprint: false,
      keys: Object.create(null),
      joyId: null, joyOx: 0, joyOy: 0,
      lookId: null, lookLx: 0, lookLy: 0
    },

    // Entities
    stalkers: [],
    statues: [],
    companion: null,
    turtleSprite: null,
    explored: null,

    // Full Map Zoom/Pan
    mapZoom: 1.4,
    mapPanX: 0,
    mapPanY: 0,
    mapPinchDist: 0,
    mapDrag: null,

    /* ==================== INIT APP ==================== */
    init() {
      C.Audio.init();
      C.World3D.init($('gameCanvas'));

      this.bindLobbyEvents();
      this.bindControlEvents();
      this.bindFullMapEvents();
      this.renderLobby();
      this.applyLanguage();
      this.updateLobbyStats();

      if (C.Extras && typeof C.Extras.init === 'function') {
        C.Extras.init();
      }

      // Check URL Trap / QR Seed (?seed=...&s=...&l=...)
      const params = new URLSearchParams(window.location.search);
      if (params.has('seed')) {
        const seed = params.get('seed');
        const sId = params.get('s');
        const lId = params.get('l');
        if (sId && C.SEASONS.some((s) => s.id === sId)) this.selectedSeasonId = sId;
        if (lId && C.LOCATIONS.some((l) => l.id === lId)) this.selectedLocId = lId;
        this.renderLobby();
        this.showAlert('🔗 Trap Chakravyuh Loaded: ' + seed);
      }

      requestAnimationFrame((t) => this.loop(t));
    },

    t(key) {
      const lang = C.Storage.data.lang || 'en';
      return (C.I18N[lang] && C.I18N[lang][key]) || (C.I18N.en[key] || key);
    },

    applyLanguage() {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        el.textContent = this.t(k);
      });
      $('btnLang').textContent = C.Storage.data.lang === 'hi' ? 'हिं / EN' : 'EN / हिं';
      $('btnSoundToggle').textContent = C.Audio.enabled ? '🔊 Audio: ON' : '🔇 Audio: OFF';
      this.renderSeasons();
      this.renderLocations();
    },

    updateLobbyStats() {
      const d = C.Storage.data;
      $('statBestGate').textContent = d.bestGate || 0;
      $('statShards').textContent = d.shards || 0;
      $('statScars').textContent = (d.scars || []).length;
    },

    /* ==================== LOBBY RENDERING ==================== */
    renderLobby() {
      this.renderSeasons();
      this.renderHeroes();
      this.renderLocations();
    },

    renderSeasons() {
      const grid = $('seasonGrid');
      const hi = C.Storage.data.lang === 'hi';
      grid.innerHTML = '';
      C.SEASONS.forEach((s) => {
        const card = document.createElement('div');
        card.className = 'season-card' + (s.id === this.selectedSeasonId ? ' selected' : '');
        card.innerHTML = `
          <div class="season-tag" style="color:${s.accent}">${s.tag}</div>
          <div class="season-name">${hi ? s.nameHi : s.nameEn}</div>
          <div class="season-desc">${hi ? s.descHi : s.descEn}</div>
        `;
        card.onclick = () => {
          C.Audio.uiClick();
          this.selectedSeasonId = s.id;
          this.selectedHeroId = s.heroes[0];
          this.selectedLocId = s.defaultLoc;
          C.Storage.data.lastSeason = s.id;
          C.Storage.data.lastHero = this.selectedHeroId;
          C.Storage.data.lastLoc = this.selectedLocId;
          C.Storage.save();
          this.renderLobby();
        };
        grid.appendChild(card);
      });
    },

    renderHeroes() {
      const strip = $('charStrip');
      const season = C.SEASONS.find((s) => s.id === this.selectedSeasonId) || C.SEASONS[0];
      if (!season.heroes.includes(this.selectedHeroId)) {
        this.selectedHeroId = season.heroes[0];
      }
      strip.innerHTML = '';

      season.heroes.forEach((hid) => {
        const ch = C.CHARACTERS[hid];
        if (!ch) return;
        const card = document.createElement('div');
        card.className = 'char-card' + (hid === this.selectedHeroId ? ' selected' : '');
        const imgId = 'thumb-' + hid;
        card.innerHTML = `
          <img id="${imgId}" class="char-thumb" src="${C.CutoutLoader.getThumb(hid)}" alt="${ch.name}" />
          <div class="char-name">${ch.name}</div>
          <div class="char-role">${ch.role}</div>
        `;
        card.onclick = () => {
          C.Audio.uiClick();
          this.selectedHeroId = hid;
          C.Storage.data.lastHero = hid;
          C.Storage.save();
          this.renderHeroes();
        };
        strip.appendChild(card);

        // Async transparent cutout upgrade for lobby card
        C.CutoutLoader.load(hid).then(() => {
          const el = $(imgId);
          if (el) el.src = C.CutoutLoader.getThumb(hid);
        });
      });

      const activeHero = C.CHARACTERS[this.selectedHeroId];
      $('selectedHeroLabel').textContent = activeHero ? `${activeHero.name} • Power: ${activeHero.powerLabel}` : '';
    },

    renderLocations() {
      const sel = $('locationSelect');
      const hi = C.Storage.data.lang === 'hi';
      sel.innerHTML = '';
      C.LOCATIONS.forEach((loc, idx) => {
        const opt = document.createElement('option');
        opt.value = loc.id;
        opt.textContent = `${idx + 1}. ${hi ? loc.nameHi : loc.name}`;
        if (loc.id === this.selectedLocId) opt.selected = true;
        sel.appendChild(opt);
      });
    },

    renderSanctuary() {
      const list = $('sanctuaryList');
      const hi = C.Storage.data.lang === 'hi';
      $('sanctuaryShards').textContent = C.Storage.data.shards;
      list.innerHTML = '';

      C.SANCTUARY_UPGRADES.forEach((u) => {
        const lvl = C.Storage.data.upgrades[u.id] || 0;
        const cost = u.baseCost * (lvl + 1);
        const maxed = lvl >= u.maxLvl;
        const card = document.createElement('div');
        card.className = 'merc-card';
        card.innerHTML = `
          <div class="merc-card-title">${hi ? u.nameHi : u.nameEn} (Lv ${lvl}/${u.maxLvl})</div>
          <div class="merc-card-desc">${hi ? u.descHi : u.descEn}</div>
          <div style="margin-top:8px;font-weight:800;color:${maxed ? 'var(--emerald)' : 'var(--gold)'};">
            ${maxed ? '✓ MAXED' : 'Upgrade: ' + cost + ' Shards'}
          </div>
        `;
        card.onclick = () => {
          if (maxed || C.Storage.data.shards < cost) return;
          C.Audio.relic();
          C.Storage.data.shards -= cost;
          C.Storage.data.upgrades[u.id] = lvl + 1;
          C.Storage.save();
          this.renderSanctuary();
          this.updateLobbyStats();
        };
        list.appendChild(card);
      });
    },

    /* ==================== EVENT BINDINGS ==================== */
    bindLobbyEvents() {
      $('btnLang').onclick = () => {
        C.Audio.uiClick();
        C.Storage.data.lang = C.Storage.data.lang === 'en' ? 'hi' : 'en';
        C.Storage.save();
        this.applyLanguage();
      };

      $('btnSoundToggle').onclick = () => {
        C.Audio.setEnabled(!C.Audio.enabled);
        $('btnSoundToggle').textContent = C.Audio.enabled ? '🔊 Audio: ON' : '🔇 Audio: OFF';
      };

      $('locationSelect').onchange = (e) => {
        this.selectedLocId = e.target.value;
        C.Storage.data.lastLoc = this.selectedLocId;
        C.Storage.save();
      };

      $('btnEcoOpen').onclick = () => $('ecoDrawer').classList.add('open');
      $('btnEcoClose').onclick = () => $('ecoDrawer').classList.remove('open');

      $('btnSanctuary').onclick = () => {
        C.Audio.uiClick();
        this.renderSanctuary();
        $('sanctuaryModal').classList.add('active');
      };

      $('btnViralLab').onclick = () => {
        C.Audio.uiClick();
        $('viralModal').classList.add('active');
      };

      $('btnRotateHint').onclick = async () => {
        C.Audio.uiClick();
        try {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
          }
          if (screen.orientation && screen.orientation.lock) {
            const isLand = window.innerWidth > window.innerHeight;
            await screen.orientation.lock(isLand ? 'portrait' : 'landscape');
          }
        } catch (e) {
          this.showAlert('Rotate your phone freely — Portrait & Landscape both supported!');
        }
      };

      $('btnPlayEndless').onclick = () => {
        C.Audio.uiClick();
        this.startNewRun({ seed: 'ENDLESS-' + Date.now(), mode: 'endless' });
      };

      $('btnDaily').onclick = () => {
        C.Audio.uiClick();
        this.startNewRun({ seed: C.getDailySeed(), mode: 'daily' });
      };

      // PWA Install Prompt
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        this.deferredInstallPrompt = e;
        $('btnInstall').classList.remove('hidden');
      });
      $('btnInstall').onclick = async () => {
        if (!this.deferredInstallPrompt) return;
        this.deferredInstallPrompt.prompt();
        await this.deferredInstallPrompt.userChoice;
        this.deferredInstallPrompt = null;
        $('btnInstall').classList.add('hidden');
      };

      // Pause / End Modal Buttons
      $('btnPause').onclick = () => this.togglePause(true);
      $('btnResume').onclick = () => this.togglePause(false);
      $('btnRetry').onclick = () => {
        closeAllModals();
        this.startNewRun({ seed: this.state ? this.state.baseSeed : ('ENDLESS-' + Date.now()), mode: this.state ? this.state.mode : 'endless' });
      };
      $('btnBackHome').onclick = () => this.returnHome();

      // Panic Cam & Recorder hooks
      $('btnPanicCam').onclick = () => {
        if (C.Extras && C.Extras.togglePanicCam) C.Extras.togglePanicCam();
      };
      $('btnRec').onclick = () => {
        if (C.Extras && C.Extras.toggleRecorder) C.Extras.toggleRecorder();
      };
      $('btnShareDna').onclick = () => {
        if (C.Extras && C.Extras.shareDna) C.Extras.shareDna();
      };
    },

    bindControlEvents() {
      // Keyboard (PC)
      window.addEventListener('keydown', (e) => {
        const k = e.code;
        this.input.keys[k] = true;
        if (!this.running) return;
        if (k === 'KeyE') this.triggerHeroPower();
        if (k === 'KeyQ') this.togglePlayDead();
        if (k === 'KeyF') this.triggerSonarPulse();
        if (k === 'KeyM') this.toggleFullMap();
        if (k === 'Escape') this.togglePause(!this.paused);
      });
      window.addEventListener('keyup', (e) => {
        this.input.keys[e.code] = false;
      });

      // PC Pointer Lock Mouse Look
      const canvas = $('gameCanvas');
      canvas.addEventListener('click', () => {
        if (this.running && !this.paused && window.matchMedia('(pointer: fine)').matches) {
          if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
            canvas.requestPointerLock();
          }
        }
      });
      window.addEventListener('mousemove', (e) => {
        if (!this.running || this.paused) return;
        if (document.pointerLockElement === canvas) {
          this.rotateCamera(-e.movementX * 0.0024, -e.movementY * 0.002);
        }
      });

      // Mobile Left Virtual Joystick
      const joyZone = $('joyZone');
      const joyKnob = $('joyKnob');
      const maxR = 42;

      joyZone.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        this.input.joyId = t.identifier;
        const rect = joyZone.getBoundingClientRect();
        this.input.joyOx = rect.left + rect.width / 2;
        this.input.joyOy = rect.top + rect.height / 2;
        this.updateJoy(t.clientX, t.clientY, joyKnob, maxR);
      }, { passive: false });

      joyZone.addEventListener('touchmove', (e) => {
        e.preventDefault();
        for (const t of e.changedTouches) {
          if (t.identifier === this.input.joyId) {
            this.updateJoy(t.clientX, t.clientY, joyKnob, maxR);
          }
        }
      }, { passive: false });

      const endJoy = (e) => {
        for (const t of e.changedTouches) {
          if (t.identifier === this.input.joyId) {
            this.input.joyId = null;
            this.input.fwd = 0;
            this.input.strafe = 0;
            joyKnob.style.transform = 'translate(-50%, -50%)';
          }
        }
      };
      joyZone.addEventListener('touchend', endJoy);
      joyZone.addEventListener('touchcancel', endJoy);

      // Mobile Right-Side Drag Camera Look
      const lookZone = $('lookZone');
      lookZone.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        this.input.lookId = t.identifier;
        this.input.lookLx = t.clientX;
        this.input.lookLy = t.clientY;
      }, { passive: false });

      lookZone.addEventListener('touchmove', (e) => {
        e.preventDefault();
        for (const t of e.changedTouches) {
          if (t.identifier === this.input.lookId) {
            const dx = t.clientX - this.input.lookLx;
            const dy = t.clientY - this.input.lookLy;
            this.input.lookLx = t.clientX;
            this.input.lookLy = t.clientY;
            this.rotateCamera(-dx * 0.0055, -dy * 0.0042);
          }
        }
      }, { passive: false });

      const endLook = (e) => {
        for (const t of e.changedTouches) {
          if (t.identifier === this.input.lookId) this.input.lookId = null;
        }
      };
      lookZone.addEventListener('touchend', endLook);
      lookZone.addEventListener('touchcancel', endLook);

      // Action Pad Buttons
      const btnSprint = $('btnSprint');
      btnSprint.addEventListener('touchstart', (e) => { e.preventDefault(); this.input.sprint = true; btnSprint.classList.add('active-state'); }, { passive: false });
      btnSprint.addEventListener('touchend', () => { this.input.sprint = false; btnSprint.classList.remove('active-state'); });
      btnSprint.addEventListener('mousedown', () => { this.input.sprint = true; btnSprint.classList.add('active-state'); });
      btnSprint.addEventListener('mouseup', () => { this.input.sprint = false; btnSprint.classList.remove('active-state'); });

      $('btnPower').onclick = () => this.triggerHeroPower();
      $('btnPlayDead').onclick = () => this.togglePlayDead();
      $('btnPulse').onclick = () => this.triggerSonarPulse();
    },

    updateJoy(cx, cy, knob, maxR) {
      let dx = cx - this.input.joyOx;
      let dy = cy - this.input.joyOy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.input.strafe = dx / maxR;
      this.input.fwd = -dy / maxR;
    },

    rotateCamera(dYaw, dPitch) {
      this.player.yaw += dYaw;
      this.player.pitch = Math.max(-0.52, Math.min(0.52, this.player.pitch + dPitch));
      // Track player turn habits for Habit-Learning Stalker
      if (dYaw > 0.04) C.Storage.data.habits.leftTurns++;
      else if (dYaw < -0.04) C.Storage.data.habits.rightTurns++;
    },

    /* ==================== START RUN & LOAD GATE ==================== */
    async startNewRun(opts = {}) {
      const hero = C.CHARACTERS[this.selectedHeroId] || C.CHARACTERS.acp;
      const upg = C.Storage.data.upgrades;
      const startLocIdx = Math.max(0, C.LOCATIONS.findIndex((l) => l.id === this.selectedLocId));

      this.state = {
        mode: opts.mode || 'endless',
        baseSeed: opts.seed || ('ENDLESS-' + Date.now()),
        seasonId: this.selectedSeasonId,
        heroId: hero.id,
        gate: 1,
        locIdx: startLocIdx,
        hp: 100 + upg.armor * 20,
        maxHp: 100 + upg.armor * 20,
        stamina: 100,
        maxStamina: 100 + upg.stamina * 15,
        staminaRegen: 16,
        speedBonus: 0,
        stealthBonus: upg.stealth * 0.1,
        radarBoost: false,
        wallSlow: false,
        hasTurtle: false,
        pulseCdMult: 1,
        powerCdMult: 1,
        pulseCd: 0,
        pulseLight: 0,
        powerCd: 0,
        cloakTimer: 0,
        boostTimer: 0,
        radarTimer: 0,
        playDead: false,
        relicsFound: 0,
        relicsTotal: 3,
        gateUnlocked: false,
        heistActive: false,
        heistTimer: 45,
        wallShiftTimer: 22,
        runShards: 0,
        panic: 0,
        startTime: performance.now(),
        damageInvuln: 0,
        mercOpen: false
      };

      $('powerLabel').textContent = hero.powerLabel;
      $('homeScreen').classList.remove('active');
      closeAllModals();
      await this.loadGate(1);
    },

    async loadGate(gateNum) {
      const s = this.state;
      s.gate = gateNum;
      s.gateUnlocked = false;
      s.heistActive = false;
      s.heistTimer = Math.max(32, 48 - gateNum);
      s.relicsFound = 0;
      s.playDead = false;
      s.mercOpen = false;
      s.wallShiftTimer = s.wallSlow ? 32 : 20;

      const loc = C.LOCATIONS[s.locIdx % C.LOCATIONS.length];
      const season = C.SEASONS.find((x) => x.id === s.seasonId) || C.SEASONS[0];

      $('loadingOverlay').classList.add('active');
      $('loadingText').textContent = `GATE #${gateNum} — ${C.Storage.data.lang === 'hi' ? loc.nameHi : loc.name}`;

      // Build Maze & 3D World
      const maze = C.MazeGenerator.generate(gateNum, s.baseSeed);
      s.relicsTotal = maze.relics.length;
      this.explored = Array.from({ length: maze.size }, () => new Uint8Array(maze.size));

      await C.World3D.buildWorld(maze, loc.id, C.Storage.data.upgrades.torch || 0);

      // Place Player at Start
      const startPos = C.World3D.cellToWorld(maze.start.gx, maze.start.gy);
      this.player.x = startPos.x;
      this.player.z = startPos.z;
      this.player.y = 1.65;
      this.player.yaw = -Math.PI * 0.75;
      this.player.pitch = 0;

      // Spawn Habit-Learning Stalkers
      this.stalkers = [];
      for (let i = 0; i < maze.stalkerSpawns.length; i++) {
        const sp = maze.stalkerSpawns[i];
        const sid = season.stalkers[i % season.stalkers.length];
        const pos = C.World3D.cellToWorld(sp.gx, sp.gy);
        const bb = await C.World3D.createCharacterBillboard(sid, pos.x, pos.z, {
          auraColor: 0xff2b55,
          emissive: 0x26080f,
          emissiveIntensity: 0.45
        });
        this.stalkers.push({
          id: sid,
          x: pos.x,
          z: pos.z,
          bb,
          speed: 3.05 + Math.min(2.2, gateNum * 0.18),
          stunTimer: 0,
          stepTimer: 0,
          pathTimer: 0,
          targetCell: null
        });
      }

      // Spawn Weeping Angel Statues
      this.statues = [];
      for (let i = 0; i < Math.min(1 + Math.floor(gateNum / 3), maze.statueSpawns.length); i++) {
        const sp = maze.statueSpawns[i];
        const pos = C.World3D.cellToWorld(sp.gx, sp.gy);
        const bb = await C.World3D.createCharacterBillboard(season.statueId, pos.x, pos.z, {
          auraColor: 0xf5c451,
          emissive: 0x1a1a22,
          emissiveIntensity: 0.35
        });
        this.statues.push({
          x: pos.x,
          z: pos.z,
          bb,
          speed: 4.5 + gateNum * 0.12,
          frozen: false,
          warnCooldown: 0
        });
      }

      // Optional permanent Robot-Turtle companion if unlocked by Merc
      this.turtleSprite = null;
      if (s.hasTurtle) {
        this.turtleSprite = await C.World3D.createCharacterBillboard('turtle', startPos.x + 1, startPos.z + 1, {
          auraColor: 0x38e8ff,
          hover: true,
          scale: 1.45
        });
      }
      this.companion = null;

      $('loadingOverlay').classList.remove('active');
      $('hud').classList.add('active');
      $('hudGate').textContent = 'GATE #' + gateNum;
      $('hudLocation').textContent = C.Storage.data.lang === 'hi' ? loc.nameHi : loc.name;
      this.updateHud();

      this.running = true;
      this.paused = false;
      this.showAlert(`Gate #${gateNum} • ${loc.name}`);
    },

    /* ==================== SURVIVAL POWERS & PLAY-DEAD ==================== */
    togglePlayDead() {
      if (!this.running || this.paused) return;
      const s = this.state;
      s.playDead = !s.playDead;
      $('btnPlayDead').classList.toggle('active-state', s.playDead);
      if (s.playDead) C.Storage.data.habits.playDeads++;
      this.showAlert(this.t(s.playDead ? 'playDeadOn' : 'playDeadOff'));
    },

    triggerSonarPulse() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.pulseCd > 0) return;
      s.pulseCd = 6.5 * s.pulseCdMult;
      s.pulseLight = 1.0;
      s.radarTimer = Math.max(s.radarTimer, 4.5);
      C.Audio.pulse();
      this.showAlert('🔦 Sonar Pulse Active — Stalkers & Relics Revealed');
    },

    async triggerHeroPower() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.powerCd > 0) return;

      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      s.powerCd = 14 * s.powerCdMult;
      C.Audio.power();
      this.showAlert(`${hero.name}: ${this.t('powerReady')}`);

      const type = hero.powerType;
      if (type === 'radar') {
        s.radarTimer = 10;
      } else if (type === 'cloak') {
        s.cloakTimer = 6.5;
      } else if (type === 'boost') {
        s.boostTimer = 6.5;
        s.stamina = s.maxStamina;
      } else if (type === 'heal') {
        s.hp = Math.min(s.maxHp, s.hp + 45);
        s.panic = Math.max(0, s.panic - 0.5);
      } else if (type === 'stun') {
        this.stunNearbyStalkers(14, 5.5);
      } else if (type.startsWith('beast_')) {
        const beastId = type.replace('beast_', '');
        this.stunNearbyStalkers(15, 6.0);
        s.radarTimer = Math.max(s.radarTimer, 6.5);
        if (this.companion && this.companion.bb) {
          this.companion.bb.group.visible = false;
        }
        const bb = await C.World3D.createCharacterBillboard(beastId, this.player.x, this.player.z, {
          auraColor: 0xffa62b,
          hover: beastId === 'pakshi' || beastId === 'turtle'
        });
        this.companion = { bb, timer: 8.5, angle: 0 };
      }
    },

    stunNearbyStalkers(radius, duration) {
      this.stalkers.forEach((st) => {
        if (Math.hypot(st.x - this.player.x, st.z - this.player.z) < radius) {
          st.stunTimer = Math.max(st.stunTimer, duration);
        }
      });
    },

    /* ==================== BFS NEXT-STEP PATHFINDING (PURE MATH) ==================== */
    getNextStepBFS(sx, sz, tx, tz) {
      const maze = C.World3D.maze;
      const cs = maze.cellSize;
      const startX = Math.max(1, Math.min(maze.size - 2, Math.round(sx / cs)));
      const startY = Math.max(1, Math.min(maze.size - 2, Math.round(sz / cs)));
      const goalX = Math.max(1, Math.min(maze.size - 2, Math.round(tx / cs)));
      const goalY = Math.max(1, Math.min(maze.size - 2, Math.round(tz / cs)));
      if (startX === goalX && startY === goalY) return { x: tx, z: tz };

      const size = maze.size;
      const visited = new Uint8Array(size * size);
      const parent = new Int32Array(size * size).fill(-1);
      const q = [];
      const startIdx = startY * size + startX;
      const goalIdx = goalY * size + goalX;
      q.push(startIdx);
      visited[startIdx] = 1;

      // Habit bias: prioritize turning side player prefers to cut them off
      const preferLeft = (C.Storage.data.habits.leftTurns || 0) >= (C.Storage.data.habits.rightTurns || 0);
      const dirs = preferLeft
        ? [[-1, 0], [0, -1], [1, 0], [0, 1]]
        : [[1, 0], [0, 1], [-1, 0], [0, -1]];

      let head = 0;
      let found = false;
      while (head < q.length && head < 260) {
        const cur = q[head++];
        if (cur === goalIdx) { found = true; break; }
        const cx = cur % size;
        const cy = (cur - cx) / size;
        for (const [dx, dy] of dirs) {
          const nx = cx + dx, ny = cy + dy;
          if (nx <= 0 || ny <= 0 || nx >= size - 1 || ny >= size - 1) continue;
          if (maze.grid[ny][nx] === 1) continue;
          const nIdx = ny * size + nx;
          if (!visited[nIdx]) {
            visited[nIdx] = 1;
            parent[nIdx] = cur;
            q.push(nIdx);
          }
        }
      }

      if (!found) return { x: tx, z: tz };
      let step = goalIdx;
      while (parent[step] !== -1 && parent[step] !== startIdx) {
        step = parent[step];
      }
      return { x: (step % size) * cs, z: Math.floor(step / size) * cs };
    },

    /* ==================== MAIN 60 FPS GAME LOOP ==================== */
    loop(now) {
      requestAnimationFrame((t) => this.loop(t));
      const dt = Math.min(0.05, Math.max(0.001, (now - (this.lastTime || now)) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      // FPS counter
      this.fpsFrames++;
      this.fpsAccum += dt;
      if (this.fpsAccum >= 0.6) {
        const fps = Math.round(this.fpsFrames / this.fpsAccum);
        const fEl = $('hudFps');
        if (fEl) fEl.textContent = fps + ' FPS';
        this.fpsFrames = 0;
        this.fpsAccum = 0;
      }

      if (!this.running || this.paused || !this.state) return;

      this.updatePlayer(dt);
      this.updateEntities(dt);
      this.updateWorldMechanics(dt);
      this.updateHud();
      this.drawMiniMap();

      if ($('fullMapOverlay').classList.contains('active')) {
        this.drawFullMap();
      }

      C.Audio.update(dt, this.state.panic, this.state.heistActive);
      C.World3D.update(dt, this.elapsed, this.player, this.state.pulseLight);
    },

    updatePlayer(dt) {
      const s = this.state;
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const k = this.input.keys;

      // Arrow keys look support on PC
      if (k['ArrowLeft']) this.rotateCamera(2.1 * dt, 0);
      if (k['ArrowRight']) this.rotateCamera(-2.1 * dt, 0);

      let fwd = this.input.fwd;
      let strafe = this.input.strafe;
      if (k['KeyW'] || k['ArrowUp']) fwd += 1;
      if (k['KeyS'] || k['ArrowDown']) fwd -= 1;
      if (k['KeyD']) strafe += 1;
      if (k['KeyA']) strafe -= 1;

      const mag = Math.hypot(fwd, strafe);
      if (mag > 1) { fwd /= mag; strafe /= mag; }

      const wantSprint = (this.input.sprint || k['ShiftLeft'] || k['ShiftRight']) && mag > 0.15 && !s.playDead;
      const isSprinting = wantSprint && s.stamina > 4;

      if (s.playDead) {
        fwd = 0;
        strafe = 0;
        s.stamina = Math.max(0, s.stamina - dt * 11);
        if (s.stamina <= 1) {
          s.playDead = false;
          $('btnPlayDead').classList.remove('active-state');
          this.showAlert('Out of Breath!');
        }
      } else if (isSprinting) {
        s.stamina = Math.max(0, s.stamina - dt * 22);
      } else {
        s.stamina = Math.min(s.maxStamina, s.stamina + dt * s.staminaRegen);
      }

      const baseSpeed = 4.9 * (hero.speedMod || 1) * (1 + s.speedBonus) * (s.boostTimer > 0 ? 1.45 : 1);
      const speed = isSprinting ? baseSpeed * 1.48 : baseSpeed;

      const sinY = Math.sin(this.player.yaw);
      const cosY = Math.cos(this.player.yaw);
      const dx = (-sinY * fwd + cosY * strafe) * speed * dt;
      const dz = (-cosY * fwd - sinY * strafe) * speed * dt;

      const moved = C.World3D.resolveMove(this.player.x, this.player.z, this.player.x + dx, this.player.z + dz, 0.56);
      this.player.x = moved.x;
      this.player.z = moved.z;

      // Smooth Camera Height (Play-Dead drop + Walk Bob)
      const targetH = s.playDead ? 0.55 : 1.65;
      let bob = 0;
      if (mag > 0.15 && !s.playDead) {
        this.player.stepAccum += dt * (isSprinting ? 11.5 : 7.8);
        bob = Math.sin(this.player.stepAccum) * 0.065;
        if (Math.sin(this.player.stepAccum) < -0.92 && Math.cos(this.player.stepAccum) > 0) {
          C.Audio.footstep(isSprinting);
        }
      }
      this.player.y += (targetH - this.player.y) * Math.min(1, dt * 8);

      const cam = C.World3D.camera;
      cam.position.set(this.player.x, this.player.y + bob, this.player.z);
      cam.rotation.order = 'YXZ';
      cam.rotation.y = this.player.yaw;
      cam.rotation.x = this.player.pitch;

      // Mark explored cells for fog-of-war minimap
      const cs = C.World3D.maze.cellSize;
      const gx = Math.round(this.player.x / cs);
      const gy = Math.round(this.player.z / cs);
      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const ex = gx + ox, ey = gy + oy;
          if (this.explored[ey] && this.explored[ey][ex] !== undefined) {
            this.explored[ey][ex] = 1;
          }
        }
      }

      // Cooldown timers
      if (s.pulseCd > 0) s.pulseCd = Math.max(0, s.pulseCd - dt);
      if (s.pulseLight > 0) s.pulseLight = Math.max(0, s.pulseLight - dt * 0.55);
      if (s.powerCd > 0) s.powerCd = Math.max(0, s.powerCd - dt);
      if (s.cloakTimer > 0) s.cloakTimer = Math.max(0, s.cloakTimer - dt);
      if (s.boostTimer > 0) s.boostTimer = Math.max(0, s.boostTimer - dt);
      if (s.radarTimer > 0) s.radarTimer = Math.max(0, s.radarTimer - dt);
      if (s.damageInvuln > 0) s.damageInvuln = Math.max(0, s.damageInvuln - dt);
    },

    updateEntities(dt) {
      const s = this.state;
      const hidden = s.playDead || s.cloakTimer > 0;
      let nearestDist = 999;

      // Forward look vector for Weeping Angel detection
      const lookX = -Math.sin(this.player.yaw);
      const lookZ = -Math.cos(this.player.yaw);

      // 1. Habit-Learning Stalkers
      this.stalkers.forEach((st) => {
        const dx = this.player.x - st.x;
        const dz = this.player.z - st.z;
        const dist = Math.hypot(dx, dz);
        if (dist < nearestDist) nearestDist = dist;

        if (st.stunTimer > 0) {
          st.stunTimer -= dt;
          st.bb.group.position.set(st.x, 0, st.z);
          return;
        }

        const detectRange = (s.heistActive ? 45 : 22) * Math.max(0.45, 1 - s.stealthBonus);
        const canSense = (!hidden && dist < detectRange) || dist < 2.2;

        st.pathTimer -= dt;
        if (st.pathTimer <= 0) {
          st.pathTimer = 0.55;
          if (canSense) {
            st.targetCell = this.getNextStepBFS(st.x, st.z, this.player.x, this.player.z);
          } else {
            // Patrol nearby random walkable direction
            const cs = C.World3D.maze.cellSize;
            st.targetCell = { x: st.x + (Math.random() - 0.5) * cs * 3, z: st.z + (Math.random() - 0.5) * cs * 3 };
          }
        }

        if (st.targetCell) {
          const tx = st.targetCell.x - st.x;
          const tz = st.targetCell.z - st.z;
          const tDist = Math.hypot(tx, tz) || 1;
          const spd = st.speed * (s.heistActive ? 1.28 : 1) * (canSense ? 1 : 0.55);
          const next = C.World3D.resolveMove(st.x, st.z, st.x + (tx / tDist) * spd * dt, st.z + (tz / tDist) * spd * dt, 0.5);
          st.x = next.x;
          st.z = next.z;
        }

        st.bb.group.position.set(st.x, 0, st.z);

        // 3D Spatial Audio Footsteps (left/right ear panning)
        st.stepTimer -= dt;
        if (st.stepTimer <= 0 && dist < 20) {
          st.stepTimer = 0.55;
          const rightX = Math.cos(this.player.yaw);
          const rightZ = -Math.sin(this.player.yaw);
          const pan = ((st.x - this.player.x) * rightX + (st.z - this.player.z) * rightZ) / Math.max(1, dist);
          C.Audio.spatialStalkerStep(pan, 1 - dist / 20);
        }

        // Contact Damage
        if (dist < 1.35 && s.damageInvuln <= 0) {
          this.damagePlayer(28, `${C.CHARACTERS[st.id].name} caught you!`);
          st.stunTimer = 2.2;
        }
      });

      // 2. Weeping Angel Statues (Freeze when player looks at them!)
      this.statues.forEach((sa) => {
        const vx = sa.x - this.player.x;
        const vz = sa.z - this.player.z;
        const dist = Math.hypot(vx, vz) || 1;
        if (dist < nearestDist) nearestDist = dist;

        const dot = (vx * lookX + vz * lookZ) / dist;
        const inView = dot > 0.58 && dist < 26 && C.World3D.hasLineOfSight(this.player.x, this.player.z, sa.x, sa.z);

        if (inView) {
          if (!sa.frozen && dist < 12 && sa.warnCooldown <= 0) {
            C.Audio.statueScare();
            this.showAlert(this.t('statueWarn'));
            sa.warnCooldown = 10;
          }
          sa.frozen = true;
        } else {
          sa.frozen = false;
          if (!hidden && dist < 24) {
            const step = this.getNextStepBFS(sa.x, sa.z, this.player.x, this.player.z);
            const tx = step.x - sa.x;
            const tz = step.z - sa.z;
            const td = Math.hypot(tx, tz) || 1;
            const moved = C.World3D.resolveMove(sa.x, sa.z, sa.x + (tx / td) * sa.speed * dt, sa.z + (tz / td) * sa.speed * dt, 0.5);
            sa.x = moved.x;
            sa.z = moved.z;
          }
        }
        if (sa.warnCooldown > 0) sa.warnCooldown -= dt;
        sa.bb.group.position.set(sa.x, 0, sa.z);

        if (dist < 1.3 && !sa.frozen && s.damageInvuln <= 0) {
          this.damagePlayer(32, 'Stone Stalker struck while you looked away!');
        }
      });

      // 3. Summoned Season Beast / Companion
      if (this.companion) {
        this.companion.timer -= dt;
        this.companion.angle += dt * 2.6;
        const cx = this.player.x + Math.cos(this.companion.angle) * 2.1;
        const cz = this.player.z + Math.sin(this.companion.angle) * 2.1;
        this.companion.bb.group.position.set(cx, 0, cz);
        this.stunNearbyStalkers(5.5, 2.5);
        if (this.companion.timer <= 0) {
          this.companion.bb.group.visible = false;
          this.companion = null;
        }
      }

      // 4. Permanent Robot-Turtle Drone Companion
      if (this.turtleSprite) {
        const tx = this.player.x + Math.cos(this.elapsed * 1.9) * 1.85;
        const tz = this.player.z + Math.sin(this.elapsed * 1.9) * 1.85;
        this.turtleSprite.group.position.set(tx, 0, tz);
        this.stalkers.forEach((st) => {
          if (st.stunTimer <= 0 && Math.hypot(st.x - tx, st.z - tz) < 3.6) {
            st.stunTimer = 3.2;
            C.Audio.pulse();
          }
        });
      }

      // Panic & Crimson Vignette
      const targetPanic = Math.max(0, Math.min(1, 1 - (nearestDist - 2) / 16));
      s.panic += (targetPanic - s.panic) * Math.min(1, dt * 4);
      $('dangerVignette').style.boxShadow = `inset 0 0 ${Math.round(60 + s.panic * 90)}px rgba(255, 24, 60, ${(s.panic * 0.55).toFixed(2)})`;
    },

    updateWorldMechanics(dt) {
      const s = this.state;
      const shardMult = 1 + (C.Storage.data.upgrades.shards || 0) * 0.25;

      // 1. Collect Relics
      C.World3D.relicMeshes.forEach((r) => {
        if (!r.collected && Math.hypot(r.x - this.player.x, r.z - this.player.z) < 1.75) {
          r.collected = true;
          r.group.visible = false;
          s.relicsFound++;
          const gain = Math.round(15 * shardMult);
          s.runShards += gain;
          C.Audio.relic();
          this.showAlert(`✨ Relic ${s.relicsFound}/${s.relicsTotal} (+${gain} Shards)`);

          if (s.relicsFound >= s.relicsTotal && !s.gateUnlocked) {
            s.gateUnlocked = true;
            s.heistActive = true;
            C.Audio.gateOpen();
            this.showAlert(this.t('reverseHeist'));
          }
        }
      });

      // 2. Reverse Heist Countdown
      if (s.heistActive) {
        s.heistTimer -= dt;
        if (s.heistTimer <= 0) {
          this.damagePlayer(999, 'Reverse Heist Siren Expired — Chakravyuh Collapsed!');
          return;
        }
      }

      // 3. Shifting Chakravyuh Walls
      s.wallShiftTimer -= dt;
      if (s.wallShiftTimer <= 0) {
        s.wallShiftTimer = s.wallSlow ? 32 : 20;
        if (C.World3D.toggleShiftingWalls(this.player.x, this.player.z)) {
          C.Audio.wallShift();
          this.showAlert(this.t('wallShift'));
        }
      }

      // 4. Reach Exit Gate & Meet White Jinn Merc
      if (s.gateUnlocked && !s.mercOpen) {
        const gPos = C.World3D.cellToWorld(C.World3D.maze.gate.gx, C.World3D.maze.gate.gy);
        if (Math.hypot(gPos.x - this.player.x, gPos.z - this.player.z) < 2.3) {
          this.openMercGateModal();
        }
      }
    },

    damagePlayer(amount, reason) {
      const s = this.state;
      s.hp = Math.max(0, s.hp - amount);
      s.damageInvuln = 1.4;
      C.Audio.damage();
      this.showAlert('⚠ ' + reason);

      if (s.hp <= 0) {
        this.gameOver(reason);
      }
    },

    /* ==================== WHITE JINN MERC GATE CARDS ==================== */
    openMercGateModal() {
      const s = this.state;
      s.mercOpen = true;
      this.paused = true;
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();

      C.Audio.mercChime();
      const shardBonus = Math.round((30 + s.gate * 10) * (1 + (C.Storage.data.upgrades.shards || 0) * 0.25));
      s.runShards += shardBonus;
      C.Storage.data.shards += shardBonus;
      if (s.gate > C.Storage.data.bestGate) C.Storage.data.bestGate = s.gate;
      C.Storage.save();

      const hi = C.Storage.data.lang === 'hi';
      $('mercModalImg').src = C.CutoutLoader.getThumb('merc');
      $('mercTitle').textContent = `Gate #${s.gate} Cleared! (+${shardBonus} Shards)`;
      $('mercQuote').textContent = this.t('mercGreet');

      // Pick 3 random Merc Boon Cards
      const pool = C.MERC_CARDS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
      const row = $('mercCardsRow');
      row.innerHTML = '';
      pool.forEach((card) => {
        const div = document.createElement('div');
        div.className = 'merc-card';
        div.innerHTML = `
          <div class="merc-card-title">${hi ? card.titleHi : card.titleEn}</div>
          <div class="merc-card-desc">${hi ? card.descHi : card.descEn}</div>
        `;
        div.onclick = () => {
          C.Audio.relic();
          card.apply(s);
          $('mercModal').classList.remove('active');
          s.locIdx = (s.locIdx + 1) % C.LOCATIONS.length;
          this.loadGate(s.gate + 1);
        };
        row.appendChild(div);
      });

      $('mercModal').classList.add('active');
    },

    /* ==================== PAUSE, GAME OVER & NAVIGATOR DNA ==================== */
    togglePause(shouldPause) {
      if (!this.running) return;
      this.paused = shouldPause;
      if (this.paused) {
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        $('endTitle').textContent = this.t('pausedTitle');
        $('endTitle').style.color = 'var(--gold)';
        $('endReason').textContent = `Gate #${this.state.gate} • Shards Earned: ${this.state.runShards}`;
        $('btnResume').classList.remove('hidden');
        this.fillDnaCard();
        $('endModal').classList.add('active');
      } else {
        $('endModal').classList.remove('active');
      }
    },

    gameOver(reason) {
      this.running = false;
      this.paused = true;
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();

      const s = this.state;
      C.Storage.data.shards += s.runShards;
      if (s.gate - 1 > C.Storage.data.bestGate) C.Storage.data.bestGate = s.gate - 1;

      // Save Permadeath Scar at death location
      const cs = C.World3D.maze.cellSize;
      C.Storage.addScar({
        gx: Math.round(this.player.x / cs),
        gy: Math.round(this.player.z / cs),
        gate: s.gate,
        hero: s.heroId
      });

      $('endTitle').textContent = this.t('caughtTitle');
      $('endTitle').style.color = 'var(--crimson)';
      $('endReason').textContent = `${reason} — ${this.t('scarSaved')}`;
      $('btnResume').classList.add('hidden');
      this.fillDnaCard();
      $('endModal').classList.add('active');

      if (C.Extras && C.Extras.onGameOver) C.Extras.onGameOver(s);
    },

    fillDnaCard() {
      const s = this.state;
      const secs = Math.max(1, Math.round((performance.now() - s.startTime) / 1000));
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const rank = s.gate >= 6 ? 'Chakravyuh Sovereign' : (s.gate >= 3 ? 'Astral Survivor' : (C.Storage.data.habits.playDeads > 1 ? 'Phantom Tactician' : 'Shadow Runner'));
      $('dnaRank').textContent = rank;
      $('dnaStats').innerHTML = `
        Hero: <strong>${hero.name}</strong> • Gate Reached: <strong>#${s.gate}</strong><br/>
        Survived: <strong>${secs}s</strong> • Shards: <strong>+${s.runShards}</strong><br/>
        Seed: <strong>${s.baseSeed.slice(0, 18)}</strong>
      `;
    },

    returnHome() {
      this.running = false;
      this.paused = false;
      closeAllModals();
      $('hud').classList.remove('active');
      $('homeScreen').classList.add('active');
      $('dangerVignette').style.boxShadow = 'none';
      this.updateLobbyStats();
    },

    /* ==================== HUD & ALERTS ==================== */
    updateHud() {
      const s = this.state;
      $('hpFill').style.width = `${(s.hp / s.maxHp) * 100}%`;
      $('staminaFill').style.width = `${(s.stamina / s.maxStamina) * 100}%`;
      $('panicFill').style.width = `${Math.round(s.panic * 100)}%`;

      if (s.heistActive) {
        $('hudObjective').textContent = `🚨 ESCAPE TO MERC: ${Math.ceil(s.heistTimer)}s`;
        $('hudObjective').style.color = '#ff5a7e';
      } else {
        $('hudObjective').textContent = `${this.t('findRelics')}: ${s.relicsFound}/${s.relicsTotal}`;
        $('hudObjective').style.color = 'var(--gold-soft)';
      }

      $('btnPower').style.opacity = s.powerCd > 0 ? '0.5' : '1';
      $('btnPulse').style.opacity = s.pulseCd > 0 ? '0.5' : '1';
    },

    showAlert(msg) {
      const b = $('alertBanner');
      if (!b) return;
      b.textContent = msg;
      b.classList.add('show');
      clearTimeout(this._alertTo);
      this._alertTo = setTimeout(() => b.classList.remove('show'), 2800);
    },

    /* ==================== MINIMAP & PINCH-ZOOM FULL MAP ==================== */
    drawMiniMap() {
      const canvas = $('miniMapCanvas');
      const maze = C.World3D.maze;
      if (!canvas || !maze) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cellPx = w / maze.size;
      const revealAll = this.state.radarTimer > 0 || this.state.radarBoost;

      ctx.fillStyle = '#050912';
      ctx.fillRect(0, 0, w, h);

      for (let y = 0; y < maze.size; y++) {
        for (let x = 0; x < maze.size; x++) {
          if (!revealAll && !this.explored[y][x]) continue;
          ctx.fillStyle = maze.grid[y][x] === 1 ? '#293957' : '#0f1b2e';
          ctx.fillRect(x * cellPx, y * cellPx, cellPx + 0.5, cellPx + 0.5);
        }
      }

      // Relics
      ctx.fillStyle = '#f5c451';
      C.World3D.relicMeshes.forEach((r) => {
        if (!r.collected && (revealAll || this.explored[r.gy][r.gx])) {
          ctx.beginPath();
          ctx.arc((r.gx + 0.5) * cellPx, (r.gy + 0.5) * cellPx, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Exit Gate (Merc)
      if (this.state.gateUnlocked || revealAll) {
        ctx.fillStyle = '#38e8ff';
        ctx.beginPath();
        ctx.arc((maze.gate.gx + 0.5) * cellPx, (maze.gate.gy + 0.5) * cellPx, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stalkers when Radar / Pulse active
      if (this.state.radarTimer > 0) {
        ctx.fillStyle = '#ff3b5c';
        this.stalkers.forEach((st) => {
          const sx = (st.x / maze.cellSize + 0.5) * cellPx;
          const sz = (st.z / maze.cellSize + 0.5) * cellPx;
          ctx.beginPath();
          ctx.arc(sx, sz, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Player Arrow
      const px = (this.player.x / maze.cellSize + 0.5) * cellPx;
      const pz = (this.player.z / maze.cellSize + 0.5) * cellPx;
      ctx.save();
      ctx.translate(px, pz);
      ctx.rotate(-this.player.yaw);
      ctx.fillStyle = '#2ee59d';
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(3.5, 4);
      ctx.lineTo(-3.5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },

    toggleFullMap() {
      if (!this.running) return;
      const ov = $('fullMapOverlay');
      const willOpen = !ov.classList.contains('active');
      ov.classList.toggle('active', willOpen);
      this.paused = willOpen;
      if (willOpen) {
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        const c = $('fullMapCanvas');
        c.width = c.clientWidth || window.innerWidth - 24;
        c.height = c.clientHeight || window.innerHeight - 90;
        this.drawFullMap();
      }
    },

    drawFullMap() {
      const c = $('fullMapCanvas');
      const maze = C.World3D.maze;
      if (!c || !maze) return;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#050912';
      ctx.fillRect(0, 0, c.width, c.height);

      const base = Math.min(c.width, c.height) * 0.86 / maze.size;
      const cell = base * this.mapZoom;
      const ox = (c.width - maze.size * cell) / 2 + this.mapPanX;
      const oy = (c.height - maze.size * cell) / 2 + this.mapPanY;
      const revealAll = this.state.radarTimer > 0 || this.state.radarBoost;

      for (let y = 0; y < maze.size; y++) {
        for (let x = 0; x < maze.size; x++) {
          if (!revealAll && !this.explored[y][x]) continue;
          ctx.fillStyle = maze.grid[y][x] === 1 ? '#32486e' : '#101d33';
          ctx.fillRect(ox + x * cell, oy + y * cell, cell - 0.5, cell - 0.5);
        }
      }

      // Relics
      ctx.fillStyle = '#f5c451';
      C.World3D.relicMeshes.forEach((r) => {
        if (!r.collected) {
          ctx.beginPath();
          ctx.arc(ox + (r.gx + 0.5) * cell, oy + (r.gy + 0.5) * cell, Math.max(4, cell * 0.28), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Exit Gate
      ctx.fillStyle = '#38e8ff';
      ctx.beginPath();
      ctx.arc(ox + (maze.gate.gx + 0.5) * cell, oy + (maze.gate.gy + 0.5) * cell, Math.max(5, cell * 0.34), 0, Math.PI * 2);
      ctx.fill();

      // Player Marker
      const px = ox + (this.player.x / maze.cellSize + 0.5) * cell;
      const py = oy + (this.player.z / maze.cellSize + 0.5) * cell;
      ctx.fillStyle = '#2ee59d';
      ctx.beginPath();
      ctx.arc(px, py, Math.max(5, cell * 0.32), 0, Math.PI * 2);
      ctx.fill();
    },

    bindFullMapEvents() {
      $('miniMapBtn').onclick = () => this.toggleFullMap();
      $('btnMapClose').onclick = () => this.toggleFullMap();
      $('btnMapZoomIn').onclick = () => { this.mapZoom = Math.min(3.5, this.mapZoom + 0.35); this.drawFullMap(); };
      $('btnMapZoomOut').onclick = () => { this.mapZoom = Math.max(0.7, this.mapZoom - 0.35); this.drawFullMap(); };

      const fc = $('fullMapCanvas');
      fc.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.mapZoom = Math.max(0.7, Math.min(3.8, this.mapZoom + (e.deltaY < 0 ? 0.18 : -0.18)));
        this.drawFullMap();
      }, { passive: false });

      fc.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          this.mapPinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        } else if (e.touches.length === 1) {
          this.mapDrag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
      }, { passive: true });

      fc.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (e.touches.length === 2 && this.mapPinchDist) {
          const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          this.mapZoom = Math.max(0.7, Math.min(3.8, this.mapZoom * (d / this.mapPinchDist)));
          this.mapPinchDist = d;
          this.drawFullMap();
        } else if (e.touches.length === 1 && this.mapDrag) {
          this.mapPanX += e.touches[0].clientX - this.mapDrag.x;
          this.mapPanY += e.touches[0].clientY - this.mapDrag.y;
          this.mapDrag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          this.drawFullMap();
        }
      }, { passive: false });
    }
  };

  C.Game = Game;
  window.addEventListener('DOMContentLoaded', () => Game.init());
})(window.CHAKRA);
