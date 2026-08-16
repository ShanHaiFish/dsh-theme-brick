// Verify dsh-theme-brick end to end without a browser:
//   1. Materialize the bundle exactly like dsh-client-modules does.
//   2. Token gate: every token is a valid {light, dark} pair, defined in the
//      product stylesheets, and consumed (var()) by UI rules.
//   3. Switch lifecycle: default ON applies the layer; setEnabled(false)
//      disposes it; setEnabled(true) re-applies; fiber disposer cleans up.
//   4. Store contract shape: spec + create() → {actions, getSnapshot,
//      subscribe, clearPersisted}.
// Usage: node scripts/verify-plugin.mjs

import { readdirSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const bundle = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');

let failures = 0;
const check = (label, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures += 1;
};

// ---- 1. Materialize (loader semantics: load({id, factory}) → factory(require) → exports) ----
let entry;
global.window = { __ModuleLoader__: { load: (e) => { entry = e; } } };
vm.runInThisContext(bundle);
check(`bundle id is dsh-theme-brick (${entry.id})`, entry.id === 'dsh-theme-brick');

const requireStub = (id) => {
  if (id === 'react') return { createElement: () => ({ __reactStub: true }) };
  throw new Error(`unexpected require: ${id}`);
};
const mod = entry.factory(requireStub);
const exported = Object.keys(mod).sort().join(',');
check(`exports { TOKENS, inject, apply } (${exported})`, exported === 'TOKENS,apply,inject');
check('inject = [theme, slots, locale]', JSON.stringify(mod.inject) === '["theme","slots","locale"]');

// ---- 2. Token gate ----
const tokens = mod.TOKENS;
const names = Object.keys(tokens);
let shapeBad = 0;
for (const [n, v] of Object.entries(tokens)) {
  if (typeof v !== 'object' || typeof v.light !== 'string' || typeof v.dark !== 'string' || !v.light || !v.dark) {
    shapeBad += 1;
    console.log('  bad shape:', n);
  }
}
check(`token shape: ${names.length} pairs, ${shapeBad} invalid`, shapeBad === 0);

const scope = 'C:/home/whaow/.npm-global/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai';
const files = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = d + '/' + e.name;
    if (e.isDirectory()) walk(p);
    else if (/\.(css|js|mjs)$/.test(e.name)) files.push(p);
  }
})(scope);
const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
const defined = new Set();
for (const m of all.matchAll(/--dsw-[a-z0-9-]+/g)) defined.add(m[0]);
let dead = 0;
for (const t of names) {
  const re = new RegExp('var\\(' + t.replace(/-/g, '\\-') + '[^)]*\\)', 'g');
  const n = (all.match(re) || []).length;
  if (!defined.has(t) || n < 1) {
    dead += 1;
    console.log('  dead/missing:', t, n + 'x');
  }
}
check(`token gate: all defined + consumed (${names.length - dead}/${names.length})`, dead === 0);

// ---- 3. Switch lifecycle ----
let layerActive = false;
let disposals = 0;
let registered = null;
let localeRegistered = null;

const ctx = {
  theme: {
    overrideTokens(source, t) {
      layerActive = true;
      return () => { layerActive = false; disposals += 1; };
    },
  },
  locale: {
    register(ns, dicts) { localeRegistered = { ns, dicts }; return () => {}; },
  },
  slots: {
    inject(key, cb) {
      if (key !== 'settings.general.item') throw new Error('unexpected slot: ' + key);
      registered = cb();
    },
    register(opts, render) {
      return { ...opts, render };
    },
  },
  effect(fn) { return fn(); },
};

const fiberDispose = mod.apply(ctx);

// default ON
check('default: layer active on boot', layerActive === true);
// row registration shape
check('row registered into settings.general.item', registered !== null);
check('row id/order = brick/15', registered.id === 'brick' && registered.order === 15);
check('row carries locale namespace', registered.locale === 'settings.brick');
check('locale dicts registered (zh + en)', localeRegistered !== null && localeRegistered.dicts.zh && localeRegistered.dicts.en);
// store contract
const store = registered.store;
check('store handle has spec + create', store && typeof store.spec === 'object' && typeof store.create === 'function');
const instance = store.create();
check(
  'store instance contract {actions, getSnapshot, subscribe, clearPersisted}',
  instance && typeof instance.actions.sync === 'function' && typeof instance.getSnapshot === 'function' &&
    typeof instance.subscribe === 'function' && typeof instance.clearPersisted === 'function',
);
let notified = 0;
const unsub = instance.subscribe(() => { notified += 1; });
check('store getSnapshot init', instance.getSnapshot().enabled === true && instance.getSnapshot().revision === -1);

// inject face — bound to the instance's OWN baked actions, exactly as the
// framework does (the inject factory receives the instance's actions)
const face = registered.inject(instance.actions);
check('inject face exposes setEnabled', typeof face.setEnabled === 'function');
check('inject bind syncs current state', instance.getSnapshot().enabled === true && instance.getSnapshot().revision === 1);

// toggle off → layer disposed
const snapBeforeOff = instance.getSnapshot();
face.setEnabled(false);
check('off: layer disposed', layerActive === false && disposals === 1);
check('off: store synced', instance.getSnapshot().enabled === false && instance.getSnapshot().revision === 2);
check('off: subscribers notified', notified >= 1);
check('uSES: snapshot reference CHANGES after sync', instance.getSnapshot() !== snapBeforeOff);

// uSES render simulation — React's useSyncExternalStore bails out when
// getSnapshot returns the same reference; the reported bug was an in-place
// mutation leaving the switch UI frozen while the theme still toggled.
let lastSnap = instance.getSnapshot();
let uSESrenders = 0;
const uSESRender = () => {
  const snap = instance.getSnapshot();
  if (snap !== lastSnap) {
    lastSnap = snap;
    uSESrenders += 1;
  }
};
instance.subscribe(uSESRender);
face.setEnabled(true); // on again → must trigger a uSES re-render
check('uSES render simulation: re-render fires on toggle', uSESrenders >= 1 && lastSnap.enabled === true);

// toggle on → re-applied
face.setEnabled(true);
check('on: layer re-applied (one layer)', layerActive === true && disposals === 1);

// fiber dispose → final cleanup
fiberDispose();
check('fiber dispose: layer removed exactly once more', layerActive === false && disposals === 2);

// row component renders (react stub)
const Row = registered.render;
const rendered = Row({ t: (k) => k, useStore: (sel) => sel(instance.getSnapshot()), setEnabled: face.setEnabled });
check('row renders a switch button', rendered !== undefined);

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
