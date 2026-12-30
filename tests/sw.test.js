import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { contentVersion } from '../tools/version.js';
const root = new URL('../', import.meta.url);
const sw = readFileSync(new URL('sw.js', root), 'utf8');

test('guarda todos os arquivos do app para uso sem internet', () => {
  for (const dir of ['js', 'css', 'icons']) for (const f of readdirSync(new URL(dir, root))) assert.ok(sw.includes(`'${dir}/${f}'`), `${dir}/${f}`);
});
test('versão acompanha o conteúdo (se falhar: npm run version)', () => {
  assert.ok(sw.includes(`'charadas-${contentVersion()}'`));
});
