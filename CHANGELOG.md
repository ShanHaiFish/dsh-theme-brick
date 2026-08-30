# Changelog

All notable changes to this project are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
this project adheres to [Semantic Versioning](https://semver.org/).

## [0.2.1] - 2026-xx-xx

### Fixed
- The theme-toggle switch knob now slides in real time. Root cause: the
  settings store mutated its state object in place, so the runtime's
  `useSyncExternalStore` binding saw an unchanged snapshot reference and
  skipped re-rendering — the theme toggled while the switch UI stayed frozen.
  The store now updates immutably (fresh snapshot per change).
- The dynamic client half must not call `require` (it is a trap there); the
  React binding is resolved per target (bundle `require('react')`, dynamic
  closure symbol). Regression tests added.

## [0.2.0] - 2026-xx-xx

### Added
- **Phase 2 — layout philosophy.** Warm-umbra shadows (`--dsw-shadow-lv2/lv3`),
  hue-rotated, structure untouched; warm-coherence completion for label
  caption/dimmed, border L3, warn-label (an AA contrast fix), module-platform,
  layer-3, and business-chip ink.
- **Phase 3 — pure token deepening** (user decision). The static color ramps
  (`neutral-bluish`, `deepseek`, `red/green/amber`, `neutral`, `blue-900`) are
  warmed so components that consume them directly reach one temperature; the
  brand blue disappears entirely. 84 live tokens, consumed-only.
- **Phase 4 — Settings → General on/off switch** for statically installed
  bundles: a `role="switch"` row (settings.general.item seat, order 15),
  localStorage persistence, in-place layer toggle. No global CSS.

## [0.1.0] - 2026-xx-xx

### Added
- **Initial Brick theme layer** (34 tokens): warm plaster/paper/clay surfaces,
  warm mortar hairlines, a single fired-clay (light) / ember (dark) accent via
  the exact channels the product's own brand blue uses, earth-tone states, warm
  sidebar, bubble, scrollbar, and interactive tints. Token-only, one
  `theme.overrideTokens` call, composable and removable.

### Notes
- Design rationale lives in `DESIGN.md`; phase plans in `PLAN-PHASE*.md`.
