import test from 'node:test';
import assert from 'node:assert/strict';
import { upVector, isOnForehead, contentAngle, createTiltDetector } from '../js/tilt.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('tela para o teto tem z = 1', () => near(upVector(0, 0).z, 1));
test('tela para o chão tem z = -1', () => near(upVector(180, 0).z, -1));
test('retrato em pé tem y = 1', () => near(upVector(90, 0).y, 1));
test('deitado e vertical está na testa', () => {
  assert.equal(isOnForehead(upVector(0, 90)), true);
  assert.equal(isOnForehead(upVector(0, -90)), true);
});
test('em pé ou na mesa não está na testa', () => {
  assert.equal(isOnForehead(upVector(90, 0)), false);
  assert.equal(isOnForehead(upVector(0, 0)), false);
});
test('gira o conteúdo com a rotação do iPhone travada', () => {
  assert.equal(contentAngle({ x: 1 }, 0), 90);
  assert.equal(contentAngle({ x: -1 }, 0), -90);
});
test('não gira quando o iPhone já girou', () => {
  assert.equal(contentAngle({ x: 1 }, 90), 0);
  assert.equal(contentAngle({ x: -1 }, -90), 0);
  assert.equal(contentAngle({ x: -1 }, 270), 0);
  assert.equal(contentAngle({ x: 1 }, -90), 180);
});
test('para cima acerta uma vez só, até voltar ao meio', () => {
  const d = createTiltDetector();
  assert.deepEqual([0, 0.5, 0.75, 0.9, 0.6, 0.72, 0.3, 0.8].map(z => d.update(z)),
    [null, null, 'correct', null, null, null, 'neutral', 'correct']);
});
test('para baixo passa', () => {
  const d = createTiltDetector();
  d.update(0);
  assert.equal(d.update(-0.75), 'pass');
});
test('começar inclinado não conta', () => {
  const d = createTiltDetector();
  assert.equal(d.update(0.9), null);
});
