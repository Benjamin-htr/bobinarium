# Frontend

## Guichet

The official Doop canvas (`bEn9RStzHL`, page `3p_imw8ou0`) is the starting point for Guichet. Product feedback and agreed design decisions take priority. Use the Guichet design system page, keeping the backup separate. Check the current boards before each visual change. Review differences against [the foundations](https://doop.design/i/JE-Mgepdbb.png?scale=1) before changing typed values in `packages/design`. Never import canvas values automatically.

Use short ticket perforations and a single header edge. Ticket buttons lose their shadow when pressed and move down 3 px unless reduced motion is enabled. Frame search on all four sides. Use the Doop outline variant for text and numeric fields. Place the paper tab across the top border, keep the twin coral rules and dotted baseline, and fill the punch mark on focus.

- Keep platform-independent values in `@bobinarium/design/tokens`. The YumCSS preset emits scoped variables. `presentation.ts` loads local fonts and activates the Guichet theme.
- Choose semantic foreground and surface pairs from `packages/design/src/semantic.ts`. Check new pairs in `semantic.test.ts`. Keep raw values in `values.ts` and import through `@bobinarium/design/tokens`. Web conditions, globals and the single CSS instance live in `packages/ui/src/styling`.
- Group a component by name under `packages/ui/src/components`. Keep its Effect UI view beside its `*.styles.ts` file. Name independent parts and attach classes directly, as in `search-field`. Select static variants by key, as in `badge`. Combine components with direct imports and expose the public API from `src/index.ts`. Screens stay in the app.
- Put web presentation in `@bobinarium/ui`. Use the original Guichet SVGs. On cream, use a stamp-red mark and burgundy wordmark with clear space of at least one quarter of the mark width. Author missing symbols in the same style.
- Author all styles in TypeScript with the strict YumCSS preset in `packages/ui/src/styling/preset.ts`. Reserve globals for document defaults and token variables. Use static `css()` maps for composable variants. Pass them to `classes()` in base, variant, state and optional `xcss` order. This adapter uses `css.props()` and accepts compiled maps only. Use `css.class()` for standalone styles, typed conditions for responsive and interaction states, and named palettes for badge colors. Keep masks and pseudo-elements in these styles. Only generated CSS and third-party font stylesheets enter the build.
- Keep shared artwork in `packages/ui/public/art`. Vite serves it under `/art/`. Check the production preview for missing assets and token values. YumCSS converts camelCase custom property names to kebab-case.
- Keep the engine, analyzer and Oxlint plugin on the same release. Run `pnpm lint` for extraction checks. Project Codex sessions can inspect styles with the YumCSS MCP server configured in `.codex/config.toml`. Use `pnpm yumcss:mcp` to launch it manually over stdio.
- Prefer `effect/ui/kit` for behavior. Keep the state of Switch and Drawer in the owning screen. The kit handles focus, dismissal and swiping. Keep simple views pure. Recheck all three behaviors on Effect upgrades.
- `apps/web` supplies localized labels and accessible names, prepares display data, owns drafts and runs storage commands. The library saves display preferences under `bobinarium.preferences`. When this key is absent, it reads `guichet.preferences` for compatibility. Only an explicit save writes the new key. A denied or invalid storage read falls back to defaults. The UI remains usable if a write fails.
- The library uses fictional data. Some covers reference external images from Doop. Missing images have a local fallback. Disabled controls represent deferred flows. The API diagnostic remains at `/status`.

## Translations

Write English source messages in the view with the Lingui `msg` macro and the screen’s `translatorFor(locale)`. Resolve messages during rendering, including accessible names and dialog controls. Use a tagged ICU message with a separate `values` object for counts so mutation instrumentation preserves the static message. Specify an exact zero when French requires a plural at zero. Keep translated display text separate from filter values.

1. Run `pnpm i18n:extract` at the workspace root after changing messages. The library and the development catalogue have separate extraction scopes in `apps/web/lingui.config.ts`.
2. Translate the French `msgstr` entries under `apps/web/src/locales/fr`. Preserve placeholders. Commit both locales. Vite compiles the PO files on import.
3. Run `pnpm i18n:check` or `pnpm check`. Both detect stale catalogues and check French entries before English fallback. Review both languages in the display panel and use the independent selector on `/guichet`.

## Manual review for agents

Run `pnpm dev`. Compare the [component board](https://doop.design/i/a5kb2lv6Ye.png?scale=1) with `/guichet` and the [grid](https://doop.design/i/XK0j419U5N.png?scale=2) with `/`. The development catalogue contains only reusable primitives and isolated examples. Keep it independent of library data and screens. Review badges, keyboard interactions and disabled states there. Check composed controls, long titles and missing art in the library. Catalogue adjustments must leave saved preferences unchanged.

1. Compare three columns at 390 × 844. Check 360, 820 and 1440 px, text zoom, large text with compact covers and access to the last result above navigation.
2. Focus the search field and check the full inset outline. Open Add, inspect the four preview options and dismiss with Escape. Check both namesakes by title, then narrow by year. Compare the [filter sheet](https://doop.design/i/0PWKjZ-ypc.png?scale=2). Selecting films in a box set should preview one work. Verify dismissal preserves applied criteria and applying updates the grid. Check search with paused filters and unknown sort values.
3. Target WCAG 2.2 AA. Inspect contrast, target sizes, visible keyboard focus, tab order, accessible names, roles and announcements with a screen reader. Test entry, focus containment, Escape, swipe and focus return for sheets. Record untested checks. Manual spot checks do not certify compliance.
4. Run focused tests, `pnpm check` and `pnpm build`. Open the Vite preview and verify styles and catalogue exclusion. Avoid automated screenshots and pixel comparisons.

Summarize boards, widths, interactions, differences and verification limits in the PR. Keep regression tests focused on observable behavior.
