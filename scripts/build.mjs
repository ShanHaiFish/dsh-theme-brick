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

// Per-target React binding: the bundle resolves 'react' through the shell
// module table (require), while the dynamic client half forbids require —
// there React is a closure symbol, so the declaration line is removed.
const REACT_LINE = /^const React = \(typeof require.*$/m;
const BUNDLE_REACT = `const React = require('react');`;

const bundleBody = body.replace(REACT_LINE, BUNDLE_REACT);
const dynamicBody = body.replace(REACT_LINE, '');

const bundle = `${BUNDLE_HEADER}window.__ModuleLoader__.load({
	id: "dsh-theme-brick",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
${bundleBody
  .split('\n')
  .map((line) => '\t\t' + line)
  .join('\n')}
		return module.exports;
	}
});
`;

// Guard: no require() may survive in the dynamic variant's CODE (comments
// may mention the bundle binding for documentation).
const dynamicCodeLines = dynamicBody.split('\n').filter((line) => !/^\s*\/\//.test(line));
if (dynamicCodeLines.some((line) => line.includes('require('))) {
  throw new Error('build: dynamic variant must not contain require()');
}

// The dynamic variant is a plain function body: the `module.exports` tail
// becomes `return`.
const dynamic = `${dynamicBody.replace(
  'module.exports = { TOKENS, inject, apply };',
  'return { TOKENS, inject, apply };',
)}
`;

if (!dynamic.includes('return { TOKENS, inject, apply };')) {
  throw new Error('build: expected the `module.exports` tail anchor in src/client.js');
}

mkdirSync(join(root, 'lib'), { recursive: true });
writeFileSync(join(root, 'lib', 'client.js'), bundle, 'utf8');
// The dynamic variant is a build byproduct for in-session dynamic-Plugin
// verification only — it must never be npm-published, so it lives outside
// lib/ (which `files` ships).
writeFileSync(join(root, 'scripts', 'client.dynamic.js'), dynamic, 'utf8');

console.log('built lib/client.js and scripts/client.dynamic.js');
