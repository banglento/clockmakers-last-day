// Game state for The Clockmaker's Last Day.
// One plain object holds every flag the puzzle chain needs, so the scene,
// the dialogue and the hotspot actions all read the same truth.

export function createState() {
  return {
    startedAt: null,      // ms timestamp of the first click (timer starts here)
    elapsedMs: 0,         // ms since startedAt, frozen at the ending
    moves: 0,             // counted clicks that did something
    drawerOpen: false,
    hasKey: false,        // Brass Key in the inventory
    hasOil: false,        // Oil Can in the inventory
    oiled: false,         // grandfather clock gears oiled
    wound: false,         // clock wound with the brass key
    ended: false,         // ending overlay shown
    catHintGiven: false,
    bramTalks: 0,         // how often Bram has been talked to
    miraX: 640,           // Mira's feet x on the 1280-wide canvas
    miraTargetX: 640,
    miraWalking: false,
    pendingAction: null,  // hotspot action queued until Mira arrives
    selectedItem: null,   // 'key' | 'oil' | null
    dialogueQueue: [],    // [{speaker, text}] waiting to be shown
    dialogueOpen: false,
    hoverId: null,        // hotspot id under the cursor
    labelsAlways: false,  // shot mode: paint every hotspot label
    bellRung: false,
    muted: false,
  };
}

// The story stage, 0..3. Bram's dialogue and the clock's look key off this.
export function stageOf(s) {
  if (s.wound) return 3;
  if (s.oiled) return 2;
  if (s.hasKey) return 1;
  return 0;
}

// Inventory contents, in strip order. Empty slots render as dashed outlines.
export function inventoryItems(s) {
  const items = [];
  if (s.hasKey) items.push('key');
  if (s.hasOil) items.push('oil');
  return items;
}

export const ITEM_NAMES = { key: 'Brass Key', oil: 'Oil Can' };

// Start the clock on the player's first real click.
export function noteFirstClick(s) {
  if (s.startedAt === null) s.startedAt = Date.now();
}

// Freeze the timer when the game ends and return a mm:ss string.
export function freezeTimer(s) {
  if (s.startedAt !== null) s.elapsedMs = Date.now() - s.startedAt;
  return formatTime(s.elapsedMs);
}

export function formatTime(ms) {
  const total = Math.floor(ms / 1000);
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const sec = String(total % 60).padStart(2, '0');
  return `${m}:${sec}`;
}

// Reset everything for a fresh playthrough, keeping the mute choice.
export function resetState(s) {
  const muted = s.muted;
  const fresh = createState();
  fresh.muted = muted;
  Object.keys(s).forEach((k) => delete s[k]);
  Object.assign(s, fresh);
}
