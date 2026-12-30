import test from 'node:test';
import assert from 'node:assert/strict';
import { createDeck, parseUsed } from '../js/deck.js';

test('não repete até acabar a categoria', () => {
  const d = createDeck(['a', 'b', 'c'], []);
  assert.deepEqual([d.draw(), d.draw(), d.draw()].sort(), ['a', 'b', 'c']);
});
test('não sorteia palavras de rodadas anteriores', () => {
  assert.equal(createDeck(['a', 'b', 'c'], ['a', 'b']).draw(), 'c');
});
test('ao acabar, recomeça sem repetir as da rodada', () => {
  const d = createDeck(['a', 'b', 'c'], ['a', 'b']);
  assert.deepEqual([d.draw(), ...[d.draw(), d.draw()].sort()], ['c', 'a', 'b']);
});
test('se a rodada usar tudo, continua sorteando', () => {
  const d = createDeck(['a', 'b'], []);
  d.draw(); const last = d.draw();
  assert.notEqual(d.draw(), last);
});
test('avisa as palavras usadas para salvar', () => {
  let saved;
  const d = createDeck(['a', 'b'], ['a'], { onChange: u => { saved = u; } });
  d.draw();
  assert.deepEqual(saved, ['a', 'b']);
});
test('dados corrompidos viram lista vazia', () => {
  for (const bad of [null, '{', '{}', '5']) assert.deepEqual(parseUsed(bad), []);
  assert.deepEqual(parseUsed('["a"]'), ['a']);
});
