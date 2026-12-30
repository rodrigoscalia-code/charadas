import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCard } from '../js/card.js';

test('separa a palavra da dica', () => assert.deepEqual(parseCard('1857 | O Livro dos Espíritos'), { word: '1857', hint: 'O Livro dos Espíritos' }));
test('palavra sem dica', () => assert.deepEqual(parseCard('Girafa'), { word: 'Girafa', hint: '' }));
