window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const $ = (id) => document.getElementById(id);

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

    // Lobby Selection
    selectedSeasonId: C.Storage.data.lastSeason || 'cdb',
    selectedHeroId: C.Storage.data.lastHero || 'acp',
    selectedLocId: C.Storage.data.lastLoc || 'primal_jungle',
    deferredInstallPrompt: null,

    // Active Run State
    state: null,
    player: { x: 0, y: 1.68, z: 0, yaw: 0, pitch: 0, bobPhase: 0 },
    input: {
      fwd: 0, strafe: 0, sprint: false, firing: false,
      keys: Object.create(null),
      joyId: null, joyOx: 0, joyOy: 0,
      lookId: null, lookLx: 0, lookLy: 0
    },

    // Active Entities
    enemies: [],
    boss: null,
    robotSprite: null,
    summonedBeast: null,

    // Full Map Radar State
    mapZoom: 1.15,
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
      if (C.Audio.customName) {
        $('customSongName').textContent = '🎵 ' + C.Audio.customName;
      }
      this.renderSeasons();
      this.renderLocations();
    },

    updateLobbyStats() {
      const d = C.Storage.data;
      $('statBestGate').textContent = d.bestGate || 0;
      $('statShards').textContent = d.shards || 0;
      if ($('statKills')) $('statKills').textContent = d.kills || 0;
      if ($('statRobotLvl')) $('statRobotLvl').textContent = 'Lv ' + (1 + (d.upgrades.robot || 0));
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
        const badge = ch.procedural ? '<span class="char-badge-new">NEW</span>' : '';
        card.innerHTML = `
          ${badge}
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

        if (!ch.procedural) {
          C.CutoutLoader.load(hid).then(() => {
            const el = $(imgId);
            if (el) el.src = C.CutoutLoader.getThumb(hid);
          });
        }
      });

      const activeHero = C.CHARACTERS[this.selectedHeroId];
      $('selectedHeroLabel').textContent = activeHero ? `${activeHero.name} • ${activeHero.powerLabel}` : '';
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
      if ($('locationCountBadge')) {
        $('locationCountBadge').textContent = `${C.LOCATIONS.length} Open 3D Worlds`;
      }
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
          C.Audio.lootPickup();
          C.Storage.data.shards -= cost;
          C.Storage.data.upgrades[u.id] = lvl + 1;
          C.Storage.save();
          this.renderSanctuary();
          this.updateLobbyStats();
        };
        list.appendChild(card);
      });
    },

    /* ==================== LOBBY & UI EVENTS ==================== */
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

      // Custom Song Picker (Lobby + Pause Modal)
      const songInput = $('customSongInput');
      const openSongPicker = () => {
        C.Audio.uiClick();
        if (songInput) songInput.click();
      };
      if ($('btnCustomSong')) $('btnCustomSong').onclick = openSongPicker;
      if ($('btnPauseSong')) $('btnPauseSong').onclick = openSongPicker;
      if (songInput) {
        songInput.onchange = (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const name = C.Audio.loadCustomSong(file);
          if (name) {
            $('customSongName').textContent = '🎵 ' + name;
            this.showAlert('🎵 Playing Song: ' + name);
          }
        };
      }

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
          this.showAlert('Rotate your phone freely — Portrait & Landscape supported!');
        }
      };

      $('btnPlayEndless').onclick = () => {
        C.Audio.uiClick();
        this.startNewRun({ seed: 'BATTLE-' + Date.now(), mode: 'open' });
      };

      $('btnDaily').onclick = () => {
        C.Audio.uiClick();
        this.startNewRun({ seed: C.getDailySeed(), mode: 'daily' });
      };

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

      $('btnPause').onclick = () => this.togglePause(true);
      $('btnResume').onclick = () => this.togglePause(false);
      $('btnRetry').onclick = () => {
        closeAllModals();
        this.startNewRun({ seed: this.state ? this.state.baseSeed : ('BATTLE-' + Date.now()), mode: this.state ? this.state.mode : 'open' });
      };
      $('btnBackHome').onclick = () => this.returnHome();

      $('btnZoomIn').onclick = () => { C.World3D.adjustZoom(-8); this.showAlert('🔍 Zoom In'); };
      $('btnZoomOut').onclick = () => { C.World3D.adjustZoom(8); this.showAlert('🔍 Zoom Out'); };

      $('btnPanicCam').onclick = () => { if (C.Extras && C.Extras.togglePanicCam) C.Extras.togglePanicCam(); };
      $('btnRec').onclick = () => { if (C.Extras && C.Extras.toggleRecorder) C.Extras.toggleRecorder(); };
      $('btnShareDna').onclick = () => { if (C.Extras && C.Extras.shareDna) C.Extras.shareDna(); };
    },

    /* ==================== PC + MOBILE DUAL-THUMB & COMBAT CONTROLS ==================== */
    bindControlEvents() {
      window.addEventListener('keydown', (e) => {
        const k = e.code;
        this.input.keys[k] = true;
        if (!this.running) return;
        if (k === 'Space') { e.preventDefault(); this.fireGun(); }
        if (k === 'KeyR') this.performMelee();
        if (k === 'KeyB') this.throwBomb();
        if (k === 'KeyV') this.toggleRide();
        if (k === 'KeyE') this.triggerHeroPower();
        if (k === 'KeyF') this.triggerRadarPing();
        if (k === 'KeyZ') C.World3D.adjustZoom(-8);
        if (k === 'KeyX') C.World3D.adjustZoom(8);
        if (k === 'Digit1') this.selectWeapon(0);
        if (k === 'Digit2') this.selectWeapon(1);
        if (k === 'Digit3') this.selectWeapon(2);
        if (k === 'Digit4') this.selectWeapon(3);
        if (k === 'KeyM') this.toggleFullMap();
        if (k === 'Escape') this.togglePause(!this.paused);
      });
      window.addEventListener('keyup', (e) => {
        this.input.keys[e.code] = false;
      });

      const canvas = $('gameCanvas');
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      canvas.addEventListener('mousedown', (e) => {
        if (!this.running || this.paused) return;
        if (window.matchMedia('(pointer: fine)').matches && document.pointerLockElement !== canvas && canvas.requestPointerLock) {
          canvas.requestPointerLock();
        }
        if (e.button === 0) { this.input.firing = true; this.fireGun(); }
        if (e.button === 2) this.performMelee();
      });
      window.addEventListener('mouseup', () => { this.input.firing = false; });

      window.addEventListener('mousemove', (e) => {
        if (!this.running || this.paused) return;
        if (document.pointerLockElement === canvas) {
          this.rotateCamera(-e.movementX * 0.0024, -e.movementY * 0.002);
        }
      });

      // Mobile Left Joystick
      const joyZone = $('joyZone');
      const joyKnob = $('joyKnob');
      const maxR = 40;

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
          if (t.identifier === this.input.joyId) this.updateJoy(t.clientX, t.clientY, joyKnob, maxR);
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

      // Mobile Right Drag Aim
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
            this.rotateCamera(-dx * 0.0056, -dy * 0.0042);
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

      // Hold-to-Sprint
      const btnSprint = $('btnSprint');
      btnSprint.addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.sprint = true; btnSprint.classList.add('active-state'); });
      const stopSprint = () => { this.input.sprint = false; btnSprint.classList.remove('active-state'); };
      btnSprint.addEventListener('pointerup', stopSprint);
      btnSprint.addEventListener('pointercancel', stopSprint);
      btnSprint.addEventListener('pointerleave', stopSprint);

      // Hold-to-Fire Unlimited Gun
      const btnShoot = $('btnShoot');
      btnShoot.addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.firing = true; this.fireGun(); });
      const stopFire = () => { this.input.firing = false; };
      btnShoot.addEventListener('pointerup', stopFire);
      btnShoot.addEventListener('pointercancel', stopFire);
      btnShoot.addEventListener('pointerleave', stopFire);

      // Unlimited Side Combat Buttons
      $('btnMelee').addEventListener('pointerdown', (e) => { e.preventDefault(); this.performMelee(); });
      $('btnBomb').addEventListener('pointerdown', (e) => { e.preventDefault(); this.throwBomb(); });
      $('btnWeaponCycle').addEventListener('pointerdown', (e) => { e.preventDefault(); this.cycleWeapon(); });
      $('btnRide').addEventListener('pointerdown', (e) => { e.preventDefault(); this.toggleRide(); });
      $('btnPower').addEventListener('pointerdown', (e) => { e.preventDefault(); this.triggerHeroPower(); });
      $('btnPulse').addEventListener('pointerdown', (e) => { e.preventDefault(); this.triggerRadarPing(); });
    },

    updateJoy(cx, cy, knob, maxR) {
      let dx = cx - this.input.joyOx;
      let dy = cy - this.input.joyOy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.input.strafe = dx / maxR;
      this.input.fwd = -dy / maxR;
    },

    rotateCamera(dYaw, dPitch) {
      this.player.yaw += dYaw;
      this.player.pitch = Math.max(-0.56, Math.min(0.56, this.player.pitch + dPitch));
    },

    /* ==================== START RUN & LOAD OPEN-WORLD ZONE ==================== */
    async startNewRun(opts = {}) {
      const hero = C.CHARACTERS[this.selectedHeroId] || C.CHARACTERS.acp;
      const upg = C.Storage.data.upgrades;
      const startLocIdx = Math.max(0, C.LOCATIONS.findIndex((l) => l.id === this.selectedLocId));
      const rideDef = C.RIDES[this.selectedSeasonId] || C.RIDES.cdb;

      this.state = {
        mode: opts.mode || 'open',
        baseSeed: opts.seed || ('BATTLE-' + Date.now()),
        seasonId: this.selectedSeasonId,
        heroId: hero.id,
        zone: 1,
        locIdx: startLocIdx,
        hp: 120 + (upg.armor || 0) * 25,
        maxHp: 120 + (upg.armor || 0) * 25,
        shieldHp: 20,
        stamina: 100,
        maxStamina: 100,
        fury: 0,
        furyTimer: 0,
        weaponIdx: 0,
        dmgMult: (hero.dmgMod || 1) * (1 + (upg.weapon || 0) * 0.18),
        multiShot: 1,
        bombDmg: 95 + (upg.bomb || 0) * 25,
        bombRadius: 7.5 + (upg.bomb || 0) * 0.7,
        speedBonus: (upg.ride || 0) * 0.06,
        robotPower: 1 + (upg.robot || 0),
        robotFireTimer: 0,
        riding: false,
        meleeCd: 0,
        fireCd: 0,
        bombCd: 0,
        powerCd: 0,
        rapidTimer: 0,
        radarTimer: 0,
        invuln: 0,
        combo: 0,
        comboTimer: 0,
        runKills: 0,
        runShards: 0,
        zoneKills: 0,
        zoneTarget: 8,
        midGiftGiven: false,
        bossSpawned: false,
        bossDefeated: false,
        mercOpen: false,
        spawnTimer: 1.5,
        startTime: performance.now()
      };

      $('powerLabel').textContent = hero.powerLabel;
      $('rideLabel').textContent = rideDef.icon;
      C.World3D.zoomOffset = 0;
      C.World3D.applyZoom();
      this.selectWeapon(0, true);

      $('homeScreen').classList.remove('active');
      closeAllModals();
      await this.loadZone(1);
    },

    async loadZone(zoneNum) {
      const s = this.state;
      s.zone = zoneNum;
      s.zoneKills = 0;
      s.zoneTarget = Math.min(18, 7 + zoneNum * 2);
      s.midGiftGiven = false;
      s.bossSpawned = false;
      s.bossDefeated = false;
      s.mercOpen = false;
      s.spawnTimer = 1.0;

      const loc = C.LOCATIONS[s.locIdx % C.LOCATIONS.length];
      const hi = C.Storage.data.lang === 'hi';

      $('loadingOverlay').classList.add('active');
      $('loadingText').textContent = `ZONE #${zoneNum} — ${hi ? loc.nameHi : loc.name}`;
      $('bossBarWrap').classList.remove('active');

      C.World3D.buildOpenWorld(loc.id, s.baseSeed + '-Z' + zoneNum);
      C.World3D.setRideVisual(s.seasonId, s.riding);

      // Reset Player near center-south facing north across open world
      this.player.x = 0;
      this.player.z = 6;
      this.player.y = s.riding ? 2.15 : 1.68;
      this.player.yaw = 0;
      this.player.pitch = 0;

      this.enemies = [];
      this.boss = null;
      this.summonedBeast = null;

      // Always spawn upgradable Robot-Turtle Combat Companion!
      this.robotSprite = await C.World3D.createCharacterBillboard('turtle', 2.2, 5.2, {
        auraColor: 0x38e8ff,
        hover: true,
        scale: 1.5
      });

      // Spawn initial 360° wave of diverse villains
      for (let i = 0; i < 5; i++) {
        await this.spawnRandomVillain();
      }

      $('loadingOverlay').classList.remove('active');
      $('hud').classList.add('active');
      $('hudGate').textContent = 'ZONE #' + zoneNum;
      $('hudLocation').textContent = hi ? loc.nameHi : loc.name;
      this.updateHud();

      this.running = true;
      this.paused = false;
      this.showAlert(`⚔ Zone #${zoneNum}: ${hi ? loc.nameHi : loc.name} — 360° Battle!`);
    },

    /* ==================== UNLIMITED WEAPONS, BOMBS, RIDE & POWERS ==================== */
    selectWeapon(idx, silent) {
      if (!this.state) return;
      this.state.weaponIdx = idx % C.WEAPONS.length;
      const w = C.WEAPONS[this.state.weaponIdx];
      $('meleeIco').textContent = w.icon;
      $('weaponBanner').textContent = `${w.icon} ${C.Storage.data.lang === 'hi' ? w.nameHi : w.name} • ∞ FREE`;
      C.World3D.setHandWeapon(w.id);
      if (!silent) C.Audio.uiClick();
    },

    cycleWeapon() {
      if (!this.state) return;
      this.selectWeapon((this.state.weaponIdx + 1) % C.WEAPONS.length);
    },

    toggleRide() {
      if (!this.running || this.paused) return;
      const s = this.state;
      s.riding = !s.riding;
      C.World3D.setRideVisual(s.seasonId, s.riding);
      $('btnRide').classList.toggle('active-state', s.riding);
      C.Audio.rideToggle(s.riding);
      this.showAlert(this.t(s.riding ? 'rideOn' : 'rideOff'));
    },

    performMelee() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.meleeCd > 0) return;

      const w = C.WEAPONS[s.weaponIdx];
      const furyMult = s.furyTimer > 0 ? 1.85 : 1.0;
      s.meleeCd = w.cooldown * (s.furyTimer > 0 ? 0.65 : 1.0);

      C.World3D.triggerSwing();
      C.Audio.meleeSwing(w.id);

      const lookX = -Math.sin(this.player.yaw);
      const lookZ = -Math.cos(this.player.yaw);
      let hitAny = false;

      // Check all enemies in wide cleave arc in front of Hero
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const en = this.enemies[i];
        const dx = en.x - this.player.x;
        const dz = en.z - this.player.z;
        const dist = Math.hypot(dx, dz);
        if (dist <= w.range + (en.isBoss ? 1.5 : 0.4)) {
          const dot = dist > 0.01 ? (dx * lookX + dz * lookZ) / dist : 1;
          if (dot > (1 - w.cleave) || dist < 2.1) {
            const dmg = Math.round(w.damage * s.dmgMult * furyMult);
            this.damageEnemy(en, dmg, w.knockback, true);
            hitAny = true;
          }
        }
      }

      if (hitAny) {
        C.World3D.triggerShake(0.18, 0.14);
      }
    },

    fireGun() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.fireCd > 0) return;

      const isSuper = s.furyTimer > 0 || s.rapidTimer > 0;
      s.fireCd = isSuper ? 0.11 : 0.19;
      C.World3D.triggerRecoil();
      C.Audio.gunShot(s.multiShot);

      // Forward direction from camera (yaw + pitch)
      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(C.World3D.camera.quaternion).normalize();

      // Gentle auto-aim assist toward closest enemy near crosshair
      let bestTarget = null, bestDot = 0.88;
      for (let i = 0; i < this.enemies.length; i++) {
        const en = this.enemies[i];
        const toE = new THREE.Vector3(en.x - this.player.x, (en.flying ? 2.4 : 1.5) - this.player.y, en.z - this.player.z);
        const d = toE.length();
        if (d < 46) {
          toE.normalize();
          const dot = dir.dot(toE);
          if (dot > bestDot) { bestDot = dot; bestTarget = toE; }
        }
      }
      if (bestTarget) dir.lerp(bestTarget, 0.55).normalize();

      const count = s.multiShot + (isSuper ? 1 : 0);
      const dmg = Math.round(26 * s.dmgMult * (s.furyTimer > 0 ? 1.85 : 1));
      const speed = 44;

      for (let i = 0; i < count; i++) {
        const spread = (i - (count - 1) / 2) * 0.065;
        const shotDir = dir.clone();
        shotDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), spread);
        C.World3D.spawnProjectile(
          this.player.x + shotDir.x * 0.8,
          this.player.y - 0.12 + shotDir.y * 0.5,
          this.player.z + shotDir.z * 0.8,
          shotDir.x * speed, shotDir.y * speed, shotDir.z * speed,
          isSuper ? 0xf5c451 : 0x38e8ff,
          false, false, dmg, 0
        );
      }
    },

    throwBomb() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.bombCd > 0) return;

      s.bombCd = s.furyTimer > 0 ? 0.65 : 1.25; // Always free & unlimited!
      C.World3D.triggerSwing();
      C.Audio.bombThrow();

      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(C.World3D.camera.quaternion).normalize();
      const speed = 24;
      const dmg = Math.round(s.bombDmg * s.dmgMult * (s.furyTimer > 0 ? 1.65 : 1));

      C.World3D.spawnProjectile(
        this.player.x + dir.x * 0.8,
        this.player.y,
        this.player.z + dir.z * 0.8,
        dir.x * speed,
        Math.max(4.5, dir.y * speed + 6.5),
        dir.z * speed,
        0xff3b5c,
        false, true, dmg, s.bombRadius
      );
    },

    triggerRadarPing() {
      if (!this.running || this.paused) return;
      this.state.radarTimer = 8;
      C.Audio.radarPulse();
      this.showAlert(this.t('radarPing'));
    },

    async triggerHeroPower() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.powerCd > 0) return;

      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      s.powerCd = 8.5; // Fast recharge, completely free!
      C.Audio.power();
      this.showAlert(`${hero.name}: ${this.t('powerReady')}`);

      const type = hero.powerType;
      if (type === 'heal') {
        s.hp = Math.min(s.maxHp, s.hp + 70);
        s.shieldHp = Math.min(120, s.shieldHp + 40);
        this.spawnDamagePop(window.innerWidth * 0.5, window.innerHeight * 0.45, '+70 HP', 'heal');
      } else if (type === 'shield') {
        s.shieldHp = Math.min(150, s.shieldHp + 90);
        this.aoeBlast(this.player.x, this.player.z, 10, Math.round(70 * s.dmgMult), 0x38e8ff);
      } else if (type === 'rapidfire') {
        s.rapidTimer = 7;
      } else if (type === 'fury') {
        s.fury = 100;
        this.activateFury();
      } else if (type === 'airstrike') {
        // Drop 4 explosive strikes around nearest enemies
        for (let i = 0; i < 4; i++) {
          const target = this.enemies[i % Math.max(1, this.enemies.length)];
          const tx = target ? target.x : this.player.x + (Math.random() - 0.5) * 16;
          const tz = target ? target.z : this.player.z + (Math.random() - 0.5) * 16;
          setTimeout(() => {
            if (this.running) this.aoeBlast(tx, tz, 8.5, Math.round(125 * s.dmgMult), 0xff5a36);
          }, i * 160);
        }
      } else if (type === 'shockwave') {
        this.aoeBlast(this.player.x, this.player.z, 15, Math.round(145 * s.dmgMult), 0xf5c451);
      } else if (type.startsWith('beast_')) {
        const bId = type.replace('beast_', '');
        this.aoeBlast(this.player.x, this.player.z, 13, Math.round(115 * s.dmgMult), 0xff962e);
        if (this.summonedBeast && this.summonedBeast.bb) this.summonedBeast.bb.group.visible = false;
        const bb = await C.World3D.createCharacterBillboard(bId, this.player.x, this.player.z, {
          auraColor: 0xff962e,
          hover: bId === 'pakshi' || bId === 'turtle'
        });
        this.summonedBeast = { bb, timer: 11, fireTimer: 0.4, angle: 0 };
      }
    },

    activateFury() {
      const s = this.state;
      s.furyTimer = 10;
      s.fury = 100;
      C.Audio.furyActivate();
      C.World3D.triggerShake(0.32, 0.25);
      this.showAlert(this.t('furyOn'));
    },

    aoeBlast(x, z, radius, dmg, color) {
      C.World3D.spawnExplosion(x, 0.8, z, radius, color || 0xff6b24);
      C.Audio.bombExplode();
      C.World3D.triggerShake(0.38, 0.28);

      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const en = this.enemies[i];
        if (Math.hypot(en.x - x, en.z - z) <= radius + (en.isBoss ? 1.8 : 0.6)) {
          this.damageEnemy(en, dmg, 5.2, true);
        }
      }
    },

    /* ==================== ENEMY & MEGA BOSS SPAWNING ==================== */
    async spawnRandomVillain() {
      const s = this.state;
      const spec = C.VILLAINS[Math.floor(Math.random() * C.VILLAINS.length)];
      const ang = Math.random() * Math.PI * 2;
      const dist = 22 + Math.random() * 24;
      const x = Math.max(-55, Math.min(55, this.player.x + Math.cos(ang) * dist));
      const z = Math.max(-55, Math.min(55, this.player.z + Math.sin(ang) * dist));

      const hpScale = 1 + (s.zone - 1) * 0.22;
      const vis = await C.World3D.createVillainVisual(spec, x, z, false);
      this.enemies.push({
        spec,
        name: spec.name,
        isBoss: false,
        flying: !!spec.flying,
        ranged: !!spec.ranged,
        x, z,
        hp: Math.round(spec.hp * hpScale),
        maxHp: Math.round(spec.hp * hpScale),
        speed: spec.speed + Math.min(1.6, s.zone * 0.12),
        dmg: Math.round(spec.dmg * (1 + (s.zone - 1) * 0.1)),
        range: spec.range,
        attackCd: 1.0 + Math.random() * 0.8,
        vis
      });
    },

    async spawnMegaBoss() {
      const s = this.state;
      s.bossSpawned = true;
      const bossSpec = C.BOSSES[(s.zone - 1) % C.BOSSES.length];
      const ang = this.player.yaw;
      const x = Math.max(-48, Math.min(48, this.player.x - Math.sin(ang) * 26));
      const z = Math.max(-48, Math.min(48, this.player.z - Math.cos(ang) * 26));

      const hp = Math.round(bossSpec.hp * (1 + (s.zone - 1) * 0.28));
      const vis = await C.World3D.createVillainVisual(bossSpec, x, z, true);

      const bossObj = {
        spec: bossSpec,
        name: bossSpec.name,
        isBoss: true,
        flying: bossSpec.type === 'drone',
        ranged: !!bossSpec.ranged,
        x, z,
        hp, maxHp: hp,
        speed: bossSpec.speed + Math.min(1.4, s.zone * 0.1),
        dmg: Math.round(bossSpec.dmg * (1 + (s.zone - 1) * 0.12)),
        range: bossSpec.ranged ? 18 : 3.2,
        attackCd: 1.2,
        vis
      };
      this.enemies.push(bossObj);
      this.boss = bossObj;

      $('bossName').textContent = '☠ ' + bossSpec.name;
      $('bossHpFill').style.width = '100%';
      $('bossBarWrap').classList.add('active');
      C.Audio.bossRoar();
      C.World3D.triggerShake(0.45, 0.45);
      this.showAlert(this.t('bossAlert'));
    },

    damageEnemy(en, dmg, knockback, isCrit) {
      if (!en || en.hp <= 0) return;
      en.hp -= dmg;
      C.Audio.enemyHit(isCrit);

      // Push enemy back on hit
      if (knockback) {
        const dx = en.x - this.player.x;
        const dz = en.z - this.player.z;
        const d = Math.hypot(dx, dz) || 1;
        const pushed = C.World3D.resolveMove(en.x, en.z, en.x + (dx / d) * knockback * (en.isBoss ? 0.35 : 0.75), en.z + (dz / d) * knockback * (en.isBoss ? 0.35 : 0.75), 0.7);
        en.x = pushed.x; en.z = pushed.z;
      }

      // Project enemy world position to screen for floating Damage Number
      const pos3 = new THREE.Vector3(en.x, en.isBoss ? 3.2 : 2.1, en.z);
      pos3.project(C.World3D.camera);
      if (pos3.z < 1) {
        const sx = (pos3.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-pos3.y * 0.5 + 0.5) * window.innerHeight;
        this.spawnDamagePop(sx, sy, '-' + dmg + (isCrit && dmg >= 60 ? '!' : ''), isCrit && dmg >= 60 ? 'crit' : '');
      }

      // Update 3D Health Bar
      if (en.vis && en.vis.hpBar) {
        en.vis.hpBar.fill.scale.x = Math.max(0.001, en.hp / en.maxHp);
      }
      if (en.isBoss) {
        $('bossHpFill').style.width = `${Math.max(0, (en.hp / en.maxHp) * 100)}%`;
      }

      if (en.hp <= 0) {
        this.killEnemy(en);
      }
    },

    killEnemy(en) {
      const s = this.state;
      C.World3D.spawnExplosion(en.x, 1.2, en.z, en.isBoss ? 8 : 3.2, en.isBoss ? 0xf5c451 : 0xff4b6e);
      C.Audio.enemyDeath();

      if (en.vis && en.vis.group) C.World3D.worldGroup.remove(en.vis.group);
      const idx = this.enemies.indexOf(en);
      if (idx >= 0) this.enemies.splice(idx, 1);

      // Update Combo, Fury & Stats
      s.combo++;
      s.comboTimer = 5.5;
      s.runKills++;
      s.zoneKills++;
      s.runShards += en.isBoss ? 65 : 12;
      C.Storage.data.kills = (C.Storage.data.kills || 0) + 1;

      if (s.furyTimer <= 0) {
        s.fury = Math.min(100, s.fury + (en.isBoss ? 50 : 18));
        if (s.fury >= 100) this.activateFury();
      }

      // DROP UNIQUE POWER ORB ON EVERY SINGLE VILLAIN KILL!
      const drop = C.LOOT_DROPS[Math.floor(Math.random() * C.LOOT_DROPS.length)];
      C.World3D.spawnLootOrb(en.x, en.z, drop);

      // Mid-Zone Surprise White Jinn Merc Gift!
      if (!en.isBoss && !s.midGiftGiven && s.zoneKills >= Math.floor(s.zoneTarget / 2)) {
        s.midGiftGiven = true;
        setTimeout(() => {
          if (this.running && !this.paused) this.openMercModal(false);
        }, 450);
      }

      // Trigger Mega Boss when Wave quota completed
      if (!en.isBoss && !s.bossSpawned && s.zoneKills >= s.zoneTarget) {
        this.spawnMegaBoss();
      }

      // Mega Boss Defeated -> Spawn White Jinn Merc Portal for Next World!
      if (en.isBoss) {
        this.boss = null;
        s.bossDefeated = true;
        $('bossBarWrap').classList.remove('active');
        this.showAlert(this.t('zoneClear'));
        C.Audio.mercChime();
        C.World3D.spawnMercPortal(en.x, en.z);
        // Drop 2 extra bonus orbs
        C.World3D.spawnLootOrb(en.x + 2, en.z, C.LOOT_DROPS[3]); // Robot Core Up
        C.World3D.spawnLootOrb(en.x - 2, en.z, C.LOOT_DROPS[5]); // Heal
      }
    },

    spawnDamagePop(x, y, text, cls) {
      const layer = $('floatingDamageLayer');
      if (!layer) return;
      const el = document.createElement('div');
      el.className = 'dmg-pop ' + (cls || '');
      el.style.left = Math.max(20, Math.min(window.innerWidth - 20, x)) + 'px';
      el.style.top = Math.max(30, Math.min(window.innerHeight - 30, y)) + 'px';
      el.textContent = text;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 760);
    },

    /* ==================== MAIN 60 FPS GAME LOOP ==================== */
    loop(now) {
      requestAnimationFrame((t) => this.loop(t));
      const dt = Math.min(0.05, Math.max(0.001, (now - (this.lastTime || now)) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      this.fpsFrames++;
      this.fpsAccum += dt;
      if (this.fpsAccum >= 0.6) {
        const fEl = $('hudFps');
        if (fEl) fEl.textContent = Math.round(this.fpsFrames / this.fpsAccum) + ' FPS';
        this.fpsFrames = 0;
        this.fpsAccum = 0;
      }

      if (!this.running || this.paused || !this.state) return;

      this.updatePlayer(dt);
      this.updateProjectiles(dt);
      this.updateEnemies(dt);
      this.updateCompanionsAndPickups(dt);
      this.updateHud();
      this.drawMiniMap();

      if ($('fullMapOverlay').classList.contains('active')) {
        this.drawFullMap();
      }

      C.World3D.update(dt, this.elapsed, this.player);
    },

    updatePlayer(dt) {
      const s = this.state;
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const rideDef = C.RIDES[s.seasonId] || C.RIDES.cdb;
      const k = this.input.keys;

      if (k['ArrowLeft']) this.rotateCamera(2.2 * dt, 0);
      if (k['ArrowRight']) this.rotateCamera(-2.2 * dt, 0);

      let fwd = this.input.fwd;
      let strafe = this.input.strafe;
      if (k['KeyW'] || k['ArrowUp']) fwd += 1;
      if (k['KeyS'] || k['ArrowDown']) fwd -= 1;
      if (k['KeyD']) strafe += 1;
      if (k['KeyA']) strafe -= 1;
      const mag = Math.hypot(fwd, strafe);
      if (mag > 1) { fwd /= mag; strafe /= mag; }

      const wantSprint = (this.input.sprint || k['ShiftLeft'] || k['ShiftRight']) && mag > 0.15;
      const sprinting = wantSprint && (s.riding || s.stamina > 3);

      // Riding automatically recharges hero stamina!
      if (s.riding) {
        s.stamina = Math.min(s.maxStamina, s.stamina + dt * 28);
      } else if (sprinting) {
        s.stamina = Math.max(0, s.stamina - dt * 18);
      } else {
        s.stamina = Math.min(s.maxStamina, s.stamina + dt * 18);
      }

      const baseSpd = 6.2 * (hero.speedMod || 1) * (1 + s.speedBonus) * (s.furyTimer > 0 ? 1.18 : 1);
      const speed = s.riding ? baseSpd * rideDef.speedMult : (sprinting ? baseSpd * 1.48 : baseSpd);

      const sinY = Math.sin(this.player.yaw);
      const cosY = Math.cos(this.player.yaw);
      const dx = (-sinY * fwd + cosY * strafe) * speed * dt;
      const dz = (-cosY * fwd - sinY * strafe) * speed * dt;

      const moved = C.World3D.resolveMove(this.player.x, this.player.z, this.player.x + dx, this.player.z + dz, 0.7);
      this.player.x = moved.x;
      this.player.z = moved.z;

      const targetH = s.riding ? 2.18 : 1.68;
      this.player.y += (targetH - this.player.y) * Math.min(1, dt * 8);
      let bob = 0;
      if (mag > 0.15) {
        this.player.bobPhase += dt * (s.riding ? 14 : (sprinting ? 11 : 7.5));
        bob = Math.sin(this.player.bobPhase) * (s.riding ? 0.03 : 0.06);
      }

      const cam = C.World3D.camera;
      cam.position.set(this.player.x, this.player.y + bob, this.player.z);
      cam.rotation.order = 'YXZ';
      cam.rotation.y = this.player.yaw;
      cam.rotation.x = this.player.pitch;

      // Hold-to-fire automatic weapon
      if (this.input.firing || k['Space']) this.fireGun();

      // Timers
      if (s.meleeCd > 0) s.meleeCd = Math.max(0, s.meleeCd - dt);
      if (s.fireCd > 0) s.fireCd = Math.max(0, s.fireCd - dt);
      if (s.bombCd > 0) s.bombCd = Math.max(0, s.bombCd - dt);
      if (s.powerCd > 0) s.powerCd = Math.max(0, s.powerCd - dt);
      if (s.rapidTimer > 0) s.rapidTimer = Math.max(0, s.rapidTimer - dt);
      if (s.radarTimer > 0) s.radarTimer = Math.max(0, s.radarTimer - dt);
      if (s.invuln > 0) s.invuln = Math.max(0, s.invuln - dt);

      if (s.comboTimer > 0) {
        s.comboTimer -= dt;
        if (s.comboTimer <= 0) s.combo = 0;
      }

      if (s.furyTimer > 0) {
        s.furyTimer = Math.max(0, s.furyTimer - dt);
        s.fury = (s.furyTimer / 10) * 100;
      }
    },

    updateProjectiles(dt) {
      const list = C.World3D.projectiles;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life -= dt;
        if (p.isBomb) p.vy -= 18 * dt; // Gravity arc for thrown bombs
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.mesh.position.set(p.x, p.y, p.z);

        let remove = p.life <= 0;

        // Bomb hits ground -> BOOM!
        if (p.isBomb && p.y <= 0.35) {
          this.aoeBlast(p.x, p.z, p.blastRadius, p.dmg, 0xff5a36);
          remove = true;
        } else if (!p.isEnemy) {
          // Player bullet / bomb vs Enemies
          for (let j = this.enemies.length - 1; j >= 0; j--) {
            const en = this.enemies[j];
            const hitR = en.isBoss ? 2.4 : 1.35;
            if (Math.hypot(p.x - en.x, p.z - en.z) < hitR && Math.abs(p.y - (en.flying ? 2.4 : 1.5)) < (en.isBoss ? 3.2 : 1.9)) {
              if (p.isBomb) {
                this.aoeBlast(p.x, p.z, p.blastRadius, p.dmg, 0xff5a36);
              } else {
                this.damageEnemy(en, p.dmg, 0.8, false);
              }
              remove = true;
              break;
            }
          }
        } else {
          // Enemy laser/plasma vs Player
          if (Math.hypot(p.x - this.player.x, p.z - this.player.z) < 1.15 && Math.abs(p.y - this.player.y) < 1.3) {
            this.damagePlayer(p.dmg, 'Enemy Plasma Hit!');
            remove = true;
          }
        }

        if (remove) {
          C.World3D.worldGroup.remove(p.mesh);
          list.splice(i, 1);
        }
      }
    },

    updateEnemies(dt) {
      const s = this.state;

      // Keep action lively until Boss appears
      if (!s.bossSpawned && this.enemies.length < 6) {
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          s.spawnTimer = 2.6;
          this.spawnRandomVillain();
        }
      }

      // 360° Danger Edge Arrows Calculation
      let showTop = false, showBot = false, showLeft = false, showRight = false;
      const fwdX = -Math.sin(this.player.yaw);
      const fwdZ = -Math.cos(this.player.yaw);
      const rightX = Math.cos(this.player.yaw);
      const rightZ = -Math.sin(this.player.yaw);
      let nearestDanger = 999;

      for (let i = 0; i < this.enemies.length; i++) {
        const en = this.enemies[i];
        const dx = this.player.x - en.x;
        const dz = this.player.z - en.z;
        const dist = Math.hypot(dx, dz) || 1;
        if (dist < nearestDanger) nearestDanger = dist;

        // Move toward player (stop slightly back if ranged)
        const desired = en.ranged ? Math.min(en.range * 0.65, 11) : 1.5;
        if (dist > desired) {
          const next = C.World3D.resolveMove(en.x, en.z, en.x + (dx / dist) * en.speed * dt, en.z + (dz / dist) * en.speed * dt, 0.75);
          en.x = next.x;
          en.z = next.z;
        }

        // Update 3D position, rotation & rotor animation
        const grp = en.vis.group;
        grp.position.set(en.x, en.flying ? Math.sin(this.elapsed * 4 + i) * 0.35 : 0, en.z);
        if (!en.vis.isBillboard) {
          grp.rotation.y = Math.atan2(dx, dz);
        }
        if (grp.userData && grp.userData.rotor) {
          grp.userData.rotor.rotation.z = this.elapsed * 9;
        }
        if (en.vis.hpBar) {
          en.vis.hpBar.group.lookAt(C.World3D.camera.position);
        }

        // Enemy Attack (Melee or Ranged Plasma)
        en.attackCd -= dt;
        if (en.attackCd <= 0) {
          if (en.ranged && dist <= en.range) {
            en.attackCd = en.isBoss ? 1.45 : 2.3;
            const aimX = dx / dist, aimZ = dz / dist;
            const py = en.flying ? 2.4 : 1.75;
            C.World3D.spawnProjectile(
              en.x + aimX, py, en.z + aimZ,
              aimX * 19, ((this.player.y - 0.15) - py) * (19 / dist), aimZ * 19,
              en.spec.accent || 0xff3b5c, true, false, en.dmg, 0
            );
          } else if (dist <= (en.isBoss ? 3.0 : 2.2)) {
            en.attackCd = 1.25;
            this.damagePlayer(en.dmg, `${en.name} struck you!`);
          }
        }

        // Edge Danger Indicator for close threats behind/beside Hero
        if (dist < 22) {
          const rx = -dx / dist, rz = -dz / dist;
          const dotFwd = rx * fwdX + rz * fwdZ;
          const dotRight = rx * rightX + rz * rightZ;
          if (dotFwd < 0.35) {
            if (dotFwd < -0.5) showBot = true;
            else if (dotRight > 0) showRight = true;
            else showLeft = true;
          } else if (dist < 7) {
            showTop = true;
          }
        }
      }

      $('arrowTop').classList.toggle('show', showTop);
      $('arrowBottom').classList.toggle('show', showBot);
      $('arrowLeft').classList.toggle('show', showLeft);
      $('arrowRight').classList.toggle('show', showRight);

      // Vignette glow (Gold in Fury, Red when enemies close)
      if (s.furyTimer > 0) {
        $('dangerVignette').style.boxShadow = 'inset 0 0 95px rgba(245, 196, 81, 0.38)';
      } else {
        const threat = Math.max(0, Math.min(1, 1 - (nearestDanger - 2) / 12));
        $('dangerVignette').style.boxShadow = `inset 0 0 90px rgba(255, 24, 60, ${(threat * 0.48).toFixed(2)})`;
      }
    },

    updateCompanionsAndPickups(dt) {
      const s = this.state;

      // 1. Upgradable Robot-Turtle Companion (Orbits Hero & Auto-Fires Lasers!)
      if (this.robotSprite) {
        const ang = this.elapsed * 1.9;
        const rx = this.player.x + Math.cos(ang) * 2.5;
        const rz = this.player.z + Math.sin(ang) * 2.5;
        this.robotSprite.group.position.set(rx, 0, rz);

        s.robotFireTimer -= dt;
        if (s.robotFireTimer <= 0 && this.enemies.length > 0) {
          let target = null, minD = 26 + s.robotPower * 3;
          for (const en of this.enemies) {
            const d = Math.hypot(en.x - rx, en.z - rz);
            if (d < minD) { minD = d; target = en; }
          }
          if (target) {
            s.robotFireTimer = Math.max(0.28, 1.15 - s.robotPower * 0.12);
            const dx = target.x - rx, dz = target.z - rz;
            const d = Math.hypot(dx, dz) || 1;
            const dmg = Math.round(18 + s.robotPower * 9);
            C.Audio.robotLaser();
            C.World3D.spawnProjectile(rx, 1.5, rz, (dx / d) * 38, ((target.flying ? 2.4 : 1.4) - 1.5) * (38 / d), (dz / d) * 38, 0x2ee59d, false, false, dmg, 0);
          }
        }
      }

      // 2. Summoned Season Beast (Jwaala / Pakshi / Bhaalu)
      if (this.summonedBeast) {
        const b = this.summonedBeast;
        b.timer -= dt;
        b.angle -= dt * 2.5;
        const bx = this.player.x + Math.cos(b.angle) * 3.4;
        const bz = this.player.z + Math.sin(b.angle) * 3.4;
        b.bb.group.position.set(bx, 0, bz);
        b.fireTimer -= dt;
        if (b.fireTimer <= 0 && this.enemies.length > 0) {
          b.fireTimer = 0.45;
          const t = this.enemies[0];
          const dx = t.x - bx, dz = t.z - bz, d = Math.hypot(dx, dz) || 1;
          C.World3D.spawnProjectile(bx, 1.6, bz, (dx / d) * 36, 0, (dz / d) * 36, 0xff962e, false, false, Math.round(35 * s.dmgMult), 0);
        }
        if (b.timer <= 0) {
          b.bb.group.visible = false;
          this.summonedBeast = null;
        }
      }

      // 3. Collect Villain Kill Loot Orbs (Magnetic pull when close!)
      const hi = C.Storage.data.lang === 'hi';
      for (let i = C.World3D.lootOrbs.length - 1; i >= 0; i--) {
        const lo = C.World3D.lootOrbs[i];
        if (lo.collected) continue;
        const dx = this.player.x - lo.x, dz = this.player.z - lo.z;
        const d = Math.hypot(dx, dz);
        if (d < 7.5 && d > 0.1) {
          lo.x += (dx / d) * 14 * dt;
          lo.z += (dz / d) * 14 * dt;
          lo.grp.position.x = lo.x;
          lo.grp.position.z = lo.z;
        }
        if (d < 1.8) {
          lo.collected = true;
          C.World3D.worldGroup.remove(lo.grp);
          C.World3D.lootOrbs.splice(i, 1);
          lo.lootDef.apply(s);
          C.Audio.lootPickup();
          this.showAlert(hi ? lo.lootDef.labelHi : lo.lootDef.label);
        }
      }

      // 4. Open Secret Supply Chests
      for (const ch of C.World3D.chests) {
        if (!ch.opened && Math.hypot(ch.x - this.player.x, ch.z - this.player.z) < 2.5) {
          ch.opened = true;
          ch.grp.visible = false;
          s.robotPower += 1;
          s.runShards += 35;
          s.shieldHp = Math.min(140, s.shieldHp + 35);
          C.Audio.mercChime();
          this.showAlert('🎁 Secret Chest! Robot Lv UP + 35 Shards + Shield!');
        }
      }

      // 5. Touch White Jinn Merc Portal -> Choose Gift & Travel to Next Open World!
      if (s.bossDefeated && C.World3D.mercPortal && !s.mercOpen) {
        const mp = C.World3D.mercPortal;
        if (Math.hypot(mp.x - this.player.x, mp.z - this.player.z) < 3.2) {
          this.openMercModal(true);
        }
      }
    },

    damagePlayer(amount, reason) {
      const s = this.state;
      if (s.invuln > 0) return;
      s.invuln = 0.55;

      // Energy Shield absorbs damage first
      if (s.shieldHp > 0) {
        const absorb = Math.min(s.shieldHp, amount);
        s.shieldHp -= absorb;
        amount -= absorb;
      }
      if (amount > 0) s.hp = Math.max(0, s.hp - amount);

      C.Audio.damage();
      C.World3D.triggerShake(0.28, 0.22);

      if (s.hp <= 0) this.gameOver(reason);
    },

    /* ==================== WHITE JINN MERC GIFT MODAL ==================== */
    openMercModal(advanceZone) {
      const s = this.state;
      s.mercOpen = true;
      this.paused = true;
      this.input.firing = false;
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();

      C.Audio.mercChime();
      const hi = C.Storage.data.lang === 'hi';
      $('mercModalImg').src = C.CutoutLoader.getThumb('merc');

      if (advanceZone) {
        const bonus = 40 + s.zone * 15;
        s.runShards += bonus;
        C.Storage.data.shards += bonus;
        if (s.zone > C.Storage.data.bestGate) C.Storage.data.bestGate = s.zone;
        C.Storage.save();
        $('mercTitle').textContent = `Zone #${s.zone} Conquered! (+${bonus} Shards)`;
        $('mercQuote').textContent = this.t('mercGreet');
      } else {
        $('mercTitle').textContent = '✨ White Jinn Merc Surprise Gift!';
        $('mercQuote').textContent = this.t('midMercGreet');
      }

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
          C.Audio.lootPickup();
          card.apply(s);
          $('mercModal').classList.remove('active');
          s.mercOpen = false;
          if (advanceZone) {
            s.locIdx = (s.locIdx + 1) % C.LOCATIONS.length;
            this.loadZone(s.zone + 1);
          } else {
            this.paused = false;
            this.showAlert(`✨ Merc Gift Active: ${hi ? card.titleHi : card.titleEn}`);
          }
        };
        row.appendChild(div);
      });

      $('mercModal').classList.add('active');
    },

    /* ==================== PAUSE, GAME OVER & WARRIOR DNA ==================== */
    togglePause(shouldPause) {
      if (!this.running) return;
      this.paused = shouldPause;
      this.input.firing = false;
      if (this.paused) {
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        $('endTitle').textContent = this.t('pausedTitle');
        $('endTitle').style.color = 'var(--gold)';
        $('endReason').textContent = `Zone #${this.state.zone} • Robot Lv ${this.state.robotPower} • Shards +${this.state.runShards}`;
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
      this.input.firing = false;
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();

      const s = this.state;
      C.Storage.data.shards += s.runShards;
      if (s.zone - 1 > C.Storage.data.bestGate) C.Storage.data.bestGate = s.zone - 1;
      C.Storage.save();

      $('endTitle').textContent = this.t('caughtTitle');
      $('endTitle').style.color = 'var(--crimson)';
      $('endReason').textContent = reason;
      $('btnResume').classList.add('hidden');
      this.fillDnaCard();
      $('endModal').classList.add('active');

      if (C.Extras && C.Extras.onGameOver) C.Extras.onGameOver(s);
    },

    fillDnaCard() {
      const s = this.state;
      const secs = Math.max(1, Math.round((performance.now() - s.startTime) / 1000));
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const rank = s.zone >= 5 ? 'Chakravyuh Emperor' : (s.runKills >= 20 ? 'Astra Destroyer' : 'Open-World Warrior');
      $('dnaRank').textContent = rank;
      $('dnaStats').innerHTML = `
        Hero: <strong>${hero.name}</strong> • Zone: <strong>#${s.zone}</strong><br/>
        Villains Defeated: <strong>${s.runKills}</strong> • Robot Lv: <strong>${s.robotPower}</strong><br/>
        Time: <strong>${secs}s</strong> • Shards: <strong>+${s.runShards}</strong>
      `;
    },

    returnHome() {
      this.running = false;
      this.paused = false;
      this.input.firing = false;
      closeAllModals();
      $('hud').classList.remove('active');
      $('bossBarWrap').classList.remove('active');
      $('homeScreen').classList.add('active');
      $('dangerVignette').style.boxShadow = 'none';
      this.updateLobbyStats();
    },

    /* ==================== HUD & ALERTS ==================== */
    updateHud() {
      const s = this.state;
      $('hpFill').style.width = `${Math.max(0, Math.min(100, (s.hp / s.maxHp) * 100))}%`;
      $('staminaFill').style.width = `${Math.max(0, Math.min(100, (s.stamina / s.maxStamina) * 100))}%`;
      $('furyFill').style.width = `${Math.max(0, Math.min(100, s.fury))}%`;

      if (s.bossDefeated) {
        $('hudObjective').textContent = '✨ Reach White Jinn Merc Portal!';
        $('hudObjective').style.color = '#38e8ff';
      } else if (s.bossSpawned) {
        $('hudObjective').textContent = '☠ DEFEAT MEGA BOSS!';
        $('hudObjective').style.color = '#ff5a7e';
      } else {
        $('hudObjective').textContent = `${this.t('waveProg')}: ${s.zoneKills}/${s.zoneTarget} • 🐢Lv${s.robotPower}`;
        $('hudObjective').style.color = 'var(--gold-soft)';
      }

      $('hudCombo').textContent = s.combo > 1 ? `🔥 ${s.combo}x` : '';
      $('btnPower').style.opacity = s.powerCd > 0 ? '0.52' : '1';
    },

    showAlert(msg) {
      const b = $('alertBanner');
      if (!b) return;
      b.textContent = msg;
      b.classList.add('show');
      clearTimeout(this._alertTo);
      this._alertTo = setTimeout(() => b.classList.remove('show'), 2600);
    },

    /* ==================== 360° OPEN-WORLD LIVE RADAR & PINCH-ZOOM MAP ==================== */
    drawRadarOnCanvas(ctx, w, h, zoom, panX, panY) {
      ctx.fillStyle = '#060c18';
      ctx.fillRect(0, 0, w, h);

      const R = C.World3D.arenaRadius;
      const scale = (Math.min(w, h) * 0.44 * zoom) / R;
      const cx = w / 2 + panX;
      const cy = h / 2 + panY;

      // Radar boundary rings
      ctx.strokeStyle = 'rgba(56, 232, 255, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, R * scale, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.beginPath(); ctx.arc(cx, cy, R * scale * 0.5, 0, Math.PI * 2); ctx.stroke();

      // River strip if present
      if (C.World3D.riverMesh) {
        ctx.fillStyle = 'rgba(22, 139, 184, 0.35)';
        ctx.fillRect(cx - 5.5 * scale, cy - R * scale, 11 * scale, R * 2 * scale);
      }

      // Obstacles (trees/houses/buildings)
      ctx.fillStyle = 'rgba(130, 165, 210, 0.35)';
      for (const c of C.World3D.colliders) {
        ctx.beginPath();
        ctx.arc(cx + c.x * scale, cy + c.z * scale, Math.max(1.5, c.r * scale), 0, Math.PI * 2);
        ctx.fill();
      }

      // Secret Chests
      ctx.fillStyle = '#f5c451';
      for (const ch of C.World3D.chests) {
        if (!ch.opened) ctx.fillRect(cx + ch.x * scale - 2.5, cy + ch.z * scale - 2.5, 5, 5);
      }

      // Loot Power Orbs
      ctx.fillStyle = '#2ee59d';
      for (const lo of C.World3D.lootOrbs) {
        if (!lo.collected) {
          ctx.beginPath(); ctx.arc(cx + lo.x * scale, cy + lo.z * scale, 2.8, 0, Math.PI * 2); ctx.fill();
        }
      }

      // White Jinn Merc Portal
      if (C.World3D.mercPortal && C.World3D.mercPortal.grp.visible) {
        ctx.fillStyle = '#38e8ff';
        ctx.beginPath();
        ctx.arc(cx + C.World3D.mercPortal.x * scale, cy + C.World3D.mercPortal.z * scale, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // ALL Threats / Villains / Boss (Live 360° warning dots!)
      for (const en of this.enemies) {
        ctx.fillStyle = en.isBoss ? '#ffe36b' : '#ff2b55';
        ctx.beginPath();
        ctx.arc(cx + en.x * scale, cy + en.z * scale, en.isBoss ? 5.5 : 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Player Directional Arrow
      const px = cx + this.player.x * scale;
      const py = cy + this.player.z * scale;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-this.player.yaw);
      ctx.fillStyle = '#2ee59d';
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(4.2, 4.5);
      ctx.lineTo(-4.2, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },

    drawMiniMap() {
      const c = $('miniMapCanvas');
      if (!c) return;
      this.drawRadarOnCanvas(c.getContext('2d'), c.width, c.height, 1.0, 0, 0);
    },

    toggleFullMap() {
      if (!this.running) return;
      const ov = $('fullMapOverlay');
      const open = !ov.classList.contains('active');
      ov.classList.toggle('active', open);
      this.paused = open;
      if (open) {
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        const c = $('fullMapCanvas');
        c.width = c.clientWidth || window.innerWidth - 24;
        c.height = c.clientHeight || window.innerHeight - 90;
        this.drawFullMap();
      }
    },

    drawFullMap() {
      const c = $('fullMapCanvas');
      if (!c) return;
      this.drawRadarOnCanvas(c.getContext('2d'), c.width, c.height, this.mapZoom, this.mapPanX, this.mapPanY);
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
          this.mapPinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        } else if (e.touches.length === 1) {
          this.mapDrag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
      }, { passive: true });

      fc.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (e.touches.length === 2 && this.mapPinchDist) {
          const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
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
