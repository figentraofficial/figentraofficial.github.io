/* IntraEdit Pack 5B — packs/audio-sfx-pack.js
 * Complete Pro Audio, 200+ Copyright-Free SFX, 24+ Free Beats, Voiceover, TTS & Beat-Sync Studio
 * 1. 200+ Procedural Copyright-Free SFX (8 Categories × 25: Whoosh, Pop/UI, Comedy/Meme, Cinema/Boom, Horror, Tech/Glitch, Alerts/Cash, Nature/Foley)
 *    - 1-Tap Preview (▶) + 1-Tap Insert (+), Search, Favorites (♥), Recents (🕒) — 100% Offline WAV!
 * 2. 24 Copyright-Free Procedural BGM / Beats Loops (Lo-Fi, Trap, Phonk, Desi Dhol, Motivational, Tech, News, Suspense, Gaming, Chill...)
 * 3. Gallery Music Import (+ MP3/Audio), Extract Audio from Video, My Saved SFX (IndexedDB)
 * 4. Mic Voiceover Recorder + Text-to-Voice (TTS) Helper
 * 5. Beat-Sync Studio (Tap-to-Beat + Auto-Mark Beats by BPM across Timeline)
 * 6. Audio Mixer: Volume, Fade In/Out, Voice FX (Normal, Deep, Chipmunk, Robot, Radio, Echo) & Pitch
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.textContent = `
    .au-tabs { display:flex; gap:4px; overflow-x:auto; scrollbar-width:none; margin-bottom:7px; padding-bottom:2px; }
    .au-tabs::-webkit-scrollbar { display:none; }
    .au-tab { height:30px; padding:0 10px; border-radius:8px; border:1px solid #28344A; background:#1B2436; color:#94A3B8; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .au-tab.active { background:#14B8A6; border-color:#14B8A6; color:#042F2E; }
    .au-list { display:flex; flex-direction:column; gap:5px; max-height:160px; overflow-y:auto; padding-right:2px; }
    .au-row { display:flex; align-items:center; gap:6px; background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:5px 7px; }
    .au-play { width:28px; height:28px; border-radius:50%; border:none; background:#0F172A; color:#5EEAD4; font-size:12px; font-weight:900; display:grid; place-items:center; cursor:pointer; flex-shrink:0; }
    .au-play:active { background:#14B8A6; color:#042F2E; }
    .au-info { flex:1; min-width:0; }
    .au-nm { font-size:11.5px; font-weight:700; color:#F8FAFC; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .au-meta { font-size:9.5px; color:#94A3B8; }
    .au-add { height:27px; padding:0 10px; border-radius:7px; border:none; background:#EF4444; color:#FFF; font-size:11px; font-weight:800; cursor:pointer; flex-shrink:0; }
    .au-fav { width:26px; height:26px; border-radius:7px; border:1px solid #334155; background:#0F172A; color:#94A3B8; font-size:12px; display:grid; place-items:center; cursor:pointer; flex-shrink:0; }
    .au-fav.on { color:#F43F5E; border-color:#F43F5E; }
  `;
  document.head.appendChild(css);

  /* ==================== 2. WAV ENCODER & SYNTHESIS ENGINE (200+ SFX + 24 BEATS) ==================== */
  function encodeWav(smp, sr = 22050) {
    const len = smp.length, buf = new ArrayBuffer(44 + len * 2), dv = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); dv.setUint32(4, 36 + len * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true);
    dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, len * 2, true);
    for (let i = 0; i < len; i++) {
      const clamped = Math.max(-1, Math.min(1, smp[i]));
      dv.setInt16(44 + i * 2, clamped * 0x7FFF, true);
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  function synthSfxBlob(item) {
    const sr = 22050, dur = item.dur || 0.45, len = Math.max(1024, Math.floor(sr * dur));
    const smp = new Float32Array(len);
    const kind = item.synth, f0 = item.f0 || 320, f1 = item.f1 || 880, mod = item.mod || 1;
    let lp = 0, lp2 = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr, p = i / len, n = Math.random() * 2 - 1;
      const env = Math.sin(Math.min(1, p * 10) * Math.PI / 2) * Math.pow(1 - p, 1.35);
      let v = 0;
      if (kind === 'whoosh') {
        const cut = 0.04 + 0.34 * Math.sin(p * Math.PI) * mod;
        lp += cut * (n - lp); lp2 += cut * (lp - lp2);
        const sweep = Math.sin(2 * Math.PI * (f0 + (f1 - f0) * Math.sin(p * Math.PI)) * t) * 0.25;
        v = Math.tanh((lp2 * 2.5 + sweep) * Math.pow(Math.sin(p * Math.PI), 1.2) * 1.6) * 0.88;
      } else if (kind === 'pop') {
        const freq = f0 + (f1 - f0) * Math.pow(p, 0.7);
        v = Math.sin(2 * Math.PI * freq * t) * Math.pow(1 - p, 2.2) * 0.85 + n * Math.exp(-t * 90) * 0.2;
      } else if (kind === 'click') {
        v = (n * 0.55 + Math.sin(2 * Math.PI * f0 * t) * 0.55) * Math.exp(-t * (45 * mod));
      } else if (kind === 'boing') {
        const freq = f0 + Math.sin(2 * Math.PI * (9 * mod) * t) * (f1 * 0.35);
        v = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 3.8) * 0.82;
      } else if (kind === 'wah') {
        const step = Math.floor(p * 4);
        const fr = f0 * Math.pow(0.92, step) * (step === 3 ? (1 + 0.02 * Math.sin(24 * Math.PI * t)) : 1);
        v = Math.tanh((Math.sin(2 * Math.PI * fr * t) + 0.5 * Math.sin(4 * Math.PI * fr * t) + 0.25 * Math.sin(6 * Math.PI * fr * t)) * 1.25) * env * 0.72;
      } else if (kind === 'boom') {
        const fr = f0 * Math.exp(-t * (5.5 * mod)) + 32;
        v = Math.tanh((Math.sin(2 * Math.PI * fr * t) * Math.exp(-t * 2.8) * 1.65 + n * Math.exp(-t * 42) * 0.6) * 1.35) * 0.92;
      } else if (kind === 'riser') {
        const fr = f0 + (f1 - f0) * Math.pow(p, 2.2);
        lp += 0.14 * (n - lp);
        v = (Math.sin(2 * Math.PI * fr * t) * 0.48 + lp * 0.9) * Math.pow(p, 1.4) * 0.85;
      } else if (kind === 'horror') {
        const vib = Math.sin(2 * Math.PI * (6 * mod) * t) * 18;
        v = Math.tanh((Math.sin(2 * Math.PI * (f0 + vib) * t) * 0.5 + Math.sin(2 * Math.PI * (f0 * 1.06 + vib) * t) * 0.5 + Math.sin(2 * Math.PI * 58 * t) * 0.55 + n * 0.14) * 1.3) * env * 0.82;
      } else if (kind === 'glitch') {
        const blk = Math.floor(i / Math.max(40, Math.round(140 / mod)));
        const fr = f0 + ((blk * 173) % Math.max(80, f1));
        v = ((blk % 3 === 0) ? n * 0.65 : Math.sign(Math.sin(2 * Math.PI * fr * t)) * 0.42) * env;
      } else if (kind === 'laser') {
        const fr = f1 * Math.pow(1 - p, 1.8) + f0;
        v = Math.tanh((Math.sin(2 * Math.PI * fr * t) + 0.35 * Math.sin(4 * Math.PI * fr * t)) * 1.3) * env * 0.78;
      } else if (kind === 'chime') {
        const notes = [f0, f0 * 1.25, f0 * 1.5, f0 * 2];
        let s = 0;
        for (let k = 0; k < notes.length; k++) {
          const dt = t - k * (0.055 / mod);
          if (dt >= 0) s += Math.sin(2 * Math.PI * notes[k] * dt) * Math.exp(-dt * 5.2) * 0.36;
        }
        v = s;
      } else if (kind === 'coin') {
        const fr = p < 0.28 ? f0 : f1;
        v = (Math.sin(2 * Math.PI * fr * t) + 0.3 * Math.sin(4 * Math.PI * fr * t)) * Math.pow(1 - p, 1.7) * 0.72;
      } else if (kind === 'alarm') {
        const on = Math.floor(p * (6 * mod)) % 2 === 0;
        v = on ? (Math.sin(2 * Math.PI * f0 * t) * 0.6 + Math.sin(2 * Math.PI * f1 * t) * 0.3) * env : 0;
      } else if (kind === 'clap') {
        let sum = 0;
        for (let k = 0; k < 14; k++) {
          const dt = t - (k / 14) * (dur * 0.85);
          if (dt >= 0 && dt < 0.08) sum += n * Math.exp(-dt * 42) * 0.45;
        }
        v = Math.tanh(sum * 1.3) * Math.min(1, (1 - p) * 5);
      } else {
        // nature / rain / wind / thunder / ambience
        const cut = 0.03 + 0.14 * mod;
        lp += cut * (n - lp);
        const lfo = 0.65 + 0.35 * Math.sin(2 * Math.PI * (0.8 * mod) * t);
        v = (lp * 1.8 + Math.sin(2 * Math.PI * f0 * t) * 0.12) * lfo * Math.min(1, p * 6) * Math.min(1, (1 - p) * 6);
      }
      smp[i] = Math.max(-1, Math.min(1, v));
    }
    return encodeWav(smp, sr);
  }

  function synthBeatLoopBlob(beat) {
    const sr = 22050, bpm = beat.bpm || 110, spb = 60 / bpm;
    const bars = 2, totalDur = bars * 4 * spb;
    const len = Math.floor(sr * totalDur), smp = new Float32Array(len);
    const scale = beat.scale || [130.8, 155.6, 174.6, 196.0, 233.1];
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr, stepF = (t / spb) * 4, stepIdx = Math.floor(stepF) % 16, st = (stepF - Math.floor(stepF)) * (spb / 4);
      const n = Math.random() * 2 - 1;
      let v = 0;
      // Kick
      if (beat.kick.includes(stepIdx)) {
        const kf = (beat.kickHz || 105) * Math.exp(-st * 26) + 38;
        v += Math.sin(2 * Math.PI * kf * st) * Math.exp(-st * 11) * 0.72;
      }
      // Snare / Clap / Dhol
      if (beat.snare.includes(stepIdx)) {
        v += (n * 0.45 + Math.sin(2 * Math.PI * (beat.snareHz || 210) * st) * 0.35) * Math.exp(-st * 20) * 0.55;
      }
      // Hi-hat
      if (beat.hat.includes(stepIdx)) {
        v += n * Math.exp(-st * 65) * 0.16;
      }
      // Bass / Synth / Melody
      const barNote = scale[Math.floor(t / spb) % scale.length];
      const leadNote = scale[(stepIdx + Math.floor(t / (spb * 2))) % scale.length] * (beat.octave || 2);
      if (beat.bassOn) v += Math.sin(2 * Math.PI * (barNote * 0.5) * t) * 0.24;
      if (beat.melody && (stepIdx % 2 === 0)) {
        const melWave = beat.wave === 'sq' ? Math.sign(Math.sin(2 * Math.PI * leadNote * t)) * 0.18 : Math.sin(2 * Math.PI * leadNote * t) * 0.24;
        v += melWave * Math.exp(-st * 7);
      }
      if (beat.lofi) { lp += 0.22 * (v - lp); v = lp; }
      smp[i] = Math.tanh(v * 1.15) * 0.85;
    }
    return encodeWav(smp, sr);
  }

  /* ==================== 3. 200+ COPYRIGHT-FREE SFX CATALOG (8 CATEGORIES × 25) ==================== */
  const SFX_CATS = [
    { id: 'whoosh', label: 'Whoosh/Swish (25)' },
    { id: 'pop', label: 'Pop/Click/UI (25)' },
    { id: 'comedy', label: 'Comedy/Meme (25)' },
    { id: 'cinema', label: 'Cinema/Boom (25)' },
    { id: 'horror', label: 'Horror/Dark (25)' },
    { id: 'tech', label: 'Tech/Glitch (25)' },
    { id: 'notify', label: 'Bell/Cash/Ding (25)' },
    { id: 'nature', label: 'Nature/Foley (25)' }
  ];

  function buildSfxDB() {
    const out = {};
    const seeds = {
      whoosh: [
        ['Fast Whoosh','whoosh',180,950,0.28], ['Heavy Bhoosh','whoosh',90,420,0.52], ['Air Swipe','whoosh',320,1400,0.34],
        ['Whip Pan','whoosh',450,1800,0.22], ['Deep Swoosh','whoosh',70,320,0.65]
      ],
      pop: [
        ['Bubble Pop','pop',260,820,0.16], ['Lip Pop','pop',520,180,0.12], ['Clean Click','click',1200,1600,0.08],
        ['Camera Shutter','click',900,2400,0.16], ['Typewriter Key','click',1600,800,0.07]
      ],
      comedy: [
        ['Cartoon Boing','boing',220,540,0.55], ['Fail Wah-Wah','wah',330,220,1.25], ['Funny Pop Up','pop',180,980,0.24],
        ['Crowd Clap','clap',500,900,1.25], ['Horn Honk','wah',420,460,0.48]
      ],
      cinema: [
        ['Vine Boom','boom',105,36,0.92], ['Cinema Impact','boom',140,42,0.75], ['Sub Bass Drop','boom',88,28,1.15],
        ['Tension Riser','riser',120,1150,1.45], ['Punch Thud','boom',165,55,0.28]
      ],
      horror: [
        ['Horror Shock','horror',680,920,1.1], ['Ghost Whisper','whoosh',260,520,1.15], ['Dark Drone','horror',95,120,1.6],
        ['Eerie Screech','horror',920,1350,0.95], ['Heartbeat Thump','boom',72,34,0.65]
      ],
      tech: [
        ['RGB Glitch Zap','glitch',300,1200,0.32], ['Sci-Fi Laser','laser',140,1750,0.28], ['Power Up','riser',220,1450,0.62],
        ['TV Static','glitch',500,1800,0.45], ['HUD Beep','coin',880,1320,0.22]
      ],
      notify: [
        ['Magic Chime','chime',523,1046,0.85], ['Coin Pickup','coin',988,1318,0.34], ['Notify Ding','chime',784,1568,0.65],
        ['Alert Alarm','alarm',880,660,0.62], ['Cash Register','coin',1174,1760,0.42]
      ],
      nature: [
        ['Soft Rain','nature',140,320,1.8], ['Wind Breeze','nature',95,240,1.6], ['Ocean Waves','nature',75,190,1.8],
        ['Campfire Crackle','clap',400,900,1.3], ['Night Ambience','nature',180,340,1.7]
      ]
    };
    const vars = [
      ['Short', 0.72, 1.25], ['Clean', 1.0, 1.0], ['Deep', 1.18, 0.74], ['Bright', 0.9, 1.38], ['Pro', 1.35, 0.92]
    ];
    Object.entries(seeds).forEach(([catId, sList]) => {
      const list = [];
      let n = 1;
      sList.forEach(([nm, synth, f0, f1, dur]) => {
        vars.forEach(([vl, dm, fm], vi) => {
          list.push({
            id: `sfx5_${catId}_${n++}`, cat: catId,
            name: vi === 1 ? nm : `${nm} ${vl}`,
            synth, f0: Math.round(f0 * fm), f1: Math.round(f1 * fm),
            dur: Number(Math.max(0.06, Math.min(2.2, dur * dm)).toFixed(2)),
            mod: [1.3, 1.0, 0.75, 1.2, 0.9][vi]
          });
        });
      });
      out[catId] = list; // 5 × 5 = 25 per category × 8 = 200 SFX!
    });
    return out;
  }
  const SFX_DB = buildSfxDB();
  const ALL_SFX = Object.values(SFX_DB).flat();

  /* ==================== 4. 24 COPYRIGHT-FREE PROCEDURAL BEATS / BGM LOOPS ==================== */
  const BEATS_DB = [
    { id:'bt_1', name:'Lo-Fi Study Chill', genre:'Lo-Fi', bpm:82, kick:[0,10], snare:[4,12], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, lofi:true, scale:[130.8,146.8,164.8,196.0,220.0] },
    { id:'bt_2', name:'Midnight Rain Lo-Fi', genre:'Lo-Fi', bpm:76, kick:[0,7,10], snare:[4,12], hat:[2,6,10,14], bassOn:true, melody:true, lofi:true, scale:[110.0,130.8,146.8,164.8,196.0] },
    { id:'bt_3', name:'Trap Hard Beat', genre:'Trap', bpm:136, kick:[0,6,10], snare:[4,12], hat:[0,1,2,3,4,6,8,9,10,12,14,15], bassOn:true, melody:true, wave:'sq', scale:[110,130.8,146.8,164.8] },
    { id:'bt_4', name:'Phonk Drift Cowbell', genre:'Phonk', bpm:128, kick:[0,4,8,12], snare:[4,12], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, wave:'sq', octave:3, scale:[138.6,164.8,185.0,207.7] },
    { id:'bt_5', name:'Desi Dhol Bhangra', genre:'Desi', bpm:118, kick:[0,3,6,8,11,14], snare:[4,12,15], hat:[0,2,4,6,8,10,12,14], kickHz:135, snareHz:290, bassOn:true, melody:true, scale:[146.8,164.8,185.0,220.0,246.9] },
    { id:'bt_6', name:'Desi Wedding Groove', genre:'Desi', bpm:112, kick:[0,4,6,8,12,14], snare:[2,6,10,14], hat:[0,4,8,12], kickHz:128, snareHz:260, bassOn:true, melody:true, scale:[130.8,164.8,196.0,220.0,261.6] },
    { id:'bt_7', name:'Motivational Rise', genre:'Inspire', bpm:104, kick:[0,8], snare:[4,12], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, scale:[130.8,164.8,196.0,246.9,261.6] },
    { id:'bt_8', name:'Success Hustle', genre:'Inspire', bpm:114, kick:[0,6,8,14], snare:[4,12], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, scale:[146.8,174.6,220.0,261.6] },
    { id:'bt_9', name:'Tech Review Clean', genre:'Tech', bpm:116, kick:[0,4,8,12], snare:[4,12], hat:[2,6,10,14], bassOn:true, melody:true, scale:[164.8,196.0,246.9,293.7] },
    { id:'bt_10', name:'Corporate Explainer', genre:'Tech', bpm:108, kick:[0,8,10], snare:[4,12], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, scale:[130.8,146.8,196.0,220.0] },
    { id:'bt_11', name:'Breaking News Pulse', genre:'News', bpm:126, kick:[0,4,8,12], snare:[2,6,10,14], hat:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], bassOn:true, melody:true, wave:'sq', scale:[146.8,174.6,220.0,220.0] },
    { id:'bt_12', name:'News Ticker Fast', genre:'News', bpm:134, kick:[0,8], snare:[4,12], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, scale:[196.0,220.0,261.6,293.7] },
    { id:'bt_13', name:'Gaming EDM Rush', genre:'Gaming', bpm:132, kick:[0,4,8,12], snare:[4,12], hat:[2,6,10,14], bassOn:true, melody:true, wave:'sq', scale:[130.8,155.6,196.0,233.1] },
    { id:'bt_14', name:'Esports Drop', genre:'Gaming', bpm:140, kick:[0,4,8,12], snare:[4,12,15], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, wave:'sq', scale:[110,130.8,164.8,196.0] },
    { id:'bt_15', name:'Dark Mystery Pulse', genre:'Suspense', bpm:92, kick:[0,8], snare:[12], hat:[4,12], bassOn:true, melody:true, lofi:true, scale:[98.0,103.8,116.5,130.8] },
    { id:'bt_16', name:'Crime Documentary', genre:'Suspense', bpm:86, kick:[0,6,8], snare:[12], hat:[2,6,10,14], bassOn:true, melody:true, lofi:true, scale:[87.3,98.0,103.8,130.8] },
    { id:'bt_17', name:'Daily Vlog Happy', genre:'Vlog', bpm:110, kick:[0,4,8,12], snare:[4,12], hat:[2,6,10,14], bassOn:true, melody:true, scale:[196.0,220.0,246.9,293.7,329.6] },
    { id:'bt_18', name:'Travel Tropical', genre:'Vlog', bpm:106, kick:[0,4,8,12], snare:[3,6,11,14], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, scale:[164.8,196.0,220.0,261.6] },
    { id:'bt_19', name:'Cinema Epic Drums', genre:'Cinema', bpm:96, kick:[0,3,6,8,11,12], snare:[4,12], hat:[], kickHz:92, bassOn:true, melody:false, scale:[110,110,130.8,146.8] },
    { id:'bt_20', name:'Action Trailer Beat', genre:'Cinema', bpm:122, kick:[0,2,6,8,10,14], snare:[4,12], hat:[0,4,8,12], kickHz:96, bassOn:true, melody:true, scale:[110,123.5,130.8,164.8] },
    { id:'bt_21', name:'Soft Piano Ambient', genre:'Calm', bpm:74, kick:[], snare:[], hat:[], bassOn:true, melody:true, lofi:true, scale:[130.8,164.8,196.0,246.9,261.6] },
    { id:'bt_22', name:'Romantic Slow Beat', genre:'Calm', bpm:84, kick:[0,10], snare:[4,12], hat:[0,4,8,12], bassOn:true, melody:true, lofi:true, scale:[146.8,185.0,220.0,277.2] },
    { id:'bt_23', name:'Funny Cartoon Walk', genre:'Funny', bpm:120, kick:[0,4,8,12], snare:[2,6,10,14], hat:[0,2,4,6,8,10,12,14], bassOn:true, melody:true, octave:3, scale:[196.0,220.0,261.6,293.7] },
    { id:'bt_24', name:'Gym Workout Phonk', genre:'Phonk', bpm:138, kick:[0,4,8,12], snare:[4,12], hat:[0,1,2,4,6,8,9,10,12,14], bassOn:true, melody:true, wave:'sq', scale:[123.5,146.8,164.8,185.0] }
  ];

  let previewAudioEl = null;
  function playPreviewBlob(blob) {
    if (previewAudioEl) { try { previewAudioEl.pause(); URL.revokeObjectURL(previewAudioEl.src); } catch (_) {} }
    const url = URL.createObjectURL(blob);
    previewAudioEl = new Audio(url);
    previewAudioEl.play().catch(() => {});
  }

  /* ==================== 5. AUDIO & SFX STUDIO UI ==================== */
  let mainTab = 'sfx', sfxCat = 'whoosh';

  function renderAudioStudio(tray, head, bindDone) {
    let q = '', mode = 'all';

    const draw = () => {
      const selAu = IE.state.selected?.track === 'audio' ? IE.getSelectedItem() : null;
      tray.innerHTML = head('♪ Pro Audio Studio (200+ SFX • 24 Beats • Voiceover • Beat-Sync)') + `
        <div class="au-tabs" id="au5Tabs">
          <button class="au-tab ${mainTab === 'sfx' ? 'active' : ''}" data-at="sfx">🔊 SFX (200+)</button>
          <button class="au-tab ${mainTab === 'beats' ? 'active' : ''}" data-at="beats">🎵 Beats (24)</button>
          <button class="au-tab ${mainTab === 'import' ? 'active' : ''}" data-at="import">📂 Music/Extract</button>
          <button class="au-tab ${mainTab === 'voice' ? 'active' : ''}" data-at="voice">🎙 Voice/TTS</button>
          <button class="au-tab ${mainTab === 'sync' ? 'active' : ''}" data-at="sync">● Beat-Sync</button>
          <button class="au-tab ${mainTab === 'fx' ? 'active' : ''}" data-at="fx">🎛️ Fade/FX</button>
        </div>
        <div id="au5Body"></div>
      `;
      tray.querySelectorAll('#au5Tabs .au-tab').forEach(b => b.onclick = () => { mainTab = b.dataset.at; q = ''; mode = 'all'; draw(); });
      const body = document.getElementById('au5Body');

      /* --- TAB 1: 200+ SFX --- */
      if (mainTab === 'sfx') {
        body.innerHTML = HUB.searchBarHtml('Search 200+ SFX (Whoosh, Boom, Pop, Clap, Glitch, Horror)...', 'auSfxSr') +
          `<div class="sub-tabs" id="auSfxCats">${SFX_CATS.map(c => `<button class="sub-tab ${sfxCat === c.id ? 'active' : ''}" data-sc="${c.id}">${c.label}</button>`).join('')}</div>
           <div class="au-list" id="auSfxList"></div>`;
        const drawList = () => {
          let list = q ? ALL_SFX : (SFX_DB[sfxCat] || []);
          if (mode === 'fav') list = ALL_SFX.filter(x => HUB.isFav('ie_sfx', x.id));
          else if (mode === 'rec') list = HUB.getRecents('ie_sfx').map(id => ALL_SFX.find(x => x.id === id)).filter(Boolean);
          else if (q) list = list.filter(x => (x.name + ' ' + x.cat).toLowerCase().includes(q));
          const el = document.getElementById('auSfxList');
          el.innerHTML = list.map(s => {
            const isF = HUB.isFav('ie_sfx', s.id);
            return `<div class="au-row">
              <button class="au-play" data-sp="${s.id}" title="Preview">▶</button>
              <div class="au-info"><div class="au-nm">${s.name}</div><div class="au-meta">${s.cat.toUpperCase()} • ${s.dur}s • Free WAV</div></div>
              <button class="au-fav ${isF ? 'on' : ''}" data-sf="${s.id}">♥</button>
              <button class="au-add" data-sa="${s.id}">+ Add</button>
            </div>`;
          }).join('') || '<div style="font-size:11px;color:#94A3B8;padding:12px;text-align:center;">No SFX found.</div>';

          el.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => {
            const s = ALL_SFX.find(x => x.id === b.dataset.sp); if (s) playPreviewBlob(synthSfxBlob(s));
          });
          el.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { HUB.toggleFav('ie_sfx', b.dataset.sf); drawList(); });
          el.querySelectorAll('[data-sa]').forEach(b => b.onclick = async () => {
            const s = ALL_SFX.find(x => x.id === b.dataset.sa); if (!s) return;
            const blob = synthSfxBlob(s);
            await IE.addAudioFile(new File([blob], s.name + '.wav', { type: 'audio/wav' }), s.name, 'sfx');
            HUB.pushRecent('ie_sfx', s.id);
          });
        };
        body.querySelectorAll('#auSfxCats .sub-tab').forEach(b => b.onclick = () => { sfxCat = b.dataset.sc; mode = 'all'; body.querySelectorAll('#auSfxCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); drawList(); });
        document.getElementById('auSfxSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; drawList(); };
        document.getElementById('auSfxSrClr').onclick = () => { document.getElementById('auSfxSrIn').value = ''; q = ''; drawList(); };
        document.getElementById('auSfxSrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawList(); };
        document.getElementById('auSfxSrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawList(); };
        drawList();
      }

      /* --- TAB 2: 24 COPYRIGHT-FREE PROCEDURAL BEATS / BGM LOOPS --- */
      else if (mainTab === 'beats') {
        body.innerHTML = HUB.hubBannerHtml('Need Full MP3 Songs & Packs?', 'Download free BGM on Figentra Hub') +
          `<div class="au-list" id="auBeatList">${BEATS_DB.map(b => `
            <div class="au-row">
              <button class="au-play" data-bp="${b.id}" title="Preview">▶</button>
              <div class="au-info"><div class="au-nm">${b.name}</div><div class="au-meta">${b.genre} • ${b.bpm} BPM • 100% Copyright-Free</div></div>
              <button class="au-add" data-ba="${b.id}">+ Add</button>
            </div>`).join('')}</div>`;
        body.querySelectorAll('[data-bp]').forEach(btn => btn.onclick = () => {
          const b = BEATS_DB.find(x => x.id === btn.dataset.bp); if (b) playPreviewBlob(synthBeatLoopBlob(b));
        });
        body.querySelectorAll('[data-ba]').forEach(btn => btn.onclick = async () => {
          const b = BEATS_DB.find(x => x.id === btn.dataset.ba); if (!b) return;
          const blob = synthBeatLoopBlob(b);
          await IE.addAudioFile(new File([blob], b.name + '.wav', { type: 'audio/wav' }), b.name, 'music');
        });
      }

      /* --- TAB 3: GALLERY MUSIC IMPORT, EXTRACT FROM VIDEO & MY SAVED SFX --- */
      else if (mainTab === 'import') {
        const mySfx = IE.state.mySfx || [];
        body.innerHTML = `
          <div class="row">
            <button class="btn teal full" id="au5GalBtn">📂 + Phone Music / MP3</button>
            <button class="btn blue full" id="au5ExtBtn">🎬 Extract from Video</button>
          </div>
          <div class="row">
            <button class="btn gold full" id="au5MySfxUp">+ Save Custom SFX from Phone</button>
          </div>
          <div style="font-size:10.5px;color:#94A3B8;margin-bottom:5px;font-weight:700;">My Saved SFX (${mySfx.length}):</div>
          <div class="au-list" style="max-height:95px;">
            ${mySfx.length ? mySfx.map(s => `<div class="au-row"><div class="au-info"><div class="au-nm">🔊 ${s.name}</div></div><button class="au-add" data-msx="${s.id}">+ Use</button></div>`).join('') : '<div style="font-size:11px;color:#94A3B8;padding:6px;">Upload any MP3/WAV from phone storage — ready offline!</div>'}
          </div>
        `;
        document.getElementById('au5GalBtn').onclick = () => document.getElementById('audioInput')?.click();
        document.getElementById('au5ExtBtn').onclick = () => document.getElementById('extractVideoInput')?.click();
        document.getElementById('au5MySfxUp').onclick = () => document.getElementById('sfxInput')?.click();
        body.querySelectorAll('[data-msx]').forEach(btn => btn.onclick = async () => {
          try {
            const req = indexedDB.open('IntraEditDB', 2);
            req.onsuccess = () => {
              const tx = req.result.transaction('mySfx', 'readonly').objectStore('mySfx').get(btn.dataset.msx);
              tx.onsuccess = () => {
                const rec = tx.result;
                if (rec?.blob) IE.addAudioFile(new File([rec.blob], rec.name, { type: rec.blob.type || 'audio/mpeg' }), rec.name, 'sfx');
              };
            };
          } catch (_) { IE.showToast('Could not load saved SFX'); }
        });
      }

      /* --- TAB 4: LIVE MIC VOICEOVER + OFFLINE TEXT-TO-VOICE (TTS) --- */
      else if (mainTab === 'voice') {
        body.innerHTML = `
          <div class="row">
            <button class="btn primary full" id="voRecStart" style="height:38px;">🎙 Start Mic Voiceover</button>
            <button class="btn full" id="voRecStop" style="height:38px;display:none;">⏹ Stop &amp; Insert</button>
          </div>
          <div id="voStatus" style="font-size:11px;color:#94A3B8;margin-bottom:8px;">Records onto timeline at ${IE.fmtTime(IE.state.currentTime)}.</div>
          <div style="background:#0B0F19;border:1px solid #28344A;border-radius:10px;padding:8px;">
            <div style="font-size:11px;font-weight:800;color:#5EEAD4;margin-bottom:5px;">🗣️ Offline Text-to-Audio (TTS Voice Preview)</div>
            <input id="ttsText" class="input" style="margin-bottom:6px;" placeholder="Type Hindi or English dialogue to speak..." value="Welcome to IntraEdit Studio!" />
            <div class="row" style="margin-bottom:0;">
              <select id="ttsLang" class="select" style="width:110px;height:32px;font-size:11px;"><option value="hi-IN">Hindi (hi-IN)</option><option value="en-IN">English (IN)</option><option value="en-US">English (US)</option></select>
              <button class="btn blue full" id="ttsSpeakBtn">▶ Speak Preview</button>
              <button class="btn sm" id="ttsStopBtn">⏹</button>
            </div>
          </div>
        `;
        let mr = null, chunks = [], stream = null;
        document.getElementById('voRecStart').onclick = async () => {
          try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mr = new MediaRecorder(stream); chunks = [];
            mr.ondataavailable = e => e.data.size && chunks.push(e.data);
            mr.onstop = async () => {
              stream.getTracks().forEach(t => t.stop());
              const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
              await IE.addAudioFile(new File([blob], 'Voiceover_' + Date.now() + '.webm', { type: blob.type }), 'Voiceover', 'voice');
            };
            mr.start();
            document.getElementById('voRecStart').style.display = 'none';
            document.getElementById('voRecStop').style.display = 'inline-flex';
            document.getElementById('voStatus').textContent = '🔴 Recording live... speak now!';
          } catch (_) { IE.showToast('Mic permission denied — use Phone Music import'); }
        };
        document.getElementById('voRecStop').onclick = () => {
          if (mr && mr.state !== 'inactive') mr.stop();
          document.getElementById('voRecStart').style.display = 'inline-flex';
          document.getElementById('voRecStop').style.display = 'none';
          document.getElementById('voStatus').textContent = 'Voiceover inserted on timeline!';
        };
        document.getElementById('ttsSpeakBtn').onclick = () => {
          if (!('speechSynthesis' in window)) { IE.showToast('TTS not supported on this browser'); return; }
          const txt = document.getElementById('ttsText').value.trim(); if (!txt) return;
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(txt);
          u.lang = document.getElementById('ttsLang').value;
          window.speechSynthesis.speak(u);
          IE.showToast('Speaking TTS preview...');
        };
        document.getElementById('ttsStopBtn').onclick = () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
      }

      /* --- TAB 5: LIVE BEAT-SYNC STUDIO (TAP + AUTO BPM MARKERS) --- */
      else if (mainTab === 'sync') {
        const curBeats = IE.state.beatMarkers.length;
        body.innerHTML = `
          <div class="row">
            <button class="btn gold full" style="height:40px;" id="bsTapBtn">● Tap Beat at ${IE.fmtTime(IE.state.currentTime)} (${curBeats})</button>
            <button class="btn sm danger" id="bsClearBtn">Clear</button>
          </div>
          <div style="font-size:10.5px;color:#94A3B8;font-weight:700;margin-bottom:5px;">⚡ Auto-Mark Beats on Timeline by BPM:</div>
          <div class="scroll-row" style="margin-bottom:6px;">
            ${[80, 90, 100, 110, 120, 128, 136, 140].map(bpm => `<button class="btn sm" data-abpm="${bpm}">${bpm} BPM</button>`).join('')}
          </div>
          <div style="font-size:10.5px;color:#5EEAD4;">Yellow dots appear on the timeline ruler — tap any dot to jump &amp; Split on the exact beat!</div>
        `;
        document.getElementById('bsTapBtn').onclick = () => {
          IE.state.beatMarkers.push(Number(IE.state.currentTime.toFixed(2)));
          IE.pushUndo(); IE.renderTimeline(); draw();
          IE.showToast('Beat marked at ' + IE.fmtTime(IE.state.currentTime));
        };
        document.getElementById('bsClearBtn').onclick = () => {
          IE.state.beatMarkers = []; IE.pushUndo(); IE.renderTimeline(); draw();
          IE.showToast('Beat markers cleared');
        };
        body.querySelectorAll('[data-abpm]').forEach(b => b.onclick = () => {
          const bpm = Number(b.dataset.abpm), spb = 60 / bpm;
          const total = Math.max(8, Math.min(IE.getTotalDuration() || 15, 300));
          const marks = [];
          for (let t = IE.state.currentTime; t <= total; t += spb) marks.push(Number(t.toFixed(2)));
          IE.state.beatMarkers = marks.slice(0, 200);
          IE.pushUndo(); IE.renderTimeline(); draw();
          IE.showToast(`Auto-marked ${IE.state.beatMarkers.length} beats (${bpm} BPM)!`);
        });
      }

      /* --- TAB 6: FADE IN / OUT, VOICE FX, VOLUME & PITCH --- */
      else {
        if (!selAu) {
          body.innerHTML = '<div style="font-size:12px;color:#94A3B8;padding:10px 2px;">Tap any Audio / Music / Voiceover bar on the timeline to adjust Volume, Fade In/Out, Pitch &amp; Voice FX.</div>';
        } else {
          body.innerHTML = `
            <div class="scroll-row" style="margin-bottom:7px;">
              ${[['none','Normal'],['deep','Deep Bass'],['chipmunk','Chipmunk'],['radio','Radio'],['echo','Echo']].map(([vid, lb]) => `<button class="btn sm ${(selAu.voiceFx || 'none') === vid ? 'active' : ''}" data-vfx="${vid}">${lb}</button>`).join('')}
            </div>
            <div class="row">
              <div style="flex:1;"><div class="slider-head"><span>Volume</span><span id="aVolV">${Math.round((selAu.volume ?? 0.9) * 100)}%</span></div><input type="range" id="aVolSl" min="0" max="100" value="${Math.round((selAu.volume ?? 0.9) * 100)}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Pitch/Speed</span><span id="aPitV">${(selAu.pitch || 1).toFixed(2)}x</span></div><input type="range" id="aPitSl" min="0.5" max="1.8" step="0.05" value="${selAu.pitch || 1}" /></div>
            </div>
            <div class="row" style="margin-bottom:0;">
              <div style="flex:1;"><div class="slider-head"><span>Fade In</span><span id="aFiV">${selAu.fadeIn || 0}s</span></div><input type="range" id="aFiSl" min="0" max="5" step="0.2" value="${selAu.fadeIn || 0}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Fade Out</span><span id="aFoV">${selAu.fadeOut || 0}s</span></div><input type="range" id="aFoSl" min="0" max="5" step="0.2" value="${selAu.fadeOut || 0}" /></div>
            </div>
          `;
          body.querySelectorAll('[data-vfx]').forEach(b => b.onclick = () => { selAu.voiceFx = b.dataset.vfx; IE.pushUndo(); IE.syncMonitor(false); draw(); });
          document.getElementById('aVolSl').oninput = e => { selAu.volume = Number(e.target.value) / 100; document.getElementById('aVolV').textContent = e.target.value + '%'; IE.syncMonitor(false); };
          document.getElementById('aPitSl').oninput = e => { selAu.pitch = Number(e.target.value); document.getElementById('aPitV').textContent = selAu.pitch.toFixed(2) + 'x'; IE.syncMonitor(false); };
          document.getElementById('aFiSl').oninput = e => { selAu.fadeIn = Number(e.target.value); document.getElementById('aFiV').textContent = e.target.value + 's'; };
          document.getElementById('aFoSl').oninput = e => { selAu.fadeOut = Number(e.target.value); document.getElementById('aFoV').textContent = e.target.value + 's'; };
        }
      }
      bindDone();
    };
    draw();
    return true;
  }

  HUB.registerPack('audio-sfx-pack', {
    SFX_DB, BEATS_DB, synthSfxBlob, synthBeatLoopBlob,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'music') return renderAudioStudio(tray, head, bindDone);
      return false;
    }
  });
})();
