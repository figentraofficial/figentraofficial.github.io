/* IntraGraphic UI & Layout Fix — packs/ui-layout-fix.js
 * 100% Safe, Zero-Break Layout Upgrade for IntraGraphic (PixelLab-Style Mobile Ergonomics):
 * 1. Moves Grid (#), Preview (👁) & Info (ℹ️) into a clean Top-Right ⋮ Three-Dot Menu
 *    (Original buttons stay hidden in DOM and get triggered via .click() so zero listeners break!)
 * 2. Repositions Layers button right beside Undo / Redo so it NEVER gets cut off on mobile edges
 * 3. Lifts Bottom Tool Bar & Sub-Tools safely above Android Gesture/Navigation bar
 * 4. Keeps Center Canvas large & 100% LIVE while editing Text, Shapes, Stickers, Effects & Colors
 */
(() => {
  'use strict';

  /* ==================== 1. STYLES ==================== */
  if (!document.getElementById('igUiLayoutFixCss')) {
    const style = document.createElement('style');
    style.id = 'igUiLayoutFixCss';
    style.textContent = `
      /* Keep topbar compact & prevent right-edge button cutoff on all mobile screens */
      .ig-uifix-topbar {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        flex-wrap: nowrap !important;
        gap: 3px !important;
        padding: 0 6px !important;
        overflow: visible !important;
        height: 48px !important;
        min-height: 48px !important;
        box-sizing: border-box !important;
      }
      .ig-uifix-topbar button,
      .ig-uifix-topbar .icon-btn,
      .ig-uifix-topbar .tb-btn {
        min-width: 31px !important;
        width: auto !important;
        height: 34px !important;
        padding: 0 6px !important;
        flex-shrink: 0 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        border-radius: 9px !important;
      }
      @media (max-width: 390px) {
        .ig-uifix-topbar {
          padding: 0 4px !important;
          gap: 2px !important;
        }
        .ig-uifix-topbar button,
        .ig-uifix-topbar .icon-btn,
        .ig-uifix-topbar .tb-btn {
          min-width: 28px !important;
          padding: 0 5px !important;
          font-size: 14px !important;
        }
      }
      .ig-uifix-hidden-orig {
        display: none !important;
      }
      /* Highlight Layers button cleanly right beside Undo/Redo */
      .ig-uifix-layers-btn {
        background: #1E293B !important;
        border: 1px solid #38BDF8 !important;
        color: #7DD3FC !important;
        font-weight: 800 !important;
        padding: 0 8px !important;
        gap: 3px !important;
      }
      /* Three-Dot (⋮) More Menu Button & Dropdown */
      #igUiMoreBtn {
        width: 32px !important;
        min-width: 32px !important;
        height: 34px !important;
        border-radius: 9px !important;
        border: 1px solid #334155 !important;
        background: #1B2436 !important;
        color: #F8FAFC !important;
        font-size: 18px !important;
        font-weight: 900 !important;
        line-height: 1 !important;
        cursor: pointer !important;
        padding: 0 !important;
      }
      #igUiMoreMenu {
        position: fixed;
        top: 52px;
        right: 8px;
        min-width: 178px;
        background: #121826;
        border: 1px solid #334155;
        border-radius: 12px;
        padding: 6px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65);
        z-index: 9999;
        display: none;
        flex-direction: column;
        gap: 4px;
      }
      #igUiMoreMenu.open {
        display: flex;
      }
      .ig-uifix-menu-item {
        width: 100%;
        height: 36px;
        border: 1px solid #243047;
        background: #1B2436;
        color: #F8FAFC;
        border-radius: 8px;
        padding: 0 10px;
        font-size: 12px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        text-align: left;
      }
      .ig-uifix-menu-item:active {
        background: #25334C;
        border-color: #38BDF8;
      }

      /* Raise Bottom Tools safely above Android Navigation / Gesture Bar + Keep Live Canvas Big */
      .ig-uifix-bottom-lift {
        padding-bottom: max(16px, env(safe-area-inset-bottom, 16px)) !important;
        box-sizing: border-box !important;
      }
      .ig-uifix-tray-cap {
        max-height: 34dvh !important;
        overflow-y: auto !important;
      }
      .ig-uifix-stage-live {
        flex: 1 1 auto !important;
        min-height: 40dvh !important;
      }
    `;
    document.head.appendChild(style);
  }

  /* ==================== 2. SMART ELEMENT DETECTION HELPERS ==================== */
  function findTopbar() {
    const direct = document.querySelector('header, .topbar, #topbar, .top-bar, #topBar');
    if (direct && direct.querySelectorAll('button').length >= 4) return direct;
    // Fallback: top-most container near y=0 with >= 5 buttons
    const cands = Array.from(document.querySelectorAll('div, nav, header')).filter(el => {
      const r = el.getBoundingClientRect();
      return r.top >= -2 && r.top <= 16 && r.height >= 36 && r.height <= 76 && el.querySelectorAll('button').length >= 5;
    });
    cands.sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height);
    return cands[0] || null;
  }

  function btnSig(b) {
    return [
      b.id || '',
      b.className || '',
      b.getAttribute('title') || '',
      b.getAttribute('aria-label') || '',
      b.dataset?.tool || '',
      b.dataset?.action || '',
      (b.textContent || '').trim()
    ].join(' ').toLowerCase();
  }

  function matchBtn(btns, rxId, rxTxt) {
    return btns.find(b => {
      if (b.id === 'igUiMoreBtn') return false;
      const meta = ((b.id || '') + ' ' + (b.getAttribute('title') || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.dataset?.tool || '')).toLowerCase();
      const txt = (b.textContent || '').trim();
      return (rxId && rxId.test(meta)) || (rxTxt && rxTxt.test(txt));
    }) || null;
  }

  /* ==================== 3. APPLY TOPBAR FIX (⋮ MENU + LAYERS BESIDE UNDO/REDO) ==================== */
  function applyTopbarFix() {
    const topbar = findTopbar();
    if (!topbar) return;
    topbar.classList.add('ig-uifix-topbar');

    const allBtns = Array.from(topbar.querySelectorAll('button')).filter(b => b.id !== 'igUiMoreBtn');
    if (allBtns.length < 4) return;

    const gridBtn = matchBtn(allBtns, /\bgrid\b|snap/, /^#$|⊞|grid/i);
    const previewBtn = matchBtn(allBtns, /preview|eye|clean|hideui/, /👁|eye/i);
    const infoBtn = matchBtn(allBtns, /\binfo\b|about|guide|help/, /^i$|ℹ|ⓘ/i);
    const undoBtn = matchBtn(allBtns, /\bundo\b/, /↶|↩|↺/);
    const redoBtn = matchBtn(allBtns, /\bredo\b/, /↷|↪|↻/);
    let layersBtn = matchBtn(allBtns, /layer/, /📚|⧉|layers?/i);

    // Fallback: if Layers button uses an SVG icon at the far right edge after Redo
    if (!layersBtn && redoBtn) {
      const idx = allBtns.indexOf(redoBtn);
      if (idx > -1 && allBtns[idx + 1]) {
        const cand = allBtns[idx + 1];
        if (cand !== gridBtn && cand !== previewBtn && cand !== infoBtn) layersBtn = cand;
      }
    }

    // 1. Create / update Three-Dot (⋮) menu for Grid, Preview & Info
    const menuItems = [];
    if (gridBtn) menuItems.push({ icon: '#', label: 'Grid / Snap', orig: gridBtn });
    if (previewBtn) menuItems.push({ icon: '👁️', label: 'Preview Mode', orig: previewBtn });
    if (infoBtn) menuItems.push({ icon: 'ℹ️', label: 'About App & Guide', orig: infoBtn });

    if (menuItems.length) {
      menuItems.forEach(item => item.orig.classList.add('ig-uifix-hidden-orig'));

      let menuEl = document.getElementById('igUiMoreMenu');
      if (!menuEl) {
        menuEl = document.createElement('div');
        menuEl.id = 'igUiMoreMenu';
        document.body.appendChild(menuEl);
        document.addEventListener('pointerdown', (e) => {
          const btn = document.getElementById('igUiMoreBtn');
          if (!menuEl.contains(e.target) && e.target !== btn) {
            menuEl.classList.remove('open');
          }
        });
      }

      menuEl.innerHTML = '';
      menuItems.forEach(item => {
        const mi = document.createElement('button');
        mi.type = 'button';
        mi.className = 'ig-uifix-menu-item';
        mi.innerHTML = `<span style="width:20px;text-align:center;">${item.icon}</span><span>${item.label}</span>`;
        mi.onclick = () => {
          menuEl.classList.remove('open');
          item.orig.click();
        };
        menuEl.appendChild(mi);
      });

      let moreBtn = document.getElementById('igUiMoreBtn');
      if (!moreBtn) {
        moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.id = 'igUiMoreBtn';
        moreBtn.title = 'More Options';
        moreBtn.textContent = '⋮';
        moreBtn.onclick = (e) => {
          e.stopPropagation();
          menuEl.classList.toggle('open');
        };
      }

      // Append ⋮ cleanly at the right end of the topbar (or right group)
      const rightHost = (redoBtn && redoBtn.parentElement && redoBtn.parentElement !== topbar)
        ? redoBtn.parentElement
        : topbar;
      if (moreBtn.parentElement !== rightHost) {
        rightHost.appendChild(moreBtn);
      }
    }

    // 2. Place Layers button directly right next to Undo / Redo so it never hides on edge
    if (layersBtn) {
      layersBtn.classList.add('ig-uifix-layers-btn');
      const anchor = redoBtn || undoBtn;
      if (anchor && anchor.parentElement) {
        const host = anchor.parentElement;
        if (layersBtn.previousElementSibling !== anchor) {
          host.insertBefore(layersBtn, anchor.nextSibling);
        }
      }
      // Make sure ⋮ stays after Layers button
      const moreBtn = document.getElementById('igUiMoreBtn');
      if (moreBtn && layersBtn.parentElement === moreBtn.parentElement) {
        layersBtn.parentElement.appendChild(moreBtn);
      }
    }
  }

  /* ==================== 4. LIFT BOTTOM TOOLS ABOVE GESTURE BAR + LIVE CANVAS BREATHING ROOM ==================== */
  function applyBottomAndCanvasFix() {
    const vh = window.innerHeight || 800;

    // Detect bottom dock / main tab bar
    const dockSelectors = [
      '.bottom-dock', '#bottomDock', '.bottom-bar', '#bottomBar',
      '.bottom-nav', '#bottomNav', '.main-tabs', '#mainTabs', 'footer'
    ];
    let dock = null;
    for (const sel of dockSelectors) {
      const el = document.querySelector(sel);
      if (el && el.getBoundingClientRect().bottom >= vh - 30) {
        dock = el;
        break;
      }
    }
    // Fallback: detect lowest visible bar containing Projects/Text/Elements tabs
    if (!dock) {
      const tabCand = Array.from(document.querySelectorAll('div, nav, footer')).find(el => {
        const txt = (el.textContent || '');
        const r = el.getBoundingClientRect();
        return r.bottom >= vh - 25 && r.height >= 40 && r.height <= 120 && /Projects/i.test(txt) && /Text/i.test(txt);
      });
      if (tabCand) dock = tabCand;
    }
    if (dock) {
      dock.classList.add('ig-uifix-bottom-lift');
    }

    // Cap open tool trays/panels so live canvas always stays visible above
    const trays = document.querySelectorAll('.tool-tray, .sub-tray, .panel-tray, #toolTray, #subPanel, .drawer-panel');
    trays.forEach(tr => tr.classList.add('ig-uifix-tray-cap'));

    // Ensure canvas workspace stage keeps generous height for live editing
    const stage = document.querySelector('.canvas-area, .canvas-stage, .stage-wrap, #canvasArea, #stageWrap, main');
    if (stage) {
      stage.classList.add('ig-uifix-stage-live');
    }
  }

  /* ==================== 5. BOOT & SAFE RE-APPLY ==================== */
  function runAll() {
    try {
      applyTopbarFix();
      applyBottomAndCanvasFix();
      window.dispatchEvent(new Event('resize'));
    } catch (err) {
      console.warn('[IntraGraphic UI Fix]', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      runAll();
      setTimeout(runAll, 450);
      setTimeout(runAll, 1200);
    }, { once: true });
  } else {
    runAll();
    setTimeout(runAll, 450);
    setTimeout(runAll, 1200);
  }
})();
