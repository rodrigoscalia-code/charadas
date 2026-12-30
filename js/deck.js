export function parseUsed(json) {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function createDeck(words, used, { random = Math.random, onChange = () => {} } = {}) {
  let seen = new Set(used.filter(w => words.includes(w)));
  let round = new Set();
  let last = null;
  return {
    draw() {
      let pool = words.filter(w => !seen.has(w) && !round.has(w));
      if (!pool.length) {
        seen = new Set();
        pool = words.filter(w => !round.has(w));
      }
      if (!pool.length) {
        round = new Set();
        pool = words.filter(w => w !== last);
      }
      last = pool[Math.floor(random() * pool.length)];
      seen.add(last);
      round.add(last);
      onChange([...seen]);
      return last;
    },
  };
}
