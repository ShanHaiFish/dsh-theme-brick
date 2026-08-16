/**
 * dsh-theme-brick build script.
 *
 * Reads the single source of truth (src/client.js) and emits:
 *   lib/client.js          — the __ModuleLoader__ bundle consumed by
 *                            dsh-client-modules (Catppuccin/tsdown shape:
 *                            lazy-CJS factory, module/exports preamble,
 *                            `return module.exports`).
 *   lib/client.dynamic.js  — the same logic as a plain function body
 *                            returning { TOKENS, inject, apply }, for
 *                            in-session dynamic-Plugin verification.
 *
 * Usage: node scripts/build.mjs
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const body = readFileSync(join(root, 'src', 'client.js'), 'utf8');

// Guard: the bundle must stay pure CJS — no ESM syntax leaks in.
if (/^\s*import\s/m.test(body) || /^\s*export\s/m.test(body)) {
  throw new Error('src/client.js must stay pure CommonJS (no import/export statements)');
}

const BUNDLE_HEADER = `/**
 * dsh-theme-brick — browser half (bundle). GENERATED FILE:
 * run \`node scripts/build.mjs\` to regenerate from src/client.js.
 *
 * Loaded by dsh-client-modules at /plugins/dsh-theme-brick/client.js and
 * executed through the vendored cordis Loader's lazy-CJS module table
 * (window.__ModuleLoader__.load). The factory body is plain CJS with
 * require() resolved against the shell's module table — the same shape the
 * shipped ui-* packages' tsdown bundles emit.
 */
`;

const bundle = `${BUNDLE_HEADER}window.__ModuleLoader__.load({
	id: "dsh-theme-brick",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
${body
  .split('\n')
  .map((line) => '\t\t' + line)
  .join('\n')}
		return module.exports;
	}
});
`;

const dynamic = `${body.replace(
  'module.exports = { TOKENS, inject, apply };',
  'return { TOKENS, inject, apply };',
)}
`;

if (!dynamic.includes('return { TOKENS, inject, apply };')) {
  throw new Error('build: expected the `module.exports` tail anchor in src/client.js');
}

mkdirSync(join(root, 'lib'), { recursive: true });
writeFileSync(join(root, 'lib', 'client.js'), bundle, 'utf8');
writeFileSync(join(root, 'lib', 'client.dynamic.js'), dynamic, 'utf8');

console.log('built lib/client.js and lib/client.dynamic.js');
