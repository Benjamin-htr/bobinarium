---
status: completed
---

# Guichet internationalization

The library and the development catalogue ship English and French messages. The API diagnostic remains in English. This extends [0003](0003-guichet.md) to persist a language preference alongside text size and grid density.

- [DECIDED] Adapt the explicit translator selection from the Foldkit snippet shared on Effect Discord. The snippet illustrates a call site only. Use [Lingui 6.13.0](https://github.com/lingui/js-lingui/tree/v6.13.0) macros directly in web views so authors can read English copy in context. Replacing Lingui will require changing those calls, the catalogues and the build integration.
- [DECIDED] Preload both languages for each screen. Two synchronous translators avoid a mutable global language and loading states at the cost of shipping both translations. Keep the demo messages out of production. Shared UI components receive strings. The domain and Effect UI models remain independent of Lingui.
- [DECIDED] Use the first supported browser language and fall back to French. Apply manual overrides with the other display preferences. Keep the automatic setting across restarts so a browser language change takes effect on the next visit.
- [MUST] Preserve search, filters, sort direction and sample metadata. Translate known category labels only at presentation time. Compare titles using the active locale.
- [MUST] Block stale catalogues and missing French translations in the workspace check even when English fallback lets development continue.

## Delivery and verification

1. Exercise a plural through Vite and Vitest before migrating the other labels. Check zero, one and two in both languages.
2. Add browser detection and migrate existing display settings without losing either value. Test cancellation, overrides, blocked storage and automatic selection.
3. Translate library views and the independent demo catalogue. Verify accessible labels, document language, filter identity and keyboard focus across a switch. Follow the [frontend review](../docs/frontend.md).
4. Confirm both a stale extraction and an empty French translation fail validation. Verify the production build excludes the demo catalogue. Include the Lingui configuration and PO inputs in the isolated mutation comparison.
