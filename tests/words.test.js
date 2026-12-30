import test from 'node:test';
import assert from 'node:assert/strict';
import { categories } from '../js/words.js';
import { parseCard } from '../js/card.js';
const norm = w => parseCard(w).word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

test('são 12 categorias com ids únicos', () => {
  assert.equal(new Set(categories.map(c => c.id)).size, 12);
});
for (const c of categories) test(`${c.name}: pelo menos 120 palavras únicas`, () => {
  const seen = new Set(), repeated = c.words.filter(w => seen.has(norm(w)) || !seen.add(norm(w)));
  assert.deepEqual(repeated, []);
  assert.ok(c.words.every(w => w && w === w.trim()));
  assert.ok(c.words.length >= 120, String(c.words.length));
});
