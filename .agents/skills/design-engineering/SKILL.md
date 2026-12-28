---
name: design-engineering
description: Build or review Guichet components and screens in Bobinarium. Use for Doop fidelity, YumCSS styling, Effect UI interactions, accessibility and responsive visual checks. Skip domain-only and API changes.
---

# Design engineering for Guichet

Start with the [frontend guide](../../../docs/frontend.md) and the affected screen. For a review request, report concrete differences and their impact. For an implementation request, preserve the surrounding behavior and verify the result.

## Trace the interaction

- Identify the current Doop frame and its component states. Compare at the same viewport and text size. Start from the official board. Give current product feedback and documented Guichet decisions priority. Check the frontend guide for intentional differences before reporting regressions. If the frame is unavailable, state which evidence you used and leave fidelity unverified.
- Check the component in the catalogue and its real composition. A drawer opened from the dark navigation can inherit the wrong foreground even when a standalone example looks correct. Check its title, close control, content and focus return.
- Decide who owns each state. The screen supplies localized labels, messages and data. A Guichet component renders those inputs and delegates keyboard, focus and dismissal behavior to the relevant Effect UI primitive. Keep unsupported actions visibly distinguishable from working ones.

## Choose the smallest styling change

- Reuse the public UI components. For a new composition, name the parts that need independent styling. Apply static YumCSS classes to those parts alongside the view. Keep selectors specific to one variant out of the shared preset when a class on the part suffices.
- Choose a semantic role by foreground, background and interaction. When a role changes, check its other consumers and the contrast pairs in packages/design. Scope dimensions that depend on the layout, such as grid density, on their nearest common ancestor.
- Make the focus target match the interaction. The search field highlights the full group while the clear button needs its own keyboard indicator. Exercise typing, clearing, Escape and focus return where applicable.
- Use motion to communicate state. Check rapid repetition, cancellation and reduced motion. Check touch without relying on hover. Avoid animating frequently repeated actions when that delays feedback.

## Verify the change

Follow the manual checks in the frontend guide for affected states. Compare development and production when changing the preset, extraction or assets. Check computed values if the browser silently drops a declaration. A variable can resolve on a component and still be undefined when referenced by a root token.

Summarize what changed, which reference and viewports you checked, visible discrepancies and any unverified device or assistive technology behavior. Avoid claiming accessibility conformance from spot checks.
