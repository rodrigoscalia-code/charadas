import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);

export function contentVersion() {
  const files = ['index.html', 'manifest.webmanifest', ...['css', 'icons', 'js'].flatMap(d => readdirSync(new URL(d, root)).sort().map(f => `${d}/${f}`))];
  const h = createHash('sha256');
  for (const f of files) h.update(f).update(readFileSync(new URL(f, root)));
  return h.digest('hex').slice(0, 10);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sw = new URL('sw.js', root);
  writeFileSync(sw, readFileSync(sw, 'utf8').replace(/'charadas-\w+'/, `'charadas-${contentVersion()}'`));
}
