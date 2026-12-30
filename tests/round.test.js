import test from 'node:test';
import assert from 'node:assert/strict';
import { createRound } from '../js/round.js';
const make = () => { let n = 0; return createRound(() => `p${++n}`, 60); };

test('acerto vale 1 e passar vale 0', () => {
  const r = make();
  r.answer(true); r.next(); r.answer(false);
  assert.equal(r.score, 1);
  assert.deepEqual(r.results, [{ word: 'p1', status: 'correct' }, { word: 'p2', status: 'pass' }]);
});
test('segunda resposta para a mesma palavra é ignorada', () => {
  const r = make();
  r.answer(true); r.answer(true);
  assert.equal(r.score, 1);
});
test('palavra na tela ao fim do tempo não conta', () => {
  const r = make();
  r.tick(60000);
  assert.equal(r.phase, 'over');
  assert.equal(r.remaining, 0);
  assert.deepEqual(r.results, [{ word: 'p1', status: 'timeout' }]);
  assert.equal(r.score, 0);
});
test('tempo corre durante a cor e não cria palavra cinza', () => {
  const r = make();
  r.answer(true); r.tick(60000);
  assert.equal(r.phase, 'over');
  assert.deepEqual(r.results, [{ word: 'p1', status: 'correct' }]);
});
test('pausa para o tempo e descarta a palavra vista', () => {
  const r = make();
  r.pause(); r.tick(5000); r.answer(true);
  assert.equal(r.remaining, 60000);
  r.resume();
  assert.equal(r.current, 'p2');
  assert.deepEqual(r.results, []);
});
test('nada muda depois do fim', () => {
  const r = make();
  r.finish(); r.answer(true); r.next(); r.resume();
  assert.equal(r.phase, 'over');
  assert.equal(r.score, 0);
});
