// Screenshot presets, driven by ?shot= in the URL.
// Each preset puts the real game into a real, reachable state — the same
// states a player reaches by playing — so a screenshot is a true render
// of the game, never a staged mock-up.

import { bramLineFor } from './dialogue.js';

// ?shot=cover   — mid-game: both inventory items, a Bram line, all labels on
// ?shot=bram    — opening talk with Bram, Mira beside him
// ?shot=oiling  — gears freshly oiled, clock ready to wind
// ?shot=ending  — the bell has rung, ending card up
export function applyShotPreset(state, params) {
  const shot = params.get('shot');
  if (!shot) return null;
  state.labelsAlways = true;
  state.startedAt = Date.now() - 4 * 60 * 1000 - 32000; // 04:32 on the timer

  if (shot === 'cover') {
    state.hasKey = true;
    state.hasOil = true;
    state.drawerOpen = true;
    state.miraX = 1150;
    state.miraTargetX = 1150;
    state.dialogueQueue = [bramLineFor(1, 1)];
    return 'cover';
  }
  if (shot === 'bram') {
    state.miraX = 920;
    state.miraTargetX = 920;
    state.dialogueQueue = [
      { speaker: 'Bram', text: 'Start with the workbench drawer, Mira. Your grandfather\u2019s brass key is in there \u2014 the drawer sticks, so give it a proper tug.' },
    ];
    return 'bram';
  }
  if (shot === 'oiling') {
    state.hasKey = true;
    state.hasOil = true;
    state.drawerOpen = true;
    state.oiled = true;
    state.miraX = 920;
    state.miraTargetX = 920;
    state.dialogueQueue = [
      { speaker: 'Mira', text: 'The gears gleam with fresh oil, ready to turn. All it needs now is the brass key.' },
    ];
    return 'oiling';
  }
  if (shot === 'ending') {
    state.hasKey = true;
    state.hasOil = true;
    state.drawerOpen = true;
    state.oiled = true;
    state.wound = true;
    state.ended = true;
    state.bellRung = true;
    state.elapsedMs = 5 * 60 * 1000 + 41000;
    state.moves = 14;
    return 'ending';
  }
  return null;
}
