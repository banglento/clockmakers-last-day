// Hotspot definitions for the workshop scene.
// Coordinates are in the canvas's 1280x720 space. Each hotspot has a
// walk-to x (where Mira stops) and a short verb for the cursor tooltip.

export const HOTSPOTS = [
  {
    id: 'clock',
    label: 'Grandfather Clock',
    verb: 'Wind the clock',
    x: 872, y: 84, w: 216, h: 556,
    walkX: 980,
  },
  {
    id: 'drawer',
    label: 'Workbench Drawer',
    verb: 'Open the drawer',
    x: 108, y: 512, w: 176, h: 92,
    walkX: 200,
  },
  {
    id: 'shelf',
    label: 'Tool Shelf',
    verb: 'Take the oil can',
    x: 348, y: 92, w: 192, h: 126,
    walkX: 440,
  },
  {
    id: 'bram',
    label: 'Bram, the Clockmaker',
    verb: 'Talk to Bram',
    x: 552, y: 392, w: 140, h: 248,
    walkX: 650,
  },
  {
    id: 'cat',
    label: 'Mister Whiskers',
    verb: 'Pet the cat',
    x: 222, y: 340, w: 104, h: 74,
    walkX: 280,
  },
];

export function hotspotAt(x, y) {
  // Later hotspots are drawn on top, so check them first.
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) ?? null;
}

// Where Mira stands to reach a hotspot, clamped to the walkable floor.
export function walkTargetFor(hotspot) {
  return Math.max(90, Math.min(1190, hotspot.walkX));
}
