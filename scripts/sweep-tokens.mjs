// Sweep: every --dsw-*/--ds-* var CONSUMED (var()) across shipped CSS files AND
// CSS-module strings embedded in plugin JS bundles, sorted by frequency —
// the complete stable override surface.
import { readdirSync, readFileSync } from 'node:fs';

const root = 'C:/home/whaow/.npm-global/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai';
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = dir + '/' + e.name;
    if (e.isDirectory()) walk(p);
    else if (/\.(css|js|mjs)$/.test(e.name)) files.push(p);
  }
})(root);

const consumed = new Map();
for (const f of files) {
  const c = readFileSync(f, 'utf8');
  for (const m of c.matchAll(/var\((--dsw-[a-z0-9-]+|--ds-[a-z0-9-]+)/g)) {
    consumed.set(m[1], (consumed.get(m[1]) || 0) + 1);
  }
}
const rows = [...consumed.entries()].sort((a, b) => b[1] - a[1]);
console.log(`files scanned: ${files.length} | consumed vars: ${rows.length}`);
for (const [k, n] of rows) console.log(`${String(n).padStart(4)}x  ${k}`);
