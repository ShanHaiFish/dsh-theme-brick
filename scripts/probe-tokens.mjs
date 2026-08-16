// Probe: which --dsw-shadow-* and gradient tokens are actually CONSUMED by UI rules.
import { readFileSync } from 'node:fs';

const css = readFileSync(
  'C:/home/whaow/.npm-global/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-web-frontend/dist/assets/index-CSGf6Qzd.css',
  'utf8',
);

const targets = [
  '--dsw-shadow-lv1',
  '--dsw-shadow-lv2',
  '--dsw-shadow-lv3',
  '--dsw-linear-gradient-think',
  '--dsw-linear-think-select',
];

for (const t of targets) {
  const re = new RegExp('var\\(' + t.replace(/-/g, '\\-') + '\\)', 'g');
  const matches = css.match(re);
  const n = matches ? matches.length : 0;
  console.log(`${n}x  ${t}`);
}
