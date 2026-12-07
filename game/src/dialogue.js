// Every line of dialogue in The Clockmaker's Last Day.
// Bram remembers what Mira has already done: his lines are chosen by the
// story stage, so talking to him twice is never the same conversation.

export const INTRO_LINES = [
  { speaker: 'Bram', text: 'Mira! Thank the gears you\u2019re here. The town clock stopped at dusk \u2014 and the festival bell must ring at six.' },
  { speaker: 'Mira', text: 'Six? That\u2019s barely an hour away, Bram!' },
  { speaker: 'Bram', text: 'Then we\u2019d best get moving. The drawer sticks, the gears are rusted, and old Mister Whiskers knows more than he lets on.' },
];

// Bram's answer when Mira talks to him, one line per story stage.
export function bramLineFor(stage, talks) {
  if (stage === 3) {
    return { speaker: 'Bram', text: 'Listen... there it is. The town clock lives again, Mira. Your grandfather would be proud.' };
  }
  if (stage === 2) {
    return { speaker: 'Bram', text: 'Smooth as butter now, those gears. Wind her up with the key, Mira \u2014 turn it slow, and listen for the catch.' };
  }
  if (stage === 1) {
    return { speaker: 'Bram', text: 'The brass key! Good. But look at those gears \u2014 rusted solid. No key in the world turns rust. The oil can is up on the shelf.' };
  }
  if (talks === 0) {
    return { speaker: 'Bram', text: 'Start with the workbench drawer, Mira. Your grandfather\u2019s brass key is in there \u2014 the drawer sticks, so give it a proper tug.' };
  }
  return { speaker: 'Bram', text: 'The drawer, Mira. Brass key, stuck drawer. And mind the cat \u2014 he watches the clock more than I do.' };
}

export const CAT_HINT = {
  speaker: 'Mister Whiskers',
  text: 'Mrrp. Mister Whiskers pads over to the old clock and stares at the rusted gears \u2014 then back at the oil can on the shelf. Subtle, he is not.',
};

export const CAT_HINT_OILED = {
  speaker: 'Mister Whiskers',
  text: 'Mrrp! (Translation: the gears are oiled. Now wind the clock, human.)',
};

export const CAT_LINES = [
  { speaker: 'Mira', text: 'What is it, Whiskers? You only sit like that when something\u2019s wrong with the clock.' },
];

// Descriptive text for right-click examine, per hotspot and story state.
export function examineText(id, s) {
  switch (id) {
    case 'clock':
      if (s.wound) return { speaker: 'Mira', text: 'The grandfather clock, alive at last \u2014 hands sweeping, pendulum swinging, bell ready to sing.' };
      if (s.oiled) return { speaker: 'Mira', text: 'The gears gleam with fresh oil, ready to turn. All it needs now is the brass key.' };
      return { speaker: 'Mira', text: 'The grandfather clock. Its hands froze at dusk, and rust blooms across the gears like orange frost.' };
    case 'drawer':
      if (s.drawerOpen) return { speaker: 'Mira', text: 'The drawer hangs open, empty now \u2014 just sawdust and a bent nail.' };
      return { speaker: 'Mira', text: 'The workbench drawer. It sticks \u2014 something heavy is inside.' };
    case 'shelf':
      if (s.hasOil) return { speaker: 'Mira', text: 'Jars of spare hands, springs and screws. The oil can\u2019s spot on the shelf is empty now.' };
      return { speaker: 'Mira', text: 'Jars of spare hands, springs and screws. And the oil can, right where Bram always leaves it.' };
    case 'bram':
      return { speaker: 'Mira', text: 'Bram, the old clockmaker. Seventy years of ticking, and he still hears a skipped beat from across the room.' };
    case 'cat':
      return { speaker: 'Mira', text: 'Mister Whiskers, the workshop cat. He has supervised every repair since before Mira was born.' };
    default:
      return { speaker: 'Mira', text: 'Just the old workshop, smelling of oil and sawdust.' };
  }
}

// Lines spoken when an inventory item is used on a hotspot.
export function useItemLine(item, target, s) {
  if (target === 'clock' && item === 'oil') {
    if (s.oiled) return [{ speaker: 'Mira', text: 'The gears are already gleaming with oil.' }];
    return [
      { speaker: 'Mira', text: 'Mira works the oil into every gear, easing the rust loose one drop at a time...' },
      { speaker: 'Bram', text: 'That\u2019s it \u2014 hear how they sigh? Now the key, Mira. Wind her up.' },
    ];
  }
  if (target === 'clock' && item === 'key') {
    if (!s.oiled) return [{ speaker: 'Mira', text: 'The key turns half a notch and sticks. The gears are rusted solid \u2014 oil them first.' }];
    return null; // winding is handled by the ending sequence, not dialogue
  }
  if (target === 'cat' && item === 'oil') {
    return [{ speaker: 'Mira', text: 'Mister Whiskers dodges the oil can with great dignity.' }];
  }
  if (target === 'cat' && item === 'key') {
    return [{ speaker: 'Mira', text: 'Mister Whiskers sniffs the key. Not food. He loses interest at once.' }];
  }
  if (target === 'bram' && item === 'oil') {
    return [{ speaker: 'Bram', text: 'Save the oil for the clock, Mira \u2014 my joints are stiff, but they\u2019re not that stiff.' }];
  }
  if (target === 'bram' && item === 'key') {
    return [{ speaker: 'Bram', text: 'That key opens the clock, not me. Though at my age, a winding wouldn\u2019t hurt.' }];
  }
  return [{ speaker: 'Mira', text: 'That doesn\u2019t fit here.' }];
}

// Lines for plain left-clicks on hotspots (no item selected).
export function clickLine(id, s) {
  switch (id) {
    case 'drawer':
      if (s.drawerOpen) return [{ speaker: 'Mira', text: 'Empty now \u2014 just sawdust and a bent nail.' }];
      return [
        { speaker: 'Mira', text: 'The drawer gives way with a squeak \u2014 inside, wrapped in cloth: the Brass Key!' },
      ];
    case 'shelf':
      if (s.hasOil) return [{ speaker: 'Mira', text: 'Nothing else I need up there.' }];
      return [{ speaker: 'Mira', text: 'The Oil Can! Bram leaves it on the shelf, always in the same spot.' }];
    case 'cat':
      if (!s.catHintGiven) return [...CAT_LINES, s.oiled ? CAT_HINT_OILED : CAT_HINT];
      return [s.oiled ? CAT_HINT_OILED : CAT_HINT];
    case 'bram':
      return [bramLineFor(s.wound ? 3 : s.oiled ? 2 : s.hasKey ? 1 : 0, s.bramTalks)];
    case 'clock':
      if (s.wound) return [{ speaker: 'Mira', text: 'Tick... tock... tick... tock. Music, after all that silence.' }];
      if (s.oiled) return [{ speaker: 'Mira', text: 'The gears are oiled and ready. Wind the clock with the Brass Key.' }];
      return [{ speaker: 'Mira', text: 'The clock\u2019s hands are frozen at dusk, and the gears won\u2019t budge. Rust has them in its teeth.' }];
    default:
      return [{ speaker: 'Mira', text: 'Hmm.' }];
  }
}
