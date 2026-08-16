// Fallback-tolerant consumption check for suspected dead tokens.
import { readdirSync, readFileSync } from 'node:fs';
const root = 'C:/home/whaow/.npm-global/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai';
const files = [];
(function walk(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const p = d + '/' + e.name; if (e.isDirectory()) walk(p); else if (/\.(css|js|mjs)$/.test(e.name)) files.push(p); } })(root);
const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
const suspects = ['--dsw-alias-button-primary-dimmed', '--dsw-specific-bubble-highlight', '--dsw-alias-toast-bg', '--dsw-alias-bg-multi-select', '--dsw-alias-toast-bg', '--dsw-specific-bubble'];
for (const t of suspects) {
  const re = new RegExp('var\\(' + t.replace(/-/g, '\\-') + '[^)]*\\)', 'g');
  const n = (all.match(re) || []).length;
  const defs = (all.match(new RegExp(t + '\\s*:', 'g')) || []).length;
  console.log('consumed ' + n + 'x | defined ' + defs + 'x | ' + t);
}
