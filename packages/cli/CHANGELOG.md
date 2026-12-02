# @stalk-ui/cli

## 1.5.2

### Patch Changes

- [#137](https://github.com/trystendsmyth/stalk-ui/pull/137) [`143f22a`](https://github.com/trystendsmyth/stalk-ui/commit/143f22a527807eb5c2de58782917bf16b64ca4bb) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - `stalk-ui init` installs the PandaCSS version `@stalk-ui/preset` requires (1.9.1) instead of the latest release.

## 1.5.1

### Patch Changes

- [#118](https://github.com/trystendsmyth/stalk-ui/pull/118) [`261e73d`](https://github.com/trystendsmyth/stalk-ui/commit/261e73d37f17dca5aa143538b16dc7183a82dada) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Sparkline `variant="bars"` — a zero-anchored micro bar chart for discrete per-bucket counts (deploys per day, events per bucket), staying inside the Sparkline tenet: tiny, inline, no axes.

  Bars encode magnitude by length, so unlike the line variant the domain always includes zero; negative values hang below the baseline, and zero-adjacent buckets keep a 1px hairline tick. New props: `gap` (px between bars, default 1), `radius` (bar corner radius, default 1), and `highlightLast` (fade all but the final bar). `reference` lines/bands and `tone` work unchanged; `area`, `series`, and `showLastPoint` remain line-only.

  **Preset.** New `bar` and `barMuted` slots on the sparkline slot recipe, both on `colorPalette.solid`, so tones and dark mode work with no new tokens. Sparkline also gains a `component: sparkline` size-limit budget (2 KB).

## 1.5.0

### Minor Changes

- [#105](https://github.com/trystendsmyth/stalk-ui/pull/105) [`8b00436`](https://github.com/trystendsmyth/stalk-ui/commit/8b0043612ea1d7e4736d6df2ab2c2289813e5d48) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - The consumer feedback release: consumer-integration fixes upstreamed, two roadmap tiers closed, and a rich text editor.

  **New component — `text-editor`.** A Tiptap v3 compound editor: marks, block types, lists and task lists, alignment, text color and highlight, links, an emoji picker, undo/redo, character count, and a selection bubble toolbar. Zero React re-renders per keystroke, SSR-safe, with a consumer-editable extension set as the tree-shaking boundary. Dependencies are registry-scoped — only `text-editor` consumers install them.

  **Dialog.** New `layout="banded"` variant (full-width header/body/footer bands with separators — the fit for dense panels), `Dialog.HeaderActions` for trailing header controls, `Dialog.Body`, `scrollBehavior="inside"`, and draggable floating panels: viewport-clamped dragging by the header, animated snap-back, enter/exit motion (reduced-motion aware). The body slot no longer clips child focus rings in the default layout.

  **Preset.** Every recipe now declares `jsx` extraction hints, so variant props passed through wrapper components emit their CSS reliably. New composable `animate` utilities (enter/exit with fade/zoom/spin/slide modifiers). Eight curated opt-in accent palettes (`staticCss.themes`). Disabled controls no longer show hover or press feedback (new `_enabledHover`/`_enabledActive` conditions).

  **Toolbar.** `tooltip` + `shortcut` props on Button and ToggleItem render labelled tooltips with Kbd shortcut chips; the root ships a shared TooltipProvider.

  **DatePicker.** Quick-date `presets` in single mode, mirroring the range-mode rail.

  **i18n.** Locale set grows from 4 to 12 (adds de, fr, it, ja, ko, pt-BR, ru, hi) plus `textEditor` keys across all locales.

  **CLI.** `get_components_manifest` MCP tool serves per-component metadata from the published Storybook build; the `theme` command lists the curated palettes.

  **Registry & docs.** Registry manifests are attested with build provenance on every publish (verify with `gh attestation verify`); a generated Server Components boundary guide classifies every component, and the audit behind it fixed missing `'use client'` injection for `card`, `data-list`, `drawer`, and `resizable`.

## 1.4.0

### Minor Changes

- [#96](https://github.com/trystendsmyth/stalk-ui/pull/96) [`329a3b2`](https://github.com/trystendsmyth/stalk-ui/commit/329a3b2a75e22efee0945a7ee05aba40f1ed18cd) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Add VirtualList and Sortable primitives, plus opt-in virtualization for DataTableAdvanced

  - **VirtualList** — a headless, windowed list built on TanStack Virtual for large backlogs. Only the visible window (plus overscan) is mounted; item heights may vary (self-measured) and it supports vertical and horizontal orientation.
  - **Sortable** — a headless drag-to-reorder primitive built on @dnd-kit/react. Controlled (`items` + `onReorder`), keyboard-accessible out of the box, with an optional `Sortable.Handle`. Composes into reorderable lists, sortable rows, and multi-column boards.
  - **DataTableAdvanced** — new opt-in `enableVirtualization` mode that windows rows while preserving the sticky header and column pinning. Pagination is replaced by scrolling; not combinable with `renderSubRow`.

### Patch Changes

- [#96](https://github.com/trystendsmyth/stalk-ui/pull/96) [`329a3b2`](https://github.com/trystendsmyth/stalk-ui/commit/329a3b2a75e22efee0945a7ee05aba40f1ed18cd) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Center the DatePicker range field's icon and label

  The range-mode field borrows the input recipe's root, whose `align-items: stretch`
  (so prefix/suffix buttons fill the height) was winning over the range field's own
  `center`, leaving the calendar icon sitting above the label. The range field now
  forces `align-items: center`.

- [#96](https://github.com/trystendsmyth/stalk-ui/pull/96) [`329a3b2`](https://github.com/trystendsmyth/stalk-ui/commit/329a3b2a75e22efee0945a7ee05aba40f1ed18cd) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Vertically center horizontal Steps labels with their indicators

  Horizontal steps aligned items to `flex-start` and nudged the connector down with
  a fixed margin, leaving the label sitting slightly above the numbered indicator
  and the separator line. Items now center on a single line so the label, number,
  and connector sit level.

- [#96](https://github.com/trystendsmyth/stalk-ui/pull/96) [`329a3b2`](https://github.com/trystendsmyth/stalk-ui/commit/329a3b2a75e22efee0945a7ee05aba40f1ed18cd) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Make horizontal Steps fill their container

  The `steps` slot recipe root had no width, so a horizontal stepper shrink-wrapped
  to its content and the `flex: 1` items had no space to distribute — labels
  overlapped the following indicator. The root now stretches to `width: full` so
  items spread and separators fill the gaps.

- [#96](https://github.com/trystendsmyth/stalk-ui/pull/96) [`329a3b2`](https://github.com/trystendsmyth/stalk-ui/commit/329a3b2a75e22efee0945a7ee05aba40f1ed18cd) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Fix Dialog and Sheet clobbering each other when imported together

  Both compounds were assembled with `Object.assign` on the shared
  `@radix-ui/react-dialog` `Root` singleton, so importing `Dialog` and `Sheet` in
  the same module made the later import overwrite the earlier one's parts — e.g.
  `Dialog.Content` would render as `Sheet.Content` (a side sheet instead of a
  centered modal). Each compound now composes onto its own root wrapper instead of
  mutating the shared Radix primitive.

## 1.3.0

### Minor Changes

- [#92](https://github.com/trystendsmyth/stalk-ui/pull/92) [`4541385`](https://github.com/trystendsmyth/stalk-ui/commit/4541385c0fe79662c0734b8fa5c039010ef9b28f) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Distribution, heat-map close-out, and a major component-surface expansion.

  **CLI (D2/D3).** `add`/`diff` now rewrite `styled-system/*` imports to the consumer's alias, read from `stalk.config.json` or the Panda `importMap` (string or object form); `init` records a detected alias. `add` records installs under `.stalk-ui/` (lock + pristine base snapshots), `upgrade [names...]` three-way merges base × local edits × registry per file with git-style conflict markers, and the new `drift` command (plus the `actions/drift` GitHub Action) fails CI only when the registry has moved past your recorded base. `--no-install` skips package installs.

  **HeatMap (H2).** `columnsSticky` pins the column axis (CSS-only sticky header) on both the simple HeatMap and `HeatMap.Root`. The composable `HeatMap.*` parts also gain a `layout` prop — `matrix` (default, unchanged native-table layout) or `flow`, where each group's cells render as a responsive auto-fill CSS grid (`repeat(auto-fill, minmax(var(--heatmap-cell-min, 76px), 1fr))`) for ragged non-matrix data (e.g. hosts per rack); semantic `<table>` markup and the `data-*` color engine are unchanged, with the mode threaded Root → Group/Row via context. Ships alongside data-table per-column `meta.width`.

  **Component upgrades (U1–U6).** Combobox `multiple` with trigger summarization; DatePicker `mode="range"` with quick-range presets and a two-month calendar; Progress `shape="circular"` gauge with a centered `showValue` read-out; DataTableAdvanced column-visibility menu, pointer column resizing, and CSV export (`tableToCsv`); Card `lg` size. **Breaking:** Badge sizes renamed to the `micro | sm | md | lg` ladder (old `sm`→`md`, old `md`→`lg`; the default renders unchanged) — codemod in `scripts/codemods/badge-size-1-2-to-1-3.ts` — plus a new `neutral` Badge tone backed by a `neutral` tone group in the preset.

  **New components (P1–P10).** `stat`, `tree` (single/multiple selection, typeahead, `*` sibling expansion, indent guides — collapsed branches never mount, so large trees stay cheap), `timeline` (with a horizontal orientation), `empty-state`, `drawer` (Vaul gesture sheet — any edge via `direction`, snap points; Sheet remains the pointer-agnostic side panel), `steps`, `file-upload`, `tour` (spotlight steps with an optional pointer arrow), `editable`, `rating`, and `copy-button` — each with recipe, tests, axe, stories, and docs. Plus `swap` — a presentational two-state swapper (fade/rotate/flip/scale) for icon toggles.

## 1.2.0

### Minor Changes

- [#88](https://github.com/trystendsmyth/stalk-ui/pull/88) [`17b3597`](https://github.com/trystendsmyth/stalk-ui/commit/17b35977c00b394633c1272998bd4b7c9b5bf4ea) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Data-density & dark-surface gap-closing pass (all additive / backward-compatible):

  - **Tokens:** `vivid` / `vividContrast` on every tone (saturated, mode-stable Radix
    step 9 with per-accent text contrast); `createDivergingScaleTokens` accepts a
    configurable colored midpoint (`divergingMid` / `divergingMidStep`).
  - **HeatMap:** composable `HeatMap.*` data grid (`Root/Group/Row/Cell` +
    `CellLabel/CellValue/CellMeta`) and `useHeatMapScale` hook, alongside the unchanged
    simple data-driven `HeatMap`.
  - **Tabs:** `segmented` honors `tone`/`colorPalette` and is content-width by default.
  - **Card:** `elevated` raises to `bg.canvas`; new `size="sm"` density.
  - **Select:** content-width trigger with `fullWidth` opt-in; first-party `SelectField`
    with empty-value sentinel.
  - **Button:** `fullWidth` variant.
  - **Popover:** `scrollable` variant.
  - **Sparkline:** `reference` line/band and multiple `series`.
  - **Accessibility:** `Slider` gains `thumbLabels` for per-thumb names on range
    sliders; `ScrollArea` viewport and `Table` scroll container are keyboard-focusable
    scroll regions; `Command.Separator` is hidden from the listbox a11y tree.

## 1.1.0

### Minor Changes

- [#80](https://github.com/trystendsmyth/stalk-ui/pull/80) [`b83e93a`](https://github.com/trystendsmyth/stalk-ui/commit/b83e93a26d27a6207a2c51c2fde73f88cc1ce32d) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - data-table-advanced: headless `useDataTable` hook + batteries-included component

  A new `data-table-advanced` item exporting both `useDataTable` (TanStack core +
  sorting + pagination, statically imported and tree-shakeable, with a column-pinning
  helper and detail-panel expansion) and `DataTableAdvanced`, which adds expandable
  detail rows, frozen columns (via the WS-1 `data-pinned` recipe), a sticky header,
  and pagination. The basic `data-table` stays lightweight; consumers opt into the
  advanced surface only when they `add` it.

- [#80](https://github.com/trystendsmyth/stalk-ui/pull/80) [`b83e93a`](https://github.com/trystendsmyth/stalk-ui/commit/b83e93a26d27a6207a2c51c2fde73f88cc1ce32d) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - dialog: support non-modal dialogs via an optional overlay

  `Dialog.Content` gains an `overlay` prop (default `true`). Setting `overlay={false}`
  alongside `Dialog.Root`'s already-forwarded `modal={false}` renders a non-blocking,
  click-through panel (the page behind stays interactive) — for live side panels that
  shouldn't trap focus or dim the app.

- [#80](https://github.com/trystendsmyth/stalk-ui/pull/80) [`b83e93a`](https://github.com/trystendsmyth/stalk-ui/commit/b83e93a26d27a6207a2c51c2fde73f88cc1ce32d) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - heatmap: new dependency-free HeatMap primitive

  A labeled matrix of color-coded cells built on a real `<table>` (row/column
  headers give screen readers the full grid for free). Sequential and diverging
  ramps drive cell color via `data-*` attributes mapped to the new `scale.*`
  tokens, so it themes and inverts with color mode automatically. Zero runtime
  dependencies; optional keyboard-inspectable cells and a ramp legend.

- [#80](https://github.com/trystendsmyth/stalk-ui/pull/80) [`b83e93a`](https://github.com/trystendsmyth/stalk-ui/commit/b83e93a26d27a6207a2c51c2fde73f88cc1ce32d) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - sparkline: new dependency-free Sparkline component

  A compact inline-SVG trend line with no charting dependency (no recharts). Color
  flows through `colorPalette` so `tone` retints it and it inverts with color mode;
  optional area fill and last-point marker. Decorative by default, accessible
  (`role="img"`) when given an `aria-label`.

- [#80](https://github.com/trystendsmyth/stalk-ui/pull/80) [`b83e93a`](https://github.com/trystendsmyth/stalk-ui/commit/b83e93a26d27a6207a2c51c2fde73f88cc1ce32d) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - table: sticky header + frozen columns (CSS-only, shared by every table)

  `Table.Root` gains a `stickyHeader` prop, and any `Table.Head` / `Table.Cell`
  can be frozen with `data-pinned="start" | "end"` (logical insets → RTL-correct).
  Pure recipe CSS, so it benefits `DataTable` and any custom table at zero JS cost.

- [#80](https://github.com/trystendsmyth/stalk-ui/pull/80) [`b83e93a`](https://github.com/trystendsmyth/stalk-ui/commit/b83e93a26d27a6207a2c51c2fde73f88cc1ce32d) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - preset: add data-viz scale tokens and `defineTheme` `scales`/`tones` options

  Adds mode-aware `scale.sequential.*` and `scale.diverging.*` semantic ramps
  (derived from existing Radix scales, no new raw colors) plus `defineTheme({ scales })`
  to re-hue them and `defineTheme({ tones })` to register extra `colorPalette` tone
  groups. Foundation for the HeatMap primitive and dependency-free Sparklines.

## 1.0.0

### Major Changes

- [#77](https://github.com/trystendsmyth/stalk-ui/pull/77) [`f836782`](https://github.com/trystendsmyth/stalk-ui/commit/f836782d58dfa21e4e5543f4cd673a67480fa856) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Stalk UI 1.0: production-ready components and theming

## 0.5.0

### Minor Changes

- [#66](https://github.com/trystendsmyth/stalk-ui/pull/66) [`6933dfc`](https://github.com/trystendsmyth/stalk-ui/commit/6933dfcbeacc18fa7fdfac5179ede5498c7500a4) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Add twelve new components.
  - **Calendar / Date Picker** — month-grid date selection (react-day-picker) and a typed field paired with a calendar popover.
  - **Datetime Input** — a segmented, locale-aware date / time / datetime field with always-visible separators, auto-advance, range clamping, and full keyboard navigation.
  - **Time Picker** — hour / minute / period selects.
  - **Combobox / Command** — a searchable popover select and a cmdk-backed command palette.
  - **Form** — react-hook-form field scaffolding (item, label, control, description, message) with accessible id/aria wiring.
  - **Data List / Data Table** — aligned label/value pairs (labels accept a semantic tone) and a sortable, paginated TanStack Table built on the existing `Table`.
  - **OTP Input / Phone Input / QR Code** — one-time-passcode entry, an international phone field with a country selector, and QR rendering.

  Also: `SelectItem` gains an `endContent` prop for trailing, inline-end option metadata, and the Select dropdown viewport now scrolls for long option lists.

## 0.4.0

### Minor Changes

- [#50](https://github.com/trystendsmyth/stalk-ui/pull/50) [`a910520`](https://github.com/trystendsmyth/stalk-ui/commit/a9105202f22985206944a751dadabcefb7aa1892) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Add 13 new components and button tones, introduce a registry-distributed createStyleContext helper, and migrate to pnpm 11.

## 0.3.0

### Minor Changes

- [#38](https://github.com/trystendsmyth/stalk-ui/pull/38) [`debdc2a`](https://github.com/trystendsmyth/stalk-ui/commit/debdc2a277c81bf977403bb5725fe561bfe80f56) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Add Stalk UI MCP server (remote + local) and skills

## 0.2.0

### Minor Changes

- [#22](https://github.com/trystendsmyth/stalk-ui/pull/22) [`c691911`](https://github.com/trystendsmyth/stalk-ui/commit/c691911d6f43b4ca7bdf3297e6fef98299d589c7) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - Component, Storybook, and docs cleanup pass.

  **Components**
  - Add `Spinner` primitive and rebuild `Button` to consume it for the `loading` state.
  - Add `radius` prop to `Badge` (`none` | `sm` | `md` | `lg` | `full`) and a `tone` prop covering accent, success, warning, danger, and info palettes.
  - Expand the `DropdownMenu` API: `Sub`/`SubTrigger`/`SubContent` slots, default `Check`/`Circle` indicators on checkbox/radio items, automatic `ChevronRight` on submenu triggers, an `inset` variant for aligned padding, and a `container` prop on `Content` for portal targeting. Default `modal={false}` to prevent body scroll-lock layout shifts.
  - Rebuild `Input` as a compound component (`Input.Root`/`Field`/`Slot`/`Prefix`/`Suffix`) with size and `align` variants and a focus ring matched to `Button`. Migrate `Label` to `@radix-ui/react-label` so nested controls focus without `htmlFor`.
  - Tighten input/select/button sizing so `sm`/`md`/`lg` align across the form primitives.

  **Preset**
  - Expand the semantic color system (success/warning/danger/info palettes) and refresh the rainbow theme tokens.
  - Add `html { scrollbar-gutter: stable }` to `globalCss` to reserve scrollbar space for scroll-locking primitives.
  - Add a `fonts` token group and migrate `input` from a flat recipe to a slot recipe.

  **Storybook**
  - New theme, manager, docs container, welcome story, and semantic-tokens MDX page.
  - Stories cover variants, states, RTL, and color mode through Storybook globals rather than per-story dark wrappers.
  - Add `useSelection` story helper for controlled examples and resolve `no-confusing-void-expression` lint patterns across stories.

  **Docs**
  - Live-editable component previews via `react-live` with a Stalk component scope, syntax-highlighted via `prism-react-renderer`.
  - Replace toolbar native controls with Stalk `Select` and `Button`; add a terminal-styled `InstallCommand` chip with copy-to-clipboard.
  - Wrap component sections (Install/Examples/Props/Variants/Registry) and getting-started pages in styled `DocsSection` cards with eyebrow headers, hint copy, and empty-state pills.
  - Tighten card/code/table radii from 16px to 8px and represent every shipped component in the docs (including `Spinner`).
  - Make example sets meaningful: full `Root` trees for `Dialog`, `DropdownMenu`, `Popover`, and `Tooltip`; distinct variations for `Button`, `Badge`, `Radio`, and `Select`.

## 0.1.0

### Minor Changes

- [`03dab1f`](https://github.com/trystendsmyth/stalk-ui/commit/03dab1ff13ad1678a3b2f4d046444a419e4c0d27) Thanks [@trystendsmyth](https://github.com/trystendsmyth)! - finalize first phase of components
