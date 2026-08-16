/**
 * dsh-theme-brick — browser half (bundle). GENERATED FILE:
 * run `node scripts/build.mjs` to regenerate from src/client.js.
 *
 * Loaded by dsh-client-modules at /plugins/dsh-theme-brick/client.js and
 * executed through the vendored cordis Loader's lazy-CJS module table
 * (window.__ModuleLoader__.load). The factory body is plain CJS with
 * require() resolved against the shell's module table — the same shape the
 * shipped ui-* packages' tsdown bundles emit.
 */
window.__ModuleLoader__.load({
	id: "dsh-theme-brick",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		/**
		 * dsh-theme-brick — browser half (source of truth).
		 *
		 * Build: `node scripts/build.mjs`
		 *   → lib/client.js         (bundle consumed by dsh-client-modules)
		 *   → lib/client.dynamic.js (same logic as a dynamic Cordis function body,
		 *                            used for in-session verification)
		 *
		 * Philosophy (see DESIGN.md): Brick — 砌筑。
		 *   - 面是材料 (surfaces are materials): warm plaster/paper/clay, not cold blue glass.
		 *   - 缝是灰缝 (lines are mortar joints): honest, even hairlines with a warm undertone.
		 *   - 一砖一色 (one fired-clay accent): a single terracotta (light) / ember (dark)
		 *     accent carried through the exact channels the product itself uses for its
		 *     brand blue — hue rotation, zero structural change.
		 *   - 克制 (restraint): one service call, no DOM, no global CSS, no animation,
		 *     no UI, no settings. The layer composes with every other plugin's token
		 *     layers and removes cleanly on stop.
		 *
		 * Phase 4 (see PLAN-PHASE4-SWITCH.md): the one piece of UI the product's own
		 * philosophy warrants — a Settings → General row with an on/off switch, so a
		 * statically installed bundle can be disabled without uninstalling. The row
		 * follows the shipped Appearance-row pattern (settings.general.item seat,
		 * store + locale + inject face), persists to localStorage, and toggles the
		 * override layer in place. The layer itself is unchanged: one service call,
		 * composable and removable.
		 *
		 * The single platform surface this plugin touches:
		 *   theme.overrideTokens(source, tokens) — Client theme service
		 *   (provided by @deepseek-ai/dsh-client-ui-theme, declared in dsh.client.inject).
		 */
		
		'use strict';
		
		/**
		 * The Brick override layer: token name → { light, dark } pair.
		 * Values are concrete colors (no var() indirection — same rule as the
		 * ecosystem's token-first themes), all checked for WCAG AA contrast.
		 *
		 * The 13 documented alias tokens (Theme.listTokens) are all covered;
		 * every extended token below exists in the rc.6 base stylesheet and is
		 * justified individually — no token is overridden for decoration.
		 */
		const TOKENS = {
		  /* ---- 面 Surfaces: plaster, paper, clay ---- */
		  '--dsw-alias-bg-base': { light: '#FAF8F3', dark: '#171310' },
		  '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#1E1914' },
		  '--dsw-alias-bg-layer-2': { light: '#F3EFE6', dark: '#262018' },
		  '--dsw-alias-bg-overlay': { light: '#F0EADF', dark: '#332B20' },
		  '--dsw-specific-sidebar-fill': { light: '#F2EDE2', dark: '#121009' },
		
		  /* ---- 缝 Mortar joints: warm hairlines, honest and even ---- */
		  '--dsw-alias-border-l1': { light: 'rgba(82, 60, 34, 0.10)', dark: 'rgba(244, 232, 214, 0.07)' },
		  '--dsw-alias-border-l2': { light: 'rgba(82, 60, 34, 0.18)', dark: 'rgba(244, 232, 214, 0.14)' },
		
		  /* ---- 墨 Ink: warm text hierarchy ---- */
		  '--dsw-alias-label-primary': { light: '#241B12', dark: '#F1E7D5' },
		  '--dsw-alias-label-secondary': { light: '#5E5549', dark: '#C4B7A1' },
		  '--dsw-alias-label-tertiary': { light: '#8B8172', dark: '#9C8F78' },
		
		  /* ---- 色 The one accent: fired clay (light) / ember (dark) ----
		     brand-primary keeps the platform's contrast-driven inversion:
		     light buttons become clay with white ink, dark buttons stay ivory
		     with dark ink. The accent's identity lives in the channels below. */
		  '--dsw-alias-brand-primary': { light: '#A84A22', dark: '#F1E7D5' },
		  '--dsw-alias-button-primary-hover': { light: '#B95A29', dark: '#E3D6BE' },
		  '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#A84A22', dark: '#E0843F' },
		  '--dsw-alias-state-business-primary': { light: '#A84A22', dark: '#E0843F' },
		  '--dsw-alias-state-business-tertiary': { light: '#F3E3D3', dark: '#3B2A17' },
		  '--dsw-alias-button-info-fill': { light: '#A84A22', dark: '#E0843F' },
		  '--dsw-alias-button-info-hover': { light: '#B95A29', dark: '#C96F2F' },
		  '--dsw-static-blue-500': { light: '#A84A22', dark: '#E0843F' },
		  '--dsw-static-blue-450': { light: '#A84A22', dark: '#E0843F' },
		
		  /* ---- 态 States: earth tones, semantic clarity kept ---- */
		  '--dsw-alias-state-error-primary': { light: '#B03A2E', dark: '#E0705A' },
		  '--dsw-alias-state-success-primary': { light: '#4C7A3E', dark: '#84A269' },
		  '--dsw-alias-state-warn-primary': { light: '#A16207', dark: '#D9A441' },
		
		  /* ---- 气泡 Bubbles: plaster wash instead of cold blue tint ---- */
		  '--dsw-specific-bubble': { light: '#F4EEE1', dark: '#2B241A' },
		
		  /* ---- 侧栏导航 Sidebar nav: warm masonry surfaces ---- */
		  '--dsw-specific-sidebar-nav-item-hover': { light: '#F4EDDE', dark: '#2E271C' },
		  '--dsw-specific-sidebar-nav-item-active': { light: '#EFE6D2', dark: '#3B3123' },
		  '--dsw-specific-sidebar-nav-item-active-accent': { light: '#F0E2C8', dark: '#3A2E1D' },
		
		  /* ---- 交互 Interactive tints: warm hover/press, no blue cast ---- */
		  '--dsw-alias-interactive-bg-hover': { light: 'rgba(96, 72, 40, 0.07)', dark: 'rgba(244, 232, 214, 0.08)' },
		  '--dsw-alias-interactive-bg-active': { light: 'rgba(96, 72, 40, 0.12)', dark: 'rgba(244, 232, 214, 0.14)' },
		
		  /* ---- 浮层墨面 Tooltip: warm charcoal (toast-bg is defined but never
		     consumed in this deployment — skipped by the no-dead-token rule) ---- */
		  '--dsw-alias-tooltip-bg': { light: '#332A1E', dark: '#3B3123' },
		
		  /* ---- 滚动条 Scrollbar: mortar in the negative space ---- */
		  '--dsw-alias-scrollbar-bg-l2': { light: '#E3DAC8', dark: '#4A4134' },
		  '--dsw-alias-scrollbar-hover-l2': { light: '#CEC2AA', dark: '#5C5242' },
		
		  /* ---- 光 Shadows: warm umbra — Phase 2 (see PLAN-PHASE2-LAYOUT.md) ----
		     Structure untouched (layers, blur, offsets, alphas), hue rotated from
		     cold black to warm umber: shadows of clay are warm. Both modes share
		     one value pair, mirroring the product's own single definition. */
		  '--dsw-shadow-lv2': {
		    light: '0 4px 12px 0 rgba(74, 47, 22, 0.02), 0 2px 8px 0 rgba(74, 47, 22, 0.04)',
		    dark: '0 4px 12px 0 rgba(74, 47, 22, 0.02), 0 2px 8px 0 rgba(74, 47, 22, 0.04)',
		  },
		  '--dsw-shadow-lv3': {
		    light: '0 0 1px 0 rgba(74, 47, 22, 0.2), 0 0 4px 0 rgba(74, 47, 22, 0.02), 0 12px 32px 0 rgba(74, 47, 22, 0.08)',
		    dark: '0 0 1px 0 rgba(74, 47, 22, 0.2), 0 0 4px 0 rgba(74, 47, 22, 0.02), 0 12px 32px 0 rgba(74, 47, 22, 0.08)',
		  },
		
		  /* ---- 面补齐 Warm-coherence completion — Phase 2 ----
		     Every token below is a verified consumed surface that phase 1's alias
		     sweep left cold. Values follow the same plaster/clay/stone ramps. */
		  '--dsw-alias-bg-layer-3': { light: '#FFFFFF', dark: '#302A1F' },
		  '--dsw-alias-bg-module-platform': { light: '#F4F0E7', dark: '#332C22' },
		  '--dsw-alias-label-caption': { light: '#A39683', dark: '#9C8E7B' },
		  '--dsw-alias-label-dimmed': { light: '#D6CDBE', dark: '#4E463A' },
		  '--dsw-alias-label-primary-bluish': { light: '#7A3414', dark: '#E8C9A0' },
		  '--dsw-alias-border-l3': { light: 'rgba(82, 60, 34, 0.24)', dark: 'rgba(244, 232, 214, 0.18)' },
		  '--dsw-alias-state-warn-label': { light: '#A16207', dark: '#D9A441' },
		
		  /* ---- 深缝 Static ramps — Phase 3 (see PLAN-PHASE3-DEEPENING.md) ----
		     User decision A "纯 token 深化": components consume the static ramps
		     directly (bypassing the alias layer), leaving cold residuals. The deep
		     seam opens: every CONSUMED step is warmed; the whole derivation tree
		     reaches one temperature. Statics are scheme-invariant in the product
		     (the dark block redefines all 72 identically), so pairs repeat the
		     value — except bluish-60, mirroring the product's own light/dark swap.
		     Consumed-0 steps (bluish-550, deepseek-300/600/900, red-50/100/500/900,
		     blue-100/400, …) are skipped by the no-dead-token rule. */
		
		  /* A. neutral-bluish → warm stone/clay grays (19) */
		  '--dsw-static-neutral-bluish-00': { light: '#FFFFFF', dark: '#FFFFFF' },
		  '--dsw-static-neutral-bluish-50': { light: '#F9F7F2', dark: '#F9F7F2' },
		  '--dsw-static-neutral-bluish-60': { light: '#F5F2EA', dark: '#F9F7F2' },
		  '--dsw-static-neutral-bluish-75': { light: '#F1EDE2', dark: '#F1EDE2' },
		  '--dsw-static-neutral-bluish-100': { light: '#EBE6D7', dark: '#EBE6D7' },
		  '--dsw-static-neutral-bluish-150': { light: '#E8E2D1', dark: '#E8E2D1' },
		  '--dsw-static-neutral-bluish-200': { light: '#E0D9C6', dark: '#E0D9C6' },
		  '--dsw-static-neutral-bluish-300': { light: '#CFC6B1', dark: '#CFC6B1' },
		  '--dsw-static-neutral-bluish-400': { light: '#ADA28B', dark: '#ADA28B' },
		  '--dsw-static-neutral-bluish-500': { light: '#978C76', dark: '#978C76' },
		  '--dsw-static-neutral-bluish-600': { light: '#827763', dark: '#827763' },
		  '--dsw-static-neutral-bluish-700': { light: '#62594B', dark: '#62594B' },
		  '--dsw-static-neutral-bluish-750': { light: '#443C31', dark: '#443C31' },
		  '--dsw-static-neutral-bluish-800': { light: '#373028', dark: '#373028' },
		  '--dsw-static-neutral-bluish-850': { light: '#2E2820', dark: '#2E2820' },
		  '--dsw-static-neutral-bluish-875': { light: '#262119', dark: '#262119' },
		  '--dsw-static-neutral-bluish-900': { light: '#1D1913', dark: '#1D1913' },
		  '--dsw-static-neutral-bluish-950': { light: '#171310', dark: '#171310' },
		  '--dsw-static-neutral-bluish-1000': { light: '#241B12', dark: '#241B12' },
		
		  /* B. deepseek → clay/ember (7): the brand blue disappears entirely */
		  '--dsw-static-deepseek-50': { light: '#F7EEE2', dark: '#F7EEE2' },
		  '--dsw-static-deepseek-100': { light: '#F0E1CC', dark: '#F0E1CC' },
		  '--dsw-static-deepseek-200': { light: '#E4C9A6', dark: '#E4C9A6' },
		  '--dsw-static-deepseek-400': { light: '#C96F2F', dark: '#C96F2F' },
		  '--dsw-static-deepseek-450': { light: '#B95A29', dark: '#B95A29' },
		  '--dsw-static-deepseek-500': { light: '#A84A22', dark: '#A84A22' },
		  '--dsw-static-deepseek-800': { light: '#3B2A17', dark: '#3B2A17' },
		
		  /* C. red/green/amber → earth states (11) */
		  '--dsw-static-red-400': { light: '#E0705A', dark: '#E0705A' },
		  '--dsw-static-red-600': { light: '#B03A2E', dark: '#B03A2E' },
		  '--dsw-static-green-100': { light: '#EDF3E2', dark: '#EDF3E2' },
		  '--dsw-static-green-400': { light: '#84A269', dark: '#84A269' },
		  '--dsw-static-green-500': { light: '#4C7A3E', dark: '#4C7A3E' },
		  '--dsw-static-green-900': { light: '#2E3A24', dark: '#2E3A24' },
		  '--dsw-static-amber-100': { light: '#F7ECD7', dark: '#F7ECD7' },
		  '--dsw-static-amber-400': { light: '#DFA94C', dark: '#DFA94C' },
		  '--dsw-static-amber-500': { light: '#D9A441', dark: '#D9A441' },
		  '--dsw-static-amber-600': { light: '#A16207', dark: '#A16207' },
		  '--dsw-static-amber-900': { light: '#2E2617', dark: '#2E2617' },
		
		  /* D. neutral → warm grays (6): scrollbar tracks and misc */
		  '--dsw-static-neutral-200': { light: '#E2DAC9', dark: '#E2DAC9' },
		  '--dsw-static-neutral-300': { light: '#CFC5B0', dark: '#CFC5B0' },
		  '--dsw-static-neutral-550': { light: '#5C5344', dark: '#5C5344' },
		  '--dsw-static-neutral-600': { light: '#4A4238', dark: '#4A4238' },
		  '--dsw-static-neutral-700': { light: '#3B342A', dark: '#3B342A' },
		  '--dsw-static-neutral-850': { light: '#2A241B', dark: '#2A241B' },
		
		  /* E. blue-900 → clay ink (1): business-chip ink seam */
		  '--dsw-static-blue-900': { light: '#7A3414', dark: '#7A3414' },
		};
		
		/* ============ 2. On/off persistence (Phase 4) ============
		   localStorage is the sanctioned bundle-plugin persistence (the Host
		   settings wire only allowlists namespaces; same convention as the
		   ecosystem's settings rows). Default ON: the plugin's single job is to
		   apply the layer — the switch exists to turn it OFF. */
		
		const STORAGE_KEY = 'dsh-theme-brick:enabled';
		
		function readEnabled() {
		  try {
		    return window.localStorage.getItem(STORAGE_KEY) !== '0';
		  } catch {
		    return true;
		  }
		}
		
		function writeEnabled(enabled) {
		  try {
		    window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
		  } catch {
		    // storage unavailable — the preference stays process-local
		  }
		}
		
		/* ============ 3. Settings row (Phase 4) ============
		   Registered into `settings.general.item` (order 15, between the shipped
		   Appearance row at 10 and Composer Enter at 20), following the exact
		   pattern of the product's own Appearance row: store + locale + inject
		   face, row draws its own internals, inline styles only (theme CSS
		   variables, adapts to light/dark automatically) — no global CSS. */
		
		const SETTINGS_NS = 'settings.brick';
		
		const zh = {
		  'brick.title': 'Brick 主题',
		  'brick.desc': '暖石膏与火烧黏土的主题层，关闭即还原默认外观。',
		  'brick.switchLabel': 'Brick 主题开关',
		};
		
		const en = {
		  'brick.title': 'Brick theme',
		  'brick.desc': 'Warm plaster & fired-clay theme layer; off restores the default look.',
		  'brick.switchLabel': 'Brick theme switch',
		};
		
		// React binding — build.mjs rewrites this exact line per target:
		//   bundle:  const React = require('react');          (shell module table)
		//   dynamic: (line removed — React is a closure symbol of the dynamic
		//            client half; its require is a trap that throws)
		const React = require('react');
		
		/** Row geometry, drawn with theme tokens so it follows any active theme. */
		const ROW_STYLE = {
		  borderBottom: '1px solid var(--dsw-alias-border-l2)',
		  display: 'flex',
		  flexDirection: 'column',
		  gap: '8px',
		  padding: '16px 0',
		};
		const TITLE_STYLE = {
		  color: 'var(--dsw-alias-label-primary)',
		  fontSize: 14,
		  fontWeight: 400,
		  lineHeight: '22px',
		};
		const DESC_STYLE = {
		  color: 'var(--dsw-alias-label-tertiary)',
		  fontSize: 12,
		  lineHeight: '18px',
		};
		
		function switchStyle(enabled) {
		  return {
		    position: 'relative',
		    flex: 'none',
		    width: 40,
		    height: 22,
		    borderRadius: 11,
		    border: '1px solid var(--dsw-alias-border-l2)',
		    background: enabled ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-bg-layer-3)',
		    cursor: 'pointer',
		    padding: 0,
		    transition: 'background 0.2s, border-color 0.2s',
		  };
		}
		
		function knobStyle(enabled) {
		  return {
		    position: 'absolute',
		    top: 1,
		    left: enabled ? 20 : 1,
		    width: 18,
		    height: 18,
		    borderRadius: 9,
		    background: enabled ? 'var(--dsw-alias-bg-layer-1)' : 'var(--dsw-alias-label-tertiary)',
		    transition: 'left 0.2s',
		  };
		}
		
		/**
		 * The settings row: title, description, and a role="switch" control.
		 * Reads state through useStore, writes through the injected face —
		 * exactly the shipped Appearance-row prop contract.
		 */
		function BrickRow({ t, useStore, setEnabled }) {
		  const enabled = useStore((s) => s.enabled);
		  return React.createElement('div', { style: ROW_STYLE }, [
		    React.createElement('div', { style: TITLE_STYLE }, t('brick.title')),
		    React.createElement('div', { style: DESC_STYLE }, t('brick.desc')),
		    React.createElement('button', {
		      type: 'button',
		      role: 'switch',
		      'aria-checked': enabled,
		      'aria-label': t('brick.switchLabel'),
		      onClick: (event) => {
		        setEnabled(!enabled);
		        // drop focus so a stale focus ring never outlives the toggle
		        event.currentTarget.blur();
		      },
		      style: switchStyle(enabled),
		    }, [
		      React.createElement('span', { style: knobStyle(enabled) }),
		    ]),
		  ]);
		}
		
		/**
		 * Contract-faithful StoreHandle/StoreInstance (the framework-neutral
		 * contract in dsh-client-ui-slots/store.d.ts): spec + create() →
		 * { actions, getSnapshot, subscribe, clearPersisted }. Implemented by
		 * hand so the bundle and the dynamic verification copy share one source
		 * (no require of the runtime package needed).
		 */
		function createBrickStore() {
		  return {
		    spec: {
		      init: () => ({ enabled: true, revision: -1 }),
		      actions: {
		        sync(d, enabled, revision) {
		          if (revision <= d.revision) return;
		          d.enabled = enabled;
		          d.revision = revision;
		        },
		      },
		    },
		    create() {
		      let state = this.spec.init();
		      const listeners = new Set();
		      return {
		        actions: {
		          sync(enabled, revision) {
		            if (revision <= state.revision) return;
		            // IMMUTABLE update: the runtime binds useStore through
		            // useSyncExternalStore, which bails out of re-rendering when
		            // getSnapshot returns the same reference — an in-place mutation
		            // would leave the switch UI frozen (theme toggles, knob never
		            // slides). A fresh object is mandatory.
		            state = { enabled, revision };
		            for (const fn of listeners) fn();
		          },
		        },
		        getSnapshot: () => state,
		        subscribe(fn) {
		          listeners.add(fn);
		          return () => listeners.delete(fn);
		        },
		        clearPersisted() {},
		      };
		    },
		  };
		}
		
		/**
		 * Hard dependencies: the theme registry service, the slot system, and the
		 * locale registry (the settings row's three services). Cordis waits for
		 * them before running apply.
		 */
		const inject = ['theme', 'slots', 'locale'];
		
		/**
		 * Apply the plugin: apply the layer (unless the switch is off), register
		 * the Settings → General row, and tie the layer's lifetime to this fiber.
		 * The disposer returned here removes the layer exactly once; the switch
		 * re-applies/removes it in place without touching the fiber.
		 */
		function apply(ctx) {
		  const enabled = readEnabled();
		  let disposeLayer = enabled ? ctx.theme.overrideTokens('dsh-theme-brick', TOKENS) : null;
		
		  let bound = null;
		  let revision = 0;
		  const syncEnabled = (next) => {
		    if (bound) bound.sync(next, ++revision);
		  };
		
		  const setEnabled = (next) => {
		    writeEnabled(next);
		    if (next && !disposeLayer) {
		      disposeLayer = ctx.theme.overrideTokens('dsh-theme-brick', TOKENS);
		    } else if (!next && disposeLayer) {
		      disposeLayer();
		      disposeLayer = null;
		    }
		    syncEnabled(next);
		  };
		
		  ctx.effect(() => ctx.locale.register(SETTINGS_NS, { zh, en }), 'dsh-theme-brick: settings row dictionaries');
		
		  const injected = (actions) => {
		    bound = actions;
		    syncEnabled(readEnabled());
		    return { setEnabled };
		  };
		
		  const store = createBrickStore();
		  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
		    name: 'settings.general.item',
		    id: 'brick',
		    order: 15,
		    store,
		    locale: SETTINGS_NS,
		    inject: injected,
		  }, BrickRow));
		
		  return () => {
		    if (disposeLayer) {
		      disposeLayer();
		      disposeLayer = null;
		    }
		  };
		}
		
		module.exports = { TOKENS, inject, apply };
		
		return module.exports;
	}
});
