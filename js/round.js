// Fases: playing (palavra na tela), feedback (verde ou vermelho), paused, over.
export function createRound(draw, seconds) {
  const r = {
    current: draw(),
    phase: 'playing',
    remaining: seconds * 1000,
    results: [],
    get score() { return r.results.filter(x => x.status === 'correct').length; },
    answer(correct) {
      if (r.phase !== 'playing') return;
      r.results.push({ word: r.current, status: correct ? 'correct' : 'pass' });
      r.phase = 'feedback';
    },
    next() {
      if (r.phase !== 'feedback') return;
      r.current = draw();
      r.phase = 'playing';
    },
    tick(ms) {
      if (r.phase !== 'playing' && r.phase !== 'feedback') return;
      r.remaining = Math.max(0, r.remaining - ms);
      if (r.remaining === 0) r.finish();
    },
    pause() {
      if (r.phase === 'playing' || r.phase === 'feedback') r.phase = 'paused';
    },
    // Quem joga pode ter visto a palavra ao tocar na tela, então vem outra.
    resume() {
      if (r.phase !== 'paused') return;
      r.current = draw();
      r.phase = 'playing';
    },
    finish() {
      if (r.phase === 'playing') r.results.push({ word: r.current, status: 'timeout' });
      r.phase = 'over';
    },
  };
  return r;
}
