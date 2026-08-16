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
		};
		
		/**
		 * Hard dependency on the theme registry service. Cordis waits for the
		 * service before running apply; dsh.client.inject declares the package
		 * that provides it.
		 */
		const inject = ['theme'];
		
		/**
		 * Apply the layer. Returning the disposer ties it to this plugin's fiber:
		 * stop / update / unload removes exactly this layer and restores whatever
		 * it covered — the platform's compose-and-restore semantics.
		 */
		function apply(ctx) {
		  const dispose = ctx.theme.overrideTokens('dsh-theme-brick', TOKENS);
		  return () => dispose();
		}
		
		module.exports = { TOKENS, inject, apply };
		
		return module.exports;
	}
});
