// The Clockmaker's Last Day — bootstrap and input.
// Wires the canvas scene to the mouse: hover a hotspot to see its name,
// click to walk over and use it, right-click to examine it. An inventory
// item, once clicked, is used on the next hotspot clicked. Dialogue and
// the inventory strip are DOM overlays; the painted scene is one canvas.

import { createState, resetState, inventoryItems, ITEM_NAMES, noteFirstClick, freezeTimer, formatTime } from './state.js';
import { drawScene } from './scene.js';
import { hotspotAt, walkTargetFor, HOTSPOTS } from './hotspots.js';
import { INTRO_LINES, examineText, useItemLine, clickLine } from './dialogue.js';
import { applyShotPreset } from './shots.js';
import { unlockAudio, playTick, playBell, playPickup } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
const dialogueBox = document.getElementById('dialogue');
const dialogueSpeaker = dialogueBox.querySelector('.speaker');
const dialogueLine = dialogueBox.querySelector('.line');
const inventoryEl = document.getElementById('inventory');
const timerEl = document.getElementById('timer');
const endingEl = document.getElementById('ending');
const endingStats = document.getElementById('ending-stats');
const statusEl = document.getElementById('status');

const state = createState();
const params = new URLSearchParams(location.search);
const shot = applyShotPreset(state, params);
if (params.get('labels') === '1') state.labelsAlways = true;
if (params.get('mute') === '1') state.muted = true;

// ---- inventory icons (inline SVG, no files, no network) ----
const ICONS = {
  key: '<svg viewBox="0 0 32 28"><g fill="none" stroke="#e8b93e" stroke-width="2.4" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><line x1="13" y1="13" x2="26" y2="24"/><line x1="21" y1="19" x2="25" y2="15"/><line x1="24" y1="22" x2="28" y2="18"/></g></svg>',
  oil: '<svg viewBox="0 0 32 28"><g fill="#c9962e"><rect x="6" y="10" width="16" height="14" rx="3"/><path d="M22 12 L29 5 L30 8 L24 15 Z"/><rect x="10" y="5" width="8" height="6" rx="1"/></g><rect x="9" y="13" width="3" height="8" fill="#ffe9b0" opacity="0.5"/></svg>',
};

function renderInventory() {
  const items = inventoryItems(state);
  let html = '';
  for (const id of ['key', 'oil']) {
    if (items.includes(id)) {
      const sel = state.selectedItem === id ? ' selected' : '';
      html += `<div class="slot filled${sel}" data-item="${id}" title="${ITEM_NAMES[id]}">${ICONS[id]}<span class="iname">${ITEM_NAMES[id]}</span></div>`;
    } else {
      html += `<div class="slot empty"><span class="iname">—</span></div>`;
    }
  }
  html += '<div class="hint">Click an item, then click something in the room to use it.</div>';
  inventoryEl.innerHTML = html;
  inventoryEl.querySelectorAll('.slot.filled').forEach((slot) => {
    slot.addEventListener('click', (ev) => {
      ev.stopPropagation();
      unlockAudio();
      const id = slot.dataset.item;
      state.selectedItem = state.selectedItem === id ? null : id;
      playTick(state.muted);
      renderInventory();
    });
  });
}

// ---- dialogue ----
function showNextDialogueLine() {
  const next = state.dialogueQueue.shift();
  if (!next) {
    state.dialogueOpen = false;
    dialogueBox.style.display = 'none';
    statusEl.textContent = '';
    return;
  }
  state.dialogueOpen = true;
  dialogueSpeaker.textContent = next.speaker;
  dialogueLine.textContent = next.text;
  dialogueBox.style.display = 'block';
  statusEl.textContent = `${next.speaker}: ${next.text}`;
}

function queueDialogue(lines) {
  state.dialogueQueue.push(...lines);
  if (!state.dialogueOpen) showNextDialogueLine();
}

dialogueBox.addEventListener('click', () => {
  unlockAudio();
  playTick(state.muted);
  showNextDialogueLine();
});

// ---- ending ----
function triggerEnding() {
  state.wound = true;
  state.ended = true;
  state.selectedItem = null;
  const time = freezeTimer(state);
  playBell(state.muted);
  endingStats.textContent = `Finished in ${time} \u00b7 ${state.moves} moves \u00b7 the festival bell rings at six.`;
  endingEl.style.display = 'flex';
  renderInventory();
}

document.getElementById('again').addEventListener('click', () => {
  resetState(state);
  endingEl.style.display = 'none';
  dialogueBox.style.display = 'none';
  renderInventory();
  queueDialogue(INTRO_LINES);
});

// ---- hotspot actions ----
function applyPickup(id) {
  if (id === 'drawer' && !state.drawerOpen) {
    state.drawerOpen = true;
    state.hasKey = true;
    playPickup(state.muted);
  }
  if (id === 'shelf' && !state.hasOil) {
    state.hasOil = true;
    playPickup(state.muted);
  }
  if (id === 'cat') state.catHintGiven = true;
  if (id === 'bram') state.bramTalks += 1;
}

function runHotspotAction(id) {
  state.moves += 1;
  const item = state.selectedItem;
  if (item) {
    state.selectedItem = null;
    renderInventory();
    const lines = useItemLine(item, id, state);
    if (lines === null) {
      // winding the clock: the ending sequence, not a dialogue line
      triggerEnding();
      return;
    }
    if (id === 'clock' && item === 'oil' && !state.oiled) {
      state.oiled = true;
      playPickup(state.muted);
    }
    queueDialogue(lines);
    return;
  }
  applyPickup(id);
  renderInventory();
  queueDialogue(clickLine(id, state));
}

function canvasPos(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * 1280,
    y: ((ev.clientY - rect.top) / rect.height) * 720,
  };
}

canvas.addEventListener('mousemove', (ev) => {
  const p = canvasPos(ev);
  const h = hotspotAt(p.x, p.y);
  state.hoverId = h ? h.id : null;
  canvas.style.cursor = h ? 'pointer' : 'default';
  if (h) {
    const rect = canvas.getBoundingClientRect();
    tooltip.style.display = 'block';
    tooltip.style.left = `${ev.clientX - rect.left}px`;
    tooltip.style.top = `${ev.clientY - rect.top}px`;
    tooltip.textContent = state.selectedItem
      ? `Use ${ITEM_NAMES[state.selectedItem]} on ${h.label}`
      : `${h.label} — ${h.verb}`;
  } else {
    tooltip.style.display = 'none';
  }
});

canvas.addEventListener('mouseleave', () => {
  state.hoverId = null;
  tooltip.style.display = 'none';
});

canvas.addEventListener('click', (ev) => {
  unlockAudio();
  noteFirstClick(state);
  if (state.ended) return;
  if (state.dialogueOpen) {
    // a click anywhere advances the open dialogue instead of acting
    showNextDialogueLine();
    return;
  }
  const p = canvasPos(ev);
  const h = hotspotAt(p.x, p.y);
  if (!h) {
    // walk to the clicked floor spot, no action
    state.miraTargetX = Math.max(90, Math.min(1190, p.x));
    state.pendingAction = null;
    playTick(state.muted);
    return;
  }
  state.miraTargetX = walkTargetFor(h);
  state.pendingAction = h.id;
  // already standing there: act at once instead of waiting for a walk
  // that will never start
  if (Math.abs(state.miraTargetX - state.miraX) <= 2) {
    state.pendingAction = null;
    runHotspotAction(h.id);
  }
  playTick(state.muted);
});

canvas.addEventListener('contextmenu', (ev) => {
  ev.preventDefault();
  unlockAudio();
  noteFirstClick(state);
  if (state.ended || state.dialogueOpen) return;
  const p = canvasPos(ev);
  const h = hotspotAt(p.x, p.y);
  if (!h) return;
  state.moves += 1;
  queueDialogue([examineText(h.id, state)]);
});

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && state.selectedItem) {
    state.selectedItem = null;
    renderInventory();
  }
});

// ---- main loop: walk, then act on arrival ----
const WALK_SPEED = 300; // canvas px per second
let lastTs = performance.now();

function frame(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000);
  lastTs = ts;
  const t = ts / 1000;
  if (state.miraWalking || Math.abs(state.miraTargetX - state.miraX) > 2) {
    state.miraWalking = true;
    const dir = Math.sign(state.miraTargetX - state.miraX);
    state.miraX += dir * WALK_SPEED * dt;
    if ((dir > 0 && state.miraX >= state.miraTargetX) || (dir < 0 && state.miraX <= state.miraTargetX)) {
      state.miraX = state.miraTargetX;
      state.miraWalking = false;
      if (state.pendingAction) {
        const id = state.pendingAction;
        state.pendingAction = null;
        runHotspotAction(id);
      }
    }
  }
  drawScene(ctx, state, t);
  if (state.startedAt !== null && !state.ended) {
    timerEl.textContent = formatTime(Date.now() - state.startedAt);
  }
  requestAnimationFrame(frame);
}

// ---- boot ----
renderInventory();
if (!shot) queueDialogue(INTRO_LINES);
else if (state.dialogueQueue.length > 0) showNextDialogueLine();
if (shot === 'ending') {
  timerEl.textContent = formatTime(state.elapsedMs);
  endingStats.textContent = `Finished in ${formatTime(state.elapsedMs)} \u00b7 ${state.moves} moves \u00b7 the festival bell rings at six.`;
  endingEl.style.display = 'flex';
}
requestAnimationFrame(frame);

// ---- debug handle for automated playtests (harmless in play) ----
// clickHotspot dispatches a real mouse event at the hotspot's centre, so
// a playtest drives exactly the input path a player uses.
window.__clockmaker = {
  state,
  hotspots: HOTSPOTS,
  clickHotspot(id) {
    const h = HOTSPOTS.find((x) => x.id === id);
    if (!h) return false;
    const rect = canvas.getBoundingClientRect();
    const cx = rect.left + ((h.x + h.w / 2) / 1280) * rect.width;
    const cy = rect.top + ((h.y + h.h / 2) / 720) * rect.height;
    canvas.dispatchEvent(new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true }));
    return true;
  },
  clickDialogue() {
    dialogueBox.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  },
  selectItem(id) {
    const slot = inventoryEl.querySelector(`.slot[data-item="${id}"]`);
    if (!slot) return false;
    slot.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    return true;
  },
  snapshot() {
    return JSON.parse(JSON.stringify({
      drawerOpen: state.drawerOpen,
      hasKey: state.hasKey,
      hasOil: state.hasOil,
      oiled: state.oiled,
      wound: state.wound,
      ended: state.ended,
      catHintGiven: state.catHintGiven,
      bramTalks: state.bramTalks,
      moves: state.moves,
      miraX: Math.round(state.miraX),
      selectedItem: state.selectedItem,
      dialogueOpen: state.dialogueOpen,
      dialogueText: state.dialogueOpen ? dialogueLine.textContent : null,
    }));
  },
};
