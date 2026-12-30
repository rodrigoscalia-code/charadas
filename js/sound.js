let ctx;
// Precisa ser chamado dentro de um toque: o iPhone só libera áudio assim.
export function unlockSound() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
function note(freq, at, length, type = 'sine', volume = 0.35) {
  const t = ctx.currentTime + at, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}
const sounds = {
  correct: () => { note(660, 0, 0.16); note(990, 0.1, 0.32); },
  pass: () => { note(260, 0, 0.18, 'triangle'); note(185, 0.13, 0.32, 'triangle'); },
  end: () => { note(784, 0, 0.2); note(784, 0.22, 0.2); note(523, 0.44, 0.5); },
};
export function play(name) {
  if (ctx) sounds[name]();
}
