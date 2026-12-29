---
status: completed
---

# Guichet web foundation

The first frontend milestone exercises the official Doop design with 25 fictional works. Keeping the same presentation in the catalogue and library lets reviewers reproduce edge cases without a backend.

- [DECIDED] Follow the evolving official Guichet page. Review token changes manually because the canvas contains earlier explorations.
- [DECIDED] Use platform-independent design values, a web-only UI package and application-owned state. Prefer the experimental Effect kit for interaction and YumCSS for typed styling.
- [DECIDED] Amend the English-only rule in 0001 for localized UI dictionaries and sample data. French is the first locale. Keep documentation, tests and code in English.
- [MUST] Keep search, filters, sorting and empty states usable on mobile, tablet and desktop. Apply copy criteria to one physical copy and count each work once.
- [MUST] Keep reading size independent from density. Persist only these preferences, allowing a session fallback.
- [DECIDED] Use manual visual and accessibility checks with a concise PR summary. Avoid snapshot baselines and automated accessibility dependencies.
- [DEFERRED] Revisit real collection integration, offline behavior, scanning, adding works, exploration and alternative layouts in their respective feature milestones.

## Delivery and verification

1. Set package boundaries, original artwork, fonts and the shared preset. Check invalid tokens with TypeScript and valid styles in Vite output.
2. Exercise controlled primitives in the development catalogue and card states in the library.
3. Assemble the grid and draft panels. Cover filtering, homonyms, sorting, cancellation and preference storage with focused tests.
4. Follow the [frontend review](../docs/frontend.md). External covers depend on availability. Document outstanding manual checks before claiming accessibility conformance.

## Styling decision

[DECIDED] Use YumCSS exclusively for authored styles, including the development catalogue and status page. Splitting component styling between TypeScript and stylesheets obscured focus behavior and bypassed extraction checks. The strict preset keeps the token catalog and responsive conditions shared. The [palette API](https://yumcss-docs.astahmer.workers.dev/design-system/themes/#color-palettes) lets badges select semantic foreground and background pairs independently of markers and shape. We checked the [upstream palette tests](https://github.com/astahmer/yumcss/blob/329322214405f343eba40403da4482174c0c143a/packages/yumcss/tests/css-color-palette.test.ts) against release 0.2.6. Use [Oxlint rules](https://yumcss-docs.astahmer.workers.dev/tools/lint/) for static extraction and the [local MCP server](https://yumcss-docs.astahmer.workers.dev/tools/mcp/) for inspection. Keep visual review manual because successful extraction alone cannot establish contrast or spacing.

The Add ticket opens a controlled drawer in both views. The four entry methods remain previews until the collection flows are implemented.

## Implementation notes

The Vite build follows workspace imports. The development server initially scanned only the application directory, leaving the primary action transparent. Both now use the same preset with a workspace scan restricted to web and UI sources. TypeScript rejected a misspelled color in a temporary probe.

The two copies of Alien exposed a mismatch between selection and presentation. Selecting the second format used to show the first badge. Filtering now returns only eligible copies, with a property checking both work count and matching copies.

The browser review covered the catalogue and compiled grid at mobile widths, the grid at 820 and 1440 px, keyboard focus, pointer dismissal, reload, combined filters and the final row above fixed navigation. The mobile reference has three columns at 390 px. At 360 px the default grid uses two to preserve readable metadata. A physical touch device and screen reader remain unverified.

## Component structure and review

[DECIDED] Adapt the [NOTREcode design package](https://github.com/astahmer/NOTREcode/tree/9057eed3e51f34a043923ba19105e8cb385525fc/packages/design) at the same YumCSS release (0.2.6). Its [search field](https://github.com/astahmer/NOTREcode/blob/9057eed3e51f34a043923ba19105e8cb385525fc/packages/web-plugin/src/search-field.ts) consumes semantic roles and its [preset tests](https://github.com/astahmer/NOTREcode/blob/9057eed3e51f34a043923ba19105e8cb385525fc/packages/design/test/preset.test.ts) exercise foreground and surface pairs. The reference was inspected, not executed.

Raw values and semantic pairs remain independent of DOM and YumCSS. The UI package owns the web preset, shared conditions, document defaults and one CSS instance. The split adds a small mapping layer for badge palettes. Revisit theme generation if custom schemes become a product requirement.

[DECIDED] Apply [Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/) through composition. A media card combines icons and badges, and the screen composes the grid. A single directory per component keeps names stable when reuse changes. The extra files keep view and styling changes local. Adapt the named parts seen in Chakra UI 3.28.0's [field recipe](https://github.com/chakra-ui/chakra-ui/blob/b3eb13ae4d0fb629d6e4cb77d880b1c3da2a527a/packages/react/src/theme/recipes/field.ts) and [example](https://github.com/chakra-ui/chakra-ui/blob/b3eb13ae4d0fb629d6e4cb77d880b1c3da2a527a/apps/compositions/src/examples/field-basic.tsx). We inspected its [recipe test](https://github.com/chakra-ui/chakra-ui/blob/b3eb13ae4d0fb629d6e4cb77d880b1c3da2a527a/packages/react/__tests__/recipe.test.ts) and kept static YumCSS variants with Effect UI. No external component runtime or code was added.

[DECIDED] The local [design-engineering skill](../.agents/skills/design-engineering/SKILL.md) draws on [Emil Kowalski’s review skills](https://github.com/emilkowalski/skills) for interaction feedback and [Josh Comeau’s CSS variables article](https://www.joshwcomeau.com/css/css-variables-for-react-devs/) for scoped defaults. Doop provides the starting point for visual review.

[DECIDED] Keep the short perforations and tactile button feedback from boards 04 and 07. Remove double header rules to reduce visual clutter. Frame the whole search group so its boundaries remain visible at rest. Share the tab label and field frame across text and year inputs so numeric entry feels familiar.

Changing the accent foreground and field focus color to paper in an isolated copy failed both contrast tests. The production grid retained three columns at 390 px and stayed within the viewport at 360, 820 and 1440 px. Manual checks covered the search group, keyboard focus on Clear, dismissal and focus return from Add, plus compact density and enlarged text in the development catalogue. The fictional covers and stamps still differ from the Doop sample.

## Verification limits

The workspace checks and build passed. Local mutation review highlighted missing assertions around alternative copies, search boundaries, initial state and stable sorting. The targeted rerun detected 14 additional mutations in the state and selection modules. Stryker still reports an incomplete comparison because 30 invalid substitutions break initialization before a test runs. Each reproduced in isolation with a passing baseline and restored source. Keep these separate from assertion failures.

- [DEFERRED] When integrating real holdings, revisit the sort comparator with larger data sets, identity for works with matching titles and years, and storage failure reporting. Recheck the manual accessibility assumptions with a screen reader and a touch device.

[DECIDED] Keep the catalogue limited to generic primitives from board 07. Review composed product controls in their actual screens to avoid maintaining a second library and duplicating its state in the catalogue.

[DECIDED] Adapt the [YumCSS library pattern](https://yumcss-docs.astahmer.workers.dev/components/component-library/) for Effect HTML. Compiled maps preserve property and condition information until composition. Concatenating class strings loses that information. The static adapter forwards the merged class name and excludes runtime variable carriers because those require a separate style channel. Check override precedence against the [YumCSS composition tests](https://github.com/astahmer/yumcss/blob/329322214405f343eba40403da4482174c0c143a/packages/yumcss/tests/css-props.test.ts), then inspect the extracted browser styles. Keep standalone classes for parts without variants.
