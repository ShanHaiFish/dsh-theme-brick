// Final package-integrity check (run from repo root: node scripts/check-package.mjs)
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const need = ['name', 'version', 'main', 'exports', 'dsh', 'peerDependencies'];
for (const k of need) {
  if (!(k in pkg)) throw new Error(`package.json missing: ${k}`);
}
console.log(`package.json OK: ${pkg.name}@${pkg.version}`);
console.log(`dsh.client.inject: ${JSON.stringify(pkg.dsh.client.inject)}`);

for (const [sub, path] of Object.entries(pkg.exports)) {
  if (sub === './package.json') continue;
  if (!existsSync(join(root, path))) throw new Error(`export missing file: ${path}`);
  console.log(`export ${sub} -> ${path} OK`);
}

for (const f of pkg.files) {
  if (f.endsWith('.js') && !existsSync(join(root, f))) throw new Error(`files[] missing: ${f}`);
}
console.log(`files[] OK: ${pkg.files.join(', ')}`);

const bundle = readFileSync(join(root, 'lib', 'client.js'), 'utf8');
const m = bundle.match(/id:\s*"([^"]+)"/);
if (!m || m[1] !== pkg.name) throw new Error(`bundle id mismatch: ${m ? m[1] : '(none)'}`);
console.log(`bundle id matches package name: ${m[1]}`);

console.log('ALL PACKAGE CHECKS PASSED');
