// Verify: every Brick token is defined in product styles and consumed by UI rules.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
let entry;
global.window = { __ModuleLoader__: { load: (x) => { entry = x; } } };
vm.runInThisContext(readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'));
const T = entry.factory(() => { throw new Error('no require'); }).TOKENS;
const root = 'C:/home/whaow/.npm-global/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai';
const files = [];
(function walk(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const p = d + '/' + e.name; if (e.isDirectory()) walk(p); else if (/\.(css|js|mjs)$/.test(e.name)) files.push(p); } })(root);
import { readdirSync } from 'node:fs';
const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
const defined = new Set();
for (const m of all.matchAll(/--dsw-[a-z0-9-]+/g)) defined.add(m[0]);
let dead = 0;
for (const t of Object.keys(T)) {
  const re = new RegExp('var\\(' + t.replace(/-/g, '\\-') + '\\)', 'g');
  const n = (all.match(re) || []).length;
  const ok = defined.has(t) && n >= 1;
  if (!ok) { dead++; console.log((defined.has(t) ? 'defined, NOT consumed' : 'MISSING') + ': ' + t + ' (' + n + 'x)'); }
}
console.log('tokens:', Object.keys(T).length, '| dead/missing:', dead);
