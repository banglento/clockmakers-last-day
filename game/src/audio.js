// Tiny WebAudio sound effects, synthesized live — no audio files.
// A soft tick for clicks, a warm bell chime for the ending.

let audioCtx = null;

function ctx() {
  if (audioCtx) return audioCtx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  } catch {
    return null;
  }
  return audioCtx;
}

// Must be called from a user gesture at least once; browsers block audio before that.
export function unlockAudio() {
  const c = ctx();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

export function playTick(muted) {
  if (muted) return;
  const c = ctx();
  if (!c) return;
  try {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.value = 1900;
    g.gain.setValueAtTime(0.05, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.06);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.07);
  } catch { /* sound is decoration; never break the game */ }
}

function bellNote(c, freq, when, dur) {
  const o = c.createOscillator();
  const o2 = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.value = freq;
  o2.type = 'sine';
  o2.frequency.value = freq * 2.76; // inharmonic partial: a bell, not a flute
  const g2 = c.createGain();
  g2.gain.value = 0.25;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(0.22, when + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g);
  o2.connect(g2);
  g2.connect(g);
  g.connect(c.destination);
  o.start(when);
  o2.start(when);
  o.stop(when + dur + 0.05);
  o2.stop(when + dur + 0.05);
}

// The festival bell: three tolls, E5 - C5 - G4, each ringing out.
export function playBell(muted) {
  if (muted) return;
  const c = ctx();
  if (!c) return;
  try {
    const t0 = c.currentTime + 0.05;
    bellNote(c, 659.25, t0, 2.6);
    bellNote(c, 523.25, t0 + 0.9, 2.6);
    bellNote(c, 392.0, t0 + 1.8, 3.4);
  } catch { /* sound is decoration; never break the game */ }
}

export function playPickup(muted) {
  if (muted) return;
  const c = ctx();
  if (!c) return;
  try {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(520, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(880, c.currentTime + 0.09);
    g.gain.setValueAtTime(0.08, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.16);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 0.18);
  } catch { /* sound is decoration; never break the game */ }
}
